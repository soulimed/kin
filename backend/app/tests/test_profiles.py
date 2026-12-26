"""Tests for profile endpoints.

Architecture invariants tested:
- Username lives on User only (single source of truth).
- Profile holds only supplementary data (bio, avatar_url, completion).
- All endpoints are owner-only; no cross-user access.
- Username availability check requires auth and returns minimal data.
- avatar_url rejects non-HTTPS schemes.
"""

import pytest
from httpx import AsyncClient

pytestmark = pytest.mark.asyncio

VALID_USER = {
    "email": "profile@example.com",
    "password": "StrongPass1",
    "display_name": "Profile User",
    "username": "profileuser",
    "is_adult_attested": True,
}

VALID_USER_2 = {
    "email": "other@example.com",
    "password": "StrongPass1",
    "display_name": "Other User",
    "username": "otheruser",
    "is_adult_attested": True,
}

VALID_USER_3 = {
    "email": "third@example.com",
    "password": "StrongPass1",
    "display_name": "Third User",
    "username": "thirduser",
    "is_adult_attested": True,
}


async def _register_and_login(client: AsyncClient, user: dict) -> str:
    await client.post("/api/v1/auth/register", json=user)
    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"email": user["email"], "password": user["password"]},
    )
    return login_resp.json()["access_token"]


def _auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


# ---------------------------------------------------------------------------
# Profile creation / auto-initialization
# ---------------------------------------------------------------------------


async def test_get_profile_auto_creates(client: AsyncClient):
    """GET /profiles/me auto-creates a profile from User data."""
    token = await _register_and_login(client, VALID_USER)
    resp = await client.get("/api/v1/profiles/me", headers=_auth(token))
    assert resp.status_code == 200
    data = resp.json()
    assert data["display_name"] == VALID_USER["display_name"]
    assert data["username"] == VALID_USER["username"]
    assert data["bio"] is None
    assert data["avatar_url"] is None
    assert data["is_complete"] is False


async def test_get_profile_idempotent(client: AsyncClient):
    """Calling GET /profiles/me twice returns the same profile."""
    token = await _register_and_login(client, VALID_USER)
    resp1 = await client.get("/api/v1/profiles/me", headers=_auth(token))
    resp2 = await client.get("/api/v1/profiles/me", headers=_auth(token))
    assert resp1.json()["id"] == resp2.json()["id"]


async def test_profile_created_during_registration(client: AsyncClient):
    """Registration creates a profile transactionally; GET returns it."""
    token = await _register_and_login(client, VALID_USER)
    resp = await client.get("/api/v1/profiles/me", headers=_auth(token))
    assert resp.status_code == 200
    assert resp.json()["user_id"] is not None


# ---------------------------------------------------------------------------
# Profile completion
# ---------------------------------------------------------------------------


async def test_complete_profile(client: AsyncClient):
    """POST /profiles/me/complete sets profile_completed_at."""
    token = await _register_and_login(client, VALID_USER)
    resp = await client.post(
        "/api/v1/profiles/me/complete",
        json={
            "display_name": "New Name",
            "username": "newname",
            "bio": "Hello world",
        },
        headers=_auth(token),
    )
    assert resp.status_code == 201
    data = resp.json()
    assert data["display_name"] == "New Name"
    assert data["username"] == "newname"
    assert data["bio"] == "Hello world"
    assert data["is_complete"] is True
    assert data["profile_completed_at"] is not None


async def test_complete_profile_twice_rejected(client: AsyncClient):
    """Cannot complete a profile that is already complete."""
    token = await _register_and_login(client, VALID_USER)
    await client.post(
        "/api/v1/profiles/me/complete",
        json={"display_name": "Name", "username": "name123"},
        headers=_auth(token),
    )
    resp = await client.post(
        "/api/v1/profiles/me/complete",
        json={"display_name": "Name2", "username": "name456"},
        headers=_auth(token),
    )
    assert resp.status_code == 409
    assert resp.json()["error"]["code"] == "PROFILE_ALREADY_COMPLETE"


# ---------------------------------------------------------------------------
# Username: single source of truth on User
# ---------------------------------------------------------------------------


async def test_username_normalized_to_lowercase(client: AsyncClient):
    """Usernames are normalized to lowercase on User."""
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"username": "MyUser_Name"},
        headers=_auth(token),
    )
    assert resp.status_code == 200
    assert resp.json()["username"] == "myuser_name"


async def test_username_update_via_profile_updates_user(client: AsyncClient):
    """Updating username through profile endpoint changes User.username."""
    token = await _register_and_login(client, VALID_USER)
    await client.patch(
        "/api/v1/profiles/me",
        json={"username": "new_name_here"},
        headers=_auth(token),
    )
    me_resp = await client.get("/api/v1/auth/me", headers=_auth(token))
    assert me_resp.json()["username"] == "new_name_here"


