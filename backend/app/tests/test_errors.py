"""Tests for error handling conventions."""

import pytest
from fastapi.testclient import TestClient

from main import app


@pytest.fixture
def client():
    return TestClient(app)


def test_404_for_unknown_route(client):
    response = client.get("/api/v1/nonexistent")
    assert response.status_code == 404
