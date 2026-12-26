"""Tests for posts, likes, and comments endpoints."""

import pytest
from httpx import AsyncClient

from conftest import approve_user_for_posts

BASE = "/api/v1"


async def _register_and_login(
    client: AsyncClient,
    email: str = "poster@test.com",
    username: str = "poster",
    display_name: str = "Test Poster",
    *,
    verified: bool = True,
) -> tuple[str, dict]:
    reg = await client.post(
        f"{BASE}/auth/register",
        json={
            "email": email,
            "password": "TestPass1",
            "display_name": display_name,
            "username": username,
            "is_adult_attested": True,
        },
    )
    assert reg.status_code == 201
    user = reg.json()
    if verified:
        await approve_user_for_posts(user["id"])

    login = await client.post(
        f"{BASE}/auth/login",
        json={"email": email, "password": "TestPass1"},
    )
    assert login.status_code == 200
    data = login.json()
    return data["access_token"], user


def _auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


@pytest.mark.asyncio
async def test_create_post(client: AsyncClient):
    token, user = await _register_and_login(client)
    resp = await client.post(
        f"{BASE}/posts",
        json={"content": "Hello KIN! My first post."},
        headers=_auth(token),
    )
    assert resp.status_code == 201
    data = resp.json()
    assert data["content"] == "Hello KIN! My first post."
    assert data["author"]["id"] == user["id"]
    assert data["like_count"] == 0
    assert data["comment_count"] == 0
    assert data["is_liked"] is False


@pytest.mark.asyncio
async def test_create_post_requires_auth(client: AsyncClient):
    resp = await client.post(
        f"{BASE}/posts",
        json={"content": "Should fail"},
    )
    assert resp.status_code == 401


@pytest.mark.asyncio
async def test_create_post_validates_content(client: AsyncClient):
    token, _ = await _register_and_login(client)
    resp = await client.post(
        f"{BASE}/posts",
        json={"content": ""},
        headers=_auth(token),
    )
    assert resp.status_code == 422


@pytest.mark.asyncio
async def test_get_feed_own_posts(client: AsyncClient):
    token, _ = await _register_and_login(client)
    await client.post(
        f"{BASE}/posts",
        json={"content": "Post 1"},
        headers=_auth(token),
    )
    await client.post(
        f"{BASE}/posts",
        json={"content": "Post 2"},
        headers=_auth(token),
    )

    resp = await client.get(
        f"{BASE}/posts/feed?filter=all",
        headers=_auth(token),
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["total"] == 2
    assert len(data["posts"]) == 2
    contents = {p["content"] for p in data["posts"]}
    assert contents == {"Post 1", "Post 2"}


@pytest.mark.asyncio
async def test_get_feed_filter_own(client: AsyncClient):
    t1, _ = await _register_and_login(client, "a@t.com", "aaa")
    t2, _ = await _register_and_login(client, "b@t.com", "bbb")

    await client.post(f"{BASE}/posts", json={"content": "A's post"}, headers=_auth(t1))
    await client.post(f"{BASE}/posts", json={"content": "B's post"}, headers=_auth(t2))

    resp = await client.get(f"{BASE}/posts/feed?filter=own", headers=_auth(t1))
    data = resp.json()
    assert data["total"] == 1
    assert data["posts"][0]["content"] == "A's post"


@pytest.mark.asyncio
async def test_get_post_by_id(client: AsyncClient):
    token, _ = await _register_and_login(client)
    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Look me up"},
        headers=_auth(token),
    )
    post_id = create.json()["id"]

    resp = await client.get(f"{BASE}/posts/{post_id}", headers=_auth(token))
    assert resp.status_code == 200
    assert resp.json()["content"] == "Look me up"


@pytest.mark.asyncio
async def test_get_nonexistent_post(client: AsyncClient):
    token, _ = await _register_and_login(client)
    resp = await client.get(
        f"{BASE}/posts/00000000-0000-0000-0000-000000000099",
        headers=_auth(token),
    )
    assert resp.status_code == 404


@pytest.mark.asyncio
async def test_delete_own_post(client: AsyncClient):
    token, _ = await _register_and_login(client)
    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Delete me"},
        headers=_auth(token),
    )
    post_id = create.json()["id"]

    resp = await client.delete(f"{BASE}/posts/{post_id}", headers=_auth(token))
    assert resp.status_code == 204

    get_resp = await client.get(f"{BASE}/posts/{post_id}", headers=_auth(token))
    assert get_resp.status_code == 404


