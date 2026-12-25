# KIN — MVP scope (Phase 0)

**Status:** Self-contained MVP cut-line for founder review (**[D] B1** — Approved subject to final MVP doc review as part of **H1**). **Revision 2** — 2026-12-25 (Africa/Tunis).  
**Decisions recorded:** 2026-12-25 (Africa/Tunis) — [founder-approval-list.md](./founder-approval-list.md)  
**Source brief:** [founder-brief.md](./founder-brief.md)  
**Principle:** Design the complete ecosystem; **build progressively**. Do not start Phase 1 engineering until **H1** (or an explicit subset) plus **H2** gates.

**Approved stack:** React Native + Expo + TypeScript · Python + FastAPI · PostgreSQL · Redis · React + TypeScript admin · WebSockets · modular monolith.  
**Not current recommendations:** Flutter, NestJS (historical alternatives only).

This document is the **authoritative MVP cut-line**. Related blueprints remain context; if something conflicts with this file on MVP in/out, **this file wins** until the founder revises **B1** / **H1**.  
**Decision authority:** [founder-approval-list.md](./founder-approval-list.md) remains authoritative for Approved / Deferred / Revised decisions. This file does **not** approve **H1**.

---

## 0. Roadmap mapping (do not renumber)

Agreed roadmap ([roadmap.md](./roadmap.md)):

| Phase | Title |
|-------|--------|
| 0 | Business, product and technical planning |
| 1 | Foundation — auth, database, app structure, design system |
| 2 | KIN Social |
| 3 | KIN Messenger |
| 4 | KIN Market |
| 5 | KIN Studio |
| 6 | Advertising and business accounts |
| 7 | KIN Live |
| 8 | Security, compliance and production readiness |

**MVP = combined Phase 1 + Phase 2 delivery requirements** (Foundation + KIN Social). Requirements below are written for that combined outcome. They do **not** collapse Phase 1 and Phase 2 into one roadmap number.

**Product priority vs phase numbers:** Roadmap keeps Messenger as Phase 3 and Market as Phase 4. **[D] B2** (Market next after Social MVP) and **[D] B3** (Market over Messenger **if forced**) remain product-priority notes. If capacity forces a choice, founder confirms delivery order explicitly — this doc does not invent a conflict resolution beyond recording both.

---

## 1. Objective and users

### 1.1 MVP objective

Ship a **usable Social product** for **18+** users in **Tunisia**, with **account / security / privacy / reporting / moderation / basic admin** foundations strong enough for a **closed alpha → invite Tunisian beta**.

**MVP succeeds when** a Tunisian adult can create a secure account, complete adult-only onboarding, use Social (profile, follow, feed, text+image posts, reactions, comments, notifications, privacy controls), report abuse, and KIN operators can moderate with an audit trail — **without** shipping Market payments, full Messenger, A/V calls, Live, paid ads, advanced Studio marketplace, or doc/biometric ID verification.

### 1.2 Target users (MVP)

| Persona | Job in MVP |
|---------|------------|
| **Member (18+)** | Register, verify email, set up profile, follow, post, engage, control privacy, report/block |
| **Moderator / admin** | Triage reports, enforce actions, view audit log |
| **Founder / ops** | Invite beta users, review abuse/security posture, accept polish bar |

Out of MVP personas as first-class product roles: sellers, buyers (Market), creators (Live/Studio monetization), business ad buyers.

### 1.3 Product positioning (non-negotiable)

- Privacy-first **integrated** ecosystem — **not** a feature-parity clone (**[D] A5**)
- Ads (later) = placements, not private data (**[D] C2**)
- Never sell DMs, ID docs, or biometrics
- No government ID / biometrics on public profiles (**[D] D3**)
- ID / verification ≠ trustworthiness; no fraud-elimination claims (**[D] D1–D2**)
- Proprietary code (**[D] G3**)

---

## 2. Geography, language, age

| Constraint | MVP requirement | Decision |
|------------|-----------------|----------|
| Geography | Tunisia-first invite beta; product copy and policies oriented to Tunisia | Brief + B4 |
| Clients | **Android + iOS** first; **public web client out of MVP** | Brief |
| Languages | **Arabic + French** primary UI; **English** secondary | **[D] A2** |
| Age | **18+** initial launch; no under-18 product path in MVP | **[D] A3** |
| Brand | No public branding push until trademark clearance | **[D] A4** Deferred |

### 2.1 Adult onboarding — DOB vs attestation (not legal conclusions)

**Goal:** Reduce under-age signup risk with honest, operable controls. Exact legal duties for age assurance in Tunisia are **unresolved** pending counsel (**[D] G1**). This section does **not** invent a legal standard or choose a legal age-verification method without **founder + counsel**.

Treat these as **separate controls** (may combine):

| Control | What it is | What it is not |
|---------|------------|----------------|
| **Explicit 18+ attestation** | User affirms “I am 18 or older” (checkbox / confirm step) before account activation | Proof of age; government ID check |
| **Date of birth + calculation** | Collect DOB; compute age server-side; reject if age < 18 | Proof of age; biometric/doc verification |

