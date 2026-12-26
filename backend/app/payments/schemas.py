"""Payment / escrow schemas."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ProviderStatusResponse(BaseModel):
    available: bool
    provider: str | None
    message: str
    can_create_paid_orders: bool


class OrderCreate(BaseModel):
    seller_id: UUID
    amount_cents: int = Field(..., gt=0, le=100_000_000)
    currency: str = Field(default="USD", min_length=3, max_length=3)
    item_title: str = Field(..., min_length=1, max_length=200)


class OrderConfirm(BaseModel):
    """Provider confirmation payload. Without a real confirmation, paid is refused."""

    provider_payment_id: str = Field(..., min_length=1, max_length=256)
    provider_confirmation_token: str = Field(..., min_length=1, max_length=512)


class OrderResponse(BaseModel):
    id: UUID
    buyer_id: UUID
    seller_id: UUID
    amount_cents: int
    currency: str
    status: str
    provider: str | None
    provider_payment_id: str | None
    provider_confirmed_at: datetime | None
    item_title: str
    created_at: datetime

    model_config = {"from_attributes": True}


class WebhookIngest(BaseModel):
    """Dev/test only ingest — never treats itself as production confirmation."""

    event: str
    order_id: UUID
    provider_payment_id: str | None = None
