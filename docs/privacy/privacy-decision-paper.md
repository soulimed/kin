# KIN — Privacy Decision Paper (M8, M25, M26)

**Purpose:** Present options for the three outstanding privacy decisions so the founder can approve a coherent model before Phase 1B begins.

**Status:** All recommendations are **PENDING FOUNDER APPROVAL**. No decision in this document is treated as approved.

**Related:** [mvp-scope.md](../phase-0/mvp-scope.md) §3.3–§3.4, [founder-approval-list.md](../phase-0/founder-approval-list.md), [privacy-requirements.md](../phase-0/privacy-requirements.md)

---

## 1. Decision M8 — Privacy / Follow Model

### Question
Which privacy model governs KIN Social MVP: **Option A** (public-only), **Option B** (public + private with follow requests), or **Option C** (public profiles + per-post audience)?

### Context
Asymmetric follow is approved (A1). But asymmetric follow alone does not settle:
- Whether profiles can be private (hidden from non-followers)
- Whether follow requires approval from the target
- Whether posts have audience controls
- What "follow" means for content access vs feed subscription

### Options

#### Option A: Public-only MVP

All member profiles and posts are visible to any authenticated member (subject to blocks). Follow is "subscribe to feed" only.

| Advantage | Disadvantage |
|-----------|-------------|
| Simplest to build — lowest AuthZ surface | No private profiles at launch |
| Clearest UX — no follow request queue confusion | Users who want privacy can only block, not restrict |
| Fastest to stabilize and audit | May deter privacy-conscious early adopters |
| Familiar to Twitter/X users | "Privacy-first" claim is weaker without private option |
| Lowest support burden | Competitive disadvantage vs Instagram-like privacy |

**AuthZ complexity:** Low. Every authenticated, non-blocked user can read any profile/post. Only blocks need enforcement.

#### Option B: Public + Private with follow requests

Members choose public or private profile. Private profiles require an accepted follow request before the requester can see posts and follower/following lists.

