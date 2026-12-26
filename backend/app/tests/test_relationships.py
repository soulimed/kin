"""Tests for social relationships: follow, follow requests, block, privacy."""

import pytest
from httpx import AsyncClient

BASE = "/api/v1"


async def _register_and_login(
    client: AsyncClient,
    *,
    email: str = "user@test.com",
    username: str = "testuser",
    display_name: str = "Test User",
    password: str = "StrongPass1",
) -> tuple[str, dict]:
    """Register, login, return (access_token, user_info)."""
    await client.post(
        f"{BASE}/auth/register",
        json={
            "email": email,
            "password": password,
            "display_name": display_name,
            "username": username,
            "is_adult_attested": True,
        },
    )
    resp = await client.post(
        f"{BASE}/auth/login", json={"email": email, "password": password}
    )
    data = resp.json()
    token = data["access_token"]
    me = await client.get(
        f"{BASE}/auth/me", headers={"Authorization": f"Bearer {token}"}
    )
    return token, me.json()


def _auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


# ---------------------------------------------------------------------------
# Follow — public account
# ---------------------------------------------------------------------------


async def _make_public(client: AsyncClient, token: str) -> None:
    await client.patch(
        f"{BASE}/relationships/settings/privacy",
        headers=_auth(token),
        json={"is_private": False},
    )


@pytest.mark.asyncio
async def test_follow_public_account(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t2)

    resp = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    assert resp.status_code == 201
    assert resp.json()["status"] == "following"


