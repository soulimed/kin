"""Business logic for posts, likes, and comments."""

from __future__ import annotations

import uuid
from datetime import UTC, datetime

from sqlalchemy import and_, delete, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from models import Block, Comment, Follow, Post, PostLike, User


async def create_post(
    db: AsyncSession, author_id: uuid.UUID, content: str, image_url: str | None = None
) -> Post:
    post = Post(author_id=author_id, content=content, image_url=image_url)
    db.add(post)
    await db.flush()
    await db.refresh(post)
    return post


async def get_post(db: AsyncSession, post_id: uuid.UUID) -> Post | None:
    result = await db.execute(
        select(Post).where(and_(Post.id == post_id, Post.is_deleted == False))  # noqa: E712
    )
    return result.scalar_one_or_none()



async def can_viewer_access_post(
    db: AsyncSession, *, viewer_id: uuid.UUID, post: Post
) -> bool:
    """Enforce M26 tight coupling + block rules for post reads/interactions.

    Own posts: always allowed.
    Blocked either direction: denied.
    Public author: allowed.
    Private author: allowed only for accepted followers.
    """
    if post.author_id == viewer_id:
        return True

    blocked = await db.execute(
        select(Block.id).where(
            or_(
                and_(Block.blocker_id == viewer_id, Block.blocked_id == post.author_id),
                and_(Block.blocker_id == post.author_id, Block.blocked_id == viewer_id),
            )
        )
    )
    if blocked.scalar_one_or_none() is not None:
        return False

    author_result = await db.execute(select(User).where(User.id == post.author_id))
    author = author_result.scalar_one_or_none()
    if author is None or not author.is_active:
        return False

    if not author.is_private:
        return True

    following = await db.execute(
        select(Follow.id).where(
            Follow.follower_id == viewer_id, Follow.followed_id == post.author_id
        )
    )
    return following.scalar_one_or_none() is not None


async def delete_post(db: AsyncSession, post_id: uuid.UUID, user_id: uuid.UUID) -> bool:
    result = await db.execute(
        select(Post).where(
            and_(
                Post.id == post_id,
                Post.author_id == user_id,
                Post.is_deleted == False,  # noqa: E712
            )
        )
    )
    post = result.scalar_one_or_none()
    if not post:
        return False
    post.is_deleted = True
    post.updated_at = datetime.now(UTC)
    await db.flush()
    return True


async def get_feed(
    db: AsyncSession,
    user_id: uuid.UUID,
    limit: int = 20,
    offset: int = 0,
    filter_type: str = "all",
) -> tuple[list[Post], int]:
    """Get feed posts. Excludes posts from blocked users and deleted posts.

    filter_type:
      - 'all': posts from followed users + own posts
      - 'own': only the current user's posts
    """
    blocked_ids_q = select(Block.blocked_id).where(Block.blocker_id == user_id)
    blocker_ids_q = select(Block.blocker_id).where(Block.blocked_id == user_id)

    base_conditions = [
        Post.is_deleted == False,  # noqa: E712
        Post.author_id.notin_(blocked_ids_q),
        Post.author_id.notin_(blocker_ids_q),
    ]

    if filter_type == "own":
        base_conditions.append(Post.author_id == user_id)
    else:
        following_ids_q = select(Follow.followed_id).where(
            Follow.follower_id == user_id
        )
        from sqlalchemy import or_

        base_conditions.append(
            or_(
                Post.author_id == user_id,
                Post.author_id.in_(following_ids_q),
            )
        )

    count_result = await db.execute(
        select(func.count(Post.id)).where(and_(*base_conditions))
    )
    total = count_result.scalar_one()

    result = await db.execute(
        select(Post)
        .where(and_(*base_conditions))
        .order_by(Post.created_at.desc())
        .limit(limit)
        .offset(offset)
    )
    return list(result.scalars().all()), total


async def toggle_like(db: AsyncSession, user_id: uuid.UUID, post_id: uuid.UUID) -> bool:
    """Toggle like on a post. Returns True if now liked, False if unliked."""
    existing = await db.execute(
        select(PostLike).where(
            and_(PostLike.user_id == user_id, PostLike.post_id == post_id)
        )
    )
    like = existing.scalar_one_or_none()

    if like:
        await db.execute(delete(PostLike).where(PostLike.id == like.id))
        await db.execute(select(Post).where(Post.id == post_id))
        post_result = await db.execute(select(Post).where(Post.id == post_id))
        post = post_result.scalar_one_or_none()
        if post and post.like_count > 0:
            post.like_count -= 1
        await db.flush()
        return False
    else:
        db.add(PostLike(user_id=user_id, post_id=post_id))
        post_result = await db.execute(select(Post).where(Post.id == post_id))
        post = post_result.scalar_one_or_none()
        if post:
            post.like_count += 1
        await db.flush()
        return True


async def is_liked_by(
    db: AsyncSession, user_id: uuid.UUID, post_ids: list[uuid.UUID]
) -> set[uuid.UUID]:
    """Return the set of post_ids the user has liked."""
    if not post_ids:
        return set()
    result = await db.execute(
        select(PostLike.post_id).where(
            and_(PostLike.user_id == user_id, PostLike.post_id.in_(post_ids))
        )
    )
    return {row[0] for row in result.all()}


async def create_comment(
    db: AsyncSession,
    post_id: uuid.UUID,
    author_id: uuid.UUID,
    content: str,
    parent_id: uuid.UUID | None = None,
) -> Comment:
    comment = Comment(
        post_id=post_id, author_id=author_id, content=content, parent_id=parent_id
    )
    db.add(comment)

    post_result = await db.execute(select(Post).where(Post.id == post_id))
    post = post_result.scalar_one_or_none()
    if post:
        post.comment_count += 1

    await db.flush()
    await db.refresh(comment)
    return comment


async def get_comments(
    db: AsyncSession,
    post_id: uuid.UUID,
    limit: int = 50,
    offset: int = 0,
) -> tuple[list[Comment], int]:
    base = and_(Comment.post_id == post_id, Comment.is_deleted == False)  # noqa: E712

    count_result = await db.execute(select(func.count(Comment.id)).where(base))
    total = count_result.scalar_one()

    result = await db.execute(
        select(Comment)
        .where(base)
        .order_by(Comment.created_at.asc())
        .limit(limit)
        .offset(offset)
    )
    return list(result.scalars().all()), total


async def get_user(db: AsyncSession, user_id: uuid.UUID) -> User | None:
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()
