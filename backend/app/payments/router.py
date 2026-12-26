"""Payment / escrow API — unavailable until a licensed provider is configured."""

import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from auth.dependencies import get_current_user
from database import get_db
from models import User
from payments import service
from payments.schemas import (
    OrderConfirm,
    OrderCreate,
    OrderResponse,
    ProviderStatusResponse,
    WebhookIngest,
)

router = APIRouter(prefix="/payments", tags=["payments"])


@router.get("/provider", response_model=ProviderStatusResponse)
async def get_provider_status(
    user: User = Depends(get_current_user),
) -> ProviderStatusResponse:
    _ = user
    return ProviderStatusResponse(**service.provider_status())


@router.post("/orders", response_model=OrderResponse, status_code=201)
async def create_order(
    body: OrderCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> OrderResponse:
    order = await service.create_order(
        db,
        buyer=user,
        seller_id=body.seller_id,
        amount_cents=body.amount_cents,
        currency=body.currency,
        item_title=body.item_title,
    )
    await db.commit()
    return OrderResponse.model_validate(order)


@router.post("/orders/{order_id}/confirm", response_model=OrderResponse)
async def confirm_order(
    order_id: uuid.UUID,
    body: OrderConfirm,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> OrderResponse:
    order = await service.confirm_order(
        db,
        actor=user,
        order_id=order_id,
        provider_payment_id=body.provider_payment_id,
        provider_confirmation_token=body.provider_confirmation_token,
    )
    await db.commit()
    return OrderResponse.model_validate(order)


@router.post("/orders/{order_id}/transition/{target_status}", status_code=402)
async def reject_unconfirmed_transition(
    order_id: uuid.UUID,
    target_status: str,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    """Explicit denial path for unauthorized/unconfirmed status transitions."""
    await service.force_transition_rejected(
        db, actor=user, order_id=order_id, target_status=target_status
    )


@router.post("/webhooks/ingest")
async def webhook_ingest(
    body: WebhookIngest,
    db: AsyncSession = Depends(get_db),
) -> dict:
    """Refuse fake webhooks as production payment confirmation."""
    return await service.ingest_webhook_dev_only(
        db,
        event=body.event,
        order_id=body.order_id,
        provider_payment_id=body.provider_payment_id,
    )
