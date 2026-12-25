"""Tests for authentication endpoints."""

import pytest
from httpx import AsyncClient

pytestmark = pytest.mark.asyncio


VALID_USER = {
    "email": "test@example.com",
    "password": "StrongPass1",
    "display_name": "Test User",
    "username": "testuser",
    "is_adult_attested": True,
}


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


async def test_password_reset_request(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    resp = await client.post(
        "/api/v1/auth/request-password-reset",
        json={"email": VALID_USER["email"]},
    )
    assert resp.status_code == 200


async def test_password_reset_nonexistent_email(client: AsyncClient):
    resp = await client.post(
        "/api/v1/auth/request-password-reset",
        json={"email": "nobody@example.com"},
    )
    assert resp.status_code == 200


async def test_health_check(client: AsyncClient):
    resp = await client.get("/api/v1/health")
    assert resp.status_code == 200
    assert resp.json()["status"] == "healthy"
