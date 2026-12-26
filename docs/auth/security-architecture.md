# Phase 1B.1 — Authentication Security Architecture

## Token Storage

| Platform | Mechanism | Persistence | Encryption |
|----------|-----------|-------------|------------|
| **Android** | `expo-secure-store` → Android Keystore | Survives app restart | Hardware-backed |
| **iOS** | `expo-secure-store` → iOS Keychain | Survives app restart | Hardware-backed |
| **Web** | `localStorage` | Survives page reload | None (browser sandbox) |

The storage layer is in `apps/mobile/lib/auth-context.tsx`.  All storage
operations are async.  On web, `localStorage` failures (e.g. quota exceeded in
private browsing) are caught — tokens remain in React state for the current
session but are not persisted.

## JWT Configuration

| Claim | Value | Config var |
|-------|-------|------------|
| `iss` (issuer) | `kin-api` | `BACKEND_JWT_ISSUER` |
| `aud` (audience) | `kin-app` | `BACKEND_JWT_AUDIENCE` |
| `alg` | `HS256` | `BACKEND_JWT_ALGORITHM` |
| `exp` | 30 min | `BACKEND_ACCESS_TOKEN_EXPIRE_MINUTES` |

Both `iss` and `aud` are **required** in every access token.  Tokens with
missing, incorrect, or absent issuer/audience claims are rejected.

## Refresh Token Rotation

Refresh tokens are single-use.  On rotation:

1. The existing session row is locked with `SELECT … FOR UPDATE` (PostgreSQL).
2. `is_revoked` is set to `True` on the old session.
3. A new session with a new refresh token hash is created.
4. Both operations happen within the same database transaction.

On SQLite (tests), `WITH FOR UPDATE` is a no-op — SQLite serialises writes,
so concurrency is not a concern in the test suite.  The locking behaviour is
only effective on PostgreSQL.

## Rate Limiting

**Current state: development-only, in-process.**

The rate limiter uses a bounded `OrderedDict` (LRU with max 10,000 keys) to
prevent unbounded memory growth.  Limits:

| Endpoint | Max requests / 5 min |
|----------|---------------------|
| `/register` | 10 |
| `/login` | 10 |
| `/refresh` | 20 |
| `/verify-email` | 5 |
| `/resend-verification` | 10 |
| `/request-password-reset` | 10 |
| `/reset-password` | 5 |

### Production Prerequisite

> **Redis-backed rate limiting is required before any multi-worker or
> non-local deployment.**

The in-process limiter is per-worker and non-persistent.  Replace it with a
Redis-backed solution (e.g. `slowapi` with Redis, or a Redis INCR/EXPIRE
pattern).  The `BACKEND_REDIS_URL` config field already exists.

### Trusted Proxies

`X-Forwarded-For` is trusted **only when the direct client is a loopback
address** (127.x or ::1).  In production behind a reverse proxy, ensure the
FastAPI process only accepts connections from the proxy.

## Database

### Migrations

Migration `001_create_auth_tables` uses cross-dialect `sa.Uuid` (not
`postgresql.UUID`), consistent with the SQLAlchemy models.  The migration is
tested against SQLite in CI and is compatible with PostgreSQL.

### Foreign Keys

All `user_id` columns in `email_verification_tokens`, `password_reset_tokens`,
and `sessions` have `ForeignKey("users.id", ondelete="CASCADE")`.  Deleting a
user cascades to all related tokens and sessions.

## Email Delivery

- **Development:** `DevEmailAdapter` logs redacted token prefixes (first 8
  chars) to the console.  Full tokens are never logged.
- **Production:** `get_email_adapter()` raises `NotImplementedError`.  A real
  email provider must be configured before deployment.

## Environment Variables

| Variable | Required | Default | Notes |
|----------|----------|---------|-------|
| `BACKEND_JWT_SECRET` | Prod only | Dev fallback | Must be set for non-development |
| `BACKEND_JWT_ISSUER` | No | `kin-api` | |
| `BACKEND_JWT_AUDIENCE` | No | `kin-app` | |
| `BACKEND_JWT_ALGORITHM` | No | `HS256` | |
| `BACKEND_DATABASE_URL` | Yes | PostgreSQL localhost | |
| `BACKEND_REDIS_URL` | Prod | Empty | Required for distributed rate limiting |
| `BACKEND_ENV` | No | `development` | |

## Production Deployment Blockers

1. **Redis-backed rate limiting** — the in-process limiter does not work across
   workers or survive restarts.
2. **Production email adapter** — no email provider is configured yet.
3. **JWT secret** — `BACKEND_JWT_SECRET` must be set to a strong random value.
4. **TOTP/2FA** — deferred to next milestone (see `docs/auth/totp-deferred.md`).
