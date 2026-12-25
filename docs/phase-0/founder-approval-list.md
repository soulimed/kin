# KIN — Founder approval list (Phase 0)

Every uncertain decision below is a **proposal**. Phase 1 engineering should wait for founder decisions (or an explicit “decide later / defer” mark) on items that affect architecture or legal posture.

**How to use:** set **Decision** to `Approved` / `Rejected` / `Deferred` and note the chosen option.  
**Source constraints** from the brief are listed as non-negotiable where applicable.

---

## A. Product & positioning

| ID | Topic | Proposal | Brief constraint | Decision |
|----|-------|----------|------------------|----------|
| A1 | Graph model for MVP Social | Start with **follow** (asymmetric) for creator-friendly growth; add close-friends lists later | — | |
| A2 | Launch languages | **Arabic + French** primary UI; English secondary | Tunisia first | |
| A3 | Minimum age | **16+** with parental rules TBD by counsel; or **18+** for simpler Market later | — | |
| A4 | Brand / trademark | Confirm “KIN” clearance in Tunisia and target classes | — | |
| A5 | Competitive messaging | Position as integrated privacy-conscious ecosystem, not feature-parity clone of Meta apps | Alternative to fragmented apps | |

---

## B. MVP cut-line

| ID | Topic | Proposal | Brief constraint | Decision |
|----|-------|----------|------------------|----------|
| B1 | MVP = Social + accounts/security/admin/moderation | Approve [mvp-scope.md](./mvp-scope.md) as written | Yes — brief | |
| B2 | Market is next major module after MVP | Approve sequencing in [roadmap.md](./roadmap.md) | Market next after foundations | |
| B3 | If forced to choose early Messenger vs Market | Prefer **Market** first | Progressive; Market emphasized after Social | |
| B4 | Beta size / invite-only | Closed alpha → invite beta in Tunisia (size TBD by founder) | Validate before intl | |

---

## C. Monetization

| ID | Topic | Proposal | Brief constraint | Decision |
|----|-------|----------|------------------|----------|
| C1 | Market commission | Start at **5%** configurable; validate vs PSP fees & seller willingness before lock | ~5% proposal subject to validation | |
| C2 | Ads model | Placement inventory only; contextual/coarse targeting; never sell private data/DMs/ID/biometrics | Ads = placements; never sell sensitive data | |
| C3 | Premium / subscriptions structure | Consumer Studio packs first; creator sub later with Live | Premium packs + subscriptions in brief | |
| C4 | Business accounts pricing | Defer exact TND pricing until Market/ads nearer | Business accounts in brief | |

---

## D. Trust, ID, safety copy

| ID | Topic | Proposal | Brief constraint | Decision |
|----|-------|----------|------------------|----------|
| D1 | Verification badge wording | Use “Identity checked” / level labels — **never** “Trusted” | Verification ≠ trustworthiness | |
| D2 | Market safety copy | Risk-reduction language only; no fraud-elimination claims | Must not promise fraud eliminated | |
| D3 | Public profile fields | Schema forbids gov ID numbers & biometrics | No public gov ID/biometrics | |
| D4 | When to introduce document/biometric ID | After counsel + vendor; optionally with Market sellers | ID module exists; progressive | |

---

## E. Technical stack **[all proposals]**

| ID | Topic | Proposal | Notes | Decision |
|----|-------|----------|-------|----------|
| E1 | Mobile framework | **Flutter** for Android/iOS | Alt: React Native | |
| E2 | Backend | **TypeScript (NestJS)** + PostgreSQL + Redis | Alt: Kotlin | |
| E3 | Architecture style | Modular monolith for Phase 1 | Extract later | |
| E4 | Cloud provider | Founder picks **AWS / GCP / Azure** | Residency TBD | |
| E5 | Data residency | Prefer region compatible with Tunisian counsel guidance (EU or local if available) | Assumption until counsel | |
| E6 | Admin web | React/Next.js admin | — | |
| E7 | Realtime | WebSockets on own API for notifications; Messenger later | — | |
| E8 | Messaging E2E encryption | **Defer** E2E; TLS + at-rest first | Open product/security tradeoff | |
| E9 | 2FA in MVP | TOTP optional + SMS OTP for login | SMS cost/abuse | |
| E10 | Media / CSAM scanning vendor | Select before public media scale | Safety | |

---

## F. Market / payments (pre–Phase 2, early awareness)

| ID | Topic | Proposal | Decision |
|----|-------|----------|----------|
| F1 | PSP for Tunisia | Shortlist local/regional PSPs; founder + finance pick | |
| F2 | KIN’s money role | Prefer PSP-hosted checkout; avoid becoming unlicensed money transmitter | |
| F3 | Buyer protection window | e.g. N days after delivery (exact N TBD) | |
| F4 | Listing review SLA | Human review within X business hours for first publish | |
| F5 | AI vendor for listing checks | Cloud API vs self-hosted — privacy review required | |

---

## G. Legal & compliance

| ID | Topic | Proposal | Decision |
|----|-------|----------|----------|
| G1 | Engage Tunisian counsel before public beta | Required | |
| G2 | Terms / Privacy / Community Guidelines | Counsel-reviewed drafts before beta | |
| G3 | LICENSE for repo | Keep all-rights-reserved until founder chooses open vs proprietary | |
| G4 | Law-enforcement request process | Private channel + legal review (document in SECURITY/legal later) | |

---

## H. Organization / delivery

| ID | Topic | Proposal | Decision |
|----|-------|----------|----------|
| H1 | Phase 0 pack acceptance | Approve docs under `docs/phase-0/` as planning baseline | |
| H2 | Start Phase 1 only after E1–E5 + B1 + G1 path clear | Avoid rework | |
| H3 | Public roadmap disclosure | Keep roadmap internal until founder wants public narrative | |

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
8. Planning-only until blueprint approval  

---

## Sign-off

| Role | Name | Date (Africa/Tunis) | Signature / note |
|------|------|---------------------|------------------|
| Founder | | | |
| (Optional) Counsel | | | |
