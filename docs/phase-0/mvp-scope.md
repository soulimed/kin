# KIN — MVP scope (Phase 0)

**Status:** Self-contained MVP cut-line for founder review (**[D] B1** — Approved subject to final MVP doc review as part of **H1**).  
**Decisions recorded:** 2026-12-25 (Africa/Tunis) — [founder-approval-list.md](./founder-approval-list.md)  
**Source brief:** [founder-brief.md](./founder-brief.md)  
**Principle:** Design the complete ecosystem; **build progressively**. Do not start Phase 1 engineering until **H1** (or an explicit subset) plus **H2** gates.

**Approved stack:** React Native + Expo + TypeScript · Python + FastAPI · PostgreSQL · Redis · React + TypeScript admin · WebSockets · modular monolith.  
**Not current recommendations:** Flutter, NestJS (historical alternatives only).

This document is the **authoritative MVP cut-line**. Related blueprints remain context; if something conflicts with this file on MVP in/out, **this file wins** until the founder revises **B1** / **H1**.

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

### 2.1 18+ enforcement approach (realistic — not legal conclusions)

**Goal:** Reduce under-age signup risk with honest, operable controls. Exact legal duties for age assurance in Tunisia are **unresolved** pending counsel (**[D] G1**). This section does **not** invent a legal standard.

**MVP approach (testable product controls):**

1. **Age gate at registration:** User must affirm they are **18 or older** before account creation completes. UI copy in AR/FR/EN as available.
2. **Date of birth (or age affirmation) capture:** Collect the minimum needed to enforce “18+” (exact fields — see [mvp-open-questions.md](./mvp-open-questions.md)). Reject if calculated age < 18.
3. **Terms acceptance:** User accepts Terms / Community rules that state 18+ (counsel-reviewed drafts before public/invite beta — **[D] G2**).
4. **No minor UX path:** No “parental consent,” child profiles, or under-18 modes in MVP.
5. **Reporting & enforcement:** Reports for suspected under-age accounts enter the moderation queue; operators can suspend/ban. Evidence retention for enforcement — **assumption**, counsel to confirm.
6. **Store policies:** App Store / Play age rating and questionnaire completed consistently with 18+ (**ops readiness**).
7. **What MVP does *not* claim:** Government ID checks, biometric age estimation, or third-party age-verification vendors are **out of MVP** (aligned with **[D] D4** deferred). Do not market the gate as “guaranteed age-proof.”

**Unresolved (founder/counsel):** Whether DOB is stored long-term vs derived “is_adult” flag; whether additional assurance is required before invite beta vs only before wider public launch — see [mvp-open-questions.md](./mvp-open-questions.md).

---

## 3. Features and user journeys

### 3.1 In-scope feature map

| Area | In MVP |
|------|--------|
| Registration / auth | Email + password; **email verification**; login/logout; recovery; sessions; **optional TOTP** (**[D] E9**) |
| Adult-only onboarding | 18+ gate; language preference; basic profile setup |
| Profiles | Display name, bio (limits TBD), avatar image, privacy-aware visibility |
| Follow | **Asymmetric follow** / unfollow (**[D] A1**); follower/following lists with AuthZ |
| Social feed | Home feed of followed accounts’ posts (chronological or simple ranking — see open questions) |
| Posts | **Text + image** create/view/delete (own); basic audience control |
| Reactions + comments | Minimal reaction set + threaded-or-flat comments (keep simple) |
| Notifications | In-app (+ push when providers wired) for follow, react, comment, moderation outcomes |
| Privacy + account settings | Profile visibility, session list/revoke, optional TOTP, language, links to policies |
| Reporting + moderation | Report user/content; queue; hide/remove/warn/suspend/ban; audit |
| Basic admin dashboard | React + TypeScript; role-gated; report queue; user lookup; enforce; audit log |
| Security + audit foundations | TLS, rate limits, secrets hygiene, admin audit, security logging basics |

### 3.2 Core journeys (acceptance-oriented)

**J1 — Register & verify**  
New user → age gate → register with email/password → verify email → optional enable TOTP → lands in empty/onboarding Social home.

**J2 — Profile & privacy**  
User sets display name/avatar/bio → adjusts profile visibility → views own profile as others would (within chosen visibility).

**J3 — Follow & feed**  
User finds/follows another account → sees their posts in home feed → unfollows.

**J4 — Post text + image**  
User composes text and/or image(s) within limits → upload passes safety checks → post appears to allowed audience → user can delete own post.

**J5 — Engage**  
User reacts and comments → author receives notification → user can remove own reaction/comment where product allows.

**J6 — Block & report**  
User blocks another account (no further feed/profile interaction per rules) → reports content or account with reason → receives confirmation that report was received.

