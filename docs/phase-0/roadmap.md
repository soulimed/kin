# KIN — Phased roadmap (Phase 0)

**Status:** Draft for founder approval. Dates intentionally omitted — sequencing and exit criteria matter more than calendar estimates for autonomous/agent delivery planning.  
**Constraints:** Tunisia first; Android + iOS first; web later; progressive modules; privacy-first monetization.

---

## Phase 0 — Planning (current)

**Deliverables:** This documentation pack under `docs/phase-0/`.  
**Exit:** Founder approves blueprint + decisions on [founder-approval-list.md](./founder-approval-list.md).  
**Non-deliverable:** Application feature implementation.

---

## Phase 1 — Social MVP + foundations

**Product:** Usable Social; accounts; security; admin/moderation ([mvp-scope.md](./mvp-scope.md)).  
**Tech:** Implement approved stack from [technical-blueprint.md](./technical-blueprint.md).  
**Exit criteria (proposed):**

- Beta users complete core Social loops
- Moderation queue operational
- Security baseline met
- Metrics dashboard for activation/retention/abuse

---

## Phase 2 — Market v1

**Product:** Listings, AI-assisted + human review, payments, delivery tracking (simple), disputes, buyer protection, configurable commission (validate ~5%).  
**ID:** Seller/business verification signals as needed — **no** public gov ID/biometrics.  
**Exit criteria (proposed):**

- Real paid transactions in Tunisia with monitored dispute rate
- Unit economics reviewed (take rate vs PSP fees)
- Seller and buyer support playbooks live

---

## Phase 3 — Messenger

**Product:** Private 1:1 messaging; block/report; notifications; optional Market-order threads.  
**Hard rule:** Never sell message content.  
**Exit criteria (proposed):** Reliable delivery at beta scale; moderation for abuse in chats.

---

## Phase 4 — Studio + placements

**Product:** Personalization / themes (some paid); business accounts; sponsored placements (labeled); promoted products/content experiments.  
**Hard rule:** Ads = placements, not private data sales.  
**Exit criteria (proposed):** Paying SMB or premium users; placement policy published.

---

## Phase 5 — Live + creator monetization

**Product:** Live streaming; moderation; later gifts/subs/shopping-from-live.  
**Exit criteria (proposed):** Stable streams at target concurrency; creator payouts policy drafted.

---

## Phase 6 — Web + international readiness

**Product:** Web client; expand locale/payment/policy packs beyond Tunisia **after** validation.  
**Exit criteria (proposed):** Tunisia KPIs green; legal/compliance pack for target country #2; feature-flagged launch.

---

## Cross-cutting workstreams (all phases)

| Stream | Ongoing work |
|--------|----------------|
| Privacy & security | Threat modeling, audits, retention, access control |
| Trust & safety | Policy updates, tooling, staffing model |
| Quality | Tests, performance, mobile polish |
| Observability | Logs/metrics/traces, on-call basics |
| Legal | Terms, privacy, Market policies, tax — counsel-driven |

---

## Dependency sketch

```text
Phase 0 ──► Phase 1 (Social + foundations)
               │
               ├──► Phase 2 (Market) ──► strengthens ID vault needs
               │         │
               │         └──► Phase 3 (Messenger) [may start earlier if founder prioritizes chat]
               │
               ├──► Phase 4 (Studio + ads) needs Social inventory + business accounts
               └──► Phase 5 (Live) needs Social graph + moderation maturity
                        │
                        └──► Phase 6 (Web + intl)
```

If resources force a choice between early Messenger and Market, **brief priority is Market next** after Social foundations — confirm on approval list.
