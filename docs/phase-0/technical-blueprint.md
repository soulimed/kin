# KIN — Technical blueprint (Phase 0)

**Status:** **Proposal.** Stack and vendors are assumptions pending founder approval.  
**Planning only** — no implementation in this phase.  
**Related:** [product-blueprint.md](./product-blueprint.md), [mvp-scope.md](./mvp-scope.md), [founder-approval-list.md](./founder-approval-list.md)

Legend: **[A]** = assumption / proposal · **[B]** = from founder brief (constraint or direction)

---

## 1. Goals

- **[B]** Mobile-first **Android + iOS**; **web later**
- **[B]** Privacy-first; never sell DMs / ID docs / biometrics; ads = placements
- **[B]** Complete ecosystem designed; progressive build
- **[B]** Scalable / international-ready architecture
- High-quality, maintainable engineering (brief priority)

---

## 2. Proposed system context

```text
[Android] [iOS] ──HTTPS/TLS──► API Gateway / Edge
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
              App services    Realtime (WS)    Media CDN
                    │               │               │
                    └───────┬───────┘               │
                            ▼                       ▼
                     Primary DB + cache      Object storage
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
         Identity vault  Payments PSP  Moderation tools
         (highly locked) (Market later) (human + AI assist)
```

**[A]** Prefer a **modular monolith** for MVP (faster delivery, simpler ops), with clear module boundaries so Market / Messenger / Live can extract later if needed. Microservices-from-day-one is **not** recommended for Phase 1.

---

## 3. Client applications

| Surface | Proposal | Notes |
|---------|----------|-------|
| Mobile | **[A]** Cross-platform **Flutter** *or* **React Native** | Founder picks one; prioritize polish + one team |
| Web | **[A]** Later: React/Next.js or Flutter web | After mobile validation **[B]** |
| Admin | **[A]** Web admin for moderation/support | Required early for Social MVP foundations |

**[A]** Recommendation to approve: **Flutter** for Android/iOS (and optional future web), TypeScript admin web — unless founder prefers React Native for hiring reasons.

Offline: **[A]** optimistic UI for Social compose; durable draft storage on device; no offline Market checkout in early versions.

---

## 4. Backend

| Concern | Proposal |
|---------|----------|
| Language/runtime | **[A]** TypeScript (**NestJS** or **Fastify**) *or* Kotlin/Spring — pick for hiring |
| API style | **[A]** REST + OpenAPI for MVP; GraphQL optional later |
| Realtime | **[A]** WebSockets (or Firebase/Supabase realtime) for notifications / later Messenger |
| Jobs | **[A]** Queue (e.g. Redis + worker) for media processing, AI listing checks, emails/SMS |
| Auth | **[A]** OAuth2/OIDC-style sessions + refresh; phone/email OTP; optional TOTP 2FA in MVP |

**[A]** Hosting: start on a major cloud (AWS / GCP / Azure) with Tunisia/EU data residency preference to be decided — see compliance.

---

## 5. Data

### 5.1 Stores

| Store | Use |
|-------|-----|
| **[A]** PostgreSQL | System of record (users, social graph, posts metadata, orders later) |
| **[A]** Redis | Sessions, rate limits, feed fanout helpers, queues |
| **[A]** Object storage (S3-compatible) | Media; encrypted objects for sensitive ID artifacts |
| **[A]** Search (Meilisearch/OpenSearch) later | Discovery — not required day one |
| **[A]** Analytics warehouse later | Product analytics with privacy review |

### 5.2 Data classification **[A]**

| Class | Examples | Controls |
|-------|----------|----------|
| Public | Display name, public posts | CDN-friendly |
| Private social | Friend-only posts | AuthZ on every read |
| Confidential messaging | DM payloads | Encryption in transit; at-rest encryption; never sold **[B]** |
| Restricted identity | Gov ID images, biometrics templates | Separate vault, strict ACL, no public profile fields **[B]** |
| Payment | Tokens, PSP references | PCI via PSP; minimal local storage |

### 5.3 Retention **[A]**

- Define retention per class; dispute evidence kept for a fixed window
- Soft-delete → hard-delete pipelines with legal hold exceptions
- Founder/legal must approve schedules ([founder-approval-list.md](./founder-approval-list.md))

---

## 6. Security

**[B]** Security/trust is a top priority.

Proposed baseline:

