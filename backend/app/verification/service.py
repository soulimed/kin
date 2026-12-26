"""Identity verification business logic — backend is source of truth."""

from __future__ import annotations

import uuid
from datetime import UTC, datetime

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from config import settings
from errors import ApiError
from models import IdentityVerification


def _ensure_utc(dt: datetime | None) -> datetime | None:
    if dt is None:
        return None
    if dt.tzinfo is None:
        return dt.replace(tzinfo=UTC)
    return dt


async def get_or_none(
    db: AsyncSession, user_id: uuid.UUID
) -> IdentityVerification | None:
    result = await db.execute(
        select(IdentityVerification).where(IdentityVerification.user_id == user_id)
    )
    return result.scalar_one_or_none()


def resolve_status(record: IdentityVerification | None) -> str:
    """Map persisted row (+ provider flags) to public status.

    Provider disabled → unavailable (never claim verified).
    Missing row → missing.
    Approved past expires_at → expired.
    Otherwise return stored status.
    """
    if not settings.identity_verification_provider_enabled:
        return "unavailable"

    if record is None:
        return "missing"

    if record.status == "approved":
        expires = _ensure_utc(record.expires_at)
        if expires is not None and expires < datetime.now(UTC):
            return "expired"
        return "approved"

    return record.status


def is_verified(record: IdentityVerification | None) -> bool:
    return resolve_status(record) == "approved"


async def get_status_payload(db: AsyncSession, user_id: uuid.UUID) -> dict:
    record = await get_or_none(db, user_id)
    status = resolve_status(record)
    verified = status == "approved"
    provider_available = settings.identity_verification_provider_enabled
    biometric_available = (
        settings.biometric_provider_enabled
        and settings.identity_verification_provider_enabled
    )

    messages = {
        "unavailable": (
            "Identity verification is unavailable — no approved provider is configured."
        ),
        "missing": "Identity verification has not been started.",
        "pending": "Identity verification is pending provider review.",
        "approved": "Identity verification approved.",
        "rejected": "Identity verification was rejected.",
        "expired": "Identity verification has expired.",
    }

    return {
        "status": status,
        "provider_available": provider_available,
        "biometric_available": biometric_available,
        "required_for_posts": settings.identity_verification_required_for_posts,
        "is_verified": verified,
        "expires_at": _ensure_utc(record.expires_at) if record else None,
        "message": messages.get(status, messages["unavailable"]),
    }


async def require_verified_for_post(db: AsyncSession, user_id: uuid.UUID) -> None:
    """Fail closed: refuse post create unless verification is approved."""
    if not settings.identity_verification_required_for_posts:
        return

    record = await get_or_none(db, user_id)
    status = resolve_status(record)

    if status == "approved":
        return

    code_map = {
        "unavailable": "VERIFICATION_UNAVAILABLE",
        "missing": "VERIFICATION_REQUIRED",
        "pending": "VERIFICATION_PENDING",
        "rejected": "VERIFICATION_REJECTED",
        "expired": "VERIFICATION_EXPIRED",
    }
    raise ApiError(
        status_code=403,
        code=code_map.get(status, "VERIFICATION_REQUIRED"),
        message=(
            f"Post create requires approved identity verification "
            f"(current status: {status})."
        ),
        details={"status": status},
    )


async def start_verification(db: AsyncSession, user_id: uuid.UUID) -> dict:
    if not settings.identity_verification_provider_enabled:
        raise ApiError(
            status_code=503,
            code="VERIFICATION_UNAVAILABLE",
            message=(
                "Identity verification provider is not configured. "
                "Cannot start verification."
            ),
        )

    record = await get_or_none(db, user_id)
    if record is None:
        record = IdentityVerification(
            user_id=user_id, status="pending", provider="configured"
        )
        db.add(record)
    elif record.status in ("rejected", "expired"):
        record.status = "pending"
        record.expires_at = None
        record.provider_reference = None
        record.updated_at = datetime.now(UTC)
    elif record.status == "approved" and is_verified(record):
        raise ApiError(
            status_code=409,
            code="ALREADY_VERIFIED",
            message="Identity verification is already approved",
        )
    else:
        # pending — idempotent
        pass

    await db.flush()
    return await get_status_payload(db, user_id)


async def attempt_biometric(db: AsyncSession, user_id: uuid.UUID) -> dict:
    """Biometrics require a separate approved provider. Never claim success without one."""
    _ = await get_or_none(db, user_id)  # ensure user context exists; no side effects

    if not settings.biometric_provider_enabled:
        return {
            "success": False,
            "status": "unavailable",
            "message": (
                "Biometric / liveness provider is not configured. Scan cannot succeed."
            ),
        }

    if not settings.identity_verification_provider_enabled:
        return {
            "success": False,
            "status": "unavailable",
            "message": "Identity verification provider is not configured.",
        }

    # Provider flag on does not auto-approve — still needs provider confirmation path.
    return {
        "success": False,
        "status": "pending",
        "message": (
            "Biometric provider is configured but confirmation webhook/result "
            "has not been received. No match claimed."
        ),
    }
