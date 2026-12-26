"""Business logic for the messaging module."""

import uuid
from datetime import UTC, datetime

from sqlalchemy import and_, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from models import Block, Conversation, ConversationMember, Message, User


async def _get_user(db: AsyncSession, user_id: uuid.UUID) -> User | None:
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()


async def _is_blocked(db: AsyncSession, user_a: uuid.UUID, user_b: uuid.UUID) -> bool:
    result = await db.execute(
        select(Block.id).where(
            or_(
                and_(Block.blocker_id == user_a, Block.blocked_id == user_b),
                and_(Block.blocker_id == user_b, Block.blocked_id == user_a),
            )
        )
    )
    return result.scalar_one_or_none() is not None


async def _find_existing_dm(
    db: AsyncSession, user_a: uuid.UUID, user_b: uuid.UUID
) -> Conversation | None:
    """Find an existing 1:1 conversation between two users."""
    subq = (
        select(ConversationMember.conversation_id)
        .where(ConversationMember.user_id.in_([user_a, user_b]))
        .group_by(ConversationMember.conversation_id)
        .having(func.count(ConversationMember.user_id) == 2)
    ).subquery()

    result = await db.execute(
        select(Conversation)
        .where(Conversation.id.in_(select(subq.c.conversation_id)))
        .where(Conversation.is_group == False)  # noqa: E712
    )
    return result.scalar_one_or_none()


async def create_conversation(
    db: AsyncSession,
    creator_id: uuid.UUID,
    participant_ids: list[uuid.UUID],
    is_group: bool = False,
    name: str | None = None,
) -> Conversation:
    all_ids = list(set([creator_id, *participant_ids]))

    if not is_group and len(all_ids) == 2:
        existing = await _find_existing_dm(db, all_ids[0], all_ids[1])
        if existing:
            return existing

    for pid in participant_ids:
        if pid == creator_id:
            continue
        user = await _get_user(db, pid)
        if not user:
            raise ValueError(f"User {pid} not found")
        if await _is_blocked(db, creator_id, pid):
            raise PermissionError(f"Cannot message user {pid}")

    conversation = Conversation(
        id=uuid.uuid4(),
        is_group=is_group,
        name=name if is_group else None,
        created_by=creator_id,
    )
    db.add(conversation)
    await db.flush()

    for uid in all_ids:
        member = ConversationMember(
            id=uuid.uuid4(),
            conversation_id=conversation.id,
            user_id=uid,
        )
        db.add(member)

    await db.commit()
    await db.refresh(conversation)
    return conversation


async def send_message(
    db: AsyncSession,
    conversation_id: uuid.UUID,
    sender_id: uuid.UUID,
    content: str,
    message_type: str = "text",
) -> Message:
    membership = await db.execute(
        select(ConversationMember).where(
            ConversationMember.conversation_id == conversation_id,
            ConversationMember.user_id == sender_id,
        )
    )
    if not membership.scalar_one_or_none():
        raise PermissionError("Not a member of this conversation")

    # Re-check blocks against other members (blocks may be created after conversation).
    others = await db.execute(
        select(ConversationMember.user_id).where(
            ConversationMember.conversation_id == conversation_id,
            ConversationMember.user_id != sender_id,
        )
    )
    for (other_id,) in others.all():
        if await _is_blocked(db, sender_id, other_id):
            raise PermissionError("Cannot message this user")

    message = Message(
        id=uuid.uuid4(),
        conversation_id=conversation_id,
        sender_id=sender_id,
        content=content,
        message_type=message_type,
    )
    db.add(message)

    await db.execute(
        Conversation.__table__.update()
        .where(Conversation.id == conversation_id)
        .values(last_message_at=datetime.now(UTC))
    )

    await db.commit()
    await db.refresh(message)
    return message


