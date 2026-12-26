"""Relationship business logic — follow, request, block, privacy."""

import logging
import uuid
from datetime import UTC, datetime

from sqlalchemy import and_, delete, func, or_, select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from errors import ApiError
from models import Block, Follow, FollowRequest, User

logger = logging.getLogger("kin.relationships")


async def follow_user(db: AsyncSession, *, actor: User, target: User) -> str:
    """Follow a user (instant for public) or create a follow request (for private).

    Returns "following" or "requested".
    """
    if actor.id == target.id:
        raise ApiError(
            status_code=400, code="SELF_FOLLOW", message="You cannot follow yourself"
        )

    if not target.is_active:
        raise ApiError(status_code=404, code="NOT_FOUND", message="User not found")

    blocked = await db.execute(
        select(Block.id).where(
            or_(
                and_(Block.blocker_id == actor.id, Block.blocked_id == target.id),
                and_(Block.blocker_id == target.id, Block.blocked_id == actor.id),
            )
        )
    )
    if blocked.scalar_one_or_none() is not None:
        raise ApiError(status_code=404, code="NOT_FOUND", message="User not found")

    existing_follow = await db.execute(
        select(Follow.id).where(
            Follow.follower_id == actor.id, Follow.followed_id == target.id
        )
    )
    if existing_follow.scalar_one_or_none() is not None:
        raise ApiError(
            status_code=409,
            code="ALREADY_FOLLOWING",
            message="You are already following this user",
        )

    if target.is_private:
        existing_request = await db.execute(
            select(FollowRequest.id).where(
                FollowRequest.requester_id == actor.id,
                FollowRequest.target_id == target.id,
                FollowRequest.status == "pending",
            )
        )
        if existing_request.scalar_one_or_none() is not None:
            raise ApiError(
                status_code=409,
                code="REQUEST_PENDING",
                message="You already have a pending follow request",
            )

        req = FollowRequest(
            requester_id=actor.id, target_id=target.id, status="pending"
        )
        db.add(req)
        try:
            await db.flush()
        except IntegrityError as exc:
            # Concurrent duplicate pending request — partial unique index.
            raise ApiError(
                status_code=409,
                code="REQUEST_PENDING",
                message="You already have a pending follow request",
            ) from exc
        logger.info("Follow request created: %s -> %s", actor.id, target.id)
        return "requested"

    follow = Follow(follower_id=actor.id, followed_id=target.id)
    db.add(follow)
    await db.flush()
    logger.info("Follow created: %s -> %s", actor.id, target.id)
    return "following"


async def unfollow_user(db: AsyncSession, *, actor: User, target_id: uuid.UUID) -> None:
    result = await db.execute(
        select(Follow).where(
            Follow.follower_id == actor.id, Follow.followed_id == target_id
        )
    )
    follow = result.scalar_one_or_none()
    if follow is None:
        raise ApiError(
            status_code=404,
            code="NOT_FOLLOWING",
            message="You are not following this user",
        )

    await db.delete(follow)
    await db.flush()
    logger.info("Unfollowed: %s -> %s", actor.id, target_id)


async def remove_follower(
    db: AsyncSession, *, owner: User, follower_id: uuid.UUID
) -> None:
    result = await db.execute(
        select(Follow).where(
            Follow.follower_id == follower_id, Follow.followed_id == owner.id
        )
    )
    follow = result.scalar_one_or_none()
    if follow is None:
        raise ApiError(
            status_code=404,
            code="NOT_A_FOLLOWER",
            message="This user is not following you",
        )

    await db.delete(follow)
    await db.flush()
    logger.info("Removed follower: %s removed %s", owner.id, follower_id)


