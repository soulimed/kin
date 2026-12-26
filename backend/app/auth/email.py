"""Email delivery adapter.

Development: logs redacted tokens to console.
Production: replace with a real email provider (SendGrid, SES, etc.).
No external vendor is selected yet — keep this configurable.

WARNING: Never log full verification or password-reset tokens.
The dev adapter redacts tokens to their first 8 characters.
"""

import logging
from abc import ABC, abstractmethod

from config import settings

logger = logging.getLogger("kin.email")


def _redact_token(token: str) -> str:
    """Show only the first 8 characters of a token for debugging."""
    if len(token) <= 8:
        return "***"
    return token[:8] + "..."


class EmailAdapter(ABC):
    @abstractmethod
    async def send_verification_email(self, to: str, token: str) -> None: ...

    @abstractmethod
    async def send_password_reset_email(self, to: str, token: str) -> None: ...


class DevEmailAdapter(EmailAdapter):
    """Logs email content to console with redacted tokens. Never use in production."""

    async def send_verification_email(self, to: str, token: str) -> None:
        logger.info(
            "[DEV EMAIL] Verification email to %s — token prefix: %s",
            to,
            _redact_token(token),
        )

    async def send_password_reset_email(self, to: str, token: str) -> None:
        logger.info(
            "[DEV EMAIL] Password reset email to %s — token prefix: %s",
            to,
            _redact_token(token),
        )


def get_email_adapter() -> EmailAdapter:
    if settings.env == "production":
        raise NotImplementedError(
            "Production email adapter not configured. "
            "Set up a real email provider before deploying."
        )
    return DevEmailAdapter()
