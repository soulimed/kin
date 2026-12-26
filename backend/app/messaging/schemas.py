"""Pydantic schemas for the messaging module."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ConversationCreate(BaseModel):
    participant_ids: list[UUID] = Field(..., min_length=1, max_length=50)
    is_group: bool = False
    name: str | None = Field(None, max_length=100)


class MessageCreate(BaseModel):
    content: str = Field(..., min_length=1, max_length=5000)


class MessageSender(BaseModel):
    id: UUID
    display_name: str
    username: str


class MessageResponse(BaseModel):
    id: UUID
    conversation_id: UUID
    sender: MessageSender
    content: str
    message_type: str
    created_at: datetime

    model_config = {"from_attributes": True}


class MessageListResponse(BaseModel):
    messages: list[MessageResponse]
    has_more: bool


class ConversationParticipant(BaseModel):
    id: UUID
    display_name: str
    username: str


class ConversationResponse(BaseModel):
    id: UUID
    is_group: bool
    name: str | None
    participants: list[ConversationParticipant]
    last_message: MessageResponse | None
    unread_count: int
    created_at: datetime

    model_config = {"from_attributes": True}


class ConversationListResponse(BaseModel):
    conversations: list[ConversationResponse]
    total: int


class ConversationDetail(BaseModel):
    id: UUID
    is_group: bool
    name: str | None
    participants: list[ConversationParticipant]
    created_at: datetime

    model_config = {"from_attributes": True}


class MarkReadRequest(BaseModel):
    pass
