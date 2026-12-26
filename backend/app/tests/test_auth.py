"""Tests for authentication endpoints."""

import logging
import uuid
from datetime import UTC, datetime, timedelta
from unittest.mock import patch

import pytest
from httpx import AsyncClient
from jose import jwt

from auth.email import DevEmailAdapter, _redact_token
from config import settings
from models import Session

pytestmark = pytest.mark.asyncio


VALID_USER = {
    "email": "test@example.com",
    "password": "StrongPass1",
    "display_name": "Test User",
    "username": "testuser",
    "is_adult_attested": True,
}


# ---------------------------------------------------------------------------
# Registration
# ---------------------------------------------------------------------------


async def test_register_success(client: AsyncClient):
    resp = await client.post("/api/v1/auth/register", json=VALID_USER)
    assert resp.status_code == 201
    data = resp.json()
    assert data["email"] == "test@example.com"
    assert data["username"] == "testuser"
    assert data["is_email_verified"] is False
    assert data["is_adult_attested"] is True
    assert "password" not in data
    assert "password_hash" not in data


async def test_register_duplicate_email(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    resp = await client.post("/api/v1/auth/register", json=VALID_USER)
    assert resp.status_code == 409
    assert resp.json()["error"]["code"] == "EMAIL_TAKEN"


async def test_register_duplicate_username(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    user2 = {**VALID_USER, "email": "other@example.com"}
    resp = await client.post("/api/v1/auth/register", json=user2)
    assert resp.status_code == 409
    assert resp.json()["error"]["code"] == "USERNAME_TAKEN"


async def test_register_weak_password(client: AsyncClient):
    user = {**VALID_USER, "password": "short"}
    resp = await client.post("/api/v1/auth/register", json=user)
    assert resp.status_code == 422


async def test_register_no_adult_attestation(client: AsyncClient):
    user = {**VALID_USER, "is_adult_attested": False}
    resp = await client.post("/api/v1/auth/register", json=user)
    assert resp.status_code == 422


async def test_register_invalid_email(client: AsyncClient):
    user = {**VALID_USER, "email": "not-an-email"}
    resp = await client.post("/api/v1/auth/register", json=user)
    assert resp.status_code == 422


async def test_register_username_validation(client: AsyncClient):
    user = {**VALID_USER, "username": "ab"}
    resp = await client.post("/api/v1/auth/register", json=user)
    assert resp.status_code == 422

    user2 = {**VALID_USER, "username": "UPPER_case"}
    resp2 = await client.post("/api/v1/auth/register", json=user2)
    assert resp2.status_code == 201
    assert resp2.json()["username"] == "upper_case"


# ---------------------------------------------------------------------------
# Login
# ---------------------------------------------------------------------------


async def test_login_success(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "access_token" in data
    assert "refresh_token" in data
    assert data["token_type"] == "bearer"


async def test_login_wrong_password(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": "WrongPass1"},
    )
    assert resp.status_code == 401
    assert resp.json()["error"]["code"] == "INVALID_CREDENTIALS"


async def test_login_nonexistent_email(client: AsyncClient):
    resp = await client.post(
        "/api/v1/auth/login",
        json={"email": "nobody@example.com", "password": "SomePass1"},
    )
    assert resp.status_code == 401
    assert resp.json()["error"]["code"] == "INVALID_CREDENTIALS"


async def test_login_deactivated_account(client: AsyncClient):
    """A deactivated user must be rejected at login."""
    await client.post("/api/v1/auth/register", json=VALID_USER)

    from sqlalchemy import update

    from conftest import test_session_factory
    from models import User as UserModel

    async with test_session_factory() as session:
        await session.execute(
            update(UserModel)
            .where(UserModel.email == VALID_USER["email"])
            .values(is_active=False)
        )
        await session.commit()

    resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    assert resp.status_code == 403
    assert resp.json()["error"]["code"] == "ACCOUNT_DEACTIVATED"


# ---------------------------------------------------------------------------
# /me
# ---------------------------------------------------------------------------


async def test_me_authenticated(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    token = login_resp.json()["access_token"]
    resp = await client.get(
        "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert resp.status_code == 200
    assert resp.json()["email"] == VALID_USER["email"]


async def test_me_unauthenticated(client: AsyncClient):
    resp = await client.get("/api/v1/auth/me")
    assert resp.status_code == 401


# ---------------------------------------------------------------------------
# JWT validation
# ---------------------------------------------------------------------------


async def test_expired_jwt_rejected(client: AsyncClient):
    """An expired access token must return 401."""
    payload = {
        "sub": str(uuid.uuid4()),
        "sid": str(uuid.uuid4()),
        "exp": datetime.now(UTC) - timedelta(minutes=5),
        "type": "access",
        "iss": settings.jwt_issuer,
        "aud": settings.jwt_audience,
    }
    expired_token = jwt.encode(
        payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm
    )
    resp = await client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {expired_token}"},
    )
    assert resp.status_code == 401


async def test_malformed_jwt_rejected(client: AsyncClient):
    """A malformed token must return 401."""
    resp = await client.get(
        "/api/v1/auth/me",
        headers={"Authorization": "Bearer not.a.valid.jwt.token"},
    )
    assert resp.status_code == 401


async def test_wrong_issuer_rejected(client: AsyncClient):
    """A token with wrong issuer must be rejected."""
    payload = {
        "sub": str(uuid.uuid4()),
        "sid": str(uuid.uuid4()),
        "exp": datetime.now(UTC) + timedelta(minutes=30),
        "type": "access",
        "iss": "wrong-issuer",
        "aud": settings.jwt_audience,
    }
    token = jwt.encode(
        payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm
    )
    resp = await client.get(
        "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert resp.status_code == 401


async def test_wrong_audience_rejected(client: AsyncClient):
    """A token with wrong audience must be rejected."""
    payload = {
        "sub": str(uuid.uuid4()),
        "sid": str(uuid.uuid4()),
        "exp": datetime.now(UTC) + timedelta(minutes=30),
        "type": "access",
        "iss": settings.jwt_issuer,
        "aud": "wrong-audience",
    }
    token = jwt.encode(
        payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm
    )
    resp = await client.get(
        "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert resp.status_code == 401


async def test_missing_issuer_rejected(client: AsyncClient):
    """A token without iss claim must be rejected."""
    payload = {
        "sub": str(uuid.uuid4()),
        "sid": str(uuid.uuid4()),
        "exp": datetime.now(UTC) + timedelta(minutes=30),
        "type": "access",
        "aud": settings.jwt_audience,
    }
    token = jwt.encode(
        payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm
    )
    resp = await client.get(
        "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert resp.status_code == 401


# ---------------------------------------------------------------------------
# Refresh token
# ---------------------------------------------------------------------------


async def test_refresh_token(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    refresh_token = login_resp.json()["refresh_token"]
    resp = await client.post(
        "/api/v1/auth/refresh", json={"refresh_token": refresh_token}
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "access_token" in data
    assert data["refresh_token"] != refresh_token


async def test_refresh_token_single_use(client: AsyncClient):
    """A refresh token must only work once (rotation)."""
    await client.post("/api/v1/auth/register", json=VALID_USER)
    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    refresh_token = login_resp.json()["refresh_token"]
    await client.post("/api/v1/auth/refresh", json={"refresh_token": refresh_token})
    resp = await client.post(
        "/api/v1/auth/refresh", json={"refresh_token": refresh_token}
    )
    assert resp.status_code == 401


async def test_expired_refresh_token_rejected(client: AsyncClient):
    """An expired refresh token must be rejected."""
    await client.post("/api/v1/auth/register", json=VALID_USER)
    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    refresh_token = login_resp.json()["refresh_token"]

    from sqlalchemy import update as sa_update

    from conftest import test_session_factory

    async with test_session_factory() as session:
        await session.execute(
            sa_update(Session).values(expires_at=datetime.now(UTC) - timedelta(days=1))
        )
        await session.commit()

    resp = await client.post(
        "/api/v1/auth/refresh", json={"refresh_token": refresh_token}
    )
    assert resp.status_code == 401
    assert resp.json()["error"]["code"] == "REFRESH_TOKEN_EXPIRED"


# ---------------------------------------------------------------------------
# Logout
# ---------------------------------------------------------------------------


async def test_logout(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    token = login_resp.json()["access_token"]
    resp = await client.post(
        "/api/v1/auth/logout", headers={"Authorization": f"Bearer {token}"}
    )
    assert resp.status_code == 200

    me_resp = await client.get(
        "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert me_resp.status_code == 401


# ---------------------------------------------------------------------------
# Email verification end-to-end
# ---------------------------------------------------------------------------


async def test_email_verification_e2e(client: AsyncClient):
    """Full flow: register → capture token → verify → login → is_email_verified."""
    captured_tokens: list[str] = []
    original_send = DevEmailAdapter.send_verification_email

    async def capture_send(self, to: str, token: str) -> None:
        captured_tokens.append(token)
        await original_send(self, to, token)

    with patch.object(DevEmailAdapter, "send_verification_email", capture_send):
        await client.post("/api/v1/auth/register", json=VALID_USER)

    assert len(captured_tokens) == 1
    raw_token = captured_tokens[0]

    verify_resp = await client.get(
        f"/api/v1/auth/verify-email?token={raw_token}",
    )
    assert verify_resp.status_code == 200

    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    access_token = login_resp.json()["access_token"]
    me_resp = await client.get(
        "/api/v1/auth/me", headers={"Authorization": f"Bearer {access_token}"}
    )
    assert me_resp.json()["is_email_verified"] is True


# ---------------------------------------------------------------------------
# Password reset end-to-end
# ---------------------------------------------------------------------------


async def test_password_reset_e2e(client: AsyncClient):
    """Full flow: register → request reset → capture token → reset → login."""
    await client.post("/api/v1/auth/register", json=VALID_USER)

    captured_tokens: list[str] = []
    original_send = DevEmailAdapter.send_password_reset_email

    async def capture_send(self, to: str, token: str) -> None:
        captured_tokens.append(token)
        await original_send(self, to, token)

    with patch.object(DevEmailAdapter, "send_password_reset_email", capture_send):
        resp = await client.post(
            "/api/v1/auth/request-password-reset",
            json={"email": VALID_USER["email"]},
        )
    assert resp.status_code == 200
    assert len(captured_tokens) == 1

    new_password = "NewSecurePass1"
    reset_resp = await client.post(
        "/api/v1/auth/reset-password",
        json={"token": captured_tokens[0], "new_password": new_password},
    )
    assert reset_resp.status_code == 200

    # Old password should fail
    old_login = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    assert old_login.status_code == 401

    # New password should succeed
    new_login = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": new_password},
    )
    assert new_login.status_code == 200
    assert "access_token" in new_login.json()


async def test_password_reset_nonexistent_email(client: AsyncClient):
    resp = await client.post(
        "/api/v1/auth/request-password-reset",
        json={"email": "nobody@example.com"},
    )
    assert resp.status_code == 200


# ---------------------------------------------------------------------------
# Rate limiting
# ---------------------------------------------------------------------------


async def test_rate_limit_register(client: AsyncClient):
    """Exceeding the rate limit must return 429."""
    for i in range(10):
        await client.post(
            "/api/v1/auth/register",
            json={
                **VALID_USER,
                "email": f"user{i}@example.com",
                "username": f"user{i}",
            },
        )

    resp = await client.post(
        "/api/v1/auth/register",
        json={
            **VALID_USER,
            "email": "overflow@example.com",
            "username": "overflow",
        },
    )
    assert resp.status_code == 429
    assert resp.json()["error"]["code"] == "RATE_LIMITED"


async def test_rate_limit_login(client: AsyncClient):
    """Login endpoint must enforce rate limits."""
    for _ in range(10):
        await client.post(
            "/api/v1/auth/login",
            json={"email": "a@b.com", "password": "X1aaaaaa"},
        )

    resp = await client.post(
        "/api/v1/auth/login",
        json={"email": "a@b.com", "password": "X1aaaaaa"},
    )
    assert resp.status_code == 429


async def test_rate_limit_refresh(client: AsyncClient):
    """Refresh endpoint must enforce rate limits."""
    for _ in range(20):
        await client.post(
            "/api/v1/auth/refresh",
            json={"refresh_token": "fake-token"},
        )

    resp = await client.post(
        "/api/v1/auth/refresh",
        json={"refresh_token": "fake-token"},
    )
    assert resp.status_code == 429


async def test_rate_limit_reset_password(client: AsyncClient):
    """Password reset complete endpoint must enforce rate limits (5 max)."""
    for _ in range(5):
        await client.post(
            "/api/v1/auth/reset-password",
            json={"token": "fake", "new_password": "NewPass1a"},
        )

    resp = await client.post(
        "/api/v1/auth/reset-password",
        json={"token": "fake", "new_password": "NewPass1a"},
    )
    assert resp.status_code == 429


# ---------------------------------------------------------------------------
# Email token redaction
# ---------------------------------------------------------------------------


async def test_dev_email_does_not_log_full_token(caplog):
    """DevEmailAdapter must never log a full token."""
    adapter = DevEmailAdapter()
    test_token = "abcdefghijklmnopqrstuvwxyz123456789ABCDEF"

    with caplog.at_level(logging.INFO, logger="kin.email"):
        await adapter.send_verification_email("test@example.com", test_token)
        await adapter.send_password_reset_email("test@example.com", test_token)

    for record in caplog.records:
        assert test_token not in record.message, (
            f"Full token leaked in log: {record.message}"
        )
        assert _redact_token(test_token) in record.message


# ---------------------------------------------------------------------------
# Health check
# ---------------------------------------------------------------------------


async def test_health_check(client: AsyncClient):
    resp = await client.get("/api/v1/health")
    assert resp.status_code == 200
    assert resp.json()["status"] == "healthy"
