# TOTP (Time-based One-Time Password) — Deferred to Next Milestone

## Decision

TOTP two-factor authentication is **deferred** from Phase 1B.1 to a subsequent milestone.

## Rationale

1. **Scope management**: Phase 1B.1 establishes the core authentication foundation. Adding TOTP increases the scope significantly (QR code generation, TOTP verification, backup codes, recovery flows).

2. **Dependency on E9 decision**: The privacy decision E9 (Two-Factor Authentication approach) has not been fully evaluated. TOTP implementation should align with the founder's decision on the overall 2FA strategy.

3. **Foundation first**: The current auth system (email/password + email verification + session management) provides a secure baseline. TOTP adds an optional security layer that can be introduced incrementally.

## What Would Be Needed

When TOTP is implemented, it will require:

- **Backend**: `pyotp` library, TOTP secret generation and encrypted storage, QR code URI generation, verification endpoint, backup codes
- **Frontend**: QR code display screen, 6-digit code input, backup codes display and download, enable/disable toggle in settings
- **Database**: New `totp_secrets` table with encrypted secret column
- **Flow changes**: Login flow gains a second step when TOTP is enabled

## Prerequisites

- Founder approval of E9 decision (2FA strategy)
- Phase 1B.1 auth foundation complete and stable
- Decision on whether TOTP is mandatory or optional per-user
