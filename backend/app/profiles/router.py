"""Profile API endpoints.

All profile endpoints are owner-only until privacy decisions M8/M25/M26 are
resolved.  There is no cross-user profile lookup endpoint.  This guarantees
that profile data is not exposed to other users, regardless of the privacy
model that is chosen later.

Username is read from User (single source of truth), never from Profile.
"""

from collections import OrderedDict
from datetime import UTC, datetime

from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from auth.dependencies import get_current_user
from database import get_db
from errors import ApiError
from models import Profile, User
from profiles.schemas import (
    ProfileCompleteRequest,
    ProfileResponse,
    ProfileUpdateRequest,
    UsernameCheckResponse,
    normalize_username,
    validate_username_value,
)
from profiles.service import (
    complete_profile,
    ensure_profile,
    is_username_available,
    update_profile,
)

router = APIRouter(prefix="/profiles", tags=["profiles"])

_MAX_RATE_LIMIT_KEYS = 10_000
_rate_limit_store: OrderedDict[str, list[float]] = OrderedDict()
RATE_LIMIT_WINDOW = 300
RATE_LIMIT_MAX = 20
_LOOPBACK_PREFIXES = ("127.", "::1")


def _check_rate_limit(key: str, *, max_requests: int = RATE_LIMIT_MAX) -> None:
    now = datetime.now(UTC).timestamp()
    window_start = now - RATE_LIMIT_WINDOW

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


def _client_ip(request: Request) -> str:
    client_host = request.client.host if request.client else "unknown"
    if client_host.startswith(_LOOPBACK_PREFIXES):
        forwarded = request.headers.get("x-forwarded-for")
        if forwarded:
            return forwarded.split(",")[0].strip()
    return client_host


def _profile_to_response(user: User, profile: Profile) -> ProfileResponse:
    return ProfileResponse(
        id=profile.id,
        user_id=profile.user_id,
        display_name=user.display_name,
        username=user.username,
        bio=profile.bio,
        avatar_url=profile.avatar_url,
        profile_completed_at=profile.profile_completed_at,
        is_complete=profile.profile_completed_at is not None,
        created_at=profile.created_at,
        updated_at=profile.updated_at,
    )


@router.get("/me", response_model=ProfileResponse)
async def get_my_profile(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ProfileResponse:
    profile = await ensure_profile(db, user=current_user)
    return _profile_to_response(current_user, profile)


@router.patch("/me", response_model=ProfileResponse)
async def update_my_profile(
    body: ProfileUpdateRequest,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ProfileResponse:
    _check_rate_limit(f"profile-update:{current_user.id}", max_requests=10)
    profile = await ensure_profile(db, user=current_user)

    kwargs: dict = {}
    if body.display_name is not None:
        kwargs["display_name"] = body.display_name
    if body.username is not None:
        kwargs["username"] = body.username
    if body.bio is not None:
        kwargs["bio"] = body.bio
    elif "bio" in (body.model_fields_set or set()):
        kwargs["bio"] = None
    if body.avatar_url is not None:
        kwargs["avatar_url"] = body.avatar_url
    elif "avatar_url" in (body.model_fields_set or set()):
        kwargs["avatar_url"] = None

    profile = await update_profile(db, user=current_user, profile=profile, **kwargs)
    return _profile_to_response(current_user, profile)


@router.post("/me/complete", response_model=ProfileResponse, status_code=201)
async def complete_my_profile(
    body: ProfileCompleteRequest,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ProfileResponse:
    _check_rate_limit(f"profile-complete:{current_user.id}", max_requests=5)
    profile = await complete_profile(
        db,
        user=current_user,
        display_name=body.display_name,
        username=body.username,
        bio=body.bio,
    )
    return _profile_to_response(current_user, profile)


@router.get(
    "/check-username/{username}",
    response_model=UsernameCheckResponse,
)
async def check_username(
    username: str,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> UsernameCheckResponse:
    _check_rate_limit(f"username-check:{_client_ip(request)}", max_requests=30)
    try:
        validated = validate_username_value(username)
    except ValueError as exc:
        raise ApiError(
            status_code=400,
            code="INVALID_USERNAME",
            message=str(exc),
        ) from exc

    available = await is_username_available(
        db, username=validated, exclude_user_id=current_user.id
    )
    return UsernameCheckResponse(
        username=validated,
        available=available,
        normalized=normalize_username(validated),
    )
