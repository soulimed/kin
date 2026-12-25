# KIN — Founder approval list (Phase 0)

Decisions recorded from founder review. Phase 1 engineering waits for **H1** (full pack acceptance) plus the Phase 1 gates in **H2**.

**How to use:** **Decision** is `Approved` / `Rejected` / `Deferred` / `Revised`. **Rationale** is the founder’s stated reason or chosen option.  
**Source constraints** from the brief remain non-negotiable (see below).

**Decisions recorded:** 2026-12-25 (Africa/Tunis)

---

## A. Product & positioning

| ID | Topic | Proposal (pre-decision) | Decision | Rationale |
|----|-------|-------------------------|----------|-----------|
| A1 | Graph model for MVP Social | Start with **follow** (asymmetric); add close-friends later | **Approved** | Asymmetric follow for MVP; close friends later |
| A2 | Launch languages | **Arabic + French** primary; English secondary | **Approved** | Arabic + French primary; English secondary |
| A3 | Minimum age | **16+** or **18+** | **Approved** | **18+** initial launch; minors only after legal/safety review |
| A4 | Brand / trademark | Confirm “KIN” clearance | **Deferred** | Trademark clearance for KIN before public branding |
| A5 | Competitive messaging | Privacy-conscious integrated ecosystem, not a clone | **Approved** | Privacy-conscious integrated ecosystem, not a clone |

---

## B. MVP cut-line

| ID | Topic | Proposal (pre-decision) | Decision | Rationale |
|----|-------|-------------------------|----------|-----------|
| B1 | MVP = Social + accounts/security/admin/moderation | Approve [mvp-scope.md](./mvp-scope.md) | **Approved** | Social + accounts/security/admin/moderation MVP, subject to final MVP doc review |
| B2 | Market next after MVP | Approve sequencing in [roadmap.md](./roadmap.md) | **Approved** | Marketplace follows Social MVP (roadmap: Market = Phase 4; see B3 if forced vs Messenger) |
| B3 | Early Messenger vs Market | Prefer **Market** first | **Approved** | If choosing Messenger vs Market, prioritize Market (product priority; roadmap numbers keep Messenger=Phase 3, Market=Phase 4 — founder confirms reorder if B3 invoked) |
| B4 | Beta size / invite-only | Closed alpha → invite Tunisian beta | **Approved** | Closed alpha → invite Tunisian beta; exact count deferred |

---

## C. Monetization

| ID | Topic | Proposal (pre-decision) | Decision | Rationale |
|----|-------|-------------------------|----------|-----------|
| C1 | Market commission | Start at **5%** configurable; validate vs PSP/sellers | **Approved** | Configurable 5% commission; validate vs PSP fees/research/sellers |
| C2 | Ads model | Placement inventory; privacy-conscious targeting; never sell private data | **Approved** | Sponsored placements + privacy-conscious targeting; never sell private data |
| C3 | Premium / subscriptions | Studio packs first; creator subs later | **Approved** | Studio paid packs first; creator subscriptions later |
| C4 | Business account pricing | Defer exact TND pricing | **Deferred** | Business account pricing later |

---

## D. Trust, ID, safety copy

| ID | Topic | Proposal (pre-decision) | Decision | Rationale |
|----|-------|-------------------------|----------|-----------|
| D1 | Verification badge wording | “Identity checked” / level labels — never “Trusted” | **Approved** | “Identity checked” / level labels; never imply auto-trustworthy |
| D2 | Market safety copy | Risk-reduction language only | **Approved** | Risk-reduction language only; no fraud-elimination promises |
| D3 | Public profile fields | Forbid gov ID numbers & biometrics | **Approved** | No gov ID numbers or biometrics on public profiles |
| D4 | Document/biometric ID timing | After counsel + vendor | **Deferred** | Doc/biometric verification after legal + privacy + provider eval |

---

## E. Technical stack

