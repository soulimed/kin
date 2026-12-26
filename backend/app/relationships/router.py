"""Relationship API endpoints — follow, block, privacy, profile viewing."""

import uuid
from collections import OrderedDict
from datetime import UTC, datetime

from fastapi import APIRouter, Depends, Request
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from auth.dependencies import get_current_user
from database import get_db
from errors import ApiError
from models import User
from profiles.service import ensure_profile
from relationships.authorization import (
    AccessLevel,
    check_profile_access,
    get_follower_count,
    get_following_count,
)
from relationships.schemas import (
    BlockedUserEntry,
    FollowerEntry,
    FollowRequestResponse,
    FollowResponse,
    LimitedProfileResponse,
    PrivacySettingsResponse,
    PrivacyUpdateRequest,
    PublicProfileResponse,
    RelationshipState,
    UserSummary,
)
from relationships.service import (
    accept_follow_request,
    block_user,
    deny_follow_request,
    follow_user,
    get_blocked_users,
    get_followers,
    get_following,
    get_incoming_requests,
    get_outgoing_requests,
    get_relationship_state,
    remove_follower,
    toggle_privacy,
    unblock_user,
    unfollow_user,
    withdraw_follow_request,
)

router = APIRouter(prefix="/relationships", tags=["relationships"])

_MAX_RATE_LIMIT_KEYS = 10_000
_rate_limit_store: OrderedDict[str, list[float]] = OrderedDict()
RATE_LIMIT_WINDOW = 3600


def _check_rate_limit(
    key: str, *, max_requests: int, window: int = RATE_LIMIT_WINDOW
) -> None:
    now = datetime.now(UTC).timestamp()
    window_start = now - window

    timestamps = _rate_limit_store.get(key, [])
    timestamps = [ts for ts in timestamps if ts > window_start]

    if len(timestamps) >= max_requests:
        _rate_limit_store[key] = timestamps
        raise ApiError(
            status_code=429,
            code="RATE_LIMITED",
            message="Too many requests. Please try again later.",
        )

    timestamps.append(now)
    _rate_limit_store[key] = timestamps
    _rate_limit_store.move_to_end(key)

    while len(_rate_limit_store) > _MAX_RATE_LIMIT_KEYS:
        _rate_limit_store.popitem(last=False)


async def _resolve_target(db: AsyncSession, user_id: uuid.UUID) -> User:
    result = await db.execute(select(User).where(User.id == user_id))
    target = result.scalar_one_or_none()
    if target is None or not target.is_active:
        raise ApiError(status_code=404, code="NOT_FOUND", message="User not found")
    return target


def _user_summary(user: User) -> UserSummary:
    return UserSummary(
        id=user.id,
        display_name=user.display_name,
        username=user.username,
        avatar_url=None,
        is_private=user.is_private,
    )


