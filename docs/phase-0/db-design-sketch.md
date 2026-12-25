# KIN — Database design sketch (Phase 0)

**Status:** Early **sketch** for PostgreSQL (approved — E2). Not a migration plan. Assumptions marked. Aligns to modular monolith modules.  
**Related:** [technical-blueprint.md](./technical-blueprint.md)

---

## 1. Principles

- PostgreSQL as system of record; Redis for sessions, rate limits, queues
- Module-oriented schemas or clear table prefixes (`social_`, `mod_`, …) inside one DB for Phase 1
- No gov ID numbers / biometrics on profile tables (**[D] D3**)
- Soft-delete + audit where enforcement/legal need history
- i18n content in clients; store language preference on user

## 2. Phase 1 domains (proposed)

### Identity / accounts

| Entity | Key fields (sketch) | Notes |
|--------|---------------------|-------|
| `users` | id, email, email_verified_at, password_hash, locale, created_at, deleted_at | 18+ attested at signup |
| `user_profiles` | user_id, display_name, bio, avatar_object_key, visibility | No gov ID / biometrics columns |
| `sessions` | id, user_id, device_label, refresh_hash, expires_at, revoked_at | Or Redis-primary with DB audit |
| `totp_secrets` | user_id, secret_encrypted, enabled_at | Optional TOTP (**[D] E9**) |
| `auth_events` | user_id, type, ip_hash, created_at | Login, verify, revoke |

### Social

| Entity | Key fields (sketch) | Notes |
|--------|---------------------|-------|
| `follows` | follower_id, followee_id, created_at | Asymmetric (**[D] A1**) |
| `posts` | id, author_id, body, audience, created_at, deleted_at | |
| `post_media` | post_id, object_key, media_type, width, height | Object storage refs |
| `reactions` | post_id, user_id, kind | |
| `comments` | id, post_id, author_id, body, created_at | Minimal MVP |
| `blocks` | blocker_id, blocked_id, created_at | |
| `notifications` | id, user_id, type, payload_json, read_at | Fanout via workers/WS |

### Moderation / admin

| Entity | Key fields (sketch) | Notes |
|--------|---------------------|-------|
| `reports` | id, reporter_id, target_type, target_id, reason, status, created_at | |
| `moderation_actions` | id, report_id, actor_id, action, notes, created_at | Audit |
| `admin_roles` | user_id, role | Least privilege |

## 3. Later domains (not Phase 1 tables yet)

- **Market:** listings, listing_reviews, orders, order_events, disputes, commission_ledger (PSP refs only)
- **Messenger:** conversations, messages (E2E requirements deferred — E8)
- **ID vault (after D4):** encrypted artifacts in object storage; metadata table with strict ACL — separate credentials preferred
- **Studio / ads / Live:** packs, campaigns, streams — design when those phases open

## 4. Indexing & scale (assumptions)

- Unique (`follower_id`, `followee_id`); feed query by followee set + `posts.created_at`
- Partial indexes on `deleted_at IS NULL` where useful
- Avoid premature sharding; UUID PKs OK for merge-friendly multi-region later

## 5. Data classification mapping

| Class | Examples | Store |
|-------|----------|-------|
| Public | display_name, public posts | Postgres + CDN for media |
| Private social | restricted audience posts | Postgres + AuthZ |
| Restricted identity | docs/biometrics (later) | Vault — not profile tables |
| Secrets | TOTP, password hashes | Encrypted / one-way; never logged |

## 6. Open design choices

- Feed materialization vs fan-out-on-read at MVP scale
- Notification payload retention
- Whether sessions live primarily in Redis or Postgres
- Media metadata virus/CSAM scan state columns when E10 providers selected
