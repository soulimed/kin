# Profile Database Schema — Phase 1B.2

## Design principles

1. **User.username is the single source of truth** for usernames. Profile does
   not duplicate it.
2. **No privacy fields** until M8/M25/M26 decisions are approved. No
   `visibility`, `is_private`, or related columns exist.
3. **Profile contains only profile-specific data**: bio, avatar metadata,
   completion state.
4. **Database-level uniqueness** for username via `User.username_normalized`.

## Tables

### users (modified by migration 002)

| Column | Type | Constraint | Notes |
|--------|------|-----------|-------|
| id | Uuid | PK | |
| email | String(320) | UNIQUE, NOT NULL, INDEX | |
| password_hash | Text | NOT NULL | bcrypt |
| display_name | String(100) | NOT NULL | |
| username | String(30) | UNIQUE, NOT NULL, INDEX | Canonical username |
| **username_normalized** | **String(30)** | **UNIQUE, NOT NULL, INDEX** | **Added by migration 002.** `lower(username)`. DB-enforced case-insensitive uniqueness. |
| is_email_verified | Boolean | DEFAULT FALSE | |
| is_active | Boolean | DEFAULT TRUE | |
| is_adult_attested | Boolean | DEFAULT FALSE | |
| created_at | DateTime(tz) | server_default=now() | |
| updated_at | DateTime(tz) | server_default=now() | |

### profiles (created by migration 002)

| Column | Type | Constraint | Notes |
|--------|------|-----------|-------|
| id | Uuid | PK | |
| user_id | Uuid | FK(users.id) CASCADE, UNIQUE, NOT NULL, INDEX | 1:1 with User |
| bio | String(300) | NULLABLE | |
| avatar_url | String(512) | NULLABLE | HTTPS metadata only; backend never fetches |
| profile_completed_at | DateTime(tz) | NULLABLE | Set once during onboarding |
| edit_count | Integer | DEFAULT 0 | Incremented on each change |
| created_at | DateTime(tz) | server_default=now() | |
| updated_at | DateTime(tz) | server_default=now() | |

**Not in profiles:** username, username_normalized, display_name, visibility,
is_private — these are either on User or intentionally absent.

## Migration 002 behavior

The migration `002_create_profiles` performs a safe multi-step transition:

1. **Add column:** `username_normalized` to `users` (initially nullable for backfill).
2. **Backfill:** `UPDATE users SET username_normalized = lower(username)`.
3. **Enforce:** Alter to NOT NULL.
4. **Constrain:** Create unique constraint `uq_users_username_normalized`.
5. **Index:** Create unique index `ix_users_username_normalized`.
6. **Create table:** `profiles` with the schema above.
7. **Backfill:** Create one profile row per existing user.

**Downgrade** drops `profiles` table, the index, the constraint, and the column.

## Transactional registration

`register_user()` creates both the User and Profile records in the same
database transaction. If either fails, neither persists.

## Lazy backfill

`ensure_profile()` creates a profile on-the-fly for users who existed before
migration 002 but whose profile row is missing (e.g., if the migration backfill
was interrupted). This is a safety net, not the primary creation path.

## PostgreSQL vs SQLite

- Tests run against in-memory SQLite for CI speed.
- `username_normalized` unique constraint works identically on both engines.
- `SELECT ... FOR UPDATE` (used in auth refresh) is ignored by SQLite.
- PostgreSQL-specific behaviors (concurrent writes, row-level locking) are
  not tested in the current suite. This is a known limitation.
