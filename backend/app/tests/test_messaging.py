"""Tests for messaging endpoints: conversations and messages."""

import pytest
from httpx import AsyncClient

BASE = "/api/v1"


async def _register_and_login(
    client: AsyncClient,
    email: str,
    username: str,
    display_name: str = "Test User",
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

    login = await client.post(
        f"{BASE}/auth/login",
        json={"email": email, "password": "TestPass1"},
    )
    assert login.status_code == 200
    data = login.json()
    return data["access_token"], reg.json()


def _auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


@pytest.mark.asyncio
async def test_create_conversation(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "alice@t.com", "alice", "Alice")
    _t2, u2 = await _register_and_login(client, "bob@t.com", "bob", "Bob")

    resp = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    assert resp.status_code == 201
    data = resp.json()
    assert data["is_group"] is False
    assert len(data["participants"]) == 2
    assert data["last_message"] is None
    assert data["unread_count"] == 0


@pytest.mark.asyncio
async def test_create_conversation_requires_auth(client: AsyncClient):
    resp = await client.post(
        f"{BASE}/messaging/conversations",
        json={"participant_ids": ["00000000-0000-0000-0000-000000000001"]},
    )
    assert resp.status_code == 401


@pytest.mark.asyncio
async def test_create_conversation_reuses_existing_dm(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "reuse1@t.com", "reuse1")
    _t2, u2 = await _register_and_login(client, "reuse2@t.com", "reuse2")

    resp1 = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    assert resp1.status_code == 201
    convo_id_1 = resp1.json()["id"]

    resp2 = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    assert resp2.status_code == 201
    assert resp2.json()["id"] == convo_id_1


@pytest.mark.asyncio
async def test_create_group_conversation(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "grp1@t.com", "grp1")
    _t2, u2 = await _register_and_login(client, "grp2@t.com", "grp2")
    _t3, u3 = await _register_and_login(client, "grp3@t.com", "grp3")

    resp = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={
            "participant_ids": [u2["id"], u3["id"]],
            "is_group": True,
            "name": "Weekend Crew",
        },
    )
    assert resp.status_code == 201
    data = resp.json()
    assert data["is_group"] is True
    assert data["name"] == "Weekend Crew"
    assert len(data["participants"]) == 3


@pytest.mark.asyncio
async def test_send_message(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "send1@t.com", "send1")
    _t2, u2 = await _register_and_login(client, "send2@t.com", "send2")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    resp = await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t1),
        json={"content": "Hello Bob!"},
    )
    assert resp.status_code == 201
    data = resp.json()
    assert data["content"] == "Hello Bob!"
    assert data["sender"]["username"] == "send1"
    assert data["message_type"] == "text"


@pytest.mark.asyncio
async def test_send_message_non_member_fails(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "nm1@t.com", "nm1")
    _t2, u2 = await _register_and_login(client, "nm2@t.com", "nm2")
    t3, _u3 = await _register_and_login(client, "nm3@t.com", "nm3")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    resp = await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t3),
        json={"content": "I shouldn't be here"},
    )
    assert resp.status_code == 403


@pytest.mark.asyncio
async def test_list_messages(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "list1@t.com", "list1")
    t2, u2 = await _register_and_login(client, "list2@t.com", "list2")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t1),
        json={"content": "Hey!"},
    )
    await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t2),
        json={"content": "Hi there!"},
    )

    resp = await client.get(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t1),
    )
    assert resp.status_code == 200
    data = resp.json()
    assert len(data["messages"]) == 2
    assert data["messages"][0]["content"] == "Hey!"
    assert data["messages"][1]["content"] == "Hi there!"


@pytest.mark.asyncio
async def test_list_conversations(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "lc1@t.com", "lc1")
    _t2, u2 = await _register_and_login(client, "lc2@t.com", "lc2")
    _t3, u3 = await _register_and_login(client, "lc3@t.com", "lc3")

    await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u3["id"]]},
    )

    resp = await client.get(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["total"] == 2
    assert len(data["conversations"]) == 2


@pytest.mark.asyncio
async def test_get_conversation_detail(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "det1@t.com", "det1")
    _t2, u2 = await _register_and_login(client, "det2@t.com", "det2")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    resp = await client.get(
        f"{BASE}/messaging/conversations/{convo_id}",
        headers=_auth(t1),
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["id"] == convo_id
    assert len(data["participants"]) == 2


@pytest.mark.asyncio
async def test_get_conversation_non_member_fails(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "nmd1@t.com", "nmd1")
    _t2, u2 = await _register_and_login(client, "nmd2@t.com", "nmd2")
    t3, _u3 = await _register_and_login(client, "nmd3@t.com", "nmd3")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    resp = await client.get(
        f"{BASE}/messaging/conversations/{convo_id}",
        headers=_auth(t3),
    )
    assert resp.status_code == 404


@pytest.mark.asyncio
async def test_mark_read(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "mr1@t.com", "mr1")
    t2, u2 = await _register_and_login(client, "mr2@t.com", "mr2")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t1),
        json={"content": "Read me!"},
    )

    convos_resp = await client.get(
        f"{BASE}/messaging/conversations",
        headers=_auth(t2),
    )
    unread_before = convos_resp.json()["conversations"][0]["unread_count"]
    assert unread_before == 1

    read_resp = await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/read",
        headers=_auth(t2),
    )
    assert read_resp.status_code == 204

    convos_resp2 = await client.get(
        f"{BASE}/messaging/conversations",
        headers=_auth(t2),
    )
    unread_after = convos_resp2.json()["conversations"][0]["unread_count"]
    assert unread_after == 0