**Privacy / enforcement tradeoffs (for founder):**

| Approach | Simplicity / UX | Privacy | Enforcement strength |
|----------|-----------------|---------|----------------------|
| Attestation only | Highest simplicity | Least age data stored | Weak — easy to lie; still useful as policy + report hook |
| DOB + calculation | Slightly more friction; needs clear copy | Stores DOB or derived flag — retention decision required | Stronger than attestation alone; still not proof |
| Both | Common pattern | Same as DOB path if DOB stored | Attestation + calculated gate; still not proof |

**Attestation ≠ proof of age.** Doc/biometric age estimation and third-party age-verification vendors are **out of MVP** (aligned with **[D] D4** deferred). Do not market any MVP gate as “guaranteed age-proof.” No legal age-verification method is selected here without founder + counsel.

**Unresolved (OPEN):** M1–M3 in [mvp-open-questions.md](./mvp-open-questions.md) — which controls ship; DOB retention vs derived flag; whether attestation-only is acceptable through invite Tunisian beta.

### 2.2 Invite-only beta (closed alpha → Tunisia invite)

**[D] B4** approved: closed alpha → invite Tunisian beta; exact count deferred.

| Stage | Access model (proposed options) |
|-------|----------------------------------|
| **Closed alpha** | Named testers / founder allowlist; no public registration |
| **Invite Tunisian beta** | Allowlist and/or invite codes (expiry + single-use) and/or admin-issued invites |

**Recommendation (simplest — OPEN for founder):**  
1. **Closed alpha:** email/phone **allowlist** (or admin-created accounts) only.  
2. **Invite beta:** **admin-issued single-use invite codes with expiry** (optional email bind).  

**Explicitly out:** referral / viral invite graphs; public self-registration for beta.

**Unresolved (OPEN):** Exact mechanics choice + invite count — M19, M21, M24 in [mvp-open-questions.md](./mvp-open-questions.md).

---

## 3. Features and user journeys

### 3.1 In-scope feature map

| Area | In MVP (Phase 1+2 combined) |
|------|------------------------------|
| Registration / auth | Email + password; **email verification**; login/logout; recovery; sessions; **optional TOTP** (**[D] E9**) |
| Adult-only onboarding | 18+ controls per §2.1; language preference; basic profile setup |
| Invite gating | No public registration in alpha/beta; allowlist and/or codes per §2.2 |
| Profiles | Display name, bio (limits TBD), avatar image, visibility per privacy model (§3.3) |
| Follow | **Asymmetric follow** / unfollow (**[D] A1**); follower/following lists with AuthZ; follow requests **only if** private model retained |
| Social feed | Home feed of authorized posts (chronological or simple ranking — open questions) |
| Posts | **Text + image** create/view/delete (own); audience control per privacy model |
| Reactions + comments | Minimal reaction set + flat or one-level comments (keep simple) |
| Notifications | In-app (+ push when providers wired) for follow, react, comment, moderation outcomes |
| Privacy + account settings | Visibility, sessions/revoke, optional TOTP, language, policy links |
| Reporting + moderation | Report user/content; queue; hide/remove/warn/suspend/ban; audit |
| Basic admin dashboard | React + TypeScript; role-gated; report queue; user lookup; enforce; audit log; invites |
| Security + audit foundations | TLS, rate limits, secrets hygiene, admin audit, security logging basics |

### 3.2 Core journeys (acceptance-oriented)

**J1 — Register & verify (invite-gated)**  
Invited user → adult onboarding controls → register with email/password → verify email → optional enable TOTP → lands in empty/onboarding Social home.

**J2 — Profile & privacy**  
User sets display name/avatar/bio → adjusts visibility per chosen model → views own profile as others would.

**J3 — Follow & feed**  
User finds/follows another account (or requests follow if private model) → sees authorized posts in home feed → unfollows (or withdraws request).

**J4 — Post text + image**  
User composes text and/or image(s) within limits → upload passes safety checks → post appears to allowed audience → user can delete own post.

**J5 — Engage**  
User reacts and comments → author receives notification → user can remove own reaction/comment where product allows.

**J6 — Block & report**  
User blocks another account → reports content or account with reason → receives confirmation that report was received.

**J7 — Moderation**  
Moderator sees report in queue → opens context → takes action (hide/remove/warn/suspend/ban) → action is audited → reporter may get a non-detailed “action taken / reviewed” notification (exact copy TBD).

**J8 — Account control / deletion**  
User reviews sessions and revokes one → requests account deletion (or completes self-serve delete if shipped) → account becomes inaccessible to others per deletion policy (see §6).

### 3.3 Privacy / follow model — options (OPEN founder decision)

**Ambiguity:** Asymmetric follow (**[D] A1**) does not by itself settle profile privacy, follow requests, feed visibility, or post audience. Founder must choose a model before AuthZ locks in.

