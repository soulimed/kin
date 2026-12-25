# KIN — Authorization and Privacy Rules

**Purpose:** Define the access control rules that every API endpoint must enforce, for each privacy model option. These rules become the backend authorization specification once the founder chooses a model.

**Status:** PENDING FOUNDER DECISION on M8. This document defines rules for all three options. After M8 is decided, the chosen option's rules become normative and the others are archived.

**Related:** [privacy-decision-paper.md](./privacy-decision-paper.md), [mvp-scope.md](../phase-0/mvp-scope.md) §3.3, [security-architecture.md](../phase-0/security-architecture.md) §4

---

## 1. Foundational AuthZ principles

These apply regardless of which privacy model is chosen.

### 1.1 Server-side enforcement is mandatory

Every rule below must be enforced by the API layer. Frontend code may hide UI elements for convenience, but the API must independently verify authorization. A request that bypasses the UI must receive the same access control.

### 1.2 Blocks produce "not found"

When User A has blocked User B (or vice versa), API responses to B about A's resources must be indistinguishable from "user does not exist" or "resource does not exist." The API must never reveal that a block is in place.

### 1.3 Bans override all access

A banned/suspended user cannot access any user-facing API endpoint. Ban checks run before privacy/follow checks.

### 1.4 Invite gate

During closed alpha and invite beta, only users with valid invites can register. The invite gate is independent of privacy model.

### 1.5 Admin bypass with audit

Admin users can access restricted content for moderation. Every admin access to restricted content is logged: admin identity, resource accessed, timestamp, action type, stated reason (where the admin tool collects one).

---

## 2. User states

| State | Access level |
|-------|-------------|
| **Unauthenticated** | No access to any user content. Can reach public endpoints: health check, login, register (if invite valid) |
| **Authenticated, active** | Full access per privacy model rules below |
| **Authenticated, email unverified** | Limited access — can complete verification flow only |
| **Suspended** | No access to user-facing endpoints; can appeal via designated channel |
| **Banned** | No access; session revoked |
| **Deleted** | Account no longer exists; all requests return 401/404 |

---

## 3. Relationship states

### 3.1 Follow states

| State | Exists in Option A | Exists in Option B | Exists in Option C |
|-------|-------------------|-------------------|-------------------|
| **None** | ✓ | ✓ | ✓ |
| **Following** | ✓ (immediate) | ✓ (immediate for public; after accept for private) | ✓ (immediate) |
| **Requested** | ✗ | ✓ (private target only) | ✗ |

### 3.2 Block states

| State | Description |
|-------|-------------|
| **None** | No block |
| **A blocks B** | Bidirectional invisibility. Both follow relationships severed. Pending requests cancelled. |
| **Mutual block** | Same as one-way — both are invisible to each other. Unblocking one side restores that side's view only if the other has also unblocked. |

---

## 4. Option A rules — Public-only MVP

### Profile endpoints

| Endpoint | Rule |
|----------|------|
| `GET /users/{id}` | Authenticated + not blocked → full profile |
| `GET /users/{id}/followers` | Authenticated + not blocked → full list (paginated) |
| `GET /users/{id}/following` | Authenticated + not blocked → full list (paginated) |
| `GET /users/search` | Authenticated → results exclude blocked users |

### Follow endpoints

| Endpoint | Rule |
|----------|------|
| `POST /users/{id}/follow` | Authenticated + not blocked + not self → immediate follow |
| `DELETE /users/{id}/follow` | Authenticated + following → immediate unfollow |

### Post endpoints

| Endpoint | Rule |
|----------|------|
| `GET /posts/{id}` | Authenticated + not blocked by author → post |
| `GET /users/{id}/posts` | Authenticated + not blocked → paginated posts |
| `GET /feed` | Authenticated → posts from followed + own, excluding blocked |
| `POST /posts` | Authenticated → create post |
| `DELETE /posts/{id}` | Authenticated + is author (or admin) → delete |

### Media endpoints

| Endpoint | Rule |
|----------|------|
| `GET /media/{id}` | Same rule as the post/profile the media belongs to |
| Signed URL generation | AuthZ check at generation time; URL expires; no static public URLs |

---

## 5. Option B rules — Public + Private with follow requests

### Account privacy state

Each account has a boolean `is_private` (default: TBD — see founder review). When toggled:
- **Public → Private:** Existing followers are retained. No retroactive follow requests. Posts become restricted to followers only.
- **Private → Public:** All posts become visible to any authenticated non-blocked user. Pending follow requests are automatically accepted (or discarded — TBD per founder preference).

### Profile endpoints

| Endpoint | Rule |
|----------|------|
| `GET /users/{id}` (public account) | Authenticated + not blocked → full profile |
| `GET /users/{id}` (private account, follower) | Authenticated + not blocked + accepted follower → full profile |
| `GET /users/{id}` (private account, non-follower) | Authenticated + not blocked → limited profile: display name, avatar, bio, badge, follower count, following count, `is_private: true` |
| `GET /users/{id}/followers` | Authenticated + not blocked + (own OR accepted follower) → list |
| `GET /users/{id}/following` | Authenticated + not blocked + (own OR accepted follower) → list |
| `GET /users/search` | Authenticated → profiles with limited fields for private non-followed accounts; posts from private accounts excluded |

### Follow endpoints

