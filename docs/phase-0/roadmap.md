# KIN — Phased roadmap (Phase 0)

**Status:** Roadmap numbering revised **2026-12-25 (Africa/Tunis)** for Phase 0 pack consistency. Dates intentionally omitted — sequencing and exit criteria matter more than calendar estimates.  
**Disclosure [D H3]:** Keep this roadmap **internal** until the founder publishes a public narrative.  
**Constraints:** Tunisia first; Android + iOS first (RN + Expo); web later; progressive modules; privacy-first monetization.  
**Authority:** Product/stack decisions remain on [founder-approval-list.md](./founder-approval-list.md). This file owns **phase numbers and titles**.

Acceptance criteria per phase: [phase-acceptance-criteria.md](./phase-acceptance-criteria.md).  
MVP cut-line (combined **Phase 1 + Phase 2** delivery): [mvp-scope.md](./mvp-scope.md).

---

## Agreed roadmap structure

| Phase | Title |
|-------|--------|
| **0** | Business, product and technical planning |
| **1** | Foundation — auth, database, app structure, design system |
| **2** | KIN Social |
| **3** | KIN Messenger |
| **4** | KIN Market |
| **5** | KIN Studio |
| **6** | Advertising and business accounts |
| **7** | KIN Live |
| **8** | Security, compliance and production readiness |

**MVP delivery note:** The Social MVP cut-line in [mvp-scope.md](./mvp-scope.md) describes **combined Phase 1 (Foundation) + Phase 2 (KIN Social)** requirements. That does **not** renumber this roadmap: Foundation remains Phase 1; Social remains Phase 2.

---

## Product priority vs roadmap numbers (B2 / B3)

| Source | Statement |
|--------|-----------|
| **Roadmap (this file)** | Phase **3** = KIN Messenger; Phase **4** = KIN Market |
| **[D] B2** | Marketplace follows Social MVP (Market is the next major *commerce* module after Social) |
| **[D] B3** | If forced to choose between early Messenger vs Market, **prioritize Market** (product priority) |

**How to read both without inventing a resolution:** The agreed **phase numbers** keep Messenger as Phase 3 and Market as Phase 4. **[D] B3** remains a **product-priority** rule if capacity forces a choice (e.g. only one of those modules can be staffed). Founder should explicitly confirm delivery order if B3 ever requires shipping Market before Messenger despite the phase numbers. Until then, document both; do not silently reorder phases.

---

## Phase 0 — Business, product and technical planning (current)

**Deliverables:** Documentation pack under `docs/phase-0/` (including baseline sketches).  
**Decisions:** Matrix A1–H3 recorded; **H1** (final pack acceptance) **deferred** pending full doc review.  
**Exit:** Founder accepts pack (**H1**) — or explicitly authorizes a subset to unblock Phase 1 under **H2**.  
**Non-deliverable:** Application feature implementation.

---

## Phase 1 — Foundation

**Product/tech:** Auth (email verification + optional TOTP), database schema foundations, app structure (RN + Expo + FastAPI modular monolith), design system / shared UI foundations, admin shell, observability/security baselines needed for later modules.  
**Exit criteria (proposed):**

- Auth journeys work on Android + iOS against FastAPI (staging or equivalent)
- Schema + migrations path for accounts/sessions; Redis available for sessions/limits/jobs
- Design-system / shared component baseline usable by Social
- Admin app shell with role gates and audit logging hooks
- No open P0 security issues on auth/session surfaces

**Gate [D H2]:** Do not start until MVP cut-line, stack, and legal strategy path are approved and H1 (or subset) is clear.

---

## Phase 2 — KIN Social

**Product:** Usable Social — asymmetric follow, profiles, feed, text+image posts, reactions, comments, notifications, privacy/block/report, human moderation ([mvp-scope.md](./mvp-scope.md)).  
**Legal path [D G1–G2, G4]:** Counsel engagement underway or completed before public/invite beta; ToS/Privacy/Guidelines drafts; LE request process designed.  
**Exit criteria (proposed):**

- Closed alpha → invite Tunisian beta (**[D] B4**; invite mechanics TBD — see MVP open questions)
- Beta users complete core Social loops (18+, AR/FR/EN as available)
- Moderation queue operational; media-safety controls per MVP gates (**[D] E10** providers before wider public media)
- Metrics for activation/retention/abuse at a basic level