| Option | Model | Simplicity / UX | AuthZ complexity |
|--------|-------|-----------------|------------------|
| **A** | **Public-only MVP** — all member profiles and posts are visible to any logged-in member (subject to blocks). Follow is subscribe-to-feed only; no follow requests; no private profiles | Highest simplicity; clearest UX | Lowest AuthZ surface |
| **B** | **Public + private with follow requests** — profiles can be public or private; private requires accepted follow before non-public content is visible; follow requests queue | Familiar; more settings | Higher — requests, accept/deny, audience checks on every read |
| **C** | **Other clear model** — e.g. public profiles + per-post audience only (followers / only-me) without private-account follow requests | Medium | Medium — post ACL without request state machine |

**Recommendation (OPEN — do not treat as decided):** **Option A (Public-only MVP)** for closed alpha / first invite beta — minimizes AuthZ bugs and support load; add Option B or C after Social loops prove stable. Founder may still choose B or C now if private accounts are a launch non-negotiable.

#### Expected behavior matrix (define after choice)

| Behavior | Option A | Option B | Option C (illustrative) |
|----------|----------|----------|-------------------------|
| **Public profiles** | All member profiles readable by logged-in members (minus blocks) | Public accounts yes; private accounts limited | Profiles public; posts may still be restricted |
| **Private / followers-only** | Not offered | Private account = followers-only (after accept) | Per-post followers-only / only-me without private-account flag |
| **Follow / unfollow** | Immediate follow; unfollow immediate | Public: immediate; private: request → accept/deny; unfollow drops access | Immediate follow; unfollow immediate |
| **Follow requests** | N/A | Required for private accounts | N/A unless founder adds |
| **Block / unblock** | Block hides both sides’ content/profiles from each other; blocks follow; unblock restores per model | Same + cancels pending requests | Same |
| **Feed visibility** | Posts from followed accounts (and own), minus blocks | Same, plus only content authorized by privacy/follow state | Same with per-post audience filter |
| **Post audience** | Effectively “all logged-in members” (or “followers” if product still scopes feed to follows — feed composition stays follow-based; **profile/post fetch** is public-to-members) | Public posts vs followers-only as allowed by account type | Explicit audience per post |
| **Direct profile access + API AuthZ** | Profile/post GETs allowed for any authenticated non-blocked viewer | Enforce private/follow/block on **every** profile, post, media, follower-list API | Enforce post audience + block on every read |

**API AuthZ rule (all options):** Never rely on UI hiding alone. Block, ban/suspend, invite-gate, and privacy rules must be enforced server-side on profile, post, media URL, follow-list, and feed endpoints.

**Unresolved (OPEN):** M8 / M25 — choose A, B, or C (and if C, specify rules in one short founder note).

### 3.4 Profile privacy vs post privacy (gap — keep explicit)

These are related but not identical:

- **Profile privacy** — who can see profile fields, avatar, follower lists.
- **Post privacy / audience** — who can see each post.

Even under Option A, document whether follower lists are visible and whether “unlisted” posts exist (default: **no** unlisted; keep MVP simple). Under B/C, state whether private account forces all posts private or allows public posts from a private account (**recommend:** private account ⇒ all posts followers-only).

**Unresolved (OPEN):** M26 — confirm profile vs post coupling for the chosen model.

---

## 4. Functional requirements (testable)

IDs are stable for backlog mapping. Priority: **P0** = MVP must; **P1** = strongly preferred in same release if cheap.

### 4.1 Accounts & auth

| ID | Requirement | Pri |
|----|-------------|-----|
| F-AUTH-01 | User can register with email + password meeting published strength rules **only when invite/allowlist rules allow** (§2.2) | P0 |
| F-AUTH-02 | Full Social use requires **verified email** | P0 |
| F-AUTH-03 | User can log in, log out, and recover account via **email-based** recovery (rate-limited) | P0 |
| F-AUTH-04 | User can list active sessions and **revoke** a session | P0 |
| F-AUTH-05 | User can enable/disable **optional TOTP** | P0 |
| F-AUTH-06 | SMS OTP is **not** required and **not** the default MFA path | P0 |
| F-AUTH-07 | Auth endpoints enforce rate limits (signup, login, recovery, TOTP attempts) | P0 |
| F-INV-01 | Public self-registration is **disabled** for closed alpha and invite Tunisian beta | P0 |
| F-INV-02 | Invite mechanism (allowlist and/or codes and/or admin invites) gates account creation per founder choice | P0 |

### 4.2 Onboarding & age

| ID | Requirement | Pri |
|----|-------------|-----|
| F-AGE-01 | Registration/activation cannot complete without **explicit 18+ attestation** when attestation is in the chosen control set | P0 |
| F-AGE-02 | **If** DOB is collected: server calculates age; age < 18 is rejected with clear copy; no activated under-18 account (one consistent rule) | P0 |
| F-AGE-03 | Age calculation is **not** implied or required when founder chooses attestation-only (no DOB) | P0 |
| F-AGE-04 | Product copy does **not** claim attestation or DOB gate equals proof of age or legal age verification | P0 |
| F-ONB-01 | User can choose UI language among AR / FR / EN (fallback if string missing) | P0 |
| F-ONB-02 | First-run prompts cover profile basics without requiring Market/Messenger | P0 |

