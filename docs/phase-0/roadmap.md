# KIN — Phased roadmap (Phase 0)

**Status:** Aligned to founder decisions (2026-12-25 Africa/Tunis). Dates intentionally omitted — sequencing and exit criteria matter more than calendar estimates.  
**Disclosure [D H3]:** Keep this roadmap **internal** until the founder publishes a public narrative.  
**Constraints:** Tunisia first; Android + iOS first (RN + Expo); web later; progressive modules; privacy-first monetization; Market before Messenger if forced (**[D] B2–B3**).

Acceptance criteria per phase: [phase-acceptance-criteria.md](./phase-acceptance-criteria.md).

---

## Phase 0 — Planning (current)

**Deliverables:** Documentation pack under `docs/phase-0/` (including baseline sketches).  
**Decisions:** Matrix A1–H3 recorded; **H1** (final pack acceptance) **deferred** pending full doc review.  
**Exit:** Founder accepts pack (**H1**) — or explicitly authorizes a subset to unblock Phase 1 under **H2**.  
**Non-deliverable:** Application feature implementation.

---

## Phase 1 — Social MVP + foundations

**Product:** Usable Social (asymmetric follow); accounts with email verification + optional TOTP; admin/moderation ([mvp-scope.md](./mvp-scope.md)).  
**Tech:** Approved stack — RN + Expo + TS · FastAPI · PostgreSQL · Redis · React+TS admin · WebSockets · modular monolith ([technical-blueprint.md](./technical-blueprint.md)).  
**Legal path [D G1–G2, G4]:** Counsel engagement underway or completed before public beta; ToS/Privacy/Guidelines drafts; LE request process designed.  
**Exit criteria (proposed):**

- Closed alpha → invite Tunisian beta (**[D] B4**; count TBD)
- Beta users complete core Social loops (18+, AR/FR/EN as available)
- Moderation queue operational; media-safety requirements documented (**[D] E10**)
- Security baseline met
- Metrics for activation/retention/abuse

**Gate [D H2]:** Do not start until MVP, stack, and legal strategy are approved and H1 (or subset) is clear.

---

## Phase 2 — Market v1

**Product:** Listings, AI-assisted + human review, licensed PSP payments (**[D] F2**), delivery tracking (simple), disputes, buyer protection (window after **[D] F3**), configurable ~5% commission (**[D] C1**).  
**ID:** Seller/business verification signals as needed — **no** public gov ID/biometrics (**[D] D3**); docs/biometrics only after **[D] D4**.  
**Deferred inputs:** PSP comparison (**[D] F1**), listing SLA (**[D] F4**), AI providers (**[D] F5**).  
**Exit criteria (proposed):**

- Real paid transactions in Tunisia with monitored dispute rate
- Unit economics reviewed (take rate vs PSP fees)
- Seller and buyer support playbooks live

---

## Phase 3 — Messenger

**Product:** Private 1:1 messaging; block/report; notifications; optional Market-order threads.  
**Hard rule:** Never sell message content.  
**E2E [D E8]:** Deferred; document future requirements; TLS + at-rest first.  
**Exit criteria (proposed):** Reliable delivery at beta scale; moderation for abuse in chats.

---

## Phase 4 — Studio + placements

**Product:** Personalization / themes — **paid packs first** (**[D] C3**); business accounts (pricing deferred — **[D] C4**); sponsored placements with privacy-conscious targeting (**[D] C2**); promoted products/content experiments.  
**Hard rule:** Ads = placements, not private data sales.  
**Exit criteria (proposed):** Paying SMB or premium users; placement policy published.

---

## Phase 5 — Live + creator monetization

**Product:** Live streaming; moderation; later gifts/subs/shopping-from-live; creator subscriptions as Live matures (**[D] C3**).  
**Exit criteria (proposed):** Stable streams at target concurrency; creator payouts policy drafted.

---

## Phase 6 — Web + international readiness

**Product:** Web client; expand locale/payment/policy packs beyond Tunisia **after** validation.  
**Cloud / residency:** Finalize E4/E5 before multi-region bets.  
**Exit criteria (proposed):** Tunisia KPIs green; legal/compliance pack for target country #2; feature-flagged launch.

---

## Cross-cutting workstreams (all phases)

| Stream | Ongoing work |
|--------|----------------|
| Privacy & security | Threat modeling, audits, retention, access control |
| Trust & safety | Policy updates, tooling, staffing; media-safety providers before public media scale |
| Quality | Tests, performance, mobile polish |
| Observability | Logs/metrics/traces, on-call basics |
| Legal | Terms, privacy, Market policies, tax — counsel-driven; proprietary LICENSE (**[D] G3**) |

---

## Dependency sketch

```text
Phase 0 ──► Phase 1 (Social + foundations)   [needs H1 + H2 gates]
               │
               ├──► Phase 2 (Market) ──► strengthens ID vault needs (after D4)
               │         │
               │         └──► Phase 3 (Messenger) [only earlier if founder overrides B3]
               │
               ├──► Phase 4 (Studio + ads) needs Social inventory + business accounts
               └──► Phase 5 (Live) needs Social graph + moderation maturity
                        │
                        └──► Phase 6 (Web + intl)
```
