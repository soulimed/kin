"""Health check endpoint."""

from fastapi import APIRouter

from config import settings

router = APIRouter()


@router.get("/health")
async def health_check() -> dict:
    return {
        "status": "healthy",
        "service": "kin-api",
        "version": "0.1.0",
        "phase": "1B.1-auth",
        "production": settings.env == "production",
    }
