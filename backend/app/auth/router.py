"""Auth API endpoints."""

import uuid
from collections import defaultdict
from datetime import UTC, datetime

from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from auth.dependencies import get_current_user
from auth.schemas import (
    LoginRequest,
    MessageResponse,
    PasswordResetCompleteSchema,
    PasswordResetRequestSchema,
    RefreshRequest,
    RegisterRequest,
    TokenResponse,
    UserResponse,
)
from auth.security import decode_access_token
from auth.service import (
    complete_password_reset,
    login_user,
    logout_session,
    refresh_session,
    register_user,
    request_password_reset,
    resend_verification_email,
    verify_email,
)
from config import settings
from database import get_db
from errors import ApiError
from models import User

router = APIRouter(prefix="/auth", tags=["auth"])

_rate_limit_store: dict[str, list[float]] = defaultdict(list)
RATE_LIMIT_WINDOW = 300  # 5 minutes
RATE_LIMIT_MAX = 10


def _check_rate_limit(key: str) -> None:
    now = datetime.now(UTC).timestamp()
    window_start = now - RATE_LIMIT_WINDOW
    _rate_limit_store[key] = [ts for ts in _rate_limit_store[key] if ts > window_start]
    if len(_rate_limit_store[key]) >= RATE_LIMIT_MAX:
        raise ApiError(
            status_code=429,
            code="RATE_LIMITED",
            message="Too many requests. Please try again later.",
        )
    _rate_limit_store[key].append(now)


def _client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@router.post("/register", response_model=UserResponse, status_code=201)
async def register(
    body: RegisterRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> User:
    _check_rate_limit(f"register:{_client_ip(request)}")
    user = await register_user(
        db,
        email=body.email,
        password=body.password,
        display_name=body.display_name,
        username=body.username,
        is_adult_attested=body.is_adult_attested,
    )
    return user


@router.post("/login", response_model=TokenResponse)
async def login(
    body: LoginRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> TokenResponse:
    _check_rate_limit(f"login:{_client_ip(request)}")
    _user, access_token, refresh_token = await login_user(
        db, email=body.email, password=body.password
    )
    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        expires_in=settings.access_token_expire_minutes * 60,
    )


@router.post("/refresh", response_model=TokenResponse)
async def refresh(
    body: RefreshRequest,
    db: AsyncSession = Depends(get_db),
) -> TokenResponse:
    access_token, refresh_token = await refresh_session(
        db, refresh_token=body.refresh_token
    )
    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        expires_in=settings.access_token_expire_minutes * 60,
    )


@router.post("/logout", response_model=MessageResponse)
async def logout(
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    authorization = request.headers.get("authorization", "")
    if not authorization.startswith("Bearer "):
        raise ApiError(
            status_code=401, code="UNAUTHORIZED", message="Not authenticated"
        )

    payload = decode_access_token(authorization[7:])
    if payload and "sid" in payload:
        await logout_session(db, session_id=uuid.UUID(payload["sid"]))

    return MessageResponse(message="Logged out successfully")


@router.get("/verify-email", response_model=MessageResponse)
async def verify_email_endpoint(
    token: str,
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    await verify_email(db, token=token)
    return MessageResponse(message="Email verified successfully")


@router.post("/resend-verification", response_model=MessageResponse)
async def resend_verification(
    request: Request,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    _check_rate_limit(f"resend:{current_user.email}")
    await resend_verification_email(db, user_id=current_user.id)
    return MessageResponse(message="Verification email sent")


@router.post("/request-password-reset", response_model=MessageResponse)
async def request_reset(
    body: PasswordResetRequestSchema,
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    _check_rate_limit(f"reset:{_client_ip(request)}")
    await request_password_reset(db, email=body.email)
    return MessageResponse(
        message="If an account with that email exists, a reset link has been sent"
    )


@router.post("/reset-password", response_model=MessageResponse)
async def reset_password(
    body: PasswordResetCompleteSchema,
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    await complete_password_reset(db, token=body.token, new_password=body.new_password)
    return MessageResponse(message="Password reset successfully")


@router.get("/me", response_model=UserResponse)
async def get_me(
    current_user: User = Depends(get_current_user),
) -> User:
    return current_user