@pytest.mark.asyncio
async def test_delete_others_post_fails(client: AsyncClient):
    t1, _ = await _register_and_login(client, "del1@t.com", "del1")
    t2, _ = await _register_and_login(client, "del2@t.com", "del2")

    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Not yours"},
        headers=_auth(t1),
    )
    post_id = create.json()["id"]

    resp = await client.delete(f"{BASE}/posts/{post_id}", headers=_auth(t2))
    assert resp.status_code == 404


@pytest.mark.asyncio
async def test_toggle_like(client: AsyncClient):
    token, _ = await _register_and_login(client)
    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Like me"},
        headers=_auth(token),
    )
    post_id = create.json()["id"]

    like_resp = await client.post(f"{BASE}/posts/{post_id}/like", headers=_auth(token))
    assert like_resp.status_code == 200
    assert like_resp.json()["liked"] is True

    get_resp = await client.get(f"{BASE}/posts/{post_id}", headers=_auth(token))
    assert get_resp.json()["like_count"] == 1
    assert get_resp.json()["is_liked"] is True

    unlike_resp = await client.post(
        f"{BASE}/posts/{post_id}/like", headers=_auth(token)
    )
    assert unlike_resp.json()["liked"] is False

    get_resp2 = await client.get(f"{BASE}/posts/{post_id}", headers=_auth(token))
    assert get_resp2.json()["like_count"] == 0
    assert get_resp2.json()["is_liked"] is False


@pytest.mark.asyncio
async def test_create_comment(client: AsyncClient):
    token, _ = await _register_and_login(client)
    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Comment on me"},
        headers=_auth(token),
    )
    post_id = create.json()["id"]

    resp = await client.post(
        f"{BASE}/posts/{post_id}/comments",
        json={"content": "Great post!"},
        headers=_auth(token),
    )
    assert resp.status_code == 201
    assert resp.json()["content"] == "Great post!"
    assert resp.json()["post_id"] == post_id

    get_resp = await client.get(f"{BASE}/posts/{post_id}", headers=_auth(token))
    assert get_resp.json()["comment_count"] == 1


@pytest.mark.asyncio
async def test_list_comments(client: AsyncClient):
    token, _ = await _register_and_login(client)
    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Many comments"},
        headers=_auth(token),
    )
    post_id = create.json()["id"]

    for i in range(3):
        await client.post(
            f"{BASE}/posts/{post_id}/comments",
            json={"content": f"Comment {i}"},
            headers=_auth(token),
        )

    resp = await client.get(f"{BASE}/posts/{post_id}/comments", headers=_auth(token))
    assert resp.status_code == 200
    data = resp.json()
    assert data["total"] == 3
    assert len(data["comments"]) == 3


@pytest.mark.asyncio
async def test_reply_to_comment(client: AsyncClient):
    token, _ = await _register_and_login(client)
    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Thread starter"},
        headers=_auth(token),
    )
    post_id = create.json()["id"]

    parent = await client.post(
        f"{BASE}/posts/{post_id}/comments",
        json={"content": "Parent comment"},
        headers=_auth(token),
    )
    parent_id = parent.json()["id"]

    reply = await client.post(
        f"{BASE}/posts/{post_id}/comments",
        json={"content": "Reply", "parent_id": parent_id},
        headers=_auth(token),
    )
    assert reply.status_code == 201
    assert reply.json()["parent_id"] == parent_id


@pytest.mark.asyncio
async def test_feed_excludes_blocked_users(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "feeder@t.com", "feeder")
    t2, u2 = await _register_and_login(client, "blocked@t.com", "blocked_user")

    # Make user2 public so follow is instant
    await client.patch(
        f"{BASE}/relationships/settings/privacy",
        json={"is_private": False},
        headers=_auth(t2),
    )

    await client.post(f"{BASE}/posts", json={"content": "Visible"}, headers=_auth(t1))
    await client.post(f"{BASE}/posts", json={"content": "Blocked"}, headers=_auth(t2))

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow",
        headers=_auth(t1),
    )

    feed_before = await client.get(f"{BASE}/posts/feed", headers=_auth(t1))
    [p["content"] for p in feed_before.json()["posts"]]

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/block",
        headers=_auth(t1),
    )

    feed_after = await client.get(f"{BASE}/posts/feed", headers=_auth(t1))
    titles_after = [p["content"] for p in feed_after.json()["posts"]]
    assert "Blocked" not in titles_after
    assert "Visible" in titles_after


