# KIN — Privacy Decision Dependency Map

**Purpose:** Show exactly what Phase 1B work is blocked by M8, M25, and M26, and what can proceed independently.

**Status:** PENDING FOUNDER DECISION. This map becomes actionable once M8/M25/M26 are decided.

**Related:** [privacy-decision-paper.md](./privacy-decision-paper.md), [authorization-privacy-rules.md](./authorization-privacy-rules.md)

---

## 1. Decision dependency graph

```
M8 (Privacy model A/B/C)
├── M25 (Behavior matrix confirmation)
│   ├── Profile read AuthZ
│   ├── Post read AuthZ
│   ├── Feed assembly filters
│   ├── Search result filtering
│   ├── Media URL authorization
│   ├── Notification event types
│   ├── Admin moderation context
│   └── Block + follow request interaction
└── M26 (Profile ↔ post coupling)
    ├── Post audience schema
    ├── Post creation UX (audience picker or not)
    └── Post read AuthZ (tight vs loose coupling)
```

M25 and M26 both depend on M8. They can be answered together with M8.

---

## 2. Blocked work — by component

### 2.1 Backend (FastAPI)

| Module | Blocked task | Depends on | Why |
|--------|-------------|-----------|-----|
| `profiles` | Profile read authorization middleware | M8, M25 | Cannot write `is_viewer_authorized(viewer, profile)` without knowing if private profiles exist |
| `profiles` | Follow service | M8 | Option A = simple create/delete; Option B = request state machine with accept/deny |
| `profiles` | Follow request endpoints | M8 | Endpoints exist only under Option B |
| `profiles` | Privacy toggle endpoint | M8 | `PATCH /users/me/privacy` exists only under Option B |
| `social` | Post read authorization | M8, M25, M26 | Rules differ per model; coupling determines whether post has own audience field |
| `social` | Feed assembly query | M8, M25 | Option B feed query must join against follow state and privacy |
| `social` | Post creation (audience field) | M26 | Tight coupling = no field; loose coupling = audience enum on create |
| `search` | Search result filtering | M8, M25 | Private profiles/posts must be excluded for non-followers under B |
| `notifications` | Event type definitions | M8 | Follow request events exist only under Option B |
| `media` | Signed URL authorization | M8, M25 | Media AuthZ inherits from post/profile AuthZ |
| `blocking` | Block + follow request interaction | M8 | Cancelling pending requests on block is Option B only |

### 2.2 Database schema

| Table/column | Depends on | Notes |
|-------------|-----------|-------|
| `user_profiles.is_private` | M8 | Exists only under Option B |
| `follow_requests` table | M8 | Exists only under Option B |
| `follows` table | — | Exists under all options (unblocked) |
| `blocks` table | — | Exists under all options (unblocked) |
| `posts.audience` column | M26 | Exists only under Option C or loose coupling |

### 2.3 Frontend (React Native / Expo)

| Screen/component | Blocked task | Depends on |
|-----------------|-------------|-----------|
| Profile screen | Full vs limited view logic | M8, M25 |
| Profile screen | "Follow" vs "Requested" button state | M8 |
| Settings | Privacy toggle (public/private) | M8 |
| Follow requests screen | Entire screen | M8 (B only) |
| Notifications | Follow request notification type | M8 (B only) |
| Post composer | Audience picker | M26 (C or loose coupling only) |
| Search results | Privacy-aware result display | M8, M25 |
| Feed | Privacy-aware empty states | M8 |

### 2.4 Admin console

| Feature | Depends on |
|---------|-----------|
| User detail — privacy state display | M8 |
| Moderation — context about why content is restricted | M8, M25 |
| Follow request moderation (abuse) | M8 (B only) |

---

## 3. Unblocked work — can proceed now

These components have no dependency on M8/M25/M26 and can begin in Phase 1B independently:

| Component | Why it's unblocked |
|-----------|--------------------|
| **Authentication** — register, login, email verification, TOTP, sessions | Auth is model-independent |
| **Profile creation** — write path (name, bio, avatar upload) | Writing profile data is the same for all options |
| **Post creation** — write path (text, image upload, validation) | Creating a post is the same; only reads differ |
| **Media upload pipeline** — upload, validate, store, generate thumbnail | Upload is model-independent; only URL authorization differs |
| **Blocking** — block/unblock core (create/delete block record) | Block record structure is the same; only follow-request interaction differs |
| **Moderation/reporting** — report creation, review queue | Reporting is model-independent |
| **Admin console foundation** — layout, auth, user list, basic CRUD | Framework-level |
| **Design system** — UI components, theme, typography | Model-agnostic |
| **Backend infrastructure** — project structure, DB setup, Redis, middleware skeleton | Framework-level |
| **Invite system** — invite codes, registration gate | Independent of privacy model |
| **Notification infrastructure** — delivery mechanism, storage | Infrastructure is the same; only event types differ |
| **WebSocket infrastructure** — connection management, auth | Model-independent |

---

## 4. Recommended sequencing

### If M8/M25/M26 are decided before Phase 1B starts (ideal)

```
Week 1-2: Auth + profile write + post write + media upload + block core + infra
Week 3-4: Profile read AuthZ + follow service + post read AuthZ + feed
Week 5-6: Search + notifications + admin + settings + privacy controls
Week 7-8: Integration testing + AuthZ audit + edge cases
```

### If M8/M25/M26 are delayed

```
Week 1-2: Auth + profile write + post write + media upload + block core + infra
Week 3+:  Read authorization is blocked. Can continue:
          - Admin foundation
          - Design system refinements
          - Testing infrastructure
          - Media pipeline hardening
          Cannot continue:
          - Any read-path feature
          - Feed
          - Search
          - Privacy settings
          - Follow requests (if B)
```

**The read path is roughly 50-60% of Social MVP surface area.** Delaying M8/M25/M26 blocks the majority of user-facing features.

---

## 5. Cross-decision interactions

| If M8 = | And M26 = | Then |
|---------|-----------|------|
| A | Tight coupling | Simplest: no privacy state, no audience field, no follow requests. AuthZ = block check only. |
| A | Loose coupling | Unusual but possible: public profiles + per-post audience. Similar to Option C. |
| B | Tight coupling (recommended) | Private account = all posts restricted. No audience field on posts. Follow requests for private accounts. |
| B | Loose coupling | Most complex: private profiles + per-post audience + follow requests. High AuthZ surface. Not recommended for MVP. |
| C | Tight coupling | N/A — C inherently has per-post audience (is loose). |
| C | Loose coupling | Identical to C definition. No follow requests. |

---

## 6. Risk if built on wrong assumption

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Build for Option A, founder chooses B | Major rework: add follow request state machine, private profile AuthZ, schema migration, all read-path endpoints | Wait for decision; or build pluggable AuthZ layer |
| Build for Option B, founder chooses A | Remove code: simpler but wastes effort; migration to drop tables | Lower risk — simpler is easier to reach by removing |
| Build for tight coupling, founder wants loose | Add audience field to posts, modify all read-path queries, add UI picker | Moderate rework |
| Build for loose coupling, founder wants tight | Remove audience field, simplify queries | Lower risk |

**Recommendation:** Wait for the decision. The write path and infrastructure can fill the first 1-2 weeks. The decision should land before read-path work needs to start.