async def test_username_uniqueness(client: AsyncClient):
    """Two users cannot have the same normalized username."""
    token1 = await _register_and_login(client, VALID_USER)
    token2 = await _register_and_login(client, VALID_USER_2)

    await client.patch(
        "/api/v1/profiles/me",
        json={"username": "taken_name"},
        headers=_auth(token1),
    )

    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"username": "taken_name"},
        headers=_auth(token2),
    )
    assert resp.status_code == 409
    assert resp.json()["error"]["code"] == "USERNAME_TAKEN"


async def test_username_case_insensitive_uniqueness(client: AsyncClient):
    """Case variants of an existing username are rejected."""
    token1 = await _register_and_login(client, VALID_USER)
    token2 = await _register_and_login(client, VALID_USER_2)

    await client.patch(
        "/api/v1/profiles/me",
        json={"username": "taken_name"},
        headers=_auth(token1),
    )

    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"username": "Taken_Name"},
        headers=_auth(token2),
    )
    assert resp.status_code == 409


async def test_username_check_available(client: AsyncClient):
    """check-username returns available=true for unused name."""
    token = await _register_and_login(client, VALID_USER)
    resp = await client.get(
        "/api/v1/profiles/check-username/fresh_name",
        headers=_auth(token),
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["available"] is True
    assert data["normalized"] == "fresh_name"
    assert "user_id" not in data
    assert "email" not in data
    assert "id" not in data


async def test_username_check_taken(client: AsyncClient):
    """check-username returns available=false for taken name, no user info."""
    await _register_and_login(client, VALID_USER)
    token2 = await _register_and_login(client, VALID_USER_2)

    resp = await client.get(
        f"/api/v1/profiles/check-username/{VALID_USER['username']}",
        headers=_auth(token2),
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["available"] is False
    assert "user_id" not in data
    assert "email" not in data
    assert "profile" not in data


async def test_username_check_own_name_available(client: AsyncClient):
    """check-username returns available=true for user's own current name."""
    token = await _register_and_login(client, VALID_USER)

    resp = await client.get(
        f"/api/v1/profiles/check-username/{VALID_USER['username']}",
        headers=_auth(token),
    )
    assert resp.status_code == 200
    assert resp.json()["available"] is True


# ---------------------------------------------------------------------------
# Invalid usernames and length limits
# ---------------------------------------------------------------------------


async def test_username_too_short(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"username": "ab"},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_username_too_long(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"username": "a" * 31},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_username_invalid_chars(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"username": "user@name!"},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_username_reserved(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"username": "admin"},
        headers=_auth(token),
    )
    assert resp.status_code == 422


# ---------------------------------------------------------------------------
# Display name and bio validation
# ---------------------------------------------------------------------------


async def test_display_name_empty(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"display_name": "   "},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_display_name_too_long(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"display_name": "x" * 101},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_bio_too_long(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"bio": "x" * 301},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_bio_valid(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"bio": "Hello, I am a KIN user."},
        headers=_auth(token),
    )
    assert resp.status_code == 200
    assert resp.json()["bio"] == "Hello, I am a KIN user."


# ---------------------------------------------------------------------------
# avatar_url validation (metadata only, scheme enforcement)
# ---------------------------------------------------------------------------


async def test_avatar_url_https_accepted(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"avatar_url": "https://cdn.example.com/avatar.jpg"},
        headers=_auth(token),
    )
    assert resp.status_code == 200
    assert resp.json()["avatar_url"] == "https://cdn.example.com/avatar.jpg"


async def test_avatar_url_http_rejected(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"avatar_url": "http://cdn.example.com/avatar.jpg"},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_avatar_url_javascript_rejected(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"avatar_url": "javascript:alert(1)"},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_avatar_url_data_rejected(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"avatar_url": "data:image/png;base64,abc"},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_avatar_url_too_long(client: AsyncClient):
    token = await _register_and_login(client, VALID_USER)
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"avatar_url": "https://x.com/" + "a" * 500},
        headers=_auth(token),
    )
    assert resp.status_code == 422


async def test_avatar_url_clear(client: AsyncClient):
    """Setting avatar_url to null clears it."""
    token = await _register_and_login(client, VALID_USER)
    await client.patch(
        "/api/v1/profiles/me",
        json={"avatar_url": "https://cdn.example.com/pic.jpg"},
        headers=_auth(token),
    )
    resp = await client.patch(
        "/api/v1/profiles/me",
        json={"avatar_url": None},
        headers=_auth(token),
    )
    assert resp.status_code == 200


# ---------------------------------------------------------------------------
# Owner-only authorization — unauthenticated
# ---------------------------------------------------------------------------


async def test_unauthenticated_get_profile(client: AsyncClient):
    resp = await client.get("/api/v1/profiles/me")
    assert resp.status_code == 401


async def test_unauthenticated_update_profile(client: AsyncClient):
    resp = await client.patch("/api/v1/profiles/me", json={"display_name": "Hacker"})
    assert resp.status_code == 401


async def test_unauthenticated_complete_profile(client: AsyncClient):
    resp = await client.post(
        "/api/v1/profiles/me/complete",
        json={"display_name": "X", "username": "xhack"},
    )
    assert resp.status_code == 401