**J7 — Moderation**  
Moderator sees report in queue → opens context → takes action (hide/remove/warn/suspend/ban) → action is audited → reporter may get a non-detailed “action taken / reviewed” notification (exact copy TBD).

**J8 — Account control / deletion**  
User reviews sessions and revokes one → requests account deletion (or completes self-serve delete if shipped) → account becomes inaccessible to others per deletion policy (see §6).

---

## 4. Functional requirements (testable)

IDs are stable for backlog mapping. Priority: **P0** = MVP must; **P1** = strongly preferred in same release if cheap.

### 4.1 Accounts & auth

| ID | Requirement | Pri |
|----|-------------|-----|
| F-AUTH-01 | User can register with email + password meeting published strength rules | P0 |
| F-AUTH-02 | Full Social use requires **verified email** | P0 |
| F-AUTH-03 | User can log in, log out, and recover account via **email-based** recovery (rate-limited) | P0 |
| F-AUTH-04 | User can list active sessions and **revoke** a session | P0 |
| F-AUTH-05 | User can enable/disable **optional TOTP** | P0 |
| F-AUTH-06 | SMS OTP is **not** required and **not** the default MFA path | P0 |
| F-AUTH-07 | Auth endpoints enforce rate limits (signup, login, recovery, TOTP attempts) | P0 |

### 4.2 Onboarding & age

| ID | Requirement | Pri |
|----|-------------|-----|
| F-AGE-01 | Registration cannot complete without explicit 18+ affirmation (and DOB/age field per founder choice) | P0 |
| F-AGE-02 | Calculated age < 18 is rejected with clear copy; no account created (or account not activated — implement one consistent rule) | P0 |
| F-ONB-01 | User can choose UI language among AR / FR / EN (fallback if string missing) | P0 |
| F-ONB-02 | First-run prompts cover profile basics without requiring Market/Messenger | P0 |

### 4.3 Profiles & social graph

| ID | Requirement | Pri |
|----|-------------|-----|
| F-PROF-01 | User can create/update display name, bio, avatar within limits | P0 |
| F-PROF-02 | Profile schema **excludes** government ID numbers and biometric fields | P0 |
| F-PROF-03 | User can **follow** and **unfollow** another user (asymmetric) | P0 |
| F-PROF-04 | Follow does not require mutual acceptance | P0 |
| F-PROF-05 | Blocked users cannot follow or view the blocker’s content per published block rules | P0 |

### 4.4 Posts, feed, engagement

| ID | Requirement | Pri |
|----|-------------|-----|
| F-POST-01 | User can create a post with text, image(s), or both | P0 |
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
| F-NOTIF-01 | In-app notifications for: new follower, reaction, comment on own post, report review outcome (minimal) | P0 |
| F-NOTIF-02 | Realtime delivery path uses **WebSockets** for in-app notification updates when connected | P0 |
| F-NOTIF-03 | Mobile push (FCM/APNs) wired when provider accounts exist — **unresolved ops**; product must degrade gracefully to in-app-only | P1 |

### 4.6 Privacy & account settings

| ID | Requirement | Pri |
|----|-------------|-----|
| F-PRIV-01 | Settings expose profile visibility controls (at least: public profile vs followers-only or equivalent simple model) | P0 |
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

**Realistic moderation posture (MVP):** Human queue first; no requirement for ML auto-moderation at scale. Aim for operable SLAs with small staff (exact hours — **unresolved**). Prefer clear taxonomy (spam, harassment, hate/illegal, sexual/CSAM concern, under-age suspicion, other) over complex multi-stage workflows.

### 4.8 Admin dashboard & permissions

| ID | Requirement | Pri |
|----|-------------|-----|
| F-ADM-01 | Admin app is **React + TypeScript**, separate from member mobile UX | P0 |
| F-ADM-02 | At least two roles: **moderator** (queue + enforce) and **super-admin** (user roles, dangerous actions) | P0 |
| F-ADM-03 | Moderator can search/lookup user by ID/email/username and see report history | P0 |
| F-ADM-04 | Super-admin can grant/revoke moderator role | P0 |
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

Avoid premature complexity: no microservices split, no multi-region active-active, no custom search cluster, no E2E messaging crypto in MVP.

---

## 6. Privacy, security, data handling

### 6.1 Privacy controls (MVP)

- Collect only what Social + accounts need: email, password hash, profile basics, posts/media metadata, follows, blocks, reports, sessions, age-gate fields, language.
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

### 6.3 Security foundations (MVP)

- Session rotation / revoke; optional TOTP; credential stuffing defenses via rate limits
- AuthZ on every post/profile read (audience + blocks)
- Admin least privilege; audit trail
- SECURITY.md private reporting path already in repo; LE request process designed before beta (**[D] G4**)
- No open P0 security issues as a release gate (§11)