@router.get("/users/{user_id}/profile")
async def get_user_profile(
    user_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> PublicProfileResponse | LimitedProfileResponse:
    target = await _resolve_target(db, user_id)

    access = await check_profile_access(db, viewer_id=current_user.id, target=target)
    if access == AccessLevel.DENIED:
        raise ApiError(status_code=404, code="NOT_FOUND", message="User not found")

    rel = await get_relationship_state(
        db, viewer_id=current_user.id, target_id=target.id
    )
    relationship = RelationshipState(**rel)
    fc = await get_follower_count(db, user_id=target.id)
    fic = await get_following_count(db, user_id=target.id)

    if access == AccessLevel.LIMITED:
        return LimitedProfileResponse(
            id=target.id,
            display_name=target.display_name,
            username=target.username,
            avatar_url=None,
            is_private=target.is_private,
            follower_count=fc,
            following_count=fic,
            relationship=relationship,
        )

    profile = await ensure_profile(db, user=target)
    return PublicProfileResponse(
        id=target.id,
        display_name=target.display_name,
        username=target.username,
        bio=profile.bio,
        avatar_url=profile.avatar_url,
        is_private=target.is_private,
        follower_count=fc,
        following_count=fic,
        relationship=relationship,
        is_complete=profile.profile_completed_at is not None,
        profile_completed_at=profile.profile_completed_at,
        created_at=target.created_at,
    )


@router.post("/users/{user_id}/follow", response_model=FollowResponse, status_code=201)
async def follow(
    user_id: uuid.UUID,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> FollowResponse:
    _check_rate_limit(f"follow:{current_user.id}", max_requests=100)
    target = await _resolve_target(db, user_id)
    status = await follow_user(db, actor=current_user, target=target)
    return FollowResponse(status=status, target_id=target.id)


@router.delete("/users/{user_id}/follow", status_code=204)
async def unfollow(
    user_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    _check_rate_limit(f"unfollow:{current_user.id}", max_requests=100)
    await unfollow_user(db, actor=current_user, target_id=user_id)


@router.get("/users/{user_id}/followers", response_model=list[FollowerEntry])
async def list_followers(
    user_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> list[FollowerEntry]:
    target = await _resolve_target(db, user_id)
    access = await check_profile_access(db, viewer_id=current_user.id, target=target)
    if access == AccessLevel.DENIED:
        raise ApiError(status_code=404, code="NOT_FOUND", message="User not found")
    if access == AccessLevel.LIMITED:
        raise ApiError(
            status_code=403, code="PRIVATE_ACCOUNT", message="This account is private"
        )

    followers = await get_followers(db, user_id=target.id)
    return [FollowerEntry(user=_user_summary(u), followed_at=ts) for u, ts in followers]


@router.get("/users/{user_id}/following", response_model=list[FollowerEntry])
async def list_following(
    user_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> list[FollowerEntry]:
    target = await _resolve_target(db, user_id)
    access = await check_profile_access(db, viewer_id=current_user.id, target=target)
    if access == AccessLevel.DENIED:
        raise ApiError(status_code=404, code="NOT_FOUND", message="User not found")
    if access == AccessLevel.LIMITED:
        raise ApiError(
            status_code=403, code="PRIVATE_ACCOUNT", message="This account is private"
        )

    following = await get_following(db, user_id=target.id)
    return [FollowerEntry(user=_user_summary(u), followed_at=ts) for u, ts in following]


@router.delete("/users/{user_id}/followers/{follower_id}", status_code=204)
async def remove_a_follower(
    user_id: uuid.UUID,
    follower_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    if user_id != current_user.id:
        raise ApiError(
            status_code=403,
            code="FORBIDDEN",
            message="You can only remove followers from your own account",
        )
    await remove_follower(db, owner=current_user, follower_id=follower_id)


@router.get("/follow-requests/incoming", response_model=list[FollowRequestResponse])
async def list_incoming_requests(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> list[FollowRequestResponse]:
    requests = await get_incoming_requests(db, user_id=current_user.id)
    return [FollowRequestResponse.model_validate(r) for r in requests]


@router.get("/follow-requests/outgoing", response_model=list[FollowRequestResponse])
async def list_outgoing_requests(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> list[FollowRequestResponse]:
    requests = await get_outgoing_requests(db, user_id=current_user.id)
    return [FollowRequestResponse.model_validate(r) for r in requests]


@router.post("/follow-requests/{request_id}/accept", status_code=204)
async def accept_request(
    request_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    await accept_follow_request(db, owner=current_user, request_id=request_id)


@router.post("/follow-requests/{request_id}/deny", status_code=204)
async def deny_request(
    request_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    await deny_follow_request(db, owner=current_user, request_id=request_id)


@router.delete("/follow-requests/{request_id}", status_code=204)
async def withdraw_request(
    request_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    await withdraw_follow_request(db, actor=current_user, request_id=request_id)


@router.post("/users/{user_id}/block", status_code=204)
async def block(
    user_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    _check_rate_limit(f"block:{current_user.id}", max_requests=50)
    await block_user(db, actor=current_user, target_id=user_id)


@router.delete("/users/{user_id}/block", status_code=204)
async def unblock(
    user_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    _check_rate_limit(f"unblock:{current_user.id}", max_requests=50)
    await unblock_user(db, actor=current_user, target_id=user_id)


@router.get("/blocked-users", response_model=list[BlockedUserEntry])
async def list_blocked(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> list[BlockedUserEntry]:
    blocked = await get_blocked_users(db, user_id=current_user.id)
    return [BlockedUserEntry(user=_user_summary(u), blocked_at=ts) for u, ts in blocked]


@router.get("/settings/privacy", response_model=PrivacySettingsResponse)
async def get_privacy(
    current_user: User = Depends(get_current_user),
) -> PrivacySettingsResponse:
    return PrivacySettingsResponse(is_private=current_user.is_private)


@router.patch("/settings/privacy", response_model=PrivacySettingsResponse)
async def update_privacy(
    body: PrivacyUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> PrivacySettingsResponse:
    _check_rate_limit(f"privacy:{current_user.id}", max_requests=5)
    await toggle_privacy(db, user=current_user, is_private=body.is_private)
    return PrivacySettingsResponse(is_private=current_user.is_private)