| Advantage | Disadvantage |
|-----------|-------------|
| Matches user expectation from Instagram | Follow request queue adds state machine complexity |
| Strongest privacy story — aligns with "privacy-first" | Accept/deny UI, notifications, edge cases (block during pending) |
| Users control who sees their content | Every API endpoint must check follow status + privacy state |
| Familiar to most social media users | Higher support load (why can't I see this person?) |
| Protects users in Tunisia's social context | More code paths to audit for AuthZ bugs |

**AuthZ complexity:** High. Every profile/post/media/follower-list read must check: is viewer blocked? Is profile private? If private, does viewer have an accepted follow? This applies to API, deep links, and search results.

#### Option C: Public profiles + per-post audience

All profiles are public (like Option A), but each post has an audience selector: "Everyone" or "Followers only" (or "Only me" for drafts/archive).

| Advantage | Disadvantage |
|-----------|-------------|
| Profiles discoverable (good for growth) | Per-post audience adds complexity to every post read |
| Users control individual post visibility | No "private account" — profile is always visible |
| Simpler than B (no follow request state) | Mixed visibility can confuse users |
| Middle ground between A and B | Follower/following lists still public unless separately hidden |

**AuthZ complexity:** Medium. Profile reads are simple (block check only). Post reads must check audience + follow status + blocks. No follow request state machine.

### Recommendation: **PENDING FOUNDER APPROVAL**

**Recommend Option B** (Public + Private with follow requests) for the following reasons:

1. **Privacy-first positioning** — KIN's core differentiator is privacy. Option B is the only model where users can truly control who sees their content.
2. **Tunisia context** — In Tunisian social culture, many users (especially women) want to control who can see their social activity. Private profiles are a baseline expectation.
3. **Competitive parity** — Every major social platform (Instagram, Twitter/X) offers private accounts. Launching without them invites the question "how is this privacy-first?"
4. **Foundation investment** — Building the follow-request state machine in Phase 1B is a one-time cost. Retrofitting it later means migrating existing follow relationships and re-auditing all AuthZ code.

**If Option B is too complex for the first alpha**, approve Option A for closed alpha only with a committed plan to add Option B before invite beta.

**Default setting recommendation (if B approved):** New accounts default to **private**. This is the privacy-first default. Users can switch to public in settings.

---

## 2. Decision M25 — Behavior Matrix Confirmation

### Question
For whichever option the founder chooses (A, B, or C), confirm the complete behavior matrix from mvp-scope.md §3.3 — covering follow, block, feed, post audience, and direct profile + API AuthZ.

### Proposed behavior matrix for Option B (recommended)

| Behavior | Public account | Private account |
|----------|---------------|----------------|
| **Profile visibility** | Visible to any authenticated, non-blocked member | Limited view (display name, avatar, bio, verification badge, follower/following counts). Full profile + posts visible only to accepted followers |
| **Follower list** | Visible to the account owner and accepted followers | Visible to the account owner and accepted followers only |
| **Following list** | Visible to the account owner and accepted followers | Visible to the account owner and accepted followers only |
| **Follow action** | Immediate — no approval needed | Sends follow request → owner accepts or denies |
| **Unfollow** | Immediate — removes from feed; follower relationship removed | Immediate — loses access to private content |
| **Follow request (pending)** | N/A | Visible to both parties; requester can withdraw; owner can accept/deny |
| **Post visibility** | All posts visible to any authenticated, non-blocked member | All posts visible only to accepted followers + owner |
| **Feed composition** | Posts from followed accounts + own, minus blocks | Same — but private account posts only appear for accepted followers |
| **Search results** | Profile appears in search for any authenticated member | Profile appears in search with limited info (name, avatar, badge); posts do not appear in search results for non-followers |
| **Notifications** | Standard: new follower, like, comment | Standard + follow request received/accepted |
| **Direct profile URL / API** | Returns full profile to authenticated, non-blocked members | Returns limited profile to non-followers; full profile to accepted followers |

### Profile privacy ↔ post audience coupling (for Option B)

**Private account → all posts are followers-only.** A private account cannot publish posts visible to non-followers. This is the simplest and most defensible model — it prevents accidental exposure and reduces AuthZ edge cases.

**Public account → all posts are public** (visible to any authenticated, non-blocked member). Per-post audience is not offered in Option B — this keeps the model clean.

**If the founder wants per-post audience control on public accounts** (a hybrid of B and C), that is a separate decision that adds complexity. Recommend deferring per-post audience to a later release.

### Proposed behavior matrix for Option A (alternative)

| Behavior | All accounts |
|----------|-------------|
| **Profile visibility** | Visible to any authenticated, non-blocked member |
| **Follower/following lists** | Visible to any authenticated, non-blocked member |
| **Follow** | Immediate |
| **Post visibility** | Visible to any authenticated, non-blocked member |
| **Feed** | Posts from followed + own, minus blocks |
| **Search** | Full profiles and posts in results |
| **API AuthZ** | Block check only |

---

## 3. Decision M26 — Profile Privacy vs Post Audience Coupling

### Question
How do profile privacy and post audience relate in the chosen model?

### Options

#### Option 1: Tight coupling (recommended for Option B)
- Private account → all posts followers-only
- Public account → all posts public
- No per-post audience selector
- **Advantage:** Simplest mental model for users; lowest AuthZ complexity; no mixed-visibility edge cases
- **Disadvantage:** No granularity — users who want one public post from a private account must switch account type

#### Option 2: Loose coupling
- Account privacy controls profile visibility
- Each post has its own audience selector (everyone / followers / only-me)
- **Advantage:** Maximum user control
- **Disadvantage:** Confusing UX; "private account with public posts" is paradoxical; much higher AuthZ complexity; harder to explain in AR/FR

#### Option 3: One-way coupling
- Private account → all posts followers-only (cannot override to public)
- Public account → posts default to public but can be set to followers-only
- **Advantage:** Private accounts are truly private; public accounts get some granularity
- **Disadvantage:** Asymmetric rules are harder to explain; moderate AuthZ complexity

### Recommendation: **PENDING FOUNDER APPROVAL**

**Recommend Option 1 (tight coupling)** for MVP.

Rationale: Users understand "private account = only my followers see my stuff." This is how Instagram works. No mixed states, no edge cases, no confusion. Per-post audience control can be added later as an enhancement if users request it.

---

## 4. Blocking behavior specification

Regardless of which privacy model (A, B, or C) is chosen, blocking must be consistent. This specification applies to all options.

### When User A blocks User B

| Aspect | Effect on User B (the blocked user) | Effect on User A (the blocker) |
|--------|--------------------------------------|-------------------------------|
| **Profile visibility** | B cannot see A's profile (returns 404-like response or "user not found") | A cannot see B's profile (mutual invisibility) |
| **Profile discovery** | A does not appear in B's search results | B does not appear in A's search results |
| **Existing follow** | If B follows A: relationship removed immediately. If A follows B: relationship removed immediately | Bidirectional — both follow relationships severed |
| **Pending follow requests** | If B has a pending request to A: cancelled. If A has a pending request to B: cancelled | Both directions cancelled |
| **Posts** | B cannot see any of A's posts (feed, profile, search, direct URL) | A cannot see any of B's posts |
| **Comments** | B's existing comments on A's posts remain but B cannot add new ones. A's existing comments on B's posts remain but are hidden from B's view of their own post | Symmetrical |
| **Likes/reactions** | B cannot like/react to A's content; existing likes from B on A's content are hidden from A | Symmetrical |
| **Mentions/tags** | B cannot mention or tag A. Existing mentions of A by B are de-linked | Symmetrical |
| **Search results** | A's profile, posts, and listings do not appear in B's search | B's profile, posts, and listings do not appear in A's search |
| **Notifications** | B receives no notifications about A's activity. Existing notifications referencing A are suppressed | Symmetrical |
| **Messaging** | B cannot send messages to A. If a DM thread exists, it is hidden from both. Neither can create a new thread | Symmetrical |
| **Marketplace** | B cannot see A's listings or buy from A. A cannot see B's listings or buy from B | Symmetrical |
| **Live** | If A is streaming, B cannot join. If B is streaming, A does not see it in listings | Symmetrical |
| **Direct URL / API** | API returns 404 or empty result — never reveals the block exists. Same behavior as "user not found" | Symmetrical |

### Unblocking

When A unblocks B:
- Mutual invisibility is restored (both can see each other again)
- **Follow relationships are NOT automatically restored** — B must re-follow A (and if A is private, re-request)
- DM thread history is restored if both parties unblock each other
- Previous comments/likes remain in their suppressed state until re-engagement

### Implementation principle

The blocked party should **never be able to distinguish** between being blocked and the other user not existing. All API responses for blocked relationships must be indistinguishable from "not found."

---

## 5. Authorization principles

### Core rules

1. **Backend enforcement is mandatory.** Every API endpoint that returns user content (profile, posts, media, follower lists, messages) must enforce privacy + block rules server-side. Frontend hiding is a UX convenience, not a security measure.

2. **Direct object access is covered.** A user who knows a post ID, media URL, or profile handle must still pass the same AuthZ checks as one navigating through the UI. No "security through obscurity."

3. **Media URLs are authorized.** Pre-signed URLs for media expire and are generated per-request with AuthZ checks. Static public URLs must not exist for content that has access restrictions.

4. **Search respects AuthZ.** Search indexes must exclude blocked relationships. Under Option B, private account posts must not appear in search results for non-followers.

5. **Pagination doesn't leak.** Paginated follower/following lists must respect the viewer's authorization. Under Option B, a non-follower of a private account must not be able to enumerate followers through API pagination.

6. **Admin access is audited.** Admin users can bypass privacy for moderation purposes, but all admin access to restricted content is logged with the admin's identity, timestamp, and reason.

### AuthZ check matrix

| Resource | Check (Option A) | Check (Option B) |
|----------|-------------------|-------------------|
| Profile (full) | authenticated + not blocked | authenticated + not blocked + (public OR accepted follower OR own) |
| Profile (limited) | N/A | authenticated + not blocked → returns limited fields for private non-followed |
| Post | authenticated + not blocked | authenticated + not blocked + (public account OR accepted follower OR own) |
| Post media | Same as post | Same as post |
| Follower list | authenticated + not blocked | authenticated + not blocked + (own OR accepted follower) |
| Following list | authenticated + not blocked | authenticated + not blocked + (own OR accepted follower) |
| Follow request list | N/A | authenticated + own account only |
| Feed | authenticated + followed by viewer + not blocked | authenticated + followed by viewer + not blocked + content authorized by privacy |
| Search results (profiles) | authenticated + not blocked | authenticated + not blocked (limited fields for private) |
| Search results (posts) | authenticated + not blocked | authenticated + not blocked + (public account OR accepted follower) |
| DM thread | authenticated + participant + not blocked | Same |
| Marketplace listing | authenticated + not blocked | authenticated + not blocked (listings are always public if account is public; private account cannot list — or founder decides) |

### Private accounts and marketplace (open sub-question for founder)

If Option B is chosen: can a private account create marketplace listings? Listings are inherently public (they need to be discovered by buyers). Two approaches:

1. **Private account cannot list items** — must switch to public to sell. Simple but restrictive.
2. **Listings are always public regardless of account privacy** — the listing is public, but the seller's profile shows limited info to non-followers. This separates commerce visibility from social privacy.

**Recommend approach 2** — it respects the commerce use case while maintaining social privacy. Mark as **PENDING FOUNDER APPROVAL**.

---

## 6. Dependency map — What M8/M25/M26 block

### Direct dependencies

| Phase 1B component | Blocked by | Why |
|-------------------|-----------|-----|
| `profiles` module — API AuthZ | M8, M25 | Cannot write profile read authorization without knowing if private profiles exist |
| `profiles` module — follow service | M8 | Follow requests exist only under Option B |
| `social` module — post read AuthZ | M8, M26 | Post visibility rules depend on privacy model and coupling |
| `social` module — feed assembly | M8, M25 | Feed query must filter by privacy state under Option B |
| `search` module — result filtering | M8, M25 | Search must respect profile/post privacy rules |
| `notifications` module — event types | M8 | Follow request events exist only under Option B |
| `media` module — URL authorization | M8, M25 | Media AuthZ inherits from post/profile AuthZ |
| Database schema — `follows` table | M8 | Option B needs `follow_requests` table with status; Option A does not |
| Database schema — `user_profiles` | M8 | Option B needs `is_private` boolean; Option A does not |
| Database schema — `posts` | M26 | Tight coupling means no `audience` column needed; loose coupling adds it |
| Frontend — follow button behavior | M8 | "Follow" vs "Request to follow" UX |
| Frontend — profile display | M8, M25 | Full vs limited profile view |
| Frontend — settings screen | M8 | Privacy toggle exists only under Option B/C |
| Admin — user management | M25 | Admin must understand privacy state for moderation context |
| Blocking behavior | M25 | Block + pending follow request interaction exists only under Option B |

### What can proceed without M8/M25/M26

| Component | Why it's unblocked |
|-----------|--------------------|
| Auth module (register, login, email verification, TOTP) | No dependency on privacy model |
| Profile creation (basic fields) | Schema for name/bio/avatar is the same regardless |
| Post creation (write path) | Creating a post is the same; only read authorization differs |
| Media upload pipeline | Upload is the same; only URL authorization differs |
| Moderation / reporting | Report creation is privacy-model-independent |
| Admin console foundation | Basic admin UI doesn't depend on privacy model |
| Design system components | UI components are model-agnostic |
| Backend infrastructure (DB, Redis, project structure) | Framework-level, not feature-level |

### Recommended approach if decisions are delayed

Build the auth, basic profile, and post write paths. Implement **read authorization as a pluggable middleware** that can be configured for Option A, B, or C. This lets engineering start without locking in the wrong model, but it means read-path testing is blocked until the decision lands.
