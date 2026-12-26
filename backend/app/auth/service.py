"""Auth business logic — registration, login, token management."""

import uuid
from datetime import UTC, datetime, timedelta

from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from auth.email import get_email_adapter
from auth.security import (
    create_access_token,
    create_refresh_token,
    generate_verification_token,
    hash_password,
    hash_token,
    verify_password,
)
from config import settings
from errors import ApiError
from models import EmailVerificationToken, PasswordResetToken, Profile, Session, User


def _ensure_utc(dt: datetime) -> datetime:
    """Attach UTC tzinfo to a naive datetime (from SQLite); pass aware ones through."""
    if dt.tzinfo is None:
        return dt.replace(tzinfo=UTC)
    return dt


async def register_user(
    db: AsyncSession,
    *,
    email: str,
    password: str,
    display_name: str,
    username: str,
    is_adult_attested: bool,
) -> User:
    existing = await db.execute(select(User).where(User.email == email))
    if existing.scalar_one_or_none() is not None:
        raise ApiError(
            status_code=409,
            code="EMAIL_TAKEN",
            message="An account with this email already exists",
        )

    username_norm = username.strip().lower()
    existing_username = await db.execute(
        select(User).where(User.username_normalized == username_norm)
    )
    if existing_username.scalar_one_or_none() is not None:
        raise ApiError(
            status_code=409,
            code="USERNAME_TAKEN",
            message="This username is already taken",
        )

    user = User(
        email=email,
        password_hash=hash_password(password),
        display_name=display_name,
        username=username_norm,
        username_normalized=username_norm,
        is_adult_attested=is_adult_attested,
    )
    db.add(user)
    await db.flush()

    profile = Profile(user_id=user.id)
    db.add(profile)
    await db.flush()

    raw_token = generate_verification_token()
    verification = EmailVerificationToken(
        user_id=user.id,
        token_hash=hash_token(raw_token),
        expires_at=datetime.now(UTC)
        + timedelta(hours=settings.email_verification_expire_hours),
    )
    db.add(verification)
    await db.flush()

    adapter = get_email_adapter()
    await adapter.send_verification_email(email, raw_token)

    return user


async def verify_email(db: AsyncSession, *, token: str) -> User:
    token_hash = hash_token(token)
    result = await db.execute(
        select(EmailVerificationToken).where(
            EmailVerificationToken.token_hash == token_hash,
            EmailVerificationToken.is_used.is_(False),
        )
    )
    verification = result.scalar_one_or_none()

    if verification is None:
        raise ApiError(
            status_code=400,
            code="INVALID_TOKEN",
            message="Invalid or already used verification token",
        )

    if _ensure_utc(verification.expires_at) < datetime.now(UTC):
        raise ApiError(
            status_code=400,
            code="TOKEN_EXPIRED",
            message="Verification token has expired",
        )

    verification.is_used = True
    await db.execute(
        update(User)
        .where(User.id == verification.user_id)
        .values(is_email_verified=True)
    )
    await db.flush()

    user_result = await db.execute(select(User).where(User.id == verification.user_id))
    return user_result.scalar_one()


async def login_user(
    db: AsyncSession, *, email: str, password: str
) -> tuple[User, str, str]:
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()

    if user is None or not verify_password(password, user.password_hash):
        raise ApiError(
            status_code=401,
            code="INVALID_CREDENTIALS",
            message="Invalid email or password",
        )

    if not user.is_active:
        raise ApiError(
            status_code=403,
            code="ACCOUNT_DEACTIVATED",
            message="This account has been deactivated",
        )

    raw_refresh = create_refresh_token()
    session = Session(
        user_id=user.id,
        refresh_token_hash=hash_token(raw_refresh),
        expires_at=datetime.now(UTC)
        + timedelta(days=settings.refresh_token_expire_days),
    )
    db.add(session)
    await db.flush()

    access_token = create_access_token(user.id, session.id)
    return user, access_token, raw_refresh


