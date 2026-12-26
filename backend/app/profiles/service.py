"""Profile business logic — creation, updates, username management.

Username is stored on User (the single source of truth) and read from
there in every profile response.  Profile holds only supplementary
owner-editable data: bio, avatar_url, completion state.
"""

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
    a profile seeded on first access.  New registrations create the
    profile transactionally in auth.service.register_user.
    """
    profile = await get_profile_by_user_id(db, user_id=user.id)
    if profile is not None:
        return profile

    profile = Profile(user_id=user.id)
    db.add(profile)
    await db.flush()
    logger.info("Auto-created profile for user %s", user.id)
    return profile


async def is_username_available(
    db: AsyncSession, *, username: str, exclude_user_id: uuid.UUID | None = None
) -> bool:
    """Check against User.username_normalized (the single source of truth)."""
    normalized = normalize_username(username)
    stmt = select(func.count()).where(User.username_normalized == normalized)
    if exclude_user_id is not None:
        stmt = stmt.where(User.id != exclude_user_id)
    result = await db.execute(stmt)
    return result.scalar_one() == 0


async def update_username(db: AsyncSession, *, user: User, new_username: str) -> None:
    """Update User.username — the single source of truth."""
    normalized = normalize_username(new_username)
    if normalized == user.username_normalized:
        return

    if not await is_username_available(
        db, username=new_username, exclude_user_id=user.id
    ):
        raise ApiError(
            status_code=409,
            code="USERNAME_TAKEN",
            message="This username is already taken",
        )

    user.username = normalized
    user.username_normalized = normalized
    await db.flush()
    logger.info("Username updated for user %s", user.id)


async def update_profile(
    db: AsyncSession,
    *,
    user: User,
    profile: Profile,
    display_name: str | None = None,
    username: str | None = None,
    bio: str | None = ...,  # type: ignore[assignment]
    avatar_url: str | None = ...,  # type: ignore[assignment]
) -> Profile:
    changed = False

    if display_name is not None and display_name != user.display_name:
        user.display_name = display_name
        changed = True

    if username is not None:
        await update_username(db, user=user, new_username=username)
        changed = True

    if bio is not ... and bio != profile.bio:
        profile.bio = bio
        changed = True

    if avatar_url is not ... and avatar_url != profile.avatar_url:
        profile.avatar_url = avatar_url
        changed = True

    if changed:
        profile.edit_count += 1
        profile.updated_at = datetime.now(UTC)
        logger.info(
            "Profile %s updated (edit #%d)",
            profile.id,
            profile.edit_count,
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

    user.display_name = display_name
    await update_username(db, user=user, new_username=username)

    now = datetime.now(UTC)
    profile.bio = bio
    profile.profile_completed_at = now
    profile.updated_at = now
    profile.edit_count += 1

    await db.flush()
    logger.info("Profile %s completed for user %s", profile.id, user.id)
    return profile
