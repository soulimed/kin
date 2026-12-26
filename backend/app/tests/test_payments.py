"""Payment / escrow integrity — no paid success without provider confirmation."""

import hashlib
import hmac
import uuid

import pytest
from httpx import AsyncClient

from config import settings

BASE = "/api/v1"


async def _register(client: AsyncClient, email: str, username: str) -> tuple[str, dict]:
    reg = await client.post(
        f"{BASE}/auth/register",
        json={
            "email": email,
            "password": "TestPass1",
            "display_name": username.title(),
            "username": username,
            "is_adult_attested": True,
        },
    )
    assert reg.status_code == 201
    login = await client.post(
        f"{BASE}/auth/login",
        json={"email": email, "password": "TestPass1"},
    )
    assert login.status_code == 200
    return login.json()["access_token"], reg.json()


def _auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


def _valid_token(order_id: uuid.UUID, payment_id: str) -> str:
    return hmac.new(
        settings.jwt_secret_key.encode(),
        f"{order_id}:{payment_id}".encode(),
        hashlib.sha256,
    ).hexdigest()


@pytest.mark.asyncio
async def test_payment_provider_unavailable_by_default(client: AsyncClient):
    token, _ = await _register(client, "pay1@t.com", "pay1user")
    resp = await client.get(f"{BASE}/payments/provider", headers=_auth(token))
    assert resp.status_code == 200
    data = resp.json()
    assert data["available"] is False
    assert data["can_create_paid_orders"] is False


@pytest.mark.asyncio
async def test_create_order_rejected_without_provider(client: AsyncClient):
    t1, _ = await _register(client, "pay2@t.com", "pay2user")
    _, u2 = await _register(client, "pay3@t.com", "pay3user")
    resp = await client.post(
        f"{BASE}/payments/orders",
        json={
            "seller_id": u2["id"],
            "amount_cents": 5800,
            "item_title": "Vintage Denim Jacket",
        },
        headers=_auth(t1),
    )
    assert resp.status_code == 503
    assert resp.json()["error"]["code"] == "PAYMENT_UNAVAILABLE"


@pytest.mark.asyncio
async def test_confirm_rejected_without_provider(client: AsyncClient):
    settings.payment_provider_enabled = True
    t1, _ = await _register(client, "pay4@t.com", "pay4user")
    _, u2 = await _register(client, "pay5@t.com", "pay5user")
    create = await client.post(
        f"{BASE}/payments/orders",
        json={
            "seller_id": u2["id"],
            "amount_cents": 1000,
            "item_title": "Test Item",
        },
        headers=_auth(t1),
    )
    assert create.status_code == 201
    order_id = create.json()["id"]

    # Disable provider before confirm
    settings.payment_provider_enabled = False
    confirm = await client.post(
        f"{BASE}/payments/orders/{order_id}/confirm",
        json={
            "provider_payment_id": "pay_x",
            "provider_confirmation_token": "bogus",
        },
        headers=_auth(t1),
    )
    assert confirm.status_code == 503
    assert confirm.json()["error"]["code"] == "PAYMENT_UNAVAILABLE"


@pytest.mark.asyncio
async def test_confirm_rejected_with_invalid_token(client: AsyncClient):
    settings.payment_provider_enabled = True
    t1, _ = await _register(client, "pay6@t.com", "pay6user")
    _, u2 = await _register(client, "pay7@t.com", "pay7user")
    create = await client.post(
        f"{BASE}/payments/orders",
        json={
            "seller_id": u2["id"],
            "amount_cents": 2000,
            "item_title": "Lamp",
        },
        headers=_auth(t1),
    )
    order_id = create.json()["id"]
    confirm = await client.post(
        f"{BASE}/payments/orders/{order_id}/confirm",
        json={
            "provider_payment_id": "pay_y",
            "provider_confirmation_token": "not-a-real-confirmation",
        },
        headers=_auth(t1),
    )
    assert confirm.status_code == 402
    assert confirm.json()["error"]["code"] == "PROVIDER_UNCONFIRMED"


@pytest.mark.asyncio
async def test_unconfirmed_transition_endpoint_rejects_paid(client: AsyncClient):
    settings.payment_provider_enabled = True
    t1, _ = await _register(client, "pay8@t.com", "pay8user")
    _, u2 = await _register(client, "pay9@t.com", "pay9user")
    create = await client.post(
        f"{BASE}/payments/orders",
        json={
            "seller_id": u2["id"],
            "amount_cents": 3000,
            "item_title": "Guitar",
        },
        headers=_auth(t1),
    )
    order_id = create.json()["id"]
    resp = await client.post(
        f"{BASE}/payments/orders/{order_id}/transition/escrow_held",
        headers=_auth(t1),
    )
    assert resp.status_code == 402
    assert resp.json()["error"]["code"] == "PROVIDER_UNCONFIRMED"


@pytest.mark.asyncio
async def test_fake_webhook_not_accepted_as_production(client: AsyncClient):
    settings.payment_provider_enabled = True
    resp = await client.post(
        f"{BASE}/payments/webhooks/ingest",
        json={
            "event": "payment.succeeded",
            "order_id": str(uuid.uuid4()),
            "provider_payment_id": "fake_pay",
        },
    )
    assert resp.status_code == 501
    assert resp.json()["error"]["code"] == "WEBHOOK_NOT_PRODUCTION"


@pytest.mark.asyncio
async def test_confirm_succeeds_with_valid_provider_token(client: AsyncClient):
    settings.payment_provider_enabled = True
    t1, _ = await _register(client, "pay10@t.com", "pay10user")
    _, u2 = await _register(client, "pay11@t.com", "pay11user")
    create = await client.post(
        f"{BASE}/payments/orders",
        json={
            "seller_id": u2["id"],
            "amount_cents": 4000,
            "item_title": "Headphones",
        },
        headers=_auth(t1),
    )
    assert create.status_code == 201
    order_id = uuid.UUID(create.json()["id"])
    payment_id = "pay_real_1"
    confirm = await client.post(
        f"{BASE}/payments/orders/{order_id}/confirm",
        json={
            "provider_payment_id": payment_id,
            "provider_confirmation_token": _valid_token(order_id, payment_id),
        },
        headers=_auth(t1),
    )
    assert confirm.status_code == 200
    assert confirm.json()["status"] == "escrow_held"
    assert confirm.json()["provider_payment_id"] == payment_id
    assert confirm.json()["provider_confirmed_at"] is not None


@pytest.mark.asyncio
async def test_non_buyer_cannot_confirm(client: AsyncClient):
    settings.payment_provider_enabled = True
    t1, _ = await _register(client, "pay12@t.com", "pay12user")
    t2, u2 = await _register(client, "pay13@t.com", "pay13user")
    create = await client.post(
        f"{BASE}/payments/orders",
        json={
            "seller_id": u2["id"],
            "amount_cents": 500,
            "item_title": "Small",
        },
        headers=_auth(t1),
    )
    order_id = uuid.UUID(create.json()["id"])
    payment_id = "pay_z"
    confirm = await client.post(
        f"{BASE}/payments/orders/{order_id}/confirm",
        json={
            "provider_payment_id": payment_id,
            "provider_confirmation_token": _valid_token(order_id, payment_id),
        },
        headers=_auth(t2),
    )
    assert confirm.status_code == 403