- TLS everywhere; HSTS on web later
- Secure session storage; device session list + revoke
- Rate limiting, bot heuristics, credential stuffing defenses
- Secrets in a vault / cloud secret manager — never in git
- Dependency scanning + basic SAST in CI
- Least-privilege IAM for admin roles
- Audit logs for admin actions and access to restricted identity data
- Abuse: report → triage → enforce (ban, limit, remove content)

**[A]** Bug bounty later; start with SECURITY.md private reporting (already in repo).

---

## 7. Identity (KIN ID)

**[B]** No government ID / biometrics on public profiles. Never sell ID docs or biometrics.

Technical proposal **[A]:**

1. **Account identity (MVP):** email and/or phone, password or OTP, session management
2. **Verification vault (later):** encrypted object store + metadata DB with separate credentials; access only via break-glass / support workflows with dual control where feasible
3. **Signals API:** expose booleans/levels (“phone verified”, “document checked on DATE”) — never raw document fields to clients
4. **Biometrics:** if used, prefer on-device / certified vendor; store templates only if legally justified; never on profiles
5. Copy in clients must avoid “trustworthy” claims **[B]**

---

## 8. Marketplace payments & disputes (post-MVP design)

**[B]** Market includes payments, delivery tracking, disputes, buyer protection, AI + human listing review; ~5% commission proposal.

### 8.1 Payments **[A]**

- Integrate a **Payment Service Provider** suitable for Tunisia (and expandable abroad)
- Prefer hosted/checkout or tokenization so KIN is not raw-PAN PCI scope
- Ledger of orders, fees, refunds, commission (~5% configurable)
- Payout schedules to sellers TBD with finance/legal

### 8.2 Listing review pipeline **[B]/[A]**

```text
Seller submit → AI-assisted checks (policy, scam heuristics, category mismatch)
             → Human review queue (approve / reject / request changes)
             → Publish
```

AI assists; humans decide edge cases. Model choice and hosting TBD.

### 8.3 Orders & delivery **[A]**

- State machine: created → paid → shipped → delivered → closed (and cancel/refund branches)
- Carrier/tracking adapters (manual tracking URL first)
- Notifications to buyer/seller

### 8.4 Disputes & buyer protection **[A]**

- Open dispute within policy window
- Evidence uploads (restricted retention)
- Agent tools in admin
- Outcomes: refund, partial, release to seller, account limits
- Messaging: risk reduction, not fraud elimination **[B]**

---

## 9. Moderation & admin

Required early for Social MVP foundations **[B]**.

**[A]** Capabilities:

- Report reasons taxonomy
- Queue with SLA timers
- Actions: remove content, warn, suspend, ban, shadow-limit (use carefully)
- Appeals (simple first)
- Audit trail
- Policy docs versioned alongside code

**[A]** AI assist for triage later; humans own enforcement for MVP.

---

## 10. Ads / placements (later)

**[B]** Ads sell placements, not private data.

**[A]** Implementation sketch:

- Placement inventory (feed slot, Market banner, etc.)
- Campaign objects with budget/schedule
- Targeting limited to **contextual / declared interests / coarse geo** — not resale of private profiles; exact targeting policy needs founder+privacy approval
- Clear “Sponsored” labeling in clients

---

## 11. Scalability & international readiness

**[B]** Globally scalable architecture; validate Tunisia before expansion.

**[A]** Practices:

- Stateless app servers behind load balancer
- DB indexing + read replicas when needed
- CDN for media
- Horizontal workers for async jobs
- Feature flags per country/module
- i18n strings from day one (even if only a subset of locales ship)
- Currency/tax modules pluggable for Market
- Content policy packs per jurisdiction

Avoid premature sharding; design keys and tenancy so multi-region can come later.

---

## 12. Observability & quality

**[A]** Structured logs, metrics, tracing; mobile crash reporting; synthetic checks on auth and feed.  
**[A]** Automated tests: unit + API contract + critical path e2e before Market money movement.

---

## 13. What is explicitly not decided

See [founder-approval-list.md](./founder-approval-list.md) for: mobile framework, backend language, cloud vendor, data residency, PSP, E2E messaging, biometric vendor, commission finalization, languages at launch.

---

## 14. Mapping to repo today

| Repo today | Phase 0 implication |
|------------|---------------------|
| `src/` placeholder | Remains empty of product features until Phase 1 |
| `docs/architecture.md` | Points to this blueprint until implementation architecture lands |
| Secrets | `.env.example` only; no real secrets |

This document supersedes informal chat architecture notes for planning purposes.
