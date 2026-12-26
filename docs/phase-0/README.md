# Phase 0 — Business, product and technical planning pack

**Status:** Founder decision matrix recorded (2026-12-25 Africa/Tunis). **H1** (final pack acceptance) still **deferred**. MVP cut-line **Revision 3** — final consistency pass (B2/B3 numbering aligned Market=P3 / Messenger=P4; age honesty; Gate 1; admin; deletion). Business plan & financial model **review pass** (docs/analysis only; near-zero revenue Phases 0–2; three burn scenarios). See [mvp-scope.md](./mvp-scope.md), [mvp-review-notes.md](./mvp-review-notes.md), [mvp-open-questions.md](./mvp-open-questions.md), [business-plan.md](./business-plan.md), [financial-projections.md](./financial-projections.md). Planning only — no application feature implementation until H1 (or an explicit subset) plus **H2** gates.

**Source of truth for product intent:** [founder-brief.md](./founder-brief.md)  
**Decision record (authoritative):** [founder-approval-list.md](./founder-approval-list.md)

**Market:** Tunisia first; architecture ready for later international expansion.

**Approved stack:** React Native + Expo + TypeScript · Python + FastAPI · PostgreSQL · Redis · React + TypeScript admin · WebSockets · modular monolith.

**Roadmap (internal):** Phase 0 planning · 1 Foundation · 2 KIN Social · **3 Market** · **4 Messenger** · 5 Studio · 6 Ads/business accounts · 7 Live · 8 Security/compliance/production readiness — [roadmap.md](./roadmap.md).  
**MVP delivery:** combined Phase 1 + Phase 2 requirements in [mvp-scope.md](./mvp-scope.md) (does not renumber the roadmap).

**Hard constraints (from brief):**

- Privacy-first product and monetization
- Ads sell **placements**, never private user data
- Never sell DMs, identity documents, or biometrics
- KIN ID must **not** expose government ID numbers or biometrics on public profiles
- Market commission ~**5%** configurable — validate vs PSP/sellers
- Marketplace listing checks: **AI-assisted + human review**
- Design the complete ecosystem; **build progressively**

---

## Pack contents

### Core planning

| Document | Purpose |
|----------|---------|
| [founder-brief.md](./founder-brief.md) | Faithful record of the founder product brief |
| [founder-approval-list.md](./founder-approval-list.md) | Decision + rationale matrix (A1–H3) — **authoritative** |
| [business-plan.md](./business-plan.md) | Vision, GTM, audiences, revenue streams, risks, recommendations |
| [product-blueprint.md](./product-blueprint.md) | Six modules, UX principles, privacy/trust |
| [technical-blueprint.md](./technical-blueprint.md) | Approved stack & architecture (deferred items marked) |
| [mvp-scope.md](./mvp-scope.md) | **Authoritative MVP cut-line** (Phase 1+2 combined; testable) |
| [mvp-review-notes.md](./mvp-review-notes.md) | MVP review: changes, gaps, risks, recommendations |
| [mvp-open-questions.md](./mvp-open-questions.md) | Founder decisions still needed for MVP acceptance |
| [roadmap.md](./roadmap.md) | Phased delivery roadmap Phase 0–8 (**internal** until founder publishes) |
| [risks-and-compliance.md](./risks-and-compliance.md) | Privacy, fraud posture, regulatory notes (assumptions) |
| [open-questions.md](./open-questions.md) | Remaining open questions (full Phase 0 list) |

### Baseline sketches (assumptions marked)

| Document | Purpose |
|----------|---------|
| [prd-summary.md](./prd-summary.md) | Concise PRD summary for Social MVP (Phase 1+2) |
| [financial-projections.md](./financial-projections.md) | Cost structure, three scenarios, runway/break-even **assumptions** (no fake precision) |
| [db-design-sketch.md](./db-design-sketch.md) | Early PostgreSQL domain sketch |
| [security-architecture.md](./security-architecture.md) | Security architecture baseline |
| [identity-strategy.md](./identity-strategy.md) | Identity / verification strategy |
| [privacy-requirements.md](./privacy-requirements.md) | Privacy requirements |
| [legal-risk-register.md](./legal-risk-register.md) | Legal risk register (assumptions) |
| [phase-acceptance-criteria.md](./phase-acceptance-criteria.md) | Exit criteria per phase (0–8) |

---

## How to use this pack

1. Read the [founder brief](./founder-brief.md).
2. Review recorded decisions on [founder-approval-list.md](./founder-approval-list.md).
3. Review [business-plan.md](./business-plan.md) and [product-blueprint.md](./product-blueprint.md).
4. Treat [technical-blueprint.md](./technical-blueprint.md) as the **approved** stack (E4/E5/E8/E10 provider selection still deferred).
5. Confirm [mvp-scope.md](./mvp-scope.md); read [mvp-review-notes.md](./mvp-review-notes.md); answer [mvp-open-questions.md](./mvp-open-questions.md).
6. Confirm [roadmap.md](./roadmap.md) Phase 0–8 numbers (Market=3, Messenger=4 per B2/B3 — already Approved).
7. Review [financial-projections.md](./financial-projections.md) for burn scenarios and finance open items (cash envelope, F1, tax).
8. Track broader leftovers in [open-questions.md](./open-questions.md).
9. Accept the pack (**H1**) before Phase 1 code — **not** approved by this revision.

Related repo docs: [docs/README.md](../README.md), [docs/architecture.md](../architecture.md).
