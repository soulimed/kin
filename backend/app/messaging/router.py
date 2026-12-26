"""API endpoints for messaging: conversations and messages."""

from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from auth.dependencies import get_current_user
from database import get_db
from errors import ApiError
from messaging import service
from messaging.schemas import (
    ConversationCreate,
    ConversationDetail,
    ConversationListResponse,
    ConversationParticipant,
    ConversationResponse,
    MarkReadRequest,
    MessageCreate,
    MessageListResponse,
    MessageResponse,
    MessageSender,
)
from models import User

router = APIRouter(prefix="/messaging", tags=["messaging"])


def _message_to_response(msg, sender: User) -> MessageResponse:
    return MessageResponse(
        id=msg.id,
        conversation_id=msg.conversation_id,
        sender=MessageSender(
            id=sender.id,
            display_name=sender.display_name,
            username=sender.username,
        ),
        content=msg.content,
        message_type=msg.message_type,
        created_at=msg.created_at,
    )


def _participant_to_response(user: User) -> ConversationParticipant:
    return ConversationParticipant(
        id=user.id,
        display_name=user.display_name,
        username=user.username,
    )


@router.post("/conversations", status_code=201)
async def create_conversation(
    body: ConversationCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ConversationResponse:
    try:
        convo = await service.create_conversation(
            db,
            creator_id=user.id,
            participant_ids=[uuid.UUID(str(p)) for p in body.participant_ids],
            is_group=body.is_group,
            name=body.name,
        )
    except ValueError as e:
        raise ApiError(status_code=404, message=str(e)) from e
    except PermissionError as e:
        raise ApiError(status_code=403, message=str(e)) from e

    detail = await service.get_conversation(db, convo.id, user.id)
    if not detail:
        raise ApiError(status_code=404, message="Conversation not found")

    participants = [_participant_to_response(u) for u in detail["participants"]]
    last_msg = None
    if detail["last_message"]:
        sender = next(
            (
                u
                for u in detail["participants"]
                if u.id == detail["last_message"].sender_id
            ),
            detail["participants"][0],
        )
        last_msg = _message_to_response(detail["last_message"], sender)

    return ConversationResponse(
        id=convo.id,
        is_group=convo.is_group,
        name=convo.name,
        participants=participants,
        last_message=last_msg,
        unread_count=detail["unread_count"],
        created_at=convo.created_at,
    )


@router.get("/conversations")
async def list_conversations(
    limit: int = Query(20, ge=1, le=50),
    offset: int = Query(0, ge=0),
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ConversationListResponse:
    items, total = await service.get_conversations(db, user.id, limit, offset)

    conversations = []
    for item in items:
        convo = item["conversation"]
        participants = [_participant_to_response(u) for u in item["participants"]]
        last_msg = None
        if item["last_message"]:
            sender = next(
                (
                    u
                    for u in item["participants"]
                    if u.id == item["last_message"].sender_id
                ),
                item["participants"][0],
            )
            last_msg = _message_to_response(item["last_message"], sender)

        conversations.append(
            ConversationResponse(
                id=convo.id,
                is_group=convo.is_group,
                name=convo.name,
                participants=participants,
                last_message=last_msg,
                unread_count=item["unread_count"],
                created_at=convo.created_at,
            )
        )

    return ConversationListResponse(conversations=conversations, total=total)


@router.get("/conversations/{conversation_id}")
async def get_conversation(
    conversation_id: uuid.UUID,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ConversationDetail:
    detail = await service.get_conversation(db, conversation_id, user.id)
    if not detail:
        raise ApiError(status_code=404, message="Conversation not found")

    convo = detail["conversation"]
    return ConversationDetail(
        id=convo.id,
        is_group=convo.is_group,
        name=convo.name,
        participants=[_participant_to_response(u) for u in detail["participants"]],
        created_at=convo.created_at,
    )


@router.post("/conversations/{conversation_id}/messages", status_code=201)
async def send_message(
    conversation_id: uuid.UUID,
    body: MessageCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    try:
        msg = await service.send_message(
            db,
            conversation_id=conversation_id,
            sender_id=user.id,
            content=body.content,
        )
    except PermissionError as e:
        raise ApiError(status_code=403, message=str(e)) from e

    return _message_to_response(msg, user)


@router.get("/conversations/{conversation_id}/messages")
async def list_messages(
    conversation_id: uuid.UUID,
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> MessageListResponse:
    try:
        messages, has_more = await service.get_messages(
            db, conversation_id, user.id, limit, offset
        )
    except PermissionError as e:
        raise ApiError(status_code=403, message=str(e)) from e

    sender_cache: dict[uuid.UUID, User] = {}
    response_messages = []
    for msg in messages:
        if msg.sender_id not in sender_cache:
            from sqlalchemy import select as sa_select

            from models import User as UserModel

            result = await db.execute(
                sa_select(UserModel).where(UserModel.id == msg.sender_id)
            )
            sender_cache[msg.sender_id] = result.scalar_one()
        response_messages.append(_message_to_response(msg, sender_cache[msg.sender_id]))

    return MessageListResponse(messages=response_messages, has_more=has_more)


@router.post("/conversations/{conversation_id}/read", status_code=204)
async def mark_conversation_read(
    conversation_id: uuid.UUID,
    _body: MarkReadRequest = MarkReadRequest(),
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    success = await service.mark_read(db, conversation_id, user.id)
    if not success:
        raise ApiError(status_code=404, message="Conversation not found")
