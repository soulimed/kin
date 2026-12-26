"""Centralized authorization for profile and relationship access.

Every read-path endpoint uses these functions instead of scattering
visibility conditions across route handlers.
"""

import uuid
from enum import StrEnum

from sqlalchemy import or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from models import Block, Follow, User


class AccessLevel(StrEnum):
    FULL = "full"
    LIMITED = "limited"
    DENIED = "denied"


async def is_blocked(
    db: AsyncSession, *, user_a_id: uuid.UUID, user_b_id: uuid.UUID
) -> bool:
    result = await db.execute(
        select(Block.id).where(
            or_(
                (Block.blocker_id == user_a_id) & (Block.blocked_id == user_b_id),
                (Block.blocker_id == user_b_id) & (Block.blocked_id == user_a_id),
            )
        )
    )
    return result.scalar_one_or_none() is not None


async def is_following(
    db: AsyncSession, *, follower_id: uuid.UUID, followed_id: uuid.UUID
) -> bool:
    result = await db.execute(
        select(Follow.id).where(
            Follow.follower_id == follower_id, Follow.followed_id == followed_id
        )
    )
    return result.scalar_one_or_none() is not None


async def check_profile_access(
    db: AsyncSession,
    *,
    viewer_id: uuid.UUID,
    target: User,
) -> AccessLevel:
    """Determine what level of profile access the viewer has.

    DENIED:  target is inactive/suspended, or a block exists either direction.
    LIMITED: target is private and viewer is not an accepted follower.
    FULL:    viewer == target, target is public, or viewer is an accepted follower.
    """
    if not target.is_active:
        return AccessLevel.DENIED

    if viewer_id == target.id:
        return AccessLevel.FULL

    if await is_blocked(db, user_a_id=viewer_id, user_b_id=target.id):
        return AccessLevel.DENIED

    if not target.is_private:
        return AccessLevel.FULL

    if await is_following(db, follower_id=viewer_id, followed_id=target.id):
        return AccessLevel.FULL

    return AccessLevel.LIMITED


async def get_follower_count(db: AsyncSession, *, user_id: uuid.UUID) -> int:
    from sqlalchemy import func

    result = await db.execute(select(func.count()).where(Follow.followed_id == user_id))
    return result.scalar_one()


async def get_following_count(db: AsyncSession, *, user_id: uuid.UUID) -> int:
    from sqlalchemy import func

    result = await db.execute(select(func.count()).where(Follow.follower_id == user_id))
    return result.scalar_one()