| ID | Topic | Pre-decision proposal | Decision | Rationale |
|----|-------|----------------------|----------|-----------|
| E1 | Mobile framework | Flutter (alt: React Native) | **Approved** | **React Native + Expo + TypeScript** (not Flutter) |
| E2 | Backend | NestJS + PostgreSQL + Redis (alt: Kotlin) | **Approved** | **Python + FastAPI** + **PostgreSQL** + **Redis** (not NestJS) |
| E3 | Architecture style | Modular monolith Phase 1 | **Approved** | Modular monolith Phase 1 |
| E4 | Cloud provider | Founder picks AWS / GCP / Azure | **Deferred** | Cloud provider after comparison |
| E5 | Data residency | Prefer counsel-compatible region | **Deferred** | Data residency after Tunisian legal + market assessment |
| E6 | Admin web | React / Next.js admin | **Approved** | **React + TypeScript** admin |
| E7 | Realtime | WebSockets | **Approved** | WebSockets realtime |
| E8 | Messaging E2E encryption | Defer E2E; TLS + at-rest first | **Deferred** | E2E deferred; document future requirements |
| E9 | Auth / 2FA in MVP | TOTP + SMS OTP | **Revised** | Secure **email verification** + **optional TOTP**; evaluate SMS OTP and passkeys separately; **SMS not default** without security/cost analysis |
| E10 | Media / CSAM scanning vendor | Select before public media scale | **Deferred** | Define moderation/media-safety **requirements now**; select providers before public media launch |

### Approved stack (propagate everywhere)

| Layer | Choice |
|-------|--------|
| Mobile | React Native + Expo + TypeScript |
| Backend | Python + FastAPI |
| Database | PostgreSQL |
| Cache / jobs | Redis |
| Admin | React + TypeScript |
| Realtime | WebSockets |
| Architecture | Modular monolith |

Historical alternatives (Flutter, NestJS, etc.) may appear only as **labeled historical comparisons**, not as current recommendations. See [technical-blueprint.md](./technical-blueprint.md).

---

## F. Market / payments (pre–Phase 4 Market; early awareness)

| ID | Topic | Proposal (pre-decision) | Decision | Rationale |
|----|-------|-------------------------|----------|-----------|
| F1 | PSP for Tunisia | Shortlist local/regional PSPs | **Deferred** | Compare local/regional PSPs |
| F2 | KIN’s money role | Prefer PSP-hosted checkout; avoid unlicensed money transmitter | **Approved** | Prefer licensed PSP checkout/settlement; avoid unauthorized money transmitter |
| F3 | Buyer protection window | Exact N days TBD | **Deferred** | Buyer protection window after ops/legal |
| F4 | Listing review SLA | Human review within X business hours | **Deferred** | Listing review SLA after moderation capacity |
| F5 | AI vendors for listing checks | Privacy review required | **Deferred** | AI providers after privacy/security/cost/accuracy |

---

## G. Legal & compliance

| ID | Topic | Proposal (pre-decision) | Decision | Rationale |
|----|-------|-------------------------|----------|-----------|
| G1 | Engage Tunisian counsel before public beta | Required | **Approved** | Tunisian counsel before public beta |
| G2 | Terms / Privacy / Community Guidelines | Counsel-reviewed drafts before beta | **Approved** | Counsel-reviewed ToS, Privacy, Community Guidelines before beta |
| G3 | LICENSE for repo | All-rights-reserved until founder chooses | **Approved** | Proprietary; no open-source license without founder approval |
| G4 | Law-enforcement request process | Private channel + legal review | **Approved** | Legally reviewed LE request process |

---

## H. Organization / delivery

| ID | Topic | Proposal (pre-decision) | Decision | Rationale |
|----|-------|-------------------------|----------|-----------|
| H1 | Phase 0 pack acceptance | Approve docs under `docs/phase-0/` as planning baseline | **Deferred** | Final Phase 0 acceptance after full doc review |
| H2 | Start Phase 1 only after MVP + stack + legal path clear | Avoid rework | **Approved** | Phase 1 needs approved MVP, stack, legal strategy |
| H3 | Public roadmap disclosure | Keep roadmap internal until founder publishes | **Approved** | Public roadmap internal until founder publishes |

---

## Non-negotiables (no alternate proposal)

These come from the founder brief and are **not** open for weakening in Phase 0 docs:

1. Privacy-first product direction  
2. Ads sell placements, not private data  
3. Never sell DMs, ID docs, or biometrics  
4. No gov ID / biometrics on public profiles  
5. Do not claim fraud elimination or that verification guarantees trustworthiness  
6. Tunisia first; Android + iOS first; web later  
7. Design full ecosystem; build progressively  
8. Planning-only until blueprint approval (H1)

---

## Sign-off

| Role | Name | Date (Africa/Tunis) | Signature / note |
|------|------|---------------------|------------------|
| Founder | | 2026-12-25 | Decision matrix recorded (A1–H3). **H1** still deferred pending full pack review |
| (Optional) Counsel | | | |

**Phase 1 gate (H2):** Do not start application implementation until MVP scope (B1), approved stack (E1–E3, E6–E7, E9), and legal strategy path (G1–G2, G4) are clear — and **H1** accepts this pack (or founder explicitly authorizes a subset).