@pytest.mark.asyncio
async def test_conversation_blocked_user_fails(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "blk1@t.com", "blk1")
    _t2, u2 = await _register_and_login(client, "blk2@t.com", "blk2")

    await client.post(
        f"{BASE}/relationships/users/{u2['id']}/block",
        headers=_auth(t1),
    )

    resp = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    assert resp.status_code == 403


@pytest.mark.asyncio
async def test_conversation_nonexistent_user_fails(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "nex1@t.com", "nex1")

    resp = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": ["00000000-0000-0000-0000-000000000099"]},
    )
    assert resp.status_code == 404


@pytest.mark.asyncio
async def test_last_message_in_conversation_list(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "lm1@t.com", "lm1")
    t2, u2 = await _register_and_login(client, "lm2@t.com", "lm2")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t1),
        json={"content": "First message"},
    )
    await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t2),
        json={"content": "Last message"},
    )

    resp = await client.get(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
    )
    convo_data = resp.json()["conversations"][0]
    assert convo_data["last_message"] is not None
    assert convo_data["last_message"]["content"] in ("First message", "Last message")


@pytest.mark.asyncio
async def test_message_validates_content(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "val1@t.com", "val1")
    _t2, u2 = await _register_and_login(client, "val2@t.com", "val2")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    resp = await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t1),
        json={"content": ""},
    )
    assert resp.status_code == 422


@pytest.mark.asyncio
async def test_messages_pagination(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "pag1@t.com", "pag1")
    _t2, u2 = await _register_and_login(client, "pag2@t.com", "pag2")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    for i in range(5):
        await client.post(
            f"{BASE}/messaging/conversations/{convo_id}/messages",
            headers=_auth(t1),
            json={"content": f"Message {i}"},
        )

    resp = await client.get(
        f"{BASE}/messaging/conversations/{convo_id}/messages?limit=3",
        headers=_auth(t1),
    )
    data = resp.json()
    assert len(data["messages"]) == 3
    assert data["has_more"] is True


@pytest.mark.asyncio
async def test_both_participants_see_conversation(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "both1@t.com", "both1")
    t2, u2 = await _register_and_login(client, "both2@t.com", "both2")

    await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )

    resp1 = await client.get(f"{BASE}/messaging/conversations", headers=_auth(t1))
    assert resp1.json()["total"] == 1

    resp2 = await client.get(f"{BASE}/messaging/conversations", headers=_auth(t2))
    assert resp2.json()["total"] == 1


@pytest.mark.asyncio
async def test_unread_count_per_user(client: AsyncClient):
    t1, _u1 = await _register_and_login(client, "ur1@t.com", "ur1")
    t2, u2 = await _register_and_login(client, "ur2@t.com", "ur2")

    convo = await client.post(
        f"{BASE}/messaging/conversations",
        headers=_auth(t1),
        json={"participant_ids": [u2["id"]]},
    )
    convo_id = convo.json()["id"]

    await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t1),
        json={"content": "Msg 1"},
    )
    await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        headers=_auth(t1),
        json={"content": "Msg 2"},
    )

    resp_sender = await client.get(f"{BASE}/messaging/conversations", headers=_auth(t1))
    assert resp_sender.json()["conversations"][0]["unread_count"] == 0

    resp_receiver = await client.get(
        f"{BASE}/messaging/conversations", headers=_auth(t2)
    )
    assert resp_receiver.json()["conversations"][0]["unread_count"] == 2


@pytest.mark.asyncio
async def test_send_message_denied_after_block(client: AsyncClient):
    """Existing DM must refuse sends once a block is in place."""
    t1, _u1 = await _register_and_login(client, "msgblock1@t.com", "msgblock1")
    _t2, u2 = await _register_and_login(client, "msgblock2@t.com", "msgblock2")

    create = await client.post(
        f"{BASE}/messaging/conversations",
        json={"participant_ids": [u2["id"]], "is_group": False},
        headers=_auth(t1),
    )
    assert create.status_code == 201
    convo_id = create.json()["id"]

    ok = await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        json={"content": "hello before block"},
        headers=_auth(t1),
    )
    assert ok.status_code == 201

    block = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/block",
        headers=_auth(t1),
    )
    assert block.status_code == 204

    denied = await client.post(
        f"{BASE}/messaging/conversations/{convo_id}/messages",
        json={"content": "should fail"},
        headers=_auth(t1),
    )
    assert denied.status_code == 403
