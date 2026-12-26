"""Identity verification fail-closed tests — every non-approved state ≠ verified."""

from datetime import UTC, datetime, timedelta

import pytest
from httpx import AsyncClient

from config import settings
from conftest import approve_user_for_posts, seed_verification

BASE = "/api/v1"


async def _register(client: AsyncClient, email: str, username: str) -> tuple[str, dict]:
    reg = await client.post(
        f"{BASE}/auth/register",
        json={
            "email": email,
            "password": "TestPass1",
            "display_name": username.title(),
            "username": username,
            "is_adult_attested": True,
        },
    )
    assert reg.status_code == 201
    login = await client.post(
        f"{BASE}/auth/login",
        json={"email": email, "password": "TestPass1"},
    )
    assert login.status_code == 200
    return login.json()["access_token"], reg.json()


def _auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


@pytest.mark.asyncio
async def test_verification_unavailable_without_provider(client: AsyncClient):
    token, _ = await _register(client, "vunavail@t.com", "vunavail")
    resp = await client.get(f"{BASE}/verification/me", headers=_auth(token))
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "unavailable"
    assert data["is_verified"] is False
    assert data["provider_available"] is False
    assert data["biometric_available"] is False


@pytest.mark.asyncio
async def test_biometric_never_succeeds_without_provider(client: AsyncClient):
    token, _ = await _register(client, "vbio@t.com", "vbio")
    resp = await client.post(f"{BASE}/verification/biometric", headers=_auth(token))
    assert resp.status_code == 200
    data = resp.json()
    assert data["success"] is False
    assert data["status"] == "unavailable"


@pytest.mark.asyncio
async def test_start_verification_fails_without_provider(client: AsyncClient):
    token, _ = await _register(client, "vstart@t.com", "vstart")
    resp = await client.post(f"{BASE}/verification/start", headers=_auth(token))
    assert resp.status_code == 503
    assert resp.json()["error"]["code"] == "VERIFICATION_UNAVAILABLE"


@pytest.mark.asyncio
@pytest.mark.parametrize(
    "status,code",
    [
        ("missing", "VERIFICATION_REQUIRED"),
        ("pending", "VERIFICATION_PENDING"),
        ("rejected", "VERIFICATION_REJECTED"),
        ("expired", "VERIFICATION_EXPIRED"),
    ],
)
async def test_post_create_rejected_for_non_approved_states(
    client: AsyncClient, status: str, code: str
):
    token, user = await _register(client, f"v{status}@t.com", f"v{status}"[:20])
    if status == "missing":
        settings.identity_verification_provider_enabled = True
        await seed_verification(user["id"], status="missing", enable_provider=True)
    elif status == "expired":
        await seed_verification(
            user["id"],
            status="approved",
            expires_at=datetime.now(UTC) - timedelta(days=1),
            enable_provider=True,
        )
    else:
        await seed_verification(user["id"], status=status, enable_provider=True)

    me = await client.get(f"{BASE}/verification/me", headers=_auth(token))
    assert me.status_code == 200
    assert me.json()["is_verified"] is False
    assert me.json()["status"] == status

    resp = await client.post(
        f"{BASE}/posts",
        json={"content": "Should not publish"},
        headers=_auth(token),
    )
    assert resp.status_code == 403
    assert resp.json()["error"]["code"] == code


@pytest.mark.asyncio
async def test_post_create_rejected_when_provider_unavailable(client: AsyncClient):
    token, _ = await _register(client, "vpostun@t.com", "vpostun")
    # Default: provider off → unavailable
    resp = await client.post(
        f"{BASE}/posts",
        json={"content": "No provider"},
        headers=_auth(token),
    )
    assert resp.status_code == 403
    assert resp.json()["error"]["code"] == "VERIFICATION_UNAVAILABLE"


@pytest.mark.asyncio
async def test_post_create_allowed_when_approved(client: AsyncClient):
    token, user = await _register(client, "vok@t.com", "vokuser")
    await approve_user_for_posts(user["id"])
    me = await client.get(f"{BASE}/verification/me", headers=_auth(token))
    assert me.json()["is_verified"] is True
    assert me.json()["status"] == "approved"

    resp = await client.post(
        f"{BASE}/posts",
        json={"content": "Verified author post"},
        headers=_auth(token),
    )
    assert resp.status_code == 201


@pytest.mark.asyncio
async def test_biometric_still_fails_when_identity_on_biometrics_off(
    client: AsyncClient,
):
    token, user = await _register(client, "vbio2@t.com", "vbio2")
    settings.identity_verification_provider_enabled = True
    settings.biometric_provider_enabled = False
    await seed_verification(user["id"], status="pending", enable_provider=True)
    resp = await client.post(f"{BASE}/verification/biometric", headers=_auth(token))
    assert resp.json()["success"] is False
    assert resp.json()["status"] == "unavailable"
