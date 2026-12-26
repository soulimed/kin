"""Tests for health endpoint."""

import pytest
from httpx import ASGITransport, AsyncClient

from main import app

pytestmark = pytest.mark.asyncio


@pytest.fixture
async def health_client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


async def test_health_returns_200(health_client: AsyncClient):
    response = await health_client.get("/api/v1/health")
    assert response.status_code == 200


async def test_health_body_shape(health_client: AsyncClient):
    data = (await health_client.get("/api/v1/health")).json()
    assert data["status"] == "healthy"
    assert data["service"] == "kin-api"
    assert data["version"] == "0.1.0"
    assert data["production"] is False


async def test_health_includes_phase(health_client: AsyncClient):
    data = (await health_client.get("/api/v1/health")).json()
    assert "phase" in data
    assert "1B.1" in data["phase"]
