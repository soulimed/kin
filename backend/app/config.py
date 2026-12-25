"""Application configuration via environment variables.

Postgres and Redis URLs are declared as optional architectural boundaries.
Phase 1A does not connect to them.
"""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    env: str = "development"
    debug: bool = True
    log_level: str = "info"
    host: str = "0.0.0.0"
    port: int = 8000
    cors_origins: list[str] = ["http://localhost:8081", "http://localhost:5173"]

    database_url: str = ""
    redis_url: str = ""
    session_secret: str = ""

    model_config = {"env_prefix": "BACKEND_", "env_file": ".env", "extra": "ignore"}


settings = Settings()
