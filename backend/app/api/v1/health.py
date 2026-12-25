"""Health check endpoint."""

from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
async def health_check() -> dict:
    return {
        "status": "healthy",
        "service": "kin-api",
        "version": "0.0.1",
        "phase": "1A-foundation",
        "production": False,
    }