### 4.3 Profiles & social graph

| ID | Requirement | Pri |
|----|-------------|-----|
| F-PROF-01 | User can create/update display name, bio, avatar within limits | P0 |
| F-PROF-02 | Profile schema **excludes** government ID numbers and biometric fields | P0 |
| F-PROF-03 | User can **follow** and **unfollow** another user (asymmetric) per chosen privacy model | P0 |
| F-PROF-04 | Follow does **not** require mutual friendship; follow **requests** exist only if Option B (or equivalent) is chosen | P0 |
| F-PROF-05 | Blocked users cannot follow, request follow, or view the blocker’s content/profile per published block rules — **API AuthZ enforced** | P0 |
| F-PROF-06 | Privacy model (Option A/B/C) behaviors in §3.3 are implemented consistently in UI **and** API | P0 |

### 4.4 Posts, feed, engagement

| ID | Requirement | Pri |
|----|-------------|-----|
| F-POST-01 | User can create a post with text, image(s), or both — **images only when §6.4 minimum controls for the current gate are operational** (or founder accepts risk — M11/M27) | P0 |
| F-POST-02 | User can view posts they are authorized to see | P0 |
| F-POST-03 | Author can delete own post; deletion removes it from feed/profile for others | P0 |
| F-POST-04 | Home feed shows posts from accounts the user follows (plus own), respecting blocks/privacy | P0 |
| F-POST-05 | User can add/remove a reaction from a small fixed set | P0 |
| F-POST-06 | User can create/delete own comment on a post | P0 |
| F-POST-07 | Video posts, Stories, Reels-like formats, and Live are **out of scope** | P0 (exclusion) |
| F-POST-08 | Groups/communities are **out of MVP** unless founder explicitly adds them later | P0 (exclusion) |

### 4.5 Notifications

| ID | Requirement | Pri |
|----|-------------|-----|
| F-NOTIF-01 | In-app notifications for: new follower (or follow request events if Option B), reaction, comment on own post, report review outcome (minimal) | P0 |
| F-NOTIF-02 | Realtime delivery path uses **WebSockets** for in-app notification updates when connected | P0 |
| F-NOTIF-03 | Mobile push (FCM/APNs) wired when provider accounts exist — **unresolved ops**; product must degrade gracefully to in-app-only | P1 |

### 4.6 Privacy & account settings

| ID | Requirement | Pri |
|----|-------------|-----|
| F-PRIV-01 | Settings expose visibility controls required by the chosen privacy model (§3.3); Option A may expose an informational “profiles are public to members” state only | P0 |
| F-PRIV-02 | Settings expose sessions, TOTP, language, and links to ToS / Privacy / Guidelines | P0 |
| F-PRIV-03 | User can initiate **account deletion** (self-serve complete **or** request ticket that ops can fulfill — one path must work before invite beta) | P0 |
| F-PRIV-04 | User-facing copy never claims fraud elimination or that verification = trustworthiness | P0 |

### 4.7 Reporting & moderation workflows

| ID | Requirement | Pri |
|----|-------------|-----|
| F-REP-01 | User can report a **post**, **comment**, or **account** with a reason from a fixed taxonomy | P0 |
| F-REP-02 | Duplicate/spam reports from same reporter on same target are rate-limited / coalesced | P0 |
| F-MOD-01 | Reports appear in an admin **queue** with status (new / in progress / closed) | P0 |
| F-MOD-02 | Moderator can **hide** or **remove** content | P0 |
| F-MOD-03 | Moderator can **warn**, **suspend** (time-boxed), or **ban** an account | P0 |
| F-MOD-04 | Every enforce action writes an **audit** record (actor, target, action, reason, timestamp) | P0 |
| F-MOD-05 | Suspended/banned users cannot authenticate into member Social surfaces (clear error) | P0 |
| F-MOD-06 | Simple **appeal** path: user can submit one appeal text for a ban/suspend; appears in admin queue — keep minimal | P1 |
| F-MOD-07 | Suspected CSAM / illegal content: **safe reporting + escalation to counsel / designated responders** — do **not** ask users to download, forward, or upload **copies** of suspected illegal media as “evidence” | P0 |
| F-MOD-08 | Access to sensitive report context is role-gated; access is **audited**; retention labeled with counsel | P0 |

**Realistic moderation posture (MVP):** Human queue first; no requirement for ML auto-moderation at scale. Aim for operable SLAs with small staff (exact hours — **unresolved**). Prefer clear taxonomy (spam, harassment, hate/illegal, sexual/CSAM concern, under-age suspicion, other) over complex multi-stage workflows.

