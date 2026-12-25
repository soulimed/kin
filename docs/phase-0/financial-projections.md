# KIN — Financial projections (Phase 0 assumptions)

**Status:** **Assumptions only.** No audited forecasts. Numbers below are **illustrative ranges / placeholders** for planning discussion — **not** commitments. Do not invent fake precision.  
**Decisions affecting monetization:** C1–C4, F1–F5. Recorded 2026-12-25 (Africa/Tunis). Revision 3 roadmap: Market=Phase 3, Messenger=Phase 4, Studio=Phase 5, Ads=Phase 6, Live=Phase 7.

---

## 1. Purpose

Give founders and future finance/counsel a transparent frame for:

- When revenue streams unlock by phase
- What must be validated before locking prices
- Cost categories that will dominate early spend

## 2. Revenue unlock map (directional)

| Stream | Earliest phase | Status |
|--------|----------------|--------|
| Market commission (~5% configurable) | Phase 3 | **[D] C1** — validate vs PSP fees, research, sellers |
| Studio paid packs | Phase 5 | **[D] C3** — packs before creator subscriptions |
| Creator subscriptions | Phase 7 (with Live maturity) | **[D] C3** |
| Sponsored placements | Phase 6 | **[D] C2** |
| Business accounts | Phase 6+ | Pricing **deferred** **[D] C4** |
| Promoted products/content | Phase 3–6 experiments | Assumption |
| Live monetization | Phase 7 | Assumption |

**Phase 0–2 (planning through Social MVP):** Expect **near-zero product revenue**. Budget is R&D, infra, counsel, moderation staffing for beta.

## 3. Unit economics sketch (Market — assumptions)

*All figures TBD pending PSP quotes and seller research.*

| Driver | Assumption | Validation needed |
|--------|------------|-------------------|
| Take rate | Start **5%** configurable | Seller willingness; competitor norms |
| PSP fees | Unknown % + fixed per txn | **[D] F1** compare local/regional PSPs |
| Net margin on GMV | Take rate − PSP − refunds/chargebacks − ops | Model after F1 + F3 |
| Buyer protection cost | Unknown | **[D] F3** after ops/legal |
| Listing review cost | Human + optional AI | **[D] F4 / F5** |

**Rule:** Do not publish a “profitable at X GMV” claim until PSP fees and dispute rates are measured in Tunisia.

## 4. Cost categories (early)

| Category | Notes |
|----------|-------|
| Engineering | RN+Expo, FastAPI, admin; modular monolith keeps ops simpler early |
| Cloud / infra | Provider deferred (**[D] E4**); expect compute, Postgres, Redis, object storage, CDN |
| Auth / messaging | Email delivery; SMS **not** default (**[D] E9**) — cost-sensitive if enabled later |
| Moderation | Human queue for Social; media-safety providers before public media scale (**[D] E10**) |
| Legal / compliance | Tunisian counsel before public beta (**[D] G1**); policies (**[D] G2**) |
| Payments | Prefer licensed PSP; avoid becoming unauthorized money transmitter (**[D] F2**) |
| Go-to-market | Soft launch / invite beta; brand spend gated on trademark (**[D] A4**) |

## 5. Scenario framing (qualitative only)

| Scenario | Narrative |
|----------|-----------|
| Conservative | Social beta only for an extended period; Market delayed; costs are mostly team + infra + counsel |
| Base | Market launches after Social MVP; commission validates near 5%; PSP fees leave thin but positive contribution after ops mature |
| Upside | Packs + placements add non-GMV revenue; requires privacy-safe ad ops and Studio demand |

*No TND/USD tables with invented monthly GMV.* When real quotes exist, replace this section with dated scenarios and sources.

## 6. What would make projections “real”

1. PSP fee cards from shortlisted providers (F1)  
2. Pilot seller interviews on willingness to pay ~5%  
3. Beta support/moderation hours observed  
4. Counsel input on tax/VAT on commissions  
5. Cloud bill from a non-production load test on chosen provider (E4)

## 7. Document control

Update when C1 validation, F1 quotes, or counsel tax guidance lands. Keep assumptions labeled.