async def get_conversations(
    db: AsyncSession,
    user_id: uuid.UUID,
    limit: int = 20,
    offset: int = 0,
) -> tuple[list[dict], int]:
    member_convos = (
        select(ConversationMember.conversation_id).where(
            ConversationMember.user_id == user_id
        )
    ).subquery()

    total_q = await db.execute(select(func.count()).select_from(member_convos))
    total = total_q.scalar() or 0

    convos_q = await db.execute(
        select(Conversation)
        .where(Conversation.id.in_(select(member_convos.c.conversation_id)))
        .order_by(
            Conversation.last_message_at.desc().nullslast(),
            Conversation.created_at.desc(),
        )
        .limit(limit)
        .offset(offset)
    )
    conversations = list(convos_q.scalars().all())

    results = []
    for convo in conversations:
        participants = await _get_participants(db, convo.id)
        last_message = await _get_last_message(db, convo.id)
        unread = await _get_unread_count(db, convo.id, user_id)

        results.append(
            {
                "conversation": convo,
                "participants": participants,
                "last_message": last_message,
                "unread_count": unread,
            }
        )

    return results, total


async def get_conversation(
    db: AsyncSession,
    conversation_id: uuid.UUID,
    user_id: uuid.UUID,
) -> dict | None:
    membership = await db.execute(
        select(ConversationMember).where(
            ConversationMember.conversation_id == conversation_id,
            ConversationMember.user_id == user_id,
        )
    )
    if not membership.scalar_one_or_none():
        return None

    result = await db.execute(
        select(Conversation).where(Conversation.id == conversation_id)
    )
    convo = result.scalar_one_or_none()
    if not convo:
        return None

    participants = await _get_participants(db, convo.id)
    last_message = await _get_last_message(db, convo.id)
    unread = await _get_unread_count(db, convo.id, user_id)

    return {
        "conversation": convo,
        "participants": participants,
        "last_message": last_message,
        "unread_count": unread,
    }


async def get_messages(
    db: AsyncSession,
    conversation_id: uuid.UUID,
    user_id: uuid.UUID,
    limit: int = 50,
    offset: int = 0,
) -> tuple[list[Message], bool]:
    membership = await db.execute(
        select(ConversationMember).where(
            ConversationMember.conversation_id == conversation_id,
            ConversationMember.user_id == user_id,
        )
    )
    if not membership.scalar_one_or_none():
        raise PermissionError("Not a member of this conversation")

    result = await db.execute(
        select(Message)
        .where(
            Message.conversation_id == conversation_id,
            Message.is_deleted == False,  # noqa: E712
        )
        .order_by(Message.created_at.asc())
        .limit(limit + 1)
        .offset(offset)
    )
    messages = list(result.scalars().all())
    has_more = len(messages) > limit
    return messages[:limit], has_more


async def mark_read(
    db: AsyncSession,
    conversation_id: uuid.UUID,
    user_id: uuid.UUID,
) -> bool:
    result = await db.execute(
        select(ConversationMember).where(
            ConversationMember.conversation_id == conversation_id,
            ConversationMember.user_id == user_id,
        )
    )
    member = result.scalar_one_or_none()
    if not member:
        return False

    member.last_read_at = datetime.now(UTC)
    await db.commit()
    return True


async def _get_participants(db: AsyncSession, conversation_id: uuid.UUID) -> list[User]:
    result = await db.execute(
        select(User)
        .join(ConversationMember, ConversationMember.user_id == User.id)
        .where(ConversationMember.conversation_id == conversation_id)
    )
    return list(result.scalars().all())


async def _get_last_message(
    db: AsyncSession, conversation_id: uuid.UUID
) -> Message | None:
    result = await db.execute(
        select(Message)
        .where(
            Message.conversation_id == conversation_id,
            Message.is_deleted == False,  # noqa: E712
        )
        .order_by(Message.created_at.desc(), Message.id.desc())
        .limit(1)
    )
    return result.scalar_one_or_none()


async def _get_unread_count(
    db: AsyncSession, conversation_id: uuid.UUID, user_id: uuid.UUID
) -> int:
    member_q = await db.execute(
        select(ConversationMember).where(
            ConversationMember.conversation_id == conversation_id,
            ConversationMember.user_id == user_id,
        )
    )
    member = member_q.scalar_one_or_none()
    if not member:
        return 0

    query = select(func.count(Message.id)).where(
        Message.conversation_id == conversation_id,
        Message.sender_id != user_id,
        Message.is_deleted == False,  # noqa: E712
    )
    if member.last_read_at:
        query = query.where(Message.created_at > member.last_read_at)

    result = await db.execute(query)
    return result.scalar() or 0
