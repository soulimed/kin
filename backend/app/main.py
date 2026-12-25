"""KIN Backend \u2014 FastAPI application entry point.

Phase 1A foundation: health check, config validation, structured logging.
No production features, auth, or live database connections.
"""

import logging
from contextlib import asynccontextmanager
from collections.abc import AsyncIterator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import settings
from api.v1.router import api_router
from errors import register_error_handlers

logger = logging.getLogger("kin")


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
    logging.basicConfig(
        level=getattr(logging, settings.log_level.upper(), logging.INFO),
        format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
    )
    logger.info("KIN API starting (env=%s, debug=%s)", settings.env, settings.debug)
    yield
    logger.info("KIN API shutting down")


def create_app() -> FastAPI:
    _app = FastAPI(
        title="KIN API",
        description="KIN backend \u2014 Phase 1A foundation (non-production)",
        version="0.0.1",
        docs_url="/api/docs" if settings.debug else None,
        redoc_url="/api/redoc" if settings.debug else None,
        lifespan=lifespan,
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

    return _app


app = create_app()
