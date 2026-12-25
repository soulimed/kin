"""FastAPI dependencies for authentication."""

import uuid

from fastapi import Depends, Header
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from auth.security import decode_access_token
from database import get_db
from errors import ApiError
from models import Session, User


async def get_current_user(
    authorization: str = Header(default=""),
    db: AsyncSession = Depends(get_db),
) -> User:
    if not authorization.startswith("Bearer "):
        raise ApiError(
            status_code=401,
            code="UNAUTHORIZED",
            message="Missing or invalid authorization header",
        )

    token = authorization[7:]
    payload = decode_access_token(token)
    if payload is None:
        raise ApiError(
            status_code=401,
            code="TOKEN_INVALID",
            message="Invalid or expired access token",
        )

    session_id = uuid.UUID(payload["sid"])
    session_result = await db.execute(
        select(Session).where(
            Session.id == session_id,
            Session.is_revoked.is_(False),
        )
    )
    session = session_result.scalar_one_or_none()
    if session is None:
        raise ApiError(
            status_code=401,
            code="SESSION_REVOKED",
            message="Session has been revoked",
        )

    user_id = uuid.UUID(payload["sub"])
    user_result = await db.execute(
        select(User).where(User.id == user_id, User.is_active.is_(True))
    )
    user = user_result.scalar_one_or_none()
    if user is None:
        raise ApiError(
            status_code=401,
            code="USER_NOT_FOUND",
            message="User account not found or deactivated",
        )

    return user
