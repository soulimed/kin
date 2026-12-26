"""API v1 router — aggregates all v1 endpoints."""

from fastapi import APIRouter

from api.v1.health import router as health_router
from auth.router import router as auth_router
from messaging.router import router as messaging_router
from payments.router import router as payments_router
from posts.router import router as posts_router
from profiles.router import router as profiles_router
from relationships.router import router as relationships_router
from verification.router import router as verification_router

api_router = APIRouter()
api_router.include_router(health_router, tags=["health"])
api_router.include_router(auth_router)
api_router.include_router(profiles_router)
api_router.include_router(relationships_router)
api_router.include_router(posts_router)
api_router.include_router(messaging_router)
api_router.include_router(verification_router)
api_router.include_router(payments_router)
