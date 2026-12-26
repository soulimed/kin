"""API endpoints for posts, likes, and comments."""

from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from auth.dependencies import get_current_user
from database import get_db
from errors import ApiError
from models import User
from posts import service
from posts.schemas import (
    CommentAuthor,
    CommentCreate,
    CommentListResponse,
    CommentResponse,
    PostAuthor,
    PostCreate,
    PostListResponse,
    PostResponse,
)
from verification import service as verification_service

router = APIRouter(prefix="/posts", tags=["posts"])


def _post_to_response(post, is_liked: bool = False) -> PostResponse:
    return PostResponse(
        id=post.id,
        author=PostAuthor(
            id=post.author_id,
            display_name="",
            username="",
        ),
        content=post.content,
        image_url=post.image_url,
        like_count=post.like_count,
        comment_count=post.comment_count,
        is_liked=is_liked,
        created_at=post.created_at,
    )


async def _require_post_access(db, viewer_id, post_id):
    post = await service.get_post(db, post_id)
    if not post:
        raise ApiError(status_code=404, code="POST_NOT_FOUND", message="Post not found")
    if not await service.can_viewer_access_post(db, viewer_id=viewer_id, post=post):
        raise ApiError(status_code=404, code="POST_NOT_FOUND", message="Post not found")
    return post


@router.post("", response_model=PostResponse, status_code=201)
async def create_post(
    body: PostCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> PostResponse:
    # Backend enforces verification independently of any client UI/timer.
    await verification_service.require_verified_for_post(db, user.id)
    post = await service.create_post(db, user.id, body.content, body.image_url)
    await db.commit()
    return PostResponse(
        id=post.id,
        author=PostAuthor(
            id=user.id,
            display_name=user.display_name,
            username=user.username,
        ),
        content=post.content,
        image_url=post.image_url,
        like_count=0,
        comment_count=0,
        is_liked=False,
        created_at=post.created_at,
    )


@router.get("/feed", response_model=PostListResponse)
async def get_feed(
    limit: int = Query(20, ge=1, le=50),
    offset: int = Query(0, ge=0),
    filter: str = Query("all", pattern="^(all|own)$"),
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> PostListResponse:
    posts, total = await service.get_feed(db, user.id, limit, offset, filter)
    post_ids = [p.id for p in posts]
    liked_set = await service.is_liked_by(db, user.id, post_ids)

    author_ids = {p.author_id for p in posts}
    authors: dict[uuid.UUID, User] = {}
    for aid in author_ids:
        u = await service.get_user(db, aid)
        if u:
            authors[aid] = u

    response_posts = []
    for p in posts:
        author = authors.get(p.author_id)
        response_posts.append(
            PostResponse(
                id=p.id,
                author=PostAuthor(
                    id=p.author_id,
                    display_name=author.display_name if author else "Unknown",
                    username=author.username if author else "unknown",
                    is_verified=author.is_email_verified if author else False,
                ),
                content=p.content,
                image_url=p.image_url,
                like_count=p.like_count,
                comment_count=p.comment_count,
                is_liked=p.id in liked_set,
                created_at=p.created_at,
            )
        )

    return PostListResponse(
        posts=response_posts,
        total=total,
        has_more=(offset + limit) < total,
    )


@router.get("/{post_id}", response_model=PostResponse)
async def get_post(
    post_id: uuid.UUID,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> PostResponse:
    post = await _require_post_access(db, user.id, post_id)

    liked_set = await service.is_liked_by(db, user.id, [post.id])
    author = await service.get_user(db, post.author_id)

    return PostResponse(
        id=post.id,
        author=PostAuthor(
            id=post.author_id,
            display_name=author.display_name if author else "Unknown",
            username=author.username if author else "unknown",
            is_verified=author.is_email_verified if author else False,
        ),
        content=post.content,
        image_url=post.image_url,
        like_count=post.like_count,
        comment_count=post.comment_count,
        is_liked=post.id in liked_set,
        created_at=post.created_at,
    )


@router.delete("/{post_id}", status_code=204)
async def delete_post(
    post_id: uuid.UUID,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    deleted = await service.delete_post(db, post_id, user.id)
    if not deleted:
        raise ApiError(
            status_code=404,
            code="POST_NOT_FOUND",
            message="Post not found or not yours",
        )
    await db.commit()


@router.post("/{post_id}/like", status_code=200)
async def toggle_like(
    post_id: uuid.UUID,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> dict:
    await _require_post_access(db, user.id, post_id)

    is_liked = await service.toggle_like(db, user.id, post_id)
    await db.commit()
    return {"liked": is_liked}


@router.post("/{post_id}/comments", response_model=CommentResponse, status_code=201)
async def create_comment(
    post_id: uuid.UUID,
    body: CommentCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> CommentResponse:
    await _require_post_access(db, user.id, post_id)

    comment = await service.create_comment(
        db, post_id, user.id, body.content, body.parent_id
    )
    await db.commit()
    return CommentResponse(
        id=comment.id,
        post_id=comment.post_id,
        author=CommentAuthor(
            id=user.id,
            display_name=user.display_name,
            username=user.username,
        ),
        content=comment.content,
        parent_id=comment.parent_id,
        created_at=comment.created_at,
    )


@router.get("/{post_id}/comments", response_model=CommentListResponse)
async def get_comments(
    post_id: uuid.UUID,
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> CommentListResponse:
    await _require_post_access(db, user.id, post_id)

    comments, total = await service.get_comments(db, post_id, limit, offset)

    author_ids = {c.author_id for c in comments}
    authors: dict[uuid.UUID, User] = {}
    for aid in author_ids:
        u = await service.get_user(db, aid)
        if u:
            authors[aid] = u

    return CommentListResponse(
        comments=[
            CommentResponse(
                id=c.id,
                post_id=c.post_id,
                author=CommentAuthor(
                    id=c.author_id,
                    display_name=authors[c.author_id].display_name
                    if c.author_id in authors
                    else "Unknown",
                    username=authors[c.author_id].username
                    if c.author_id in authors
                    else "unknown",
                ),
                content=c.content,
                parent_id=c.parent_id,
                created_at=c.created_at,
            )
            for c in comments
        ],
        total=total,
        has_more=(offset + limit) < total,
    )
