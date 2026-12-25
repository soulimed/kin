"""KIN Backend — FastAPI application entry point.

Phase 1A foundation: health check, config validation, structured logging.
No production features, auth, or live database connections.
"""

import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import settings
from api.v1.router import api_router
from errors import register_error_handlers

logger = logging.getLogger("kin")


def create_app() -> FastAPI:
    _app = FastAPI(
        title="KIN API",
        description="KIN backend — Phase 1A foundation (non-production)",
        version="0.0.1",
        docs_url="/api/docs" if settings.debug else None,
        redoc_url="/api/redoc" if settings.debug else None,
    )

    _app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    _app.include_router(api_router, prefix="/api/v1")
    register_error_handlers(_app)

    @_app.on_event("startup")
    async def on_startup() -> None:
        logging.basicConfig(
            level=getattr(logging, settings.log_level.upper(), logging.INFO),
            format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
        )
        logger.info(
            "KIN API starting (env=%s, debug=%s)", settings.env, settings.debug
        )

    return _app


app = create_app()
