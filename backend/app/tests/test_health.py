"""Tests for health endpoint."""

import pytest
from fastapi.testclient import TestClient

from main import app


@pytest.fixture
def client():
    return TestClient(app)


def test_health_returns_200(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200


def test_health_body_shape(client):
    data = client.get("/api/v1/health").json()
    assert data["status"] == "healthy"
    assert data["service"] == "kin-api"
    assert data["version"] == "0.0.1"
    assert data["production"] is False


def test_health_includes_phase(client):
    data = client.get("/api/v1/health").json()
    assert "phase" in data
    assert "1A" in data["phase"]
