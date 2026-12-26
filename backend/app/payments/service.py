"""Payment / escrow integrity — no paid/escrow-held without provider confirmation."""

from __future__ import annotations

import hashlib
import hmac
import uuid
from datetime import UTC, datetime

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from config import settings
from errors import ApiError
from models import PaymentOrder, User

# Transitions that require a verified provider confirmation token.
_PROVIDER_REQUIRED_STATUSES = frozenset({"paid", "escrow_held"})


def provider_status() -> dict:
    available = settings.payment_provider_enabled
    return {
        "available": available,
        "provider": "configured" if available else None,
        "message": (
            "Payment provider is configured."
            if available
            else (
                "Payment / escrow is unavailable — no licensed payment provider "
                "is configured. No paid orders can be created."
            )
        ),
        "can_create_paid_orders": available,
    }


def _confirmation_valid(token: str, order_id: uuid.UUID, payment_id: str) -> bool:
    """Validate provider confirmation.

    Without a real provider secret, no token is accepted as production confirmation.
    When payment_provider_enabled, tokens must match an HMAC of order+payment id
    using jwt_secret_key (stand-in until a real PSP webhook secret is wired).
    """
    if not settings.payment_provider_enabled:
        return False
    expected = hmac.new(
        settings.jwt_secret_key.encode(),
        f"{order_id}:{payment_id}".encode(),
        hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(expected, token)


async def create_order(
    db: AsyncSession,
    *,
    buyer: User,
    seller_id: uuid.UUID,
    amount_cents: int,
    currency: str,
    item_title: str,
) -> PaymentOrder:
    if not settings.payment_provider_enabled:
        raise ApiError(
            status_code=503,
            code="PAYMENT_UNAVAILABLE",
            message=(
                "Payment provider is not configured. "
                "Cannot create paid or escrow orders."
            ),
        )

    if buyer.id == seller_id:
        raise ApiError(
            status_code=400,
            code="INVALID_SELLER",
            message="Buyer and seller must differ",
        )

    seller_result = await db.execute(select(User).where(User.id == seller_id))
    seller = seller_result.scalar_one_or_none()
    if seller is None or not seller.is_active:
        raise ApiError(status_code=404, code="NOT_FOUND", message="Seller not found")

    order = PaymentOrder(
        buyer_id=buyer.id,
        seller_id=seller_id,
        amount_cents=amount_cents,
        currency=currency.upper(),
        status="pending_payment",
        provider="configured",
        item_title=item_title,
    )
    db.add(order)
    await db.flush()
    await db.refresh(order)
    return order


async def get_order(db: AsyncSession, order_id: uuid.UUID) -> PaymentOrder | None:
    result = await db.execute(select(PaymentOrder).where(PaymentOrder.id == order_id))
    return result.scalar_one_or_none()


async def confirm_order(
    db: AsyncSession,
    *,
    actor: User,
    order_id: uuid.UUID,
    provider_payment_id: str,
    provider_confirmation_token: str,
    target_status: str = "escrow_held",
) -> PaymentOrder:
    if target_status not in _PROVIDER_REQUIRED_STATUSES:
        raise ApiError(
            status_code=400,
            code="INVALID_STATUS",
            message=f"Cannot confirm to status {target_status}",
        )

    if not settings.payment_provider_enabled:
        raise ApiError(
            status_code=503,
            code="PAYMENT_UNAVAILABLE",
            message="Payment provider is not configured. Cannot confirm payment.",
        )

    order = await get_order(db, order_id)
    if order is None:
        raise ApiError(
            status_code=404, code="ORDER_NOT_FOUND", message="Order not found"
        )

    if order.buyer_id != actor.id:
        raise ApiError(
            status_code=403,
            code="FORBIDDEN",
            message="Only the buyer can confirm payment on this order",
        )

    if order.status in ("paid", "escrow_held"):
        raise ApiError(
            status_code=409,
            code="ALREADY_CONFIRMED",
            message="Order is already payment-confirmed",
        )

    if order.status not in ("draft", "pending_payment"):
        raise ApiError(
            status_code=409,
            code="INVALID_TRANSITION",
            message=f"Cannot confirm order in status {order.status}",
        )

    if not _confirmation_valid(
        provider_confirmation_token, order.id, provider_payment_id
    ):
        raise ApiError(
            status_code=402,
            code="PROVIDER_UNCONFIRMED",
            message=(
                "Payment not confirmed by provider. "
                "paid/escrow_held requires a valid provider confirmation."
            ),
        )

    order.status = target_status
    order.provider_payment_id = provider_payment_id
    order.provider_confirmed_at = datetime.now(UTC)
    order.updated_at = datetime.now(UTC)
    await db.flush()
    await db.refresh(order)
    return order


async def force_transition_rejected(
    db: AsyncSession,
    *,
    actor: User,
    order_id: uuid.UUID,
    target_status: str,
) -> None:
    """Explicitly reject unauthorized status transitions (for API + tests)."""
    order = await get_order(db, order_id)
    if order is None:
        raise ApiError(
            status_code=404, code="ORDER_NOT_FOUND", message="Order not found"
        )

    if order.buyer_id != actor.id and order.seller_id != actor.id:
        raise ApiError(
            status_code=403, code="FORBIDDEN", message="Not a party to order"
        )

    if target_status in _PROVIDER_REQUIRED_STATUSES:
        raise ApiError(
            status_code=402,
            code="PROVIDER_UNCONFIRMED",
            message=(
                "Cannot transition to paid/escrow_held without provider confirmation."
            ),
        )

    raise ApiError(
        status_code=409,
        code="INVALID_TRANSITION",
        message=f"Transition to {target_status} is not allowed via this endpoint",
    )


async def ingest_webhook_dev_only(
    db: AsyncSession,
    *,
    event: str,
    order_id: uuid.UUID,
    provider_payment_id: str | None,
) -> dict:
    """Never treat fake webhooks as production confirmation.

    Even with payment_provider_enabled, this endpoint refuses to mark paid
    unless env is development AND a separate explicit flag is set — which
    we keep off. Always returns rejected for production safety.
    """
    _ = (db, event, order_id, provider_payment_id)
    raise ApiError(
        status_code=501,
        code="WEBHOOK_NOT_PRODUCTION",
        message=(
            "Fake or unsigned webhooks are not accepted as production payment "
            "confirmation. Configure a real provider webhook endpoint."
        ),
    )