async def test_unauthenticated_check_username(client: AsyncClient):
    resp = await client.get("/api/v1/profiles/check-username/testname")
    assert resp.status_code == 401


# ---------------------------------------------------------------------------
# Owner-only authorization — cross-account denial
# ---------------------------------------------------------------------------


async def test_no_cross_user_access(client: AsyncClient):
    """Each user sees only their own profile; there is no endpoint to see
    another user's profile (privacy decisions pending)."""
    token1 = await _register_and_login(client, VALID_USER)
    token2 = await _register_and_login(client, VALID_USER_2)

    resp1 = await client.get("/api/v1/profiles/me", headers=_auth(token1))
    resp2 = await client.get("/api/v1/profiles/me", headers=_auth(token2))

    assert resp1.json()["user_id"] != resp2.json()["user_id"]
    assert resp1.json()["username"] == VALID_USER["username"]
    assert resp2.json()["username"] == VALID_USER_2["username"]


async def test_cross_account_update_denied(client: AsyncClient):
    """User A cannot modify User B's profile; /me always routes to the
    caller's own profile."""
    token_a = await _register_and_login(client, VALID_USER)
    token_b = await _register_and_login(client, VALID_USER_2)

    await client.patch(
        "/api/v1/profiles/me",
        json={"bio": "Written by A using B's token? No."},
        headers=_auth(token_b),
    )
    resp_a = await client.get("/api/v1/profiles/me", headers=_auth(token_a))
    assert resp_a.json()["bio"] is None


async def test_cross_account_complete_denied(client: AsyncClient):
    """Completing profile with one token does not affect another account."""
    token_a = await _register_and_login(client, VALID_USER)
    token_b = await _register_and_login(client, VALID_USER_2)

    await client.post(
        "/api/v1/profiles/me/complete",
        json={"display_name": "Hacked", "username": "hacked123"},
        headers=_auth(token_b),
    )
    resp_a = await client.get("/api/v1/profiles/me", headers=_auth(token_a))
    assert resp_a.json()["is_complete"] is False
    assert resp_a.json()["display_name"] == VALID_USER["display_name"]


async def test_no_profile_by_id_endpoint(client: AsyncClient):
    """No /profiles/{id} or /profiles/{username} endpoint exists."""
    token = await _register_and_login(client, VALID_USER)

    resp1 = await client.get(
        "/api/v1/profiles/00000000-0000-0000-0000-000000000000",
        headers=_auth(token),
    )
    assert resp1.status_code in (404, 405)

    resp2 = await client.get(
        "/api/v1/profiles/someuser",
        headers=_auth(token),
    )
    assert resp2.status_code in (404, 405)


async def test_username_check_does_not_leak_data(client: AsyncClient):
    """Username check for a taken name returns only availability, never any
    account data (user ID, email, profile ID)."""
    await _register_and_login(client, VALID_USER)
    token2 = await _register_and_login(client, VALID_USER_2)

    resp = await client.get(
        f"/api/v1/profiles/check-username/{VALID_USER['username']}",
        headers=_auth(token2),
    )
    data = resp.json()
    all_keys = set(data.keys())
    assert all_keys == {"username", "available", "normalized"}, (
        f"Response contains unexpected fields: {all_keys}"
    )


# ---------------------------------------------------------------------------
# Profile update persistence
# ---------------------------------------------------------------------------


async def test_update_persists(client: AsyncClient):
    """Updated fields persist across requests."""
    token = await _register_and_login(client, VALID_USER)
    await client.patch(
        "/api/v1/profiles/me",
        json={"display_name": "Updated Name", "bio": "New bio"},
        headers=_auth(token),
    )
    resp = await client.get("/api/v1/profiles/me", headers=_auth(token))
    data = resp.json()
    assert data["display_name"] == "Updated Name"
    assert data["bio"] == "New bio"


async def test_display_name_update_reflected_in_auth_me(client: AsyncClient):
    """Updating display_name through profile updates User (source of truth)."""
    token = await _register_and_login(client, VALID_USER)
    await client.patch(
        "/api/v1/profiles/me",
        json={"display_name": "Changed Name"},
        headers=_auth(token),
    )
    resp = await client.get("/api/v1/auth/me", headers=_auth(token))
    assert resp.json()["display_name"] == "Changed Name"


# ---------------------------------------------------------------------------
# Auth regression
# ---------------------------------------------------------------------------


async def test_auth_register_still_works(client: AsyncClient):
    resp = await client.post("/api/v1/auth/register", json=VALID_USER)
    assert resp.status_code == 201


async def test_auth_login_still_works(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    assert resp.status_code == 200
    assert "access_token" in resp.json()


async def test_auth_refresh_still_works(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    login = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    resp = await client.post(
        "/api/v1/auth/refresh",
        json={"refresh_token": login.json()["refresh_token"]},
    )
    assert resp.status_code == 200


async def test_auth_logout_still_works(client: AsyncClient):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    login = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    token = login.json()["access_token"]
    resp = await client.post("/api/v1/auth/logout", headers=_auth(token))
    assert resp.status_code == 200
