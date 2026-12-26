"""Pydantic schemas for relationship endpoints."""

import uuid
from datetime import datetime

from pydantic import BaseModel


class FollowResponse(BaseModel):
    status: str  # "following" or "requested"
    target_id: uuid.UUID


class FollowRequestResponse(BaseModel):
    id: uuid.UUID
    requester_id: uuid.UUID
    target_id: uuid.UUID
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}


class FollowRequestAction(BaseModel):
    request_id: uuid.UUID


class UserSummary(BaseModel):
    id: uuid.UUID
    display_name: str
    username: str
    avatar_url: str | None = None
    is_private: bool

    model_config = {"from_attributes": True}


class FollowerEntry(BaseModel):
    user: UserSummary
    followed_at: datetime


class RelationshipState(BaseModel):
    following: bool = False
    followed_by: bool = False
    requested: bool = False
    incoming_request: bool = False
    blocked_by_you: bool = False
    is_own: bool = False


class PublicProfileResponse(BaseModel):
    id: uuid.UUID
    display_name: str
    username: str
    bio: str | None = None
    avatar_url: str | None = None
    is_private: bool
    follower_count: int
    following_count: int
    relationship: RelationshipState
    is_complete: bool = False
    profile_completed_at: datetime | None = None
    created_at: datetime

    model_config = {"from_attributes": True}


class LimitedProfileResponse(BaseModel):
    id: uuid.UUID
    display_name: str
    username: str
    avatar_url: str | None = None
    is_private: bool
    follower_count: int
    following_count: int
    relationship: RelationshipState


class BlockedUserEntry(BaseModel):
    user: UserSummary
    blocked_at: datetime


class PrivacySettingsResponse(BaseModel):
    is_private: bool


class PrivacyUpdateRequest(BaseModel):
    is_private: bool