| Endpoint | Rule |
|----------|------|
| `POST /users/{id}/follow` (target is public) | Authenticated + not blocked + not self → immediate follow |
| `POST /users/{id}/follow` (target is private) | Authenticated + not blocked + not self + not already following/requested → creates follow request (pending) |
| `POST /follow-requests/{id}/accept` | Authenticated + is target → accept; creates follow relationship |
| `POST /follow-requests/{id}/deny` | Authenticated + is target → deny; deletes request |
| `DELETE /users/{id}/follow` (following) | Authenticated → immediate unfollow; loses access to private content |
| `DELETE /follow-requests/{id}` | Authenticated + is requester → withdraw request |
| `GET /follow-requests` | Authenticated → own pending incoming requests |

### Post endpoints

| Endpoint | Rule |
|----------|------|
| `GET /posts/{id}` (author's account is public) | Authenticated + not blocked by author → post |
| `GET /posts/{id}` (author's account is private) | Authenticated + not blocked + (is author OR accepted follower) → post |
| `GET /users/{id}/posts` (public account) | Authenticated + not blocked → paginated posts |
| `GET /users/{id}/posts` (private account) | Authenticated + not blocked + (is owner OR accepted follower) → paginated posts |
| `GET /feed` | Authenticated → posts from followed + own, excluding blocked; private account posts only for accepted followers |
| `POST /posts` | Authenticated → create post (audience determined by account privacy state under tight coupling) |

### Edge cases

| Scenario | Behavior |
|----------|----------|
| A follows public B; B switches to private | A remains a follower — no re-request needed |
| A has pending request to B; B switches to public | Pending request auto-accepted (or auto-discarded if founder prefers) |
| A blocks B while B has a pending follow request to A | Request cancelled; block takes effect |
| A is private; B follows A; A blocks B | Follow removed; B sees A as "not found" |
| A is private; B unfollows A; B re-follows A | B must send a new follow request |
| A is private; A follows B (public) | A's follow is immediate — A's privacy does not affect outgoing follows |

---

## 6. Option C rules — Per-post audience

### Profile endpoints

Same as Option A (all profiles are public, subject to blocks).

### Follow endpoints

Same as Option A (immediate follow, no requests).

### Post endpoints

| Endpoint | Rule |
|----------|------|
| `POST /posts` | Authenticated → create post with `audience` field: `everyone` (default) or `followers` |
| `GET /posts/{id}` (audience: everyone) | Authenticated + not blocked by author → post |
| `GET /posts/{id}` (audience: followers) | Authenticated + not blocked + (is author OR follower of author) → post |
| `GET /users/{id}/posts` | Authenticated + not blocked → paginated; `followers` posts omitted for non-followers |
| `GET /feed` | Authenticated → followed + own; `followers` posts visible only if following author |
| `GET /posts/search` | `followers` posts excluded for non-followers |

### Edge cases

| Scenario | Behavior |
|----------|----------|
| A creates followers-only post; B unfollows A | B can no longer see the post |
| A creates followers-only post; A changes post to everyone | Post becomes visible to all |
| A is blocked by B; A searches | B's posts (all audiences) excluded from A's results |

---

## 7. Blocking — full specification (all options)

### 7.1 Creating a block

**Trigger:** `POST /users/{id}/block`

**Immediate effects:**
1. Both follow relationships removed (A→B and B→A)
2. All pending follow requests between A and B cancelled (Option B)
3. Block record created: `blocker_id`, `blocked_id`, `created_at`
4. Notifications referencing the other party suppressed (not deleted, just hidden)
5. Any active DM thread hidden from both parties

### 7.2 Access during block

For the blocked party (and symmetrically for the blocker):
- Profile endpoints return 404 / "not found"
- Posts by the other party are excluded from feed, search, and direct access
- Media URLs for the other party's content return 403 at signed-URL generation
- Follow/unfollow/request endpoints for the other party return 404
- Mention/tag attempts fail silently or return an error
- The other party does not appear in any list (search, followers, following, suggestions)

### 7.3 Unblocking

**Trigger:** `DELETE /users/{id}/block`

**Effects:**
1. Block record removed
2. Mutual visibility restored (if the other party has not also blocked)
3. Follow relationships are **not** restored — must be re-established
4. DM thread restored (if both parties have unblocked and thread still exists)

### 7.4 Admin block override

Admins can view blocked relationships for moderation (e.g., investigating harassment). This access is audited per §1.5.

---

## 8. Rate limits relevant to AuthZ

| Action | Limit (proposal) | Rationale |
|--------|-------------------|-----------|
| Follow/unfollow | 100/hour per user | Prevent follow/unfollow spam |
| Follow requests sent | 50/hour per user | Prevent request spam |
| Block/unblock | 50/hour per user | Prevent block cycling |
| Profile views (by viewer) | 1000/hour | Prevent scraping |
| Search queries | 100/hour per user | Prevent enumeration |

Exact limits are implementation details for Phase 1B — not part of the founder's privacy decision.

---

## 9. Data model implications

### Option A additions (beyond base schema)

```
follows (follower_id, followed_id, created_at)
blocks (blocker_id, blocked_id, created_at)
```

### Option B additions

```
user_profiles.is_private (boolean, default TBD)
follows (follower_id, followed_id, created_at)
follow_requests (requester_id, target_id, status, created_at, resolved_at)
  status: pending | accepted | denied | withdrawn | cancelled_by_block
blocks (blocker_id, blocked_id, created_at)
```

### Option C additions

```
follows (follower_id, followed_id, created_at)
blocks (blocker_id, blocked_id, created_at)
posts.audience (enum: everyone | followers, default: everyone)
```

**These are schema direction, not DDL.** Actual migration files are a Phase 1B task.