### 6.4 Image upload safety controls (MVP)

Image posts are **in** MVP, so basic safety is **in** MVP even while **media-safety vendors remain deferred** (**[D] E10** — requirements now; providers before **public media scale**).

| Control | MVP requirement |
|---------|-----------------|
| Allowlist | Accept only approved image MIME/types (e.g. JPEG/PNG/WebP — exact set in Phase 1) |
| Size / dimension limits | Hard max file size and max dimensions; reject oversize |
| Count limits | Max images per post; rate limit uploads per user/IP |
| Re-encode / strip | Server-side re-encode or metadata strip where practical (reduce exploit payloads / EXIF leakage) — **assumption** preferred |
| AuthZ | Uploads only for authenticated, non-banned users; signed URLs for read |
| Malware / content scanning | **Requirements documented**; full CSAM/provider pipeline **before public media scale** (**[D] E10**). For closed alpha, at minimum: type/size validation + human report path |
| Known-bad hash (optional P1) | If a lightweight hash list is available without a full vendor, may enable; **not** a substitute for E10 before public scale |
| Ban on executeables | Reject non-image payloads disguised by extension |

**Unresolved:** Exact numeric limits (size, count); whether invite beta counts as “public media scale” for E10 vendor selection — founder decision in [mvp-open-questions.md](./mvp-open-questions.md).

---

## 7. Moderation & reporting (ops view)

**Staffing model (realistic):** Small human team; queue prioritized by severity (illegal/CSAM suspicion and under-age first). Do not design MVP around 24/7 global coverage unless founder staffs it.

**Workflow:** Report → triage → action → audit → (optional) notify reporter that review completed.

**Appeals:** One-step text appeal (P1); no courtroom-grade workflow.

**Community Guidelines:** Published with beta (**[D] G2**). Exact illegal categories under Tunisian law — **counsel list unresolved**.

---

## 8. Admin & permissions summary

| Role | Can | Cannot |
|------|-----|--------|
| Member | Social + self settings + report | See others’ reports; ban users |
| Moderator | Queue, enforce content/account actions, view needed context | Change admin roles; access secrets/infra |
| Super-admin | Roles + break-glass user actions | Bypass audit logging |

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
| Object storage | S3-compatible for images | **Assumption** — required for image posts |
| Email | Transactional email for verify/recovery | **Unresolved** provider |
| Push | FCM / APNs | **Unresolved** |
| Cloud / residency | Hosting region | **Deferred** E4 / E5 |
| Media-safety vendor | CSAM / advanced scanning | **Deferred** E10 (before public media scale) |
| SMS / passkeys | — | **Not default**; evaluate separately E9 |

Repo `src/` stays free of product features until Phase 1 start gates clear.

---

## 10. Explicit exclusions (do not silently include)

| Excluded | Notes |
|----------|-------|
| Full **Market** (listings, payments, commission, disputes, delivery) | Next after Social MVP (**[D] B2**); Market > Messenger if forced (**[D] B3**) |
| Full **Messenger** / DMs product | Phase 3 sequencing |
| A/V **calls** | Out |
| **Live** streaming | Phase 5 |
| Paid **ads** / placements product | Phase 4 (**[D] C2**) |
| Advanced paid **Studio** marketplace | Phase 4; packs first when Studio ships (**[D] C3**) |
| Doc / **biometric** ID verification | Deferred **[D] D4** |
| Public **web** app | After mobile validation |
| SMS OTP as default MFA | **[D] E9** |
| Messaging **E2E** encryption | **[D] E8** deferred |
| Groups/communities, video posts, close-friends lists | Post-MVP Social unless founder changes B1 |
| International launch | After Tunisia validation |
| Selling private data / DM contents for ads | Forever forbidden |

**Sequencing reminder:** After MVP, **Market next**. If resources force a choice between Market and Messenger, **Market wins**.

---

## 11. Measurable acceptance criteria (MVP Definition of Done)

MVP is **done** when all of the following are true:

1. **J1–J8** journeys pass on Android and iOS builds against the FastAPI backend (staging or equivalent).
2. **P0** functional IDs in §4 and **P0** NFRs in §5 are demonstrated (checklist or automated tests).
3. **18+** gate blocks under-age registration attempts in test cases.
4. Image upload rejects disallowed type/oversize; accepted images render in feed/profile.
5. Report → queue → enforce → audit works for at least one content report and one account report.
6. Moderator and super-admin role separation verified (moderator cannot grant roles).
7. Account deletion or fulfilled deletion request removes member-visible profile/posts within the published policy window.
8. **Closed alpha → invite Tunisian beta** path exists (**[D] B4**; exact invite count deferred).
9. No open **P0** security issues; secrets hygiene held.
10. Counsel path: ToS / Privacy / Guidelines ready for the beta gate that founder chooses (**[D] G2**); LE process designed (**[D] G4**).
11. Founder accepts **UX polish bar** for Social core flows.
12. Activation / retention / abuse metrics instrumented at a basic level (events exist; targets may still be TBD).

