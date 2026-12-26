# KIN — Technical blueprint (Phase 0)

**Status:** Aligned to founder decisions (2026-12-25 Africa/Tunis). Cloud provider (E4), data residency (E5), E2E messaging (E8), and media-safety **providers** (E10) remain deferred. Revision 3: roadmap Market=Phase 3, Messenger=Phase 4.  
**Planning only** — no application implementation in this phase.  
**Related:** [product-blueprint.md](./product-blueprint.md), [mvp-scope.md](./mvp-scope.md), [founder-approval-list.md](./founder-approval-list.md), [db-design-sketch.md](./db-design-sketch.md), [security-architecture.md](./security-architecture.md)

Legend: **[D]** = founder decision · **[A]** = assumption / still open · **[B]** = from founder brief (constraint)

---

## 1. Goals

- **[B]** Mobile-first **Android + iOS**; **web later**
- **[B]** Privacy-first; never sell DMs / ID docs / biometrics; ads = placements
- **[B]** Complete ecosystem designed; progressive build
- **[B]** Scalable / international-ready architecture
- High-quality, maintainable engineering (brief priority)

---

## 2. Approved stack **[D]**

| Layer | Choice | Decision |
|-------|--------|----------|
| Mobile | **React Native + Expo + TypeScript** | E1 |
| Backend | **Python + FastAPI** | E2 |
| Database | **PostgreSQL** | E2 |
| Cache / jobs | **Redis** | E2 |
| Admin | **React + TypeScript** | E6 |
| Realtime | **WebSockets** | E7 |
| Architecture | **Modular monolith** (from Phase 1 Foundation) | E3 |

### Historical alternatives (not current recommendations)

Earlier Phase 0 drafts proposed **Flutter** (mobile) and **NestJS / TypeScript** (backend). Those are **superseded**. Keep them only as hiring/comparison notes if useful — they are not the approved path.

---

## 3. System context

```text
[Android] [iOS]  (React Native + Expo)
        │
        └──HTTPS/TLS──► Edge / API (FastAPI modular monolith)
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
        App modules     WebSockets       Media CDN
        (Social, …)     (notifications)       │
              │               │               ▼
              └───────┬───────┘         Object storage
                      ▼
               PostgreSQL + Redis
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
   Identity vault  Payments PSP  Moderation tools
   (later / locked) (Market later) (human + AI assist)
```

**[D]** Modular monolith from Phase 1 Foundation: clear module boundaries so Market / Messenger / Studio / Live can extract later if needed. Microservices-from-day-one is not recommended for early phases.

---

## 4. Client applications

| Surface | Choice | Notes |
|---------|--------|-------|
| Mobile | **[D]** React Native + Expo + TypeScript | Android + iOS first **[B]** |
| Web | **[A]** Later (React/TypeScript family preferred for consistency) | After mobile validation **[B]** |
| Admin | **[D]** React + TypeScript | Moderation/support for Foundation + Social MVP; least privilege; always-audit; no silent admin |

Offline: **[A]** optimistic UI for Social compose; durable draft storage on device; no offline Market checkout in early versions.

---

## 5. Backend

| Concern | Choice |
|---------|--------|
| Language / framework | **[D]** Python + **FastAPI** |
| API style | **[A]** REST + OpenAPI for MVP; GraphQL optional later |
| Realtime | **[D]** WebSockets on own API (notifications; Messenger later) |
| Jobs | **[D]** Redis-backed workers for media processing, emails, later AI listing checks |
| Auth (MVP) | **[D]** Secure **email verification** + **optional TOTP**; sessions + refresh **[A]**; SMS OTP and passkeys evaluated separately — **SMS not default** without security/cost analysis (E9) |

**[A]** Hosting: major cloud TBD (E4 deferred). Data residency TBD after Tunisian legal + market assessment (E5 deferred).

---

## 6. Data

### 6.1 Stores

| Store | Use |
|-------|-----|
| **[D]** PostgreSQL | System of record (users, social graph, posts metadata, orders later) |
| **[D]** Redis | Sessions, rate limits, feed helpers, job queues |
| **[A]** Object storage (S3-compatible) | Media; encrypted objects for sensitive ID artifacts (later) |
| **[A]** Search later | Discovery — not required day one |
| **[A]** Analytics warehouse later | Product analytics with privacy review |

Sketch: [db-design-sketch.md](./db-design-sketch.md).

### 6.2 Data classification **[A]**

| Class | Examples | Controls |
|-------|----------|----------|
| Public | Display name, public posts | CDN-friendly |
| Private social | Restricted-audience posts | AuthZ on every read |
| Confidential messaging | DM payloads | Encryption in transit; at-rest encryption; never sold **[B]** |
| Restricted identity | Gov ID images, biometrics templates | Separate vault, strict ACL, no public profile fields **[B]** **[D]** D3 |
| Payment | Tokens, PSP references | PCI via PSP; minimal local storage **[D]** F2 |

### 6.3 Retention **[A]**

- Define retention per class; dispute evidence kept for a fixed window
- Soft-delete → hard-delete pipelines with legal hold exceptions
- Schedules need founder/legal approval — **no invented legal periods** in Phase 0 docs
- Account deletion stages: see [mvp-scope.md](./mvp-scope.md) §6.2 (member-visible unavailability on accept; permanent deletion per counsel-reviewed policy)

---

## 7. Security

**[B]** Security/trust is a top priority. Detail: [security-architecture.md](./security-architecture.md).

Baseline:

- TLS everywhere; HSTS on web later
- Secure session storage; device session list + revoke
- Rate limiting, bot heuristics, credential stuffing defenses
- Secrets in a vault / cloud secret manager — never in git
- Dependency scanning + basic SAST in CI
- Least-privilege IAM for admin roles; confirmations for destructive actions; always-audit; no silent admin
- Audit logs for admin actions and access to restricted identity / sensitive report data
- Abuse: report → triage → enforce (ban, limit, remove content)

**[A]** Bug bounty later; start with SECURITY.md private reporting (already in repo).

---

## 8. Identity (KIN ID)

**[B]** **[D]** No government ID / biometrics on public profiles. Never sell ID docs or biometrics. Doc/biometric verification deferred (D4).

Technical direction:

1. **Account identity (MVP):** email verification, password or equivalent, optional TOTP, session management **[D]** E9
2. **Adult onboarding:** 18+ approved; attestation and/or DOB method open — attestation ≠ proof; DOB calc from supplied date ≠ truthfulness
3. **Verification vault (later):** encrypted object store + metadata DB; dual control where feasible **[A]**
4. **Signals API:** levels/labels (“email verified”, “identity checked”) — never raw document fields to clients **[D]** D1
5. **Biometrics:** only after legal + privacy + provider eval **[D]** D4
6. Client copy must avoid “trustworthy” claims **[B]** **[D]** D1–D2

See [identity-strategy.md](./identity-strategy.md).

---

## 9. Marketplace payments & disputes (post-MVP design — Phase 3)

**[B]** Market includes payments, delivery tracking, disputes, buyer protection, AI + human listing review; ~5% commission proposal.

### 9.1 Payments

- **[D]** Prefer **licensed PSP** checkout/settlement; avoid unauthorized money transmitter (F2)
- **[A]** PSP shortlist deferred (F1)
- Ledger of orders, fees, refunds, commission (~5% configurable) **[D]** C1
- Payout schedules TBD with finance/legal

### 9.2 Listing review pipeline **[B]**

```text
Seller submit → AI-assisted checks (policy, scam heuristics, category mismatch)
             → Human review queue (approve / reject / request changes)
             → Publish
```

AI assists; humans decide edge cases. AI providers deferred (F5). Review SLA deferred (F4).

### 9.3 Orders, delivery, disputes **[A]**

- State machine: created → paid → shipped → delivered → closed (and cancel/refund branches)
- Buyer protection window deferred (F3)
- Messaging: risk reduction, not fraud elimination **[B]** **[D]** D2

---

## 10. Moderation & media safety

Required early for Foundation + Social MVP **[B]**.

**[D]** E10: define **requirements now**; select providers before **wider public media** (see mvp-scope staged gates).

**Gate 1 (closed-alpha minimum)** control list is authoritative in [mvp-scope.md](./mvp-scope.md) §6.4 — including signature+MIME/ext, strict formats, size/dims/count, safe decode/re-encode, reject malformed/truncated/resource exhaustion, EXIF/location strip, private storage+AuthZ, rate limits, monitoring/logging rejects, human report+escalation, tested media-deletion path, image-lib maintenance/resource limits/isolation. Recommend images disabled until Gate 1. Residual risk without proactive detection (E10 deferred) must be stated; re-encode / malware tooling / human report do **not** guarantee illegal-content detection.

Requirements (planning baseline — not a vendor choice):

- Report taxonomy and queue with actionable SLAs (exact SLA TBD with capacity)
- Actions: remove content, warn, suspend, ban; audit trail
- Hash/signature-based known-bad media checks where feasible
- CSAM / illegal content detection path before wider public media; never ask users to forward suspected illegal media copies as evidence
- Human escalation; appeals (simple first)
- Policy docs versioned alongside product

Capabilities for MVP admin: report queue, enforce actions, audit log; prefer ID/username lookup; sensitive report access logged. AI triage assist may come later. Bulk export / impersonation / irreversible delete unavailable or separately approved (dangerous-action matrix).

---

## 11. Ads / placements (later — Phase 6)

**[B]** **[D]** C2: Sponsored placements + privacy-conscious targeting; never sell private data.

- Placement inventory; clear “Sponsored” labeling
- Targeting limited to contextual / declared interests / coarse geo — privacy-reviewed before ads launch

---

## 12. Scalability & international readiness

**[B]** Globally scalable architecture; validate Tunisia before expansion.

**[A]** Practices: stateless app servers, DB indexing + replicas when needed, CDN for media, horizontal workers, feature flags per country/module, i18n from day one (**[D]** A2: AR + FR primary, EN secondary), pluggable currency/tax for Market, content policy packs per jurisdiction.

Avoid premature sharding; design keys so multi-region can come later.

---

## 13. Observability & quality

**[A]** Structured logs, metrics, tracing; mobile crash reporting; synthetic checks on auth and feed.  
**[A]** Automated tests: unit + API contract + critical path e2e before Market money movement.  
**[D]** E8: Messaging **E2E encryption deferred**; document future requirements (TLS + at-rest first for early Messenger).

---

## 14. Still deferred / open (tech)

| Item | Status |
|------|--------|
| Cloud provider | E4 Deferred |
| Data residency | E5 Deferred |
| Messaging E2E | E8 Deferred (requirements to be documented) |
| Media-safety providers | E10 Deferred (requirements defined; vendor later) |
| SMS OTP / passkeys | E9 evaluate separately; SMS not default |
| PSP / AI vendors | F1, F5 Deferred |

---

## 15. Mapping to repo today

| Repo today | Phase 0 implication |
|------------|---------------------|
| `src/` placeholder | Remains empty of product features until Phase 1 Foundation (after H1 / H2 gates) |
| `docs/architecture.md` | Points to this blueprint until implementation architecture lands |
| Secrets | `.env.example` only; no real secrets |

This document supersedes informal chat architecture notes and earlier Flutter/NestJS recommendations for planning purposes.