@pytest.mark.asyncio
async def test_follow_self_rejected(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    resp = await client.post(
        f"{BASE}/relationships/users/{u1['id']}/follow", headers=_auth(t1)
    )
    assert resp.status_code == 400


@pytest.mark.asyncio
async def test_follow_already_following(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t2)

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    resp = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    assert resp.status_code == 409


@pytest.mark.asyncio
async def test_unfollow(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t2)

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    resp = await client.delete(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    assert resp.status_code == 204


@pytest.mark.asyncio
async def test_unfollow_not_following(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    resp = await client.delete(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    assert resp.status_code == 404


# ---------------------------------------------------------------------------
# Follow — private account (follow request flow)
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_follow_private_creates_request(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    resp = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    assert resp.status_code == 201
    assert resp.json()["status"] == "requested"


@pytest.mark.asyncio
async def test_duplicate_request_rejected(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    resp = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    assert resp.status_code == 409


@pytest.mark.asyncio
async def test_accept_follow_request(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    incoming = await client.get(
        f"{BASE}/relationships/follow-requests/incoming", headers=_auth(t2)
    )
    req_id = incoming.json()[0]["id"]

    resp = await client.post(
        f"{BASE}/relationships/follow-requests/{req_id}/accept", headers=_auth(t2)
    )
    assert resp.status_code == 204

    followers = await client.get(
        f"{BASE}/relationships/users/{u2['id']}/followers", headers=_auth(t2)
    )
    assert len(followers.json()) == 1


@pytest.mark.asyncio
async def test_deny_follow_request(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    incoming = await client.get(
        f"{BASE}/relationships/follow-requests/incoming", headers=_auth(t2)
    )
    req_id = incoming.json()[0]["id"]

    resp = await client.post(
        f"{BASE}/relationships/follow-requests/{req_id}/deny", headers=_auth(t2)
    )
    assert resp.status_code == 204


@pytest.mark.asyncio
async def test_withdraw_follow_request(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    outgoing = await client.get(
        f"{BASE}/relationships/follow-requests/outgoing", headers=_auth(t1)
    )
    req_id = outgoing.json()[0]["id"]

    resp = await client.delete(
        f"{BASE}/relationships/follow-requests/{req_id}", headers=_auth(t1)
    )
    assert resp.status_code == 204


@pytest.mark.asyncio
async def test_accept_request_wrong_user_denied(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    t3, _u3 = await _register_and_login(client, email="c@t.com", username="charlie")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    incoming = await client.get(
        f"{BASE}/relationships/follow-requests/incoming", headers=_auth(t2)
    )
    req_id = incoming.json()[0]["id"]

    resp = await client.post(
        f"{BASE}/relationships/follow-requests/{req_id}/accept", headers=_auth(t3)
    )
    assert resp.status_code == 404


# ---------------------------------------------------------------------------
# Remove follower
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_remove_follower(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t2)

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    resp = await client.delete(
        f"{BASE}/relationships/users/{u2['id']}/followers/{u1['id']}",
        headers=_auth(t2),
    )
    assert resp.status_code == 204


# ---------------------------------------------------------------------------
# Block / Unblock
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_block_user(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    resp = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/block", headers=_auth(t1)
    )
    assert resp.status_code == 204


@pytest.mark.asyncio
async def test_block_self_rejected(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    resp = await client.post(
        f"{BASE}/relationships/users/{u1['id']}/block", headers=_auth(t1)
    )
    assert resp.status_code == 400


@pytest.mark.asyncio
async def test_block_severs_both_follows(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t1)
    await _make_public(client, t2)

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )
    await client.post(
        f"{BASE}/relationships/users/{u1['id']}/follow", headers=_auth(t2)
    )

    await client.post(f"{BASE}/relationships/users/{u2['id']}/block", headers=_auth(t1))

    followers_a = await client.get(
        f"{BASE}/relationships/users/{u1['id']}/followers", headers=_auth(t1)
    )
    assert len(followers_a.json()) == 0

    following_a = await client.get(
        f"{BASE}/relationships/users/{u1['id']}/following", headers=_auth(t1)
    )
    assert len(following_a.json()) == 0


@pytest.mark.asyncio
async def test_block_cancels_pending_requests(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    outgoing_before = await client.get(
        f"{BASE}/relationships/follow-requests/outgoing", headers=_auth(t1)
    )
    assert len(outgoing_before.json()) == 1

    await client.post(f"{BASE}/relationships/users/{u1['id']}/block", headers=_auth(t2))

    outgoing_after = await client.get(
        f"{BASE}/relationships/follow-requests/outgoing", headers=_auth(t1)
    )
    assert len(outgoing_after.json()) == 0


@pytest.mark.asyncio
async def test_unblock_does_not_restore_follow(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t2)

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    await client.post(f"{BASE}/relationships/users/{u2['id']}/block", headers=_auth(t1))
    await client.delete(
        f"{BASE}/relationships/users/{u2['id']}/block", headers=_auth(t1)
    )

    following = await client.get(
        f"{BASE}/relationships/users/{u1['id']}/following", headers=_auth(t1)
    )
    assert len(following.json()) == 0


@pytest.mark.asyncio
async def test_block_returns_404(client: AsyncClient):
    """Blocked user sees 404, not 403 — indistinguishable from 'not found'."""
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(f"{BASE}/relationships/users/{u2['id']}/block", headers=_auth(t1))

    resp = await client.get(
        f"{BASE}/relationships/users/{u1['id']}/profile", headers=_auth(t2)
    )
    assert resp.status_code == 404


@pytest.mark.asyncio
async def test_blocked_user_cannot_follow(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(f"{BASE}/relationships/users/{u2['id']}/block", headers=_auth(t1))

    resp = await client.post(
        f"{BASE}/relationships/users/{u1['id']}/follow", headers=_auth(t2)
    )
    assert resp.status_code == 404


# ---------------------------------------------------------------------------
# Privacy / profile visibility
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_private_profile_limited_view(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    resp = await client.get(
        f"{BASE}/relationships/users/{u2['id']}/profile", headers=_auth(t1)
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["is_private"] is True
    assert "bio" not in data


@pytest.mark.asyncio
async def test_public_profile_full_view(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t2)

    resp = await client.get(
        f"{BASE}/relationships/users/{u2['id']}/profile", headers=_auth(t1)
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "bio" in data
    assert "created_at" in data


@pytest.mark.asyncio
async def test_accepted_follower_sees_full_profile(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    incoming = await client.get(
        f"{BASE}/relationships/follow-requests/incoming", headers=_auth(t2)
    )
    req_id = incoming.json()[0]["id"]
    await client.post(
        f"{BASE}/relationships/follow-requests/{req_id}/accept", headers=_auth(t2)
    )

    resp = await client.get(
        f"{BASE}/relationships/users/{u2['id']}/profile", headers=_auth(t1)
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "bio" in data


@pytest.mark.asyncio
async def test_pending_request_no_full_access(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    resp = await client.get(
        f"{BASE}/relationships/users/{u2['id']}/profile", headers=_auth(t1)
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "bio" not in data
    assert data["relationship"]["requested"] is True


@pytest.mark.asyncio
async def test_own_profile_full_access(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")

    resp = await client.get(
        f"{BASE}/relationships/users/{u1['id']}/profile", headers=_auth(t1)
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "bio" in data
    assert data["relationship"]["is_own"] is True


@pytest.mark.asyncio
async def test_private_follower_list_hidden(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    resp = await client.get(
        f"{BASE}/relationships/users/{u2['id']}/followers", headers=_auth(t1)
    )
    assert resp.status_code == 403


@pytest.mark.asyncio
async def test_private_following_list_hidden(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    resp = await client.get(
        f"{BASE}/relationships/users/{u2['id']}/following", headers=_auth(t1)
    )
    assert resp.status_code == 403


# ---------------------------------------------------------------------------
# Privacy toggle
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_privacy_toggle_private_to_public(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")

    resp = await client.get(f"{BASE}/relationships/settings/privacy", headers=_auth(t1))
    assert resp.json()["is_private"] is True

    resp = await client.patch(
        f"{BASE}/relationships/settings/privacy",
        headers=_auth(t1),
        json={"is_private": False},
    )
    assert resp.status_code == 200
    assert resp.json()["is_private"] is False


@pytest.mark.asyncio
async def test_public_to_private_retains_followers(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, _u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t1)

    await client.post(
        f"{BASE}/relationships/users/{u1['id']}/follow", headers=_auth(t2)
    )

    await client.patch(
        f"{BASE}/relationships/settings/privacy",
        headers=_auth(t1),
        json={"is_private": True},
    )

    followers = await client.get(
        f"{BASE}/relationships/users/{u1['id']}/followers", headers=_auth(t1)
    )
    assert len(followers.json()) == 1


@pytest.mark.asyncio
async def test_private_to_public_auto_accepts_pending(client: AsyncClient):
    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, _u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(
        f"{BASE}/relationships/users/{u1['id']}/follow", headers=_auth(t2)
    )

    outgoing = await client.get(
        f"{BASE}/relationships/follow-requests/outgoing", headers=_auth(t2)
    )
    assert len(outgoing.json()) == 1

    await _make_public(client, t1)

    followers = await client.get(
        f"{BASE}/relationships/users/{u1['id']}/followers", headers=_auth(t1)
    )
    assert len(followers.json()) == 1


# ---------------------------------------------------------------------------
# Unauthenticated
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_unauthenticated_follow(client: AsyncClient):
    resp = await client.post(
        f"{BASE}/relationships/users/00000000-0000-0000-0000-000000000001/follow"
    )
    assert resp.status_code == 401


@pytest.mark.asyncio
async def test_unauthenticated_profile(client: AsyncClient):
    resp = await client.get(
        f"{BASE}/relationships/users/00000000-0000-0000-0000-000000000001/profile"
    )
    assert resp.status_code == 401


# ---------------------------------------------------------------------------
# Nonexistent target
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_follow_nonexistent_user(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    resp = await client.post(
        f"{BASE}/relationships/users/00000000-0000-0000-0000-000000000099/follow",
        headers=_auth(t1),
    )
    assert resp.status_code == 404


@pytest.mark.asyncio
async def test_profile_nonexistent_user(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    resp = await client.get(
        f"{BASE}/relationships/users/00000000-0000-0000-0000-000000000099/profile",
        headers=_auth(t1),
    )
    assert resp.status_code == 404


# ---------------------------------------------------------------------------
# Blocked users list
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_blocked_users_list(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    _t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")

    await client.post(f"{BASE}/relationships/users/{u2['id']}/block", headers=_auth(t1))

    resp = await client.get(f"{BASE}/relationships/blocked-users", headers=_auth(t1))
    assert resp.status_code == 200
    assert len(resp.json()) == 1


# ---------------------------------------------------------------------------
# Relationship state
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_relationship_state_following(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    t2, u2 = await _register_and_login(client, email="b@t.com", username="bob")
    await _make_public(client, t2)

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow", headers=_auth(t1)
    )

    resp = await client.get(
        f"{BASE}/relationships/users/{u2['id']}/profile", headers=_auth(t1)
    )
    data = resp.json()
    assert data["relationship"]["following"] is True
    assert data["relationship"]["is_own"] is False


# ---------------------------------------------------------------------------
# Auth regression
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_auth_register_still_works(client: AsyncClient):
    resp = await client.post(
        f"{BASE}/auth/register",
        json={
            "email": "reg@test.com",
            "password": "StrongPass1",
            "display_name": "Reg User",
            "username": "reguser",
            "is_adult_attested": True,
        },
    )
    assert resp.status_code == 201


@pytest.mark.asyncio
async def test_auth_login_still_works(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    assert t1 is not None


@pytest.mark.asyncio
async def test_profile_still_works(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    resp = await client.get(f"{BASE}/profiles/me", headers=_auth(t1))
    assert resp.status_code == 200


@pytest.mark.asyncio
async def test_new_user_defaults_private(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, email="a@t.com", username="alice")
    resp = await client.get(f"{BASE}/relationships/settings/privacy", headers=_auth(t1))
    assert resp.json()["is_private"] is True


# ---------------------------------------------------------------------------
# Rate limiting
# ---------------------------------------------------------------------------


@pytest.mark.asyncio
async def test_follow_rate_limited(client: AsyncClient):
    from datetime import UTC, datetime

    from relationships.router import _rate_limit_store

    t1, u1 = await _register_and_login(client, email="a@t.com", username="alice")

    now = datetime.now(UTC).timestamp()
    _rate_limit_store[f"follow:{u1['id']}"] = [now] * 100

    resp = await client.post(
        f"{BASE}/relationships/users/00000000-0000-0000-0000-000000000099/follow",
        headers=_auth(t1),
    )
    assert resp.status_code == 429
