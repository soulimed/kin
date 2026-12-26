# Profile API — Phase 1B.2

All profile endpoints are **owner-only**. There are no cross-user profile lookup
endpoints. Profile data is not exposed to other users until privacy decisions
M8/M25/M26 are approved by the founder.

## Authentication

Every endpoint requires a valid `Authorization: Bearer <access_token>` header.
Requests without a valid token receive `401 UNAUTHORIZED`.

## Endpoints

### GET /api/v1/profiles/me

Retrieve the authenticated user's profile. If no profile row exists (pre-migration
user), one is created automatically in the same transaction.

**Response** `200 OK`

```json
{
  "id": "uuid",
  "user_id": "uuid",
  "display_name": "string",
  "username": "string",
  "bio": "string | null",
  "avatar_url": "string | null",
  "profile_completed_at": "datetime | null",
  "is_complete": true,
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

`display_name` and `username` are read from the `User` record (single source of
truth), not from the `Profile` table.

---

### PATCH /api/v1/profiles/me

Update the authenticated user's profile. Only fields present in the request body
are modified. Unknown fields are silently ignored (mass-assignment prevention).

**Rate limit:** 10 requests per 5 minutes per user.

**Request body** (all fields optional)

| Field | Type | Constraints |
|-------|------|-------------|
| `display_name` | `string` | 1–100 chars, trimmed |
| `username` | `string` | 3–30 chars, `[a-z0-9_]`, normalized to lowercase, not reserved |
| `bio` | `string \| null` | 0–300 chars, trimmed |
| `avatar_url` | `string \| null` | HTTPS only, max 512 chars, valid host required |

Protected fields (`id`, `user_id`, `edit_count`, `profile_completed_at`,
`created_at`, `updated_at`) cannot be set via this endpoint.

**Response** `200 OK` — same shape as GET.

**Errors:**
- `409 USERNAME_TAKEN` — normalized username already exists
- `422` — validation failure
- `429 RATE_LIMITED` — exceeded rate limit

---

### POST /api/v1/profiles/me/complete

One-time profile completion during onboarding. Sets `profile_completed_at` and
cannot be called again after completion.

**Rate limit:** 5 requests per 5 minutes per user.

**Request body** (required fields)

| Field | Type | Constraints |
|-------|------|-------------|
| `display_name` | `string` | 1–100 chars, trimmed |
| `username` | `string` | 3–30 chars, `[a-z0-9_]`, normalized, not reserved |
| `bio` | `string \| null` | 0–300 chars, trimmed |

**Response** `201 Created` — same shape as GET, with `is_complete: true`.

**Errors:**
- `409 PROFILE_ALREADY_COMPLETE` — profile was already completed
- `409 USERNAME_TAKEN` — normalized username already exists
- `422` — validation failure

---

### GET /api/v1/profiles/check-username/{username}

Check whether a username is available. Returns minimal information only —
never reveals user IDs, emails, profiles, or any account data.

**Rate limit:** 30 requests per 5 minutes per IP.

**Response** `200 OK`

```json
{
  "username": "string",
  "available": true,
  "normalized": "string"
}
```

The authenticated user's own current username is reported as available.

**Errors:**
- `400 INVALID_USERNAME` — invalid format, too short/long, reserved
- `429 RATE_LIMITED` — exceeded rate limit

## Username rules

- 3–30 characters
- Lowercase letters, digits, and underscores only: `[a-z0-9_]`
- Normalized to lowercase (case-insensitive uniqueness)
- Uniqueness enforced at the database level via `User.username_normalized`
- Reserved names rejected: `admin`, `api`, `auth`, `help`, `kin`, `login`,
  `logout`, `me`, `moderator`, `null`, `profile`, `register`, `root`,
  `settings`, `support`, `system`, `undefined`, `user`, `administrator`

## Avatar URL rules

- HTTPS scheme required
- Maximum 512 characters
- Must include a valid host
- `http://`, `javascript:`, `data:`, `file:`, `ftp://` and other schemes are rejected
- The backend never fetches user-provided URLs
- Designed to be replaced by a controlled media-storage key in the future