@pytest.mark.asyncio
async def test_feed_shows_followed_users(client: AsyncClient):
    t1, _ = await _register_and_login(client, "follower@t.com", "follower")
    t2, u2 = await _register_and_login(client, "followed@t.com", "followed")

    # Make followed user public so follow is instant
    privacy_resp = await client.patch(
        f"{BASE}/relationships/settings/privacy",
        json={"is_private": False},
        headers=_auth(t2),
    )
    assert privacy_resp.status_code == 200, f"Privacy patch failed: {privacy_resp.text}"

    await client.post(
        f"{BASE}/posts", json={"content": "Their post"}, headers=_auth(t2)
    )

    feed_before = await client.get(f"{BASE}/posts/feed", headers=_auth(t1))
    assert all(p["content"] != "Their post" for p in feed_before.json()["posts"])

    follow_resp = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow",
        headers=_auth(t1),
    )
    follow_data = follow_resp.json()
    assert follow_data.get("status") == "following", (
        f"Expected instant follow on public user, got: {follow_data}"
    )

    feed_after = await client.get(f"{BASE}/posts/feed", headers=_auth(t1))
    feed_data = feed_after.json()
    post_contents = [p["content"] for p in feed_data["posts"]]
    assert "Their post" in post_contents, (
        f"Feed has: {post_contents}, total={feed_data['total']}"
    )


@pytest.mark.asyncio
async def test_private_post_hidden_from_non_followers(client: AsyncClient):
    """M26 tight coupling: private-author posts are not readable by strangers."""
    t_author, _u_author = await _register_and_login(
        client, "priv_author@t.com", "privauthor", "Priv Author"
    )
    t_stranger, _ = await _register_and_login(
        client, "stranger@t.com", "strangerx", "Stranger"
    )

    # Default is_private=True
    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Secret private post"},
        headers=_auth(t_author),
    )
    assert create.status_code == 201
    post_id = create.json()["id"]

    get_resp = await client.get(f"{BASE}/posts/{post_id}", headers=_auth(t_stranger))
    assert get_resp.status_code == 404

    like_resp = await client.post(
        f"{BASE}/posts/{post_id}/like", headers=_auth(t_stranger)
    )
    assert like_resp.status_code == 404

    comment_resp = await client.post(
        f"{BASE}/posts/{post_id}/comments",
        json={"content": "peek"},
        headers=_auth(t_stranger),
    )
    assert comment_resp.status_code == 404


@pytest.mark.asyncio
async def test_private_post_visible_to_follower(client: AsyncClient):
    t_author, u_author = await _register_and_login(
        client, "priv_a2@t.com", "priva2", "Priv A2"
    )
    t_follower, _ = await _register_and_login(
        client, "follower2@t.com", "follower2", "Follower2"
    )

    # Author accepts follow request
    req = await client.post(
        f"{BASE}/relationships/users/{u_author['id']}/follow",
        headers=_auth(t_follower),
    )
    assert req.status_code == 201
    assert req.json()["status"] == "requested"

    incoming = await client.get(
        f"{BASE}/relationships/follow-requests/incoming",
        headers=_auth(t_author),
    )
    assert incoming.status_code == 200
    request_id = incoming.json()[0]["id"]
    accept = await client.post(
        f"{BASE}/relationships/follow-requests/{request_id}/accept",
        headers=_auth(t_author),
    )
    assert accept.status_code == 204

    create = await client.post(
        f"{BASE}/posts",
        json={"content": "For followers only"},
        headers=_auth(t_author),
    )
    post_id = create.json()["id"]

    get_resp = await client.get(f"{BASE}/posts/{post_id}", headers=_auth(t_follower))
    assert get_resp.status_code == 200
    assert get_resp.json()["content"] == "For followers only"


@pytest.mark.asyncio
async def test_blocked_user_cannot_read_post(client: AsyncClient):
    t1, u1 = await _register_and_login(client, "blocka@t.com", "blocka", "Block A")
    t2, u2 = await _register_and_login(client, "blockb@t.com", "blockb", "Block B")

    # Make A public and B follows A, then A posts, then A blocks B
    await client.patch(
        f"{BASE}/relationships/settings/privacy",
        json={"is_private": False},
        headers=_auth(t1),
    )
    follow = await client.post(
        f"{BASE}/relationships/users/{u1['id']}/follow",
        headers=_auth(t2),
    )
    assert follow.json().get("status") == "following"

    create = await client.post(
        f"{BASE}/posts",
        json={"content": "Before block"},
        headers=_auth(t1),
    )
    post_id = create.json()["id"]

    assert (
        await client.get(f"{BASE}/posts/{post_id}", headers=_auth(t2))
    ).status_code == 200

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/block",
        headers=_auth(t1),
    )

    assert (
        await client.get(f"{BASE}/posts/{post_id}", headers=_auth(t2))
    ).status_code == 404