async def accept_follow_request(
    db: AsyncSession, *, owner: User, request_id: uuid.UUID
) -> None:
    result = await db.execute(
        select(FollowRequest).where(
            FollowRequest.id == request_id,
            FollowRequest.target_id == owner.id,
            FollowRequest.status == "pending",
        )
    )
    req = result.scalar_one_or_none()
    if req is None:
        raise ApiError(
            status_code=404,
            code="REQUEST_NOT_FOUND",
            message="Follow request not found",
        )

    req.status = "accepted"
    req.resolved_at = datetime.now(UTC)

    follow = Follow(follower_id=req.requester_id, followed_id=owner.id)
    db.add(follow)
    await db.flush()
    logger.info(
        "Accepted follow request %s: %s -> %s", request_id, req.requester_id, owner.id
    )


async def deny_follow_request(
    db: AsyncSession, *, owner: User, request_id: uuid.UUID
) -> None:
    result = await db.execute(
        select(FollowRequest).where(
            FollowRequest.id == request_id,
            FollowRequest.target_id == owner.id,
            FollowRequest.status == "pending",
        )
    )
    req = result.scalar_one_or_none()
    if req is None:
        raise ApiError(
            status_code=404,
            code="REQUEST_NOT_FOUND",
            message="Follow request not found",
        )

    req.status = "denied"
    req.resolved_at = datetime.now(UTC)
    await db.flush()
    logger.info("Denied follow request %s", request_id)


async def withdraw_follow_request(
    db: AsyncSession, *, actor: User, request_id: uuid.UUID
) -> None:
    result = await db.execute(
        select(FollowRequest).where(
            FollowRequest.id == request_id,
            FollowRequest.requester_id == actor.id,
            FollowRequest.status == "pending",
        )
    )
    req = result.scalar_one_or_none()
    if req is None:
        raise ApiError(
            status_code=404,
            code="REQUEST_NOT_FOUND",
            message="Follow request not found",
        )

    req.status = "withdrawn"
    req.resolved_at = datetime.now(UTC)
    await db.flush()
    logger.info("Withdrew follow request %s", request_id)


async def block_user(db: AsyncSession, *, actor: User, target_id: uuid.UUID) -> None:
    if actor.id == target_id:
        raise ApiError(
            status_code=400, code="SELF_BLOCK", message="You cannot block yourself"
        )

    target_result = await db.execute(select(User).where(User.id == target_id))
    target = target_result.scalar_one_or_none()
    if target is None:
        raise ApiError(status_code=404, code="NOT_FOUND", message="User not found")

    existing = await db.execute(
        select(Block.id).where(
            Block.blocker_id == actor.id, Block.blocked_id == target_id
        )
    )
    if existing.scalar_one_or_none() is not None:
        raise ApiError(
            status_code=409, code="ALREADY_BLOCKED", message="User is already blocked"
        )

    block = Block(blocker_id=actor.id, blocked_id=target_id)
    db.add(block)

    await db.execute(
        delete(Follow).where(
            or_(
                and_(Follow.follower_id == actor.id, Follow.followed_id == target_id),
                and_(Follow.follower_id == target_id, Follow.followed_id == actor.id),
            )
        )
    )

    now = datetime.now(UTC)
    await db.execute(
        update(FollowRequest)
        .where(
            or_(
                and_(
                    FollowRequest.requester_id == actor.id,
                    FollowRequest.target_id == target_id,
                ),
                and_(
                    FollowRequest.requester_id == target_id,
                    FollowRequest.target_id == actor.id,
                ),
            ),
            FollowRequest.status == "pending",
        )
        .values(status="cancelled_by_block", resolved_at=now)
    )

    await db.flush()
    logger.info("Blocked: %s blocked %s", actor.id, target_id)


async def unblock_user(db: AsyncSession, *, actor: User, target_id: uuid.UUID) -> None:
    result = await db.execute(
        select(Block).where(Block.blocker_id == actor.id, Block.blocked_id == target_id)
    )
    block = result.scalar_one_or_none()
    if block is None:
        raise ApiError(
            status_code=404, code="NOT_BLOCKED", message="User is not blocked"
        )

    await db.delete(block)
    await db.flush()
    logger.info("Unblocked: %s unblocked %s", actor.id, target_id)