async def refresh_session(db: AsyncSession, *, refresh_token: str) -> tuple[str, str]:
    """Rotate a refresh token atomically.

    Uses SELECT ... WITH FOR UPDATE on PostgreSQL to prevent concurrent
    requests from creating multiple sessions from the same token.  On
    SQLite (tests), locking is implicit due to its serialised writes.
    """
    token_hash = hash_token(refresh_token)

    stmt = select(Session).where(
        Session.refresh_token_hash == token_hash,
        Session.is_revoked.is_(False),
    )

    # PostgreSQL: row-level lock prevents a concurrent refresh from
    # reading is_revoked=False while this transaction is in progress.
    # SQLite: with_for_update() is ignored (single-writer), which is safe.
    stmt = stmt.with_for_update()

    result = await db.execute(stmt)
    session = result.scalar_one_or_none()

    if session is None:
        raise ApiError(
            status_code=401,
            code="INVALID_REFRESH_TOKEN",
            message="Invalid or revoked refresh token",
        )

    if _ensure_utc(session.expires_at) < datetime.now(UTC):
        session.is_revoked = True
        await db.flush()
        raise ApiError(
            status_code=401,
            code="REFRESH_TOKEN_EXPIRED",
            message="Refresh token has expired",
        )

    session.is_revoked = True

    new_raw_refresh = create_refresh_token()
    new_session = Session(
        user_id=session.user_id,
        refresh_token_hash=hash_token(new_raw_refresh),
        expires_at=datetime.now(UTC)
        + timedelta(days=settings.refresh_token_expire_days),
    )
    db.add(new_session)
    await db.flush()

    access_token = create_access_token(session.user_id, new_session.id)
    return access_token, new_raw_refresh


async def logout_session(db: AsyncSession, *, session_id: uuid.UUID) -> None:
    await db.execute(
        update(Session).where(Session.id == session_id).values(is_revoked=True)
    )
    await db.flush()


async def request_password_reset(db: AsyncSession, *, email: str) -> None:
    """Always returns success to avoid revealing whether email is registered."""
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()

    if user is None:
        return

    raw_token = generate_verification_token()
    reset = PasswordResetToken(
        user_id=user.id,
        token_hash=hash_token(raw_token),
        expires_at=datetime.now(UTC)
        + timedelta(hours=settings.password_reset_expire_hours),
    )
    db.add(reset)
    await db.flush()

    adapter = get_email_adapter()
    await adapter.send_password_reset_email(email, raw_token)


async def complete_password_reset(
    db: AsyncSession, *, token: str, new_password: str
) -> None:
    token_hash = hash_token(token)
    result = await db.execute(
        select(PasswordResetToken).where(
            PasswordResetToken.token_hash == token_hash,
            PasswordResetToken.is_used.is_(False),
        )
    )
    reset = result.scalar_one_or_none()

    if reset is None:
        raise ApiError(
            status_code=400,
            code="INVALID_TOKEN",
            message="Invalid or already used reset token",
        )

    if _ensure_utc(reset.expires_at) < datetime.now(UTC):
        raise ApiError(
            status_code=400,
            code="TOKEN_EXPIRED",
            message="Password reset token has expired",
        )

    reset.is_used = True
    await db.execute(
        update(User)
        .where(User.id == reset.user_id)
        .values(password_hash=hash_password(new_password))
    )

    await db.execute(
        update(Session)
        .where(Session.user_id == reset.user_id, Session.is_revoked.is_(False))
        .values(is_revoked=True)
    )
    await db.flush()


async def resend_verification_email(db: AsyncSession, *, user_id: uuid.UUID) -> None:
    user_result = await db.execute(select(User).where(User.id == user_id))
    user = user_result.scalar_one_or_none()
    if user is None or user.is_email_verified:
        return

    raw_token = generate_verification_token()
    verification = EmailVerificationToken(
        user_id=user.id,
        token_hash=hash_token(raw_token),
        expires_at=datetime.now(UTC)
        + timedelta(hours=settings.email_verification_expire_hours),
    )
    db.add(verification)
    await db.flush()

    adapter = get_email_adapter()
    await adapter.send_verification_email(user.email, raw_token)
