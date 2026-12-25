"""Email delivery adapter.

Development: logs tokens to console.
Production: replace with a real email provider (SendGrid, SES, etc.).
No external vendor is selected yet — keep this configurable.
"""

import logging
from abc import ABC, abstractmethod

from config import settings

logger = logging.getLogger("kin.email")


class EmailAdapter(ABC):
    @abstractmethod
    async def send_verification_email(self, to: str, token: str) -> None: ...

    @abstractmethod
    async def send_password_reset_email(self, to: str, token: str) -> None: ...


class DevEmailAdapter(EmailAdapter):
    """Logs email content to console. Never use in production."""

    async def send_verification_email(self, to: str, token: str) -> None:
        logger.info(
            "[DEV EMAIL] Verification email to %s — "
            "verify at: /api/v1/auth/verify-email?token=%s",
            to,
            token,
        )

    async def send_password_reset_email(self, to: str, token: str) -> None:
        logger.info(
            "[DEV EMAIL] Password reset email to %s — "
            "reset at: /api/v1/auth/reset-password with token",
            to,
        )


def get_email_adapter() -> EmailAdapter:
    if settings.env == "production":
        raise NotImplementedError(
            "Production email adapter not configured. "
            "Set up a real email provider before deploying."
        )
    return DevEmailAdapter()