**“Staffed moderation” meaning (explicit):** At least one trained human (founder-designated) can open the queue, take enforce actions, and escalate illegal/CSAM-suspicion cases during published coverage hours for the current gate (alpha vs invite beta). It does **not** mean 24/7 global coverage unless founder staffs that.

### 4.8 Admin dashboard & permissions

| ID | Requirement | Pri |
|----|-------------|-----|
| F-ADM-01 | Admin app is **React + TypeScript**, separate from member mobile UX | P0 |
| F-ADM-02 | At least two roles: **moderator** and **super-admin** with boundaries in §8 | P0 |
| F-ADM-03 | Moderator can search/lookup user by ID/email/username and see report history needed for triage | P0 |
| F-ADM-04 | Super-admin can grant/revoke moderator role; manage invite allowlist/codes | P0 |
| F-ADM-05 | Admin auth is separate high-privilege surface; all admin actions audited | P0 |
| F-ADM-06 | No admin UI for Market, Messenger, Live, ads, or ID vault in MVP | P0 |

---

## 5. Non-functional requirements (testable)

| ID | Requirement | Pri |
|----|-------------|-----|
| NFR-01 | All client↔API traffic uses **TLS** | P0 |
| NFR-02 | Passwords stored with a modern password hash (algorithm chosen in Phase 1; never plaintext/logs) | P0 |
| NFR-03 | Secrets never committed to git; local `.env` / secret manager only | P0 |
| NFR-04 | Rate limits on auth, signup, report, and **media upload** | P0 |
| NFR-05 | Structured logging for auth failures, admin actions, and upload rejections | P0 |
| NFR-06 | Mobile crash reporting enabled for alpha/beta builds | P0 |
| NFR-07 | API health check + basic uptime monitoring before invite beta | P0 |
| NFR-08 | i18n framework supports AR / FR / EN; RTL works for Arabic primary flows | P0 |
| NFR-09 | Core Social flows usable on mid-range Android and current iOS supported by Expo target | P0 |
| NFR-10 | Dependency scanning / SAST in CI before invite beta | P1 |
| NFR-11 | Numeric performance/reliability figures in §11.2 are **proposed targets needing founder approval**, not shipped guarantees | P0 (labeling) |

Avoid premature complexity: no microservices split, no multi-region active-active, no custom search cluster, no E2E messaging crypto in MVP.

---

## 6. Privacy, security, data handling

### 6.1 Privacy controls (MVP)

- Collect only what Social + accounts need: email, password hash, profile basics, posts/media metadata, follows/blocks/requests (if any), reports, sessions, adult-onboarding fields per §2.1, language, invite metadata.
- **Do not collect** for MVP: government ID images, biometrics, SMS phone as default auth, stalking-grade continuous location.
- Ads/analytics warehouses and placement targeting are **out of MVP**.
- Privacy Policy / ToS / Community Guidelines: counsel-reviewed before invite/public beta (**[D] G2**); in-app links required for that gate.

### 6.2 Account deletion & data handling

| Topic | MVP requirement | Notes |
|-------|-----------------|-------|
| Deletion request | User can request or execute deletion from settings (**F-PRIV-03**) | Prefer self-serve soft-delete → hard-delete job if feasible |
| Effect | Profile and posts no longer visible to other users after deletion completes | Timelines **unresolved** — label in policy |
| Soft → hard delete | Soft-delete immediately; hard-delete after a retention window | Window needs founder/legal approval |
| Legal hold | Deletion may be delayed for active abuse/legal holds | Process with counsel (**[D] G4** related) |
| Backups | Hard-delete from primary store; backups expire on backup cycle | Document honestly in Privacy Policy |
| Media objects | Orphaned images removed from object storage after post/account delete | Best-effort with retry job |
| Admin audit logs | Retain audit logs per policy even if user deleted | Minimized fields; counsel on retention |
| Export | Full data export **not** required for MVP unless counsel requires it for beta | **Unresolved** |

**Before invite Tunisian beta, deletion must work** as one reliable path (self-serve **or** ops-fulfilled). Exact retention windows may still be labeled “proposed” if counsel has not finalized numbers — but the **user-visible removal** of profile/posts after deletion completes is required.

### 6.3 Security foundations (MVP)

- Session rotation / revoke; optional TOTP; credential stuffing defenses via rate limits
- AuthZ on every post/profile/media/follow-list read (privacy model + blocks + bans)
- Admin least privilege; audit trail; sensitive report access audited (**F-MOD-08**)
- SECURITY.md private reporting path already in repo; LE request process designed before beta (**[D] G4**)
- No open P0 security issues as a release gate (§11)

### 6.4 Image upload safety controls (credible baseline)

Image posts are **in** MVP product intent, so safety controls are staged. **Media-safety vendors remain deferred** (**[D] E10** — requirements now; providers before **wider public media**).  
**Validation ≠ guaranteed safety.** Controls reduce risk; they do not claim zero illegal or harmful media.

#### 6.4.1 Control catalog