**Together with Phase 1:** Completing Phase 1 + Phase 2 exit criteria satisfies the Social MVP Definition of Done in [mvp-scope.md](./mvp-scope.md).

---

## Phase 3 — KIN Messenger

**Product:** Private 1:1 messaging; block/report; notifications; optional Market-order threads later.  
**Hard rule:** Never sell message content.  
**E2E [D E8]:** Deferred; document future requirements; TLS + at-rest first.  
**Exit criteria (proposed):** Reliable delivery at beta scale; moderation for abuse in chats.

**Priority note:** See B3 reconciliation above — do not assume Messenger ships before Market if founder invokes B3 under capacity pressure.

---

## Phase 4 — KIN Market

**Product:** Listings, AI-assisted + human review, licensed PSP payments (**[D] F2**), delivery tracking (simple), disputes, buyer protection (window after **[D] F3**), configurable ~5% commission (**[D] C1**).  
**ID:** Seller/business verification signals as needed — **no** public gov ID/biometrics (**[D] D3**); docs/biometrics only after **[D] D4**.  
**Deferred inputs:** PSP comparison (**[D] F1**), listing SLA (**[D] F4**), AI providers (**[D] F5**).  
**Exit criteria (proposed):**

- Real paid transactions in Tunisia with monitored dispute rate
- Unit economics reviewed (take rate vs PSP fees)
- Seller and buyer support playbooks live

---

## Phase 5 — KIN Studio

**Product:** Personalization / themes — **paid packs first** (**[D] C3**).  
**Exit criteria (proposed):** Paying users for packs; pack policy and refunds basics published.

---

## Phase 6 — Advertising and business accounts

**Product:** Business accounts (pricing deferred — **[D] C4**); sponsored placements with privacy-conscious targeting (**[D] C2**); promoted products/content experiments.  
**Hard rule:** Ads = placements, not private data sales.  
**Exit criteria (proposed):** Paying SMB or placement buyers; placement policy published.

---

## Phase 7 — KIN Live

**Product:** Live streaming; moderation; later gifts/subs/shopping-from-live; creator subscriptions as Live matures (**[D] C3**).  
**Exit criteria (proposed):** Stable streams at target concurrency; creator payouts policy drafted.

---

## Phase 8 — Security, compliance and production readiness

**Product/ops:** Production hardening across shipped modules — security reviews, compliance pack maturation, monitoring/SLOs, residency/cloud decisions applied (**[D] E4/E5**), web client and international readiness **after** Tunisia validation where those belong in this hardening wave.  
**Exit criteria (proposed):**

- Cloud (E4) + residency (E5) decisions applied for production posture
- Counsel-driven compliance checklist for production; incident response exercised
- Tunisia KPIs meet founder gate before international bets
- Web client (if in this wave) usable for core loops; feature-flagged country #2 pack when ready

*Note:* Security and compliance workstreams also run **cross-cutting** from Phase 1 onward; Phase 8 is the explicit production-readiness gate, not the first time security exists.

---

## Cross-cutting workstreams (all build phases)

| Stream | Ongoing work |
|--------|----------------|
| Privacy & security | Threat modeling, audits, retention, access control |
| Trust & safety | Policy updates, tooling, staffing; media-safety providers before wider public media |
| Quality | Tests, performance, mobile polish |
| Observability | Logs/metrics/traces, on-call basics |
| Legal | Terms, privacy, Market policies, tax — counsel-driven; proprietary LICENSE (**[D] G3**) |

---

## Dependency sketch

```text
Phase 0 ──► Phase 1 (Foundation) ──► Phase 2 (KIN Social)   [MVP = 1+2]
                                            │
                    ┌───────────────────────┼───────────────────────┐
                    ▼                       ▼                       ▼
            Phase 3 (Messenger)     Phase 4 (Market)         Phase 5 (Studio)
                    │                       │                       │
                    │                       └──► strengthens ID vault needs (after D4)
                    │
                    └──► may follow Market first if founder invokes B3 under capacity pressure
                                            │
                                            ▼
                                    Phase 6 (Ads + business accounts)
                                            │
                                            ▼
                                    Phase 7 (KIN Live)
                                            │
                                            ▼
                                    Phase 8 (Security, compliance, production readiness)
```
