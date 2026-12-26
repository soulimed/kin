"""Application configuration via environment variables."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    env: str = "development"
    debug: bool = True
    log_level: str = "info"
    host: str = "0.0.0.0"
    port: int = 8000
    cors_origins: list[str] = ["http://localhost:8081", "http://localhost:5173"]

    database_url: str = "postgresql+asyncpg://kin:kin@localhost:5432/kin"
    redis_url: str = ""

    jwt_secret: str = ""
    jwt_algorithm: str = "HS256"
    jwt_issuer: str = "kin-api"
    jwt_audience: str = "kin-app"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 30

    email_verification_expire_hours: int = 24
    password_reset_expire_hours: int = 1

    # Provider gates — fail closed until a real provider is configured.
    identity_verification_provider_enabled: bool = False
    biometric_provider_enabled: bool = False
    identity_verification_required_for_posts: bool = True
    payment_provider_enabled: bool = False

    model_config = {"env_prefix": "BACKEND_", "env_file": ".env", "extra": "ignore"}

    @property
    def jwt_secret_key(self) -> str:
        if self.jwt_secret:
            return self.jwt_secret
        if self.env == "development":
            return "dev-only-insecure-jwt-secret-change-in-production"
        raise ValueError(
            "BACKEND_JWT_SECRET must be set in non-development environments"
        )

    @property
    def async_database_url(self) -> str:
        url = self.database_url
        if url.startswith("postgresql://"):
            url = url.replace("postgresql://", "postgresql+asyncpg://", 1)
        return url

    @property
    def sync_database_url(self) -> str:
        """Synchronous URL for Alembic migrations."""
        url = self.database_url
        if "+asyncpg" in url:
            url = url.replace("+asyncpg", "")
        return url


settings = Settings()
