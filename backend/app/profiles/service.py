"""Profile business logic — creation, updates, username management."""

import logging
import uuid
from datetime import UTC, datetime

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from errors import ApiError
from models import Profile, User
from profiles.schemas import normalize_username

logger = logging.getLogger("kin.profiles")


async def get_profile_by_user_id(
    db: AsyncSession, *, user_id: uuid.UUID
) -> Profile | None:
    result = await db.execute(select(Profile).where(Profile.user_id == user_id))
    return result.scalar_one_or_none()


async def ensure_profile(db: AsyncSession, *, user: User) -> Profile:
    """Return or lazily create a profile for the given user.

    Existing users who registered before the profiles table was added get
    a profile seeded from their User record on first access.
    """
    profile = await get_profile_by_user_id(db, user_id=user.id)
    if profile is not None:
        return profile

    profile = Profile(
        user_id=user.id,
        display_name=user.display_name,
        username=user.username,
        username_normalized=normalize_username(user.username),
    )
    db.add(profile)
    await db.flush()
    logger.info("Auto-created profile for user %s", user.id)
    return profile


async def is_username_available(
    db: AsyncSession, *, username: str, exclude_user_id: uuid.UUID | None = None
) -> bool:
    normalized = normalize_username(username)
    stmt = select(func.count()).where(Profile.username_normalized == normalized)
    if exclude_user_id is not None:
        stmt = stmt.where(Profile.user_id != exclude_user_id)
    result = await db.execute(stmt)
    return result.scalar_one() == 0


async def update_profile(
    db: AsyncSession,
    *,
    profile: Profile,
    display_name: str | None = None,
    username: str | None = None,
    bio: str | None = ...,  # type: ignore[assignment]
) -> Profile:
    changed = False

    if display_name is not None and display_name != profile.display_name:
        profile.display_name = display_name
        changed = True

    if username is not None and username != profile.username:
        normalized = normalize_username(username)
        if not await is_username_available(
            db, username=username, exclude_user_id=profile.user_id
        ):
            raise ApiError(
                status_code=409,
                code="USERNAME_TAKEN",
                message="This username is already taken",
            )
        profile.username = username
        profile.username_normalized = normalized
        changed = True

    if bio is not ... and bio != profile.bio:
        profile.bio = bio
        changed = True

    if changed:
        profile.edit_count += 1
        profile.updated_at = datetime.now(UTC)
        logger.info(
            "Profile %s updated (edit #%d, fields: %s)",
            profile.id,
            profile.edit_count,
            "display_name, username, bio",
        )

    await db.flush()
    return profile


async def complete_profile(
    db: AsyncSession,
    *,
    user: User,
    display_name: str,
    username: str,
    bio: str | None = None,
) -> Profile:
    profile = await ensure_profile(db, user=user)

    if profile.profile_completed_at is not None:
        raise ApiError(
            status_code=409,
            code="PROFILE_ALREADY_COMPLETE",
            message="Profile has already been completed",
        )

    normalized = normalize_username(username)
    if not await is_username_available(
        db, username=username, exclude_user_id=profile.user_id
    ):
        raise ApiError(
            status_code=409,
            code="USERNAME_TAKEN",
            message="This username is already taken",
        )

    now = datetime.now(UTC)
    profile.display_name = display_name
    profile.username = username
    profile.username_normalized = normalized
    profile.bio = bio
    profile.profile_completed_at = now
    profile.updated_at = now
    profile.edit_count += 1

    await db.flush()
    logger.info("Profile %s completed for user %s", profile.id, user.id)
    return profile
