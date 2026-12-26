"""Test configuration — uses httpx AsyncClient against the app.

Tests that need a database use the SQLite async backend for speed
and CI compatibility (no PostgreSQL required for unit tests).

PostgreSQL-specific concurrency is NOT proven by these SQLite tests.
"""

from __future__ import annotations

import uuid
from collections.abc import AsyncIterator
from datetime import UTC, datetime, timedelta

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.pool import StaticPool

from auth.router import _rate_limit_store as auth_rate_limit_store
from config import settings
from database import get_db
from main import app
from models import Base, IdentityVerification
from profiles.router import _rate_limit_store as profile_rate_limit_store
from relationships.router import _rate_limit_store as relationships_rate_limit_store

TEST_DB_URL = "sqlite+aiosqlite://"

test_engine = create_async_engine(
    TEST_DB_URL,
    echo=False,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
session_factory = async_sessionmaker(
    test_engine, class_=AsyncSession, expire_on_commit=False
)


@pytest.fixture(autouse=True)
async def _reset_db():
    auth_rate_limit_store.clear()
    profile_rate_limit_store.clear()
    relationships_rate_limit_store.clear()
    # Fail-closed defaults for alpha hardening.
    settings.identity_verification_provider_enabled = False
    settings.biometric_provider_enabled = False
    settings.identity_verification_required_for_posts = True
    settings.payment_provider_enabled = False
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)


async def override_get_db() -> AsyncIterator[AsyncSession]:
    async with session_factory() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture
async def client() -> AsyncIterator[AsyncClient]:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


async def seed_verification(
    user_id: uuid.UUID | str,
    *,
    status: str = "approved",
    expires_at: datetime | None = None,
    enable_provider: bool = True,
) -> None:
    """Insert or update verification row for tests. Not a real provider."""
    if enable_provider:
        settings.identity_verification_provider_enabled = True

    uid = uuid.UUID(str(user_id))
    async with session_factory() as session:
        result = await session.execute(
            select(IdentityVerification).where(IdentityVerification.user_id == uid)
        )
        row = result.scalar_one_or_none()

        if status == "missing":
            if row is not None:
                await session.delete(row)
                await session.commit()
            return

        if row is None:
            session.add(
                IdentityVerification(
                    user_id=uid,
                    status=status,
                    provider="test",
                    expires_at=expires_at,
                )
            )
        else:
            row.status = status
            row.expires_at = expires_at
            row.provider = "test"
            row.updated_at = datetime.now(UTC)
        await session.commit()


async def approve_user_for_posts(user_id: uuid.UUID | str) -> None:
    """Enable provider + approve verification so post-create tests can proceed."""
    await seed_verification(
        user_id,
        status="approved",
        expires_at=datetime.now(UTC) + timedelta(days=30),
        enable_provider=True,
    )