| Control | Intent |
|---------|--------|
| File signature (magic bytes) | Verify content matches an allowed image type — do not trust client MIME alone |
| MIME / extension allowlist | Accept only approved types (e.g. JPEG/PNG/WebP — exact set in Phase 1); reject mismatched extension/MIME/signature |
| Safe decode / re-encode | Decode with a maintained image library; re-encode to a safe raster form where practical; reject failed/malformed decodes |
| Max size / dimensions / count | Hard caps per file, per post, and per user/IP rate |
| EXIF / location strip | Strip geolocation and unnecessary metadata on ingest |
| Storage isolation / ACL | Private bucket/prefix; no public listing; read via authorized URLs; separate from app secrets |
| Rate limits | Per-user and per-IP upload limits; burst controls |
| Malformed reject | Fail closed on truncate/bomb/decompress anomalies within practical limits |
| Malware / content-safety | Requirements documented; provider/hash pipelines per gate below (**[D] E10**) |
| Report illegal content | In-app report taxonomy + human queue; CSAM/illegal suspicion escalates per **F-MOD-07** |
| Restricted access / escalation / evidence | Limit who can view reported media; audit access; preserve **platform-held** evidence under counsel process — **never** instruct users to download/forward/re-upload suspected CSAM/illegal copies as evidence |

#### 6.4.2 Gates (distinguish carefully)

| Gate | Minimum expectation |
|------|---------------------|
| **(1) Closed-alpha minimum** | Signature + MIME/extension checks; size/dim/count caps; EXIF/location strip; storage ACL; rate limits; malformed reject; human report path; **F-MOD-07** escalation path documented; images **disabled** until these are operational **unless** founder explicitly accepts residual risk (M27) |
| **(2) Before invite Tunisian beta** | All of (1) + monitoring of upload rejects/abuse; moderator coverage plan; deletion path for media; counsel-aware illegal-content escalation drill/tabletop; decide whether known-bad hash list or vendor is required (M10) |
| **(3) Before wider public media** | **[D] E10** providers selected/operated for CSAM/content-safety at public scale; documented runbooks; no claim of guaranteed detection |

**Recommendation (OPEN):** Keep **image upload disabled** until gate (1) controls are operational in the environment that serves alpha. Founder records acceptance if images ship earlier.

**Unresolved:** Exact numeric limits (M9); whether invite beta requires E10 vendors (M10); image-disable policy (M27).

---

## 7. Moderation & reporting (ops view)

**Staffing model (realistic):** Small human team; queue prioritized by severity (illegal/CSAM suspicion and under-age first). Do not design MVP around 24/7 global coverage unless founder staffs it. See §4.7 for “staffed moderation” meaning.

**Workflow:** Report → triage → action → audit → (optional) notify reporter that review completed.

**Appeals:** One-step text appeal (P1); no courtroom-grade workflow.

**Sensitive report data:** Moderators see minimum context needed to act; super-admin / counsel path for illegal escalation; access audited (**F-MOD-08**).

**Community Guidelines:** Published with beta (**[D] G2**). Exact illegal categories under Tunisian law — **counsel list unresolved**.

---

## 8. Admin & permissions summary

| Role | Can | Cannot |
|------|-----|--------|
| Member | Social + self settings + report | See others’ reports; ban users; access raw escalation evidence stores |
| Moderator | Queue, enforce content/account actions, view **minimum needed** report context | Change admin roles; manage invites/allowlist (unless granted); access secrets/infra; export bulk PII without audit |
| Super-admin | Roles; invites/allowlist/codes; break-glass user actions; configure dangerous switches | Bypass audit logging; silently access restricted identity vault (N/A in MVP — still no bypass pattern) |

**Boundary note (gap recorded):** Exact list of “dangerous actions” (e.g. hard-delete user, impersonation, bulk export) stays **deferred** to a short founder-approved admin matrix before invite beta — do not invent full RBAC beyond the two roles above.

No production shared “god mode” without audit.

---

## 9. Technical dependencies

| Layer | Dependency | Status |
|-------|------------|--------|
| Mobile | React Native + Expo + TypeScript | **Approved** E1 |
| Backend | Python + FastAPI modular monolith | **Approved** E2/E3 |
| DB / cache | PostgreSQL + Redis | **Approved** E2 |
| Admin | React + TypeScript | **Approved** E6 |
| Realtime | WebSockets | **Approved** E7 |
| Object storage | S3-compatible for images | **Assumption** — required when image posts enabled |
| Email | Transactional email for verify/recovery/invites | **Unresolved** provider |
| Push | FCM / APNs | **Unresolved** |
| Cloud / residency | Hosting region | **Deferred** E4 / E5 |
| Media-safety vendor | CSAM / advanced scanning | **Deferred** E10 (before wider public media) |
| SMS / passkeys | — | **Not default**; evaluate separately E9 |

Repo `src/` stays free of product features until Phase 1 start gates clear. **Stack and approved decisions unchanged** by this revision.

