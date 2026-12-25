"""API v1 router — aggregates all v1 endpoints."""

from fastapi import APIRouter

from api.v1.health import router as health_router

api_router = APIRouter()
api_router.include_router(health_router, tags=["health"])
