"""Pydantic schemas for profile endpoints."""

import re
import uuid
from datetime import datetime
from urllib.parse import urlparse

from pydantic import BaseModel, field_validator

USERNAME_RE = re.compile(r"^[a-z0-9_]+$")
RESERVED_USERNAMES = frozenset(
    {
        "admin",
        "administrator",
        "api",
        "auth",
        "help",
        "kin",
        "login",
        "logout",
        "me",
        "moderator",
        "null",
        "profile",
        "register",
        "root",
        "settings",
        "support",
        "system",
        "undefined",
        "user",
    }
)

ALLOWED_AVATAR_SCHEMES = frozenset({"https"})
MAX_AVATAR_URL_LEN = 512


def normalize_username(raw: str) -> str:
    return raw.strip().lower().replace(" ", "_")


def validate_username_value(v: str) -> str:
    v = normalize_username(v)
    if len(v) < 3:
        raise ValueError("Username must be at least 3 characters")
    if len(v) > 30:
        raise ValueError("Username must be at most 30 characters")
    if not USERNAME_RE.match(v):
        raise ValueError(
            "Username may contain only lowercase letters, digits, and underscores"
        )
    if v in RESERVED_USERNAMES:
        raise ValueError("This username is reserved")
    return v


def validate_avatar_url_value(v: str | None) -> str | None:
    """Validate avatar_url as metadata only.

    Only HTTPS URLs are accepted.  The backend never fetches this URL;
    it is stored as a reference for the frontend.  When a controlled
    media-storage layer is added, this field will hold its key instead.
    """
    if v is None:
        return v
    v = v.strip()
    if not v:
        return None
    if len(v) > MAX_AVATAR_URL_LEN:
        raise ValueError(f"Avatar URL must be at most {MAX_AVATAR_URL_LEN} characters")
    parsed = urlparse(v)
    if parsed.scheme not in ALLOWED_AVATAR_SCHEMES:
        raise ValueError("Avatar URL must use HTTPS")
    if not parsed.netloc:
        raise ValueError("Avatar URL must include a valid host")
    return v


class ProfileResponse(BaseModel):
    id: uuid.UUID
    user_id: uuid.UUID
    display_name: str
    username: str
    bio: str | None
    avatar_url: str | None
    profile_completed_at: datetime | None
    is_complete: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class ProfileUpdateRequest(BaseModel):
    display_name: str | None = None
    username: str | None = None
    bio: str | None = None
    avatar_url: str | None = None

    @field_validator("display_name")
    @classmethod
    def validate_display_name(cls, v: str | None) -> str | None:
        if v is None:
            return v
        v = v.strip()
        if len(v) < 1:
            raise ValueError("Display name is required")
        if len(v) > 100:
            raise ValueError("Display name must be at most 100 characters")
        return v

    @field_validator("username")
    @classmethod
    def validate_username(cls, v: str | None) -> str | None:
        if v is None:
            return v
        return validate_username_value(v)

    @field_validator("bio")
    @classmethod
    def validate_bio(cls, v: str | None) -> str | None:
        if v is None:
            return v
        v = v.strip()
        if len(v) > 300:
            raise ValueError("Bio must be at most 300 characters")
        return v

    @field_validator("avatar_url")
    @classmethod
    def validate_avatar_url(cls, v: str | None) -> str | None:
        return validate_avatar_url_value(v)


class UsernameCheckResponse(BaseModel):
    username: str
    available: bool
    normalized: str


class ProfileCompleteRequest(BaseModel):
    display_name: str
    username: str
    bio: str | None = None

    @field_validator("display_name")
    @classmethod
    def validate_display_name(cls, v: str) -> str:
        v = v.strip()
        if len(v) < 1:
            raise ValueError("Display name is required")
        if len(v) > 100:
            raise ValueError("Display name must be at most 100 characters")
        return v

    @field_validator("username")
    @classmethod
    def validate_username(cls, v: str) -> str:
        return validate_username_value(v)

    @field_validator("bio")
    @classmethod
    def validate_bio(cls, v: str | None) -> str | None:
        if v is None:
            return v
        v = v.strip()
        if len(v) > 300:
            raise ValueError("Bio must be at most 300 characters")
        return v
