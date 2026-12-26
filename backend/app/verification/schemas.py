"""Schemas for identity verification."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class VerificationStatusResponse(BaseModel):
    status: str
    provider_available: bool
    biometric_available: bool
    required_for_posts: bool
    is_verified: bool
    expires_at: datetime | None = None
    message: str


class BiometricAttemptResponse(BaseModel):
    success: bool
    status: str
    message: str


class VerificationRecordResponse(BaseModel):
    id: UUID
    status: str
    provider: str | None
    expires_at: datetime | None
    updated_at: datetime