async def toggle_privacy(db: AsyncSession, *, user: User, is_private: bool) -> None:
    if user.is_private == is_private:
        return

    old_state = user.is_private
    user.is_private = is_private

    if old_state and not is_private:
        now = datetime.now(UTC)
        pending = await db.execute(
            select(FollowRequest).where(
                FollowRequest.target_id == user.id,
                FollowRequest.status == "pending",
            )
        )
        for req in pending.scalars().all():
            req.status = "accepted"
            req.resolved_at = now
            follow = Follow(follower_id=req.requester_id, followed_id=user.id)
            db.add(follow)

    await db.flush()
    logger.info("Privacy toggled for %s: %s -> %s", user.id, old_state, is_private)


async def get_incoming_requests(
    db: AsyncSession, *, user_id: uuid.UUID
) -> list[FollowRequest]:
    result = await db.execute(
        select(FollowRequest)
        .where(FollowRequest.target_id == user_id, FollowRequest.status == "pending")
        .order_by(FollowRequest.created_at.desc())
    )
    return list(result.scalars().all())


async def get_outgoing_requests(
    db: AsyncSession, *, user_id: uuid.UUID
) -> list[FollowRequest]:
    result = await db.execute(
        select(FollowRequest)
        .where(FollowRequest.requester_id == user_id, FollowRequest.status == "pending")
        .order_by(FollowRequest.created_at.desc())
    )
    return list(result.scalars().all())


async def get_followers(db: AsyncSession, *, user_id: uuid.UUID) -> list[tuple]:
    result = await db.execute(
        select(User, Follow.created_at)
        .join(Follow, Follow.follower_id == User.id)
        .where(Follow.followed_id == user_id)
        .order_by(Follow.created_at.desc())
    )
    return list(result.all())


async def get_following(db: AsyncSession, *, user_id: uuid.UUID) -> list[tuple]:
    result = await db.execute(
        select(User, Follow.created_at)
        .join(Follow, Follow.followed_id == User.id)
        .where(Follow.follower_id == user_id)
        .order_by(Follow.created_at.desc())
    )
    return list(result.all())


async def get_blocked_users(db: AsyncSession, *, user_id: uuid.UUID) -> list[tuple]:
    result = await db.execute(
        select(User, Block.created_at)
        .join(Block, Block.blocked_id == User.id)
        .where(Block.blocker_id == user_id)
        .order_by(Block.created_at.desc())
    )
    return list(result.all())


async def get_relationship_state(
    db: AsyncSession, *, viewer_id: uuid.UUID, target_id: uuid.UUID
) -> dict:
    if viewer_id == target_id:
        return {"is_own": True}

    following = await db.execute(
        select(func.count()).where(
            Follow.follower_id == viewer_id, Follow.followed_id == target_id
        )
    )
    followed_by = await db.execute(
        select(func.count()).where(
            Follow.follower_id == target_id, Follow.followed_id == viewer_id
        )
    )
    requested = await db.execute(
        select(func.count()).where(
            FollowRequest.requester_id == viewer_id,
            FollowRequest.target_id == target_id,
            FollowRequest.status == "pending",
        )
    )
    incoming = await db.execute(
        select(func.count()).where(
            FollowRequest.requester_id == target_id,
            FollowRequest.target_id == viewer_id,
            FollowRequest.status == "pending",
        )
    )
    blocked = await db.execute(
        select(func.count()).where(
            Block.blocker_id == viewer_id, Block.blocked_id == target_id
        )
    )

    return {
        "following": following.scalar_one() > 0,
        "followed_by": followed_by.scalar_one() > 0,
        "requested": requested.scalar_one() > 0,
        "incoming_request": incoming.scalar_one() > 0,
        "blocked_by_you": blocked.scalar_one() > 0,
        "is_own": False,
    }