---

## 10. Explicit exclusions (do not silently include)

| Excluded | Notes |
|----------|-------|
| Full **Market** (listings, payments, commission, disputes, delivery) | Roadmap **Phase 4**; next major commerce module after Social (**[D] B2**); Market > Messenger if forced (**[D] B3**) |
| Full **Messenger** / DMs product | Roadmap **Phase 3** |
| A/V **calls** | Out |
| **Studio** paid marketplace depth | Roadmap **Phase 5**; packs first when Studio ships (**[D] C3**) |
| Paid **ads** / business accounts product | Roadmap **Phase 6** (**[D] C2**, **[D] C4**) |
| **Live** streaming | Roadmap **Phase 7** |
| Production-readiness wave as a substitute for early security | Roadmap **Phase 8** is the hardening gate; security baselines still start in Phase 1–2 |
| Doc / **biometric** ID verification | Deferred **[D] D4** |
| Public **web** app | After mobile validation (often with Phase 8 readiness) |
| SMS OTP as default MFA | **[D] E9** |
| Messaging **E2E** encryption | **[D] E8** deferred |
| Groups/communities, video posts, close-friends lists | Post-MVP Social unless founder changes B1 |
| Referral / public registration for beta | §2.2 |
| International launch | After Tunisia validation |
| Selling private data / DM contents for ads | Forever forbidden |

**Sequencing reminder:** After Social MVP (Phase 1+2), roadmap numbers put Messenger at Phase 3 and Market at Phase 4. **If resources force a choice, Market wins (B3)** — founder confirms any reorder explicitly.

---

## 11. Definition of Done vs testing

### 11.1 MVP Definition of Done

MVP (Phase 1+2 combined) is **done** when all of the following are true:

1. **J1–J8** pass on **Android** and **iOS** against the FastAPI backend (staging or equivalent); **J7** also demonstrated on **admin web**.
2. **P0** functional IDs in §4 and **P0** NFRs in §5 are demonstrated (checklist and/or automated tests) — **not** a claim of full coverage of every edge case.
3. Adult onboarding controls per founder choice (§2.1) block under-18 activation in test cases; no false “proof of age” claims in copy.
4. Image path matches §6.4 for the current gate (including disabled-until-ready if that policy holds).
5. Report → queue → enforce → audit works for at least one content report and one account report; **F-MOD-07** path documented.
6. Moderator vs super-admin boundaries verified (moderator cannot grant roles / manage invites unless explicitly granted).
7. Account deletion or fulfilled deletion request removes member-visible profile/posts within the published policy window.
8. **Closed alpha → invite Tunisian beta** path exists (**[D] B4**; mechanics per §2.2).
9. No open **P0 security issues** (definition §11.3); secrets hygiene held.
10. Counsel path: ToS / Privacy / Guidelines ready for the beta gate founder chooses (**[D] G2**); LE process designed (**[D] G4**).
11. Founder accepts **UX polish bar** for Social core flows.
12. Activation / retention / abuse metrics instrumented at a basic level (events exist; numeric targets may still be TBD).

### 11.2 Testing requirements (reconciled with DoD)

| Layer | MVP expectation | Surfaces |
|-------|-----------------|----------|
| Unit | Auth helpers, AuthZ rules, age calculation **when DOB exists**, upload validation | Backend |
| API | Contract tests for auth, invite gate, follow/privacy, post, report, admin enforce, block AuthZ | Backend |
| Integration | Email verification (mail catcher); upload → storage → feed when images enabled | Backend + storage |
| Critical-path automated E2E | Prefer J1, J4, J6 on **one** mobile platform in CI when feasible; admin J7 smoke automated if practical | Android **or** iOS + admin web |
| Manual acceptance | Full **J1–J8** on **Android and iOS**; **J7** on admin web before invite beta | Android, iOS, admin web |
| Security smoke (minimum) | Rate-limit behavior; banned user blocked; block AuthZ on API; admin audit written; upload reject for bad type | API + admin |
| i18n smoke (minimum) | **AR RTL** + **FR** + **EN** for register / post / report | Mobile |
| Regression | Checklist before each invite-beta build | All |

**No full-coverage promises.** Automated tests reduce regression risk; manual acceptance remains required for polish and multi-surface journeys.

**Proposed performance / reliability targets (need founder approval — not guarantees):**

| Target (proposed) | Suggestion |
|-------------------|------------|
| API p95 for feed/post read (staging, small dataset) | < 500 ms |
| Auth login p95 | < 400 ms |
| Crash-free sessions (beta) | > 99% |
| Upload reject correctly on oversize/bad type | 100% of scripted cases |

Record acceptance or revision in [mvp-open-questions.md](./mvp-open-questions.md) (M28).

### 11.3 P0 security issue + release block

**P0 security issue (definition):** A vulnerability or misconfiguration that allows account takeover, auth bypass, privilege escalation to admin/moderator, mass private-data exposure, or unauthenticated/unauthorized access to private media or admin actions — **or** a actively exploited abuse path with severe harm potential that has no practical mitigation.

