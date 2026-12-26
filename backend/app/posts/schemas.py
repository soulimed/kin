"""Pydantic schemas for posts, likes, and comments."""

from __future__ import annotations

import uuid
from datetime import datetime

from pydantic import BaseModel, Field


class PostCreate(BaseModel):
    content: str = Field(..., min_length=1, max_length=5000)
    image_url: str | None = Field(None, max_length=1024)


class PostAuthor(BaseModel):
    id: uuid.UUID
    display_name: str
    username: str
    is_verified: bool = False

    model_config = {"from_attributes": True}


class PostResponse(BaseModel):
    id: uuid.UUID
    author: PostAuthor
    content: str
    image_url: str | None
    like_count: int
    comment_count: int
    is_liked: bool = False
    created_at: datetime

    model_config = {"from_attributes": True}


class PostListResponse(BaseModel):
    posts: list[PostResponse]
    total: int
    has_more: bool


class CommentCreate(BaseModel):
    content: str = Field(..., min_length=1, max_length=2000)
    parent_id: uuid.UUID | None = None


class CommentAuthor(BaseModel):
    id: uuid.UUID
    display_name: str
    username: str

    model_config = {"from_attributes": True}


class CommentResponse(BaseModel):
    id: uuid.UUID
    post_id: uuid.UUID
    author: CommentAuthor
    content: str
    parent_id: uuid.UUID | None
    created_at: datetime

    model_config = {"from_attributes": True}


class CommentListResponse(BaseModel):
    comments: list[CommentResponse]
    total: int
    has_more: bool
