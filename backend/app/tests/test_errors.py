"""Tests for error handling conventions."""

import pytest
from httpx import ASGITransport, AsyncClient

from main import app

pytestmark = pytest.mark.asyncio


@pytest.fixture
async def err_client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


async def test_404_for_unknown_route(err_client: AsyncClient):
    response = await err_client.get("/api/v1/nonexistent")
    assert response.status_code == 404