**Release block:** Invite Tunisian beta (and any wider gate) is **blocked** while any known P0 security issue remains open without an accepted mitigating control. Closed alpha may proceed only with founder-visible risk acceptance documented for residual items that are not P0 under this definition.

---

## 12. Release gates & ops readiness

### 12.1 Phase gates

| Gate | Requirement |
|------|-------------|
| Start Phase 1 code | **H1** (or explicit subset) + **H2**: approved MVP (B1), stack, legal strategy path (G1–G2, G4) |
| Closed alpha | Invite/allowlist only; 18+ controls; SECURITY reporting path; gate (1) image controls or images disabled; basic moderation staffed |
| Invite Tunisian beta | G2 policies linked in-app; moderation SLA plan; crash/auth monitoring; no open P0 vulns; deletion path works; trademark caution (**[D] A4**) for public marketing; gate (2) image controls |
| Wider public media | Gate (3) — media-safety **providers** per **[D] E10** |

### 12.2 Ops readiness checklist

- [ ] On-call or named owner for auth outages and abuse spikes
- [ ] Moderator coverage plan (hours/languages — **unresolved** exact)
- [ ] Incident response draft before invite beta (breach duties — counsel)
- [ ] Backup / restore drill for PostgreSQL once
- [ ] Store listing assets and age questionnaires prepared
- [ ] Processors list started (email, hosting, storage) even if E4/E5 still deferred
- [ ] Illegal-content escalation contact path (counsel / designated) without user-copy evidence requests

---

## 13. Risks, assumptions, unresolved, deferred gaps

### 13.1 Risks (MVP-relevant)

| Risk | Impact | Direction |
|------|--------|-----------|
| Under-age users bypass attestation/DOB | Legal/safety | Honest controls + report path; counsel on duties; no false “guaranteed” claims |
| Image abuse / illegal media | Safety/legal | Staged §6.4 gates; F-MOD-07; E10 before wider public media |
| Privacy model underspecified | AuthZ bugs / UX confusion | Founder chooses A/B/C (§3.3) |
| Weak moderation staffing | Trust damage | Match invite rate to capacity (**[D] B4**) |
| Scope creep (Messenger/Market/video) | Delay | Exclusions + roadmap numbers; B3 note if forced |
| Auth takeover / spam accounts | Abuse | Email verify, invite gate, rate limits, optional TOTP |
| Policy gaps before beta | Compliance | **[D] G1–G2** hard gate for widening invites |

### 13.2 Assumptions (labeled)

- Object storage is available when image posts are enabled.
- Human moderation without ML triage is acceptable at invite-beta scale.
- Self-serve or ops-assisted deletion both can satisfy F-PRIV-03 if one path is reliable.
- Chronological or lightly ranked follow-feed is acceptable (no ML recommender).

### 13.3 Deferred gaps (explicit — keep deferred)

| Gap | Status |
|-----|--------|
| Full admin “dangerous actions” matrix | Deferred — short founder list before invite beta |
| Exact deletion/retention numeric windows | Deferred — counsel + founder; user-visible removal still required |
| Data export before beta | Deferred unless counsel requires |
| E10 vendor selection | Deferred until wider public media (or earlier if M10 says invite beta counts) |
| Legal age-verification method | Deferred — founder + counsel only |
| Referral growth system | Deferred / out of beta |
| Market/Messenger/Live/ads/Studio depth | Deferred to roadmap phases 3–7 |
| Web + international production pack | Largely Phase 8 readiness |

### 13.4 Unresolved (do not invent)

See [mvp-open-questions.md](./mvp-open-questions.md). Broader pack leftovers: [open-questions.md](./open-questions.md).

---

## 14. Progressive delivery context (not MVP scope expansion)

```text
Phase 0  Business, product and technical planning     ← now
Phase 1  Foundation (auth, DB, app structure, design system)
Phase 2  KIN Social                                     ← MVP = Phase 1 + 2
Phase 3  KIN Messenger
Phase 4  KIN Market
Phase 5  KIN Studio
Phase 6  Advertising and business accounts
Phase 7  KIN Live
Phase 8  Security, compliance and production readiness
```

Detail: [roadmap.md](./roadmap.md). Phase exit criteria: [phase-acceptance-criteria.md](./phase-acceptance-criteria.md).

---

## 15. Review artifacts

| Doc | Role |
|-----|------|
| [mvp-review-notes.md](./mvp-review-notes.md) | What changed, gaps, risks, recommendations |
| [mvp-open-questions.md](./mvp-open-questions.md) | Founder decisions still needed for MVP |
| [open-questions.md](./open-questions.md) | Full Phase 0 leftover list (broader than MVP) |

**Non-goals for this revision:** Approving **H1**; changing Approved decision outcomes A1–H3; inventing providers, financials, or legal conclusions; expanding into Phase 1 app code; force-push or merge.
