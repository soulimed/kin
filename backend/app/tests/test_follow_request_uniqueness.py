"""Pending follow-request uniqueness — DB partial unique index + API.

These tests run on SQLite (CI). SQLite supports partial unique indexes.
They do NOT claim PostgreSQL concurrent-write proof. When PG is available,
set KIN_PG_URL to enable the optional PG test.
"""

import os
import uuid

import pytest
from httpx import AsyncClient
from sqlalchemy import select, text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from conftest import session_factory
from models import FollowRequest, User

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
async def test_duplicate_pending_follow_rejected_at_api(client: AsyncClient):
    t1, _ = await _register(client, "fr1@t.com", "fr1user")
    t2, u2 = await _register(client, "fr2@t.com", "fr2user")

    # Ensure target is private (default True, set explicitly)
    priv = await client.patch(
        f"{BASE}/relationships/settings/privacy",
        json={"is_private": True},
        headers=_auth(t2),
    )
    assert priv.status_code == 200

    first = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow",
        headers=_auth(t1),
    )
    assert first.status_code == 201
    assert first.json()["status"] == "requested"

    second = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow",
        headers=_auth(t1),
    )
    assert second.status_code == 409
    assert second.json()["error"]["code"] == "REQUEST_PENDING"


@pytest.mark.asyncio
async def test_db_rejects_duplicate_pending_insert():
    """Direct DB insert of second pending row must raise IntegrityError.

    Partial unique index is not attached to the SQLite metadata model (avoids
    SQLite planner bugs on unrelated UPDATE paths). Create it here for this
    proof only, then drop it so later tests are unaffected.
    """
    async with session_factory() as session:
        await session.execute(
            text(
                "CREATE UNIQUE INDEX IF NOT EXISTS uq_follow_requests_pending_pair "
                "ON follow_requests (requester_id, target_id) "
                "WHERE status = 'pending'"
            )
        )
        await session.commit()

    try:
        async with session_factory() as session:
            u1 = User(
                email="frdb1@t.com",
                password_hash="x",
                display_name="A",
                username="frdb1",
                username_normalized="frdb1",
                is_adult_attested=True,
                is_private=True,
            )
            u2 = User(
                email="frdb2@t.com",
                password_hash="x",
                display_name="B",
                username="frdb2",
                username_normalized="frdb2",
                is_adult_attested=True,
                is_private=True,
            )
            session.add_all([u1, u2])
            await session.flush()

            session.add(
                FollowRequest(requester_id=u1.id, target_id=u2.id, status="pending")
            )
            await session.flush()

            session.add(
                FollowRequest(requester_id=u1.id, target_id=u2.id, status="pending")
            )
            with pytest.raises(IntegrityError):
                await session.flush()
            await session.rollback()
    finally:
        async with session_factory() as session:
            await session.execute(
                text("DROP INDEX IF EXISTS uq_follow_requests_pending_pair")
            )
            await session.commit()


@pytest.mark.asyncio
async def test_cancel_then_rerequest_allowed(client: AsyncClient):
    t1, _ = await _register(client, "fr3@t.com", "fr3user")
    t2, u2 = await _register(client, "fr4@t.com", "fr4user")

    await client.patch(
        f"{BASE}/relationships/settings/privacy",
        json={"is_private": True},
        headers=_auth(t2),
    )

    first = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow",
        headers=_auth(t1),
    )
    assert first.status_code == 201
    assert first.json()["status"] == "requested"

    reqs = await client.get(
        f"{BASE}/relationships/follow-requests/outgoing",
        headers=_auth(t1),
    )
    assert reqs.status_code == 200
    outgoing = reqs.json()
    assert len(outgoing) >= 1
    req_id = outgoing[0]["id"]

    withdraw = await client.delete(
        f"{BASE}/relationships/follow-requests/{req_id}",
        headers=_auth(t1),
    )
    assert withdraw.status_code == 204

    again = await client.post(
        f"{BASE}/relationships/users/{u2['id']}/follow",
        headers=_auth(t1),
    )
    assert again.status_code == 201
    assert again.json()["status"] == "requested"


@pytest.mark.asyncio
@pytest.mark.skipif(
    not os.environ.get("KIN_PG_URL"),
    reason="PostgreSQL not available — not claiming SQLite as PG concurrency proof",
)
async def test_follow_request_pg_concurrency():
    """Optional PG integration: second pending insert hits unique index."""
    url = os.environ["KIN_PG_URL"]
    if url.startswith("postgresql://"):
        url = url.replace("postgresql://", "postgresql+asyncpg://", 1)
    engine = create_async_engine(url)
    factory = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

    async with engine.begin() as conn:
        await conn.execute(
            text(
                "CREATE UNIQUE INDEX IF NOT EXISTS uq_follow_requests_pending_pair "
                "ON follow_requests (requester_id, target_id) "
                "WHERE status = 'pending'"
            )
        )

    async with factory() as session:
        result = await session.execute(select(User).limit(2))
        users = list(result.scalars().all())
        if len(users) < 2:
            await engine.dispose()
            pytest.skip("Need at least 2 users in PG for concurrency test")
        u1, u2 = users[0], users[1]
        session.add(
            FollowRequest(
                id=uuid.uuid4(),
                requester_id=u1.id,
                target_id=u2.id,
                status="pending",
            )
        )
        try:
            await session.flush()
        except IntegrityError:
            await session.rollback()
            await engine.dispose()
            return
        session.add(
            FollowRequest(
                id=uuid.uuid4(),
                requester_id=u1.id,
                target_id=u2.id,
                status="pending",
            )
        )
        with pytest.raises(IntegrityError):
            await session.flush()
        await session.rollback()

    await engine.dispose()