---

## 12. Testing requirements

| Layer | MVP expectation |
|-------|-----------------|
| Unit | Auth crypto helpers, AuthZ rules, age calculation, upload validation |
| API | Contract tests for auth, follow, post, report, admin enforce |
| Integration | Email verification flow (mail catcher); upload → storage → feed |
| E2E (critical path) | J1, J4, J6, J7 on at least one mobile platform + admin web |
| Security smoke | Rate limit behavior; banned user blocked; admin audit written |
| i18n smoke | AR RTL + FR + EN for register/post/report |
| Regression | Checklist before each invite-beta build |

No requirement for full load-test theater before alpha; basic soak of feed/auth before wider invites is enough.

---

## 13. Release gates & ops readiness

### 13.1 Phase gates

| Gate | Requirement |
|------|-------------|
| Start Phase 1 code | **H1** (or explicit subset) + **H2**: approved MVP (B1), stack, legal strategy path (G1–G2, G4) |
| Closed alpha | Internal/private invites; 18+; SECURITY reporting path; basic moderation staffed |
| Invite Tunisian beta | G2 policies linked in-app; moderation SLA plan; crash/auth monitoring; no open P0 vulns; trademark caution (**[D] A4**) for public marketing |
| Public media scale | Media-safety **providers** selected per **[D] E10** — may be stricter than closed alpha |

### 13.2 Ops readiness checklist

- [ ] On-call or named owner for auth outages and abuse spikes
- [ ] Moderator coverage plan (hours/languages — **unresolved** exact)
- [ ] Incident response draft before invite beta (breach duties — counsel)
- [ ] Backup / restore drill for PostgreSQL once
- [ ] Store listing assets and age questionnaires prepared
- [ ] Processors list started (email, hosting, storage) even if E4/E5 still deferred

---

## 14. Risks, assumptions, unresolved

### 14.1 Risks (MVP-relevant)

| Risk | Impact | Direction |
|------|--------|-----------|
| Under-age users bypass attestation | Legal/safety | Gate + report path; counsel on duties; no false “guaranteed” claims |
| Image abuse / illegal media in alpha | Safety/legal | Validation + human reports; E10 vendors before public scale |
| Weak moderation staffing | Trust damage | Keep taxonomy simple; limit invite rate to capacity (**[D] B4**) |
| Scope creep (Messenger/Market/video) | Delay | This exclusions list; Market only after MVP |
| Auth takeover / spam accounts | Abuse | Email verify, rate limits, optional TOTP, new-account limits |
| Policy gaps before beta | Compliance | **[D] G1–G2** hard gate for widening invites |

### 14.2 Assumptions (labeled)

- Object storage is available for images in Phase 1.
- “Simple” profile visibility (not a full ACL matrix) is enough for MVP.
- Chronological or lightly ranked follow-feed is acceptable (no ML recommender).
- Human moderation without ML triage is acceptable at invite-beta scale.
- Self-serve or ops-assisted deletion both can satisfy F-PRIV-03 if one path is reliable.

### 14.3 Unresolved (do not invent)

See [mvp-open-questions.md](./mvp-open-questions.md) for founder decisions. Broader pack leftovers remain in [open-questions.md](./open-questions.md).

---

## 15. Progressive delivery context (not MVP scope expansion)

```text
Phase 0  Planning & H1 acceptance          ← now
Phase 1  Social MVP + foundations          ← this document
Phase 2  Market (payments, review, disputes)
Phase 3  Messenger depth
Phase 4  Studio + early placements/ads
Phase 5  Live + creator monetization
Phase 6+ Web + international (after validation)
```

Detail: [roadmap.md](./roadmap.md). Phase exit criteria: [phase-acceptance-criteria.md](./phase-acceptance-criteria.md).

---

## 16. Review artifacts

| Doc | Role |
|-----|------|
| [mvp-review-notes.md](./mvp-review-notes.md) | What changed, gaps, risks, recommendations from this review |
| [mvp-open-questions.md](./mvp-open-questions.md) | Founder decisions still needed for MVP |
| [open-questions.md](./open-questions.md) | Full Phase 0 leftover list (broader than MVP) |

**Non-goals for this review:** Changing approved decisions A1–H3; inventing providers, financials, or legal conclusions; expanding into Phase 1 app code.
