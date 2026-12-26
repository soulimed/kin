# KIN — Financial projections (Phase 0 planning model)

**Status:** **Assumptions and planning placeholders only.** No audited forecasts. No fabricated Tunisian market statistics or invented precise local prices.  
**Currency note:** Tables use **illustrative planning bands** labeled in **USD-equivalent** for cloud/vendor quote comparability. Convert to **TND** (and settle functional currency) after founder + accountant input — **[RESEARCH]**.  
**Decisions affecting monetization:** C1–C4, F1–F5. Recorded 2026-12-25 (Africa/Tunis).  
**Roadmap (Revision 3):** Market=Phase 3, Messenger=Phase 4, Studio=Phase 5, Ads=Phase 6, Live=Phase 7.  
**Related:** [business-plan.md](./business-plan.md), [founder-approval-list.md](./founder-approval-list.md), [roadmap.md](./roadmap.md).

**Legend**

| Tag | Meaning |
|-----|---------|
| **[VERIFIED]** | Founder decision or documented constraint |
| **[ASSUMPTION]** | Planning hypothesis — not measured |
| **[EST]** | Order-of-magnitude estimate — replace with quotes |
| **[RESEARCH]** | Needs primary research, supplier quote, or counsel |

---

## Executive summary

- **Phases 0–2 are pre-revenue** for practical budgeting (**[ASSUMPTION]** aligned to product sequence). Plan cash as pure burn.  
- **First revenue:** Market commission at Phase 3 (~5% configurable — **[VERIFIED] C1**), contribution margin unknown until PSP fees (**[D] F1**) and dispute rates are measured.  
- **Later revenue:** Studio packs (P5), placements/business accounts (P6), creator/Live (P7).  
- **Three scenarios** below differ mainly by **team size, how long Social stays pre-Market, and how aggressively later monetization is built** — not by invented GMV hockey sticks.  
- **Break-even** is expressed as **conditions** (contribution ≥ fixed opex), not a calendar date.  
- **Do not use these bands for investor commitments** until quotes replace **[EST]** rows.

---

## 1. Purpose

Give founders and future finance/counsel a transparent frame for:

- When revenue streams unlock by phase  
- Cost categories that dominate early spend  
- Conservative / base / optimistic burn and runway framing  
- What must be validated before locking prices or claiming break-even  

---

## 2. Revenue unlock map

| Stream | Earliest phase | Status | Notes |
|--------|----------------|--------|-------|
| Product revenue (any) | Phase 0–2 | **≈ $0 expected** | R&D / beta period |
| Market commission (~5% configurable) | Phase 3 | **[VERIFIED] C1** | Validate vs PSP fees, research, sellers |
| Promoted products (experiments) | Phase 3–6 | **[ASSUMPTION]** | Labeled; thin early |
| Studio paid packs | Phase 5 | **[VERIFIED] C3** | Packs before creator subs |
| Sponsored placements | Phase 6 | **[VERIFIED] C2** | Privacy-conscious; never sell private data |
| Business accounts | Phase 6+ | **[VERIFIED] C4 deferred pricing** | No TND prices invented |
| Creator subscriptions | Phase 7 | **[VERIFIED] C3** | With Live maturity |
| Live monetization (gifts, etc.) | Phase 7 | **[ASSUMPTION]** | Infra-heavy |
| General “premium membership” | TBD | **Not decided** | Do not assume launch SKU |

---

## 3. Cost structure

### 3.1 Initial setup (one-time / front-loaded) — **[EST]**

| Category | What it covers | Planning note |
|----------|----------------|---------------|
| Legal / entity / counsel start | Company setup path, initial counsel engagement (**[D] G1**) | Quote Tunisian counsel — **[RESEARCH]** |
| Policies drafting | ToS, Privacy, Community Guidelines (**[D] G2**) | Often bundled with counsel |
| Trademark | “KIN” clearance (**[D] A4**) | Deferred but budget a line when public GTM nears |
| App store accounts | Apple Developer, Google Play | Known fixed fees — confirm current list prices **[RESEARCH]** |
| Design / brand foundations | Design system, basic brand (pre-public if A4 open) | Can be founder-led to cut cash |
| Dev tooling / CI / staging | Repo, CI minutes, staging project | Cloud provider still **[D] E4** |
| Security / email | Domains, transactional email, secrets manager basics | SMS **not** default (**[D] E9**) — avoids early SMS burn |
| Media-safety evaluation | Requirements now; vendor select before public media (**[D] E10**) | Evaluation cost before contract |

**Illustrative setup band (all-in, pre-Market):** **$3k–$25k USD-eq** depending on counsel depth, design outsourcing, and trademark timing — **[EST]**, replace with quotes. **Not** a Tunisia market research figure.

### 3.2 Monthly operating costs (by category)

| Category | Drivers | Phase 0–2 emphasis | Phase 3+ additions |
|----------|---------|--------------------|--------------------|
| Engineering / maintenance | Founder time and/or contractors; RN+Expo + FastAPI + admin | Dominant | Continues + Market/Messenger modules |
| Hosting / storage / bandwidth | Compute, Postgres, Redis, object storage, CDN, push, backups | Low at alpha | Grows with media + Market images; Live (P7) spikes bandwidth |
| Moderation / support | Human report queue; AR/FR coverage (**[OPEN]** M15) | Required for honest beta | Listing review + disputes |
| Payment processing | PSP % + fixed (**[D] F1** unknown) | ≈ $0 until Market | Variable with GMV |
| Marketplace ops | Review, disputes, reserves, chargebacks | N/A | Material fixed + variable |
| Marketing / UA | Invite ops, soft community; optional paid tests | Near $0–low | Still capped until retention proven |
| Legal / compliance / admin | Counsel retainer, accounting, filings | Ongoing light | Heavier at Market + ads |
| Vendors | Email, (later) media-safety, AI listing checks (**[D] F5**) | Email + optional tools | + PSP + safety + AI |

### 3.3 Illustrative monthly burn bands (pre-revenue / early Social) — **[EST]**

These are **planning placeholders** for runway math — **not** verified quotes and **not** Tunisian wage surveys.

| Cost bucket | Lean (Conservative) | Mid (Base) | Build (Optimistic capacity) |
|-------------|---------------------|------------|-----------------------------|
| Eng / product (cash) | $0–2k (founder-led) | $2k–8k | $8k–20k |
| Cloud / tooling | $50–300 | $200–800 | $500–2k |
| Moderation / support | $0–500 (founder + volunteers) | $500–2k | $2k–5k |
| Legal / admin / misc | $100–500 | $300–1k | $500–2k |
| Marketing / UA | $0–200 | $200–1k | $1k–5k (still capped) |
| **Illustrative total monthly burn** | **~$0.2k–3.5k** | **~$3k–13k** | **~$12k–34k** |

**[RESEARCH]** Replace every row with dated quotes (cloud calculator on chosen provider after **[D] E4**, contractor rates, counsel retainer, vendor price cards).

### 3.4 Market-phase variable costs (when Phase 3 ships)

| Driver | Formula sketch | Validation |
|--------|----------------|------------|
| PSP fees | % of GMV + fixed/txn | **[D] F1** quotes |
| Platform take | ~5% of eligible base (**[D] C1**) | Seller WTP research |
| Net before ops | Take − PSP − refunds/chargebacks | Measure in Tunisia pilots |
| Listing review | Cost per listing × volume | **[D] F4** capacity; **[D] F5** AI cost |
| Buyer protection | Reserve / payout rate × eligible GMV | **[D] F3** + **[RESEARCH]** insurance/reserve §34 |
| Support | Tickets × handle time | Observed beta load |

**Rule:** Do not publish “profitable at X GMV” until PSP fees and dispute rates are measured.

---

## 4. Unit economics sketch (Market) — assumptions

*All figures TBD pending PSP quotes and seller research.*

| Driver | Assumption | Validation needed |
|--------|------------|-------------------|
| Take rate | Start **5%** configurable | Seller willingness; competitor norms **[RESEARCH]** |
| Take base | Inclusive vs exclusive of PSP — **OPEN** | [open-questions.md](./open-questions.md) §12 |
| PSP fees | Unknown % + fixed per txn | **[D] F1** |
| Net margin on GMV | Take − PSP − refunds/chargebacks − ops | After F1 + F3 |
| Buyer protection cost | Unknown | **[D] F3** after ops/legal |
| Listing review cost | Human + optional AI | **[D] F4 / F5** |

**Worked illustration (hypothetical only — not a forecast):**

If take = 5.0% and PSP = 2.5% of same base, gross after PSP = 2.5% of GMV **before** disputes, review labor, and chargebacks. A 1% dispute/loss drag can erase most of that. **Replace 2.5% with real F1 quotes** — the 2.5% figure is a **teaching placeholder**, not a Tunisian PSP rate.

---

## 5. Three financial scenarios

Scenarios are **narrative + burn framing**. They intentionally **do not** invent monthly GMV, user counts, or Tunisia TAM.

### 5.1 Conservative

| Dimension | Planning posture |
|-----------|------------------|
| Product | Social beta runs longer; Market delayed |
| Revenue | ≈ $0 for an extended period after MVP |
| Team / burn | Lean band (§3.3); founder-heavy; minimal paid UA |
| Monetization | No ads push; no Live; Studio deferred |
| Risk focus | Runway and trust/safety over growth vanity |
| Use when | Cash constrained; H1/H2 gates slow; counsel/moderation not ready |

**Illustrative monthly burn:** lean band (~$0.2k–3.5k USD-eq) — **[EST]**.  
**Runway:** `cash ÷ monthly burn` (founder supplies cash). Example: $30k cash ÷ $2k burn ≈ **15 months** — arithmetic only, not a recommendation of cash level.

### 5.2 Base

| Dimension | Planning posture |
|-----------|------------------|
| Product | Phase 1+2 Social MVP → Phase 3 Market after exit criteria |
| Revenue | Near-zero through P0–2; thin commission after Market launch |
| Team / burn | Mid band; some contractor + part-time moderation |
| Monetization | Validate C1; light promoted experiments; packs/ads only on roadmap time |
| Risk focus | Unit economics before scaling seller acquisition |

**Illustrative monthly burn (pre-Market):** mid band (~$3k–13k) — **[EST]**.  
**Post-Market:** add PSP (variable), review ops, dispute reserve — **[EST]** after F1/F3/F4.

### 5.3 Optimistic

| Dimension | Planning posture |
|-----------|------------------|
| Product | Faster module progression **without** skipping trust gates |
| Revenue | Earlier pack + placement experiments after Market traction |
| Team / burn | Build band — more eng/moderation capacity |
| Monetization | Studio packs and placements contribute non-GMV revenue sooner **within Phase 5–6**, not in MVP |
| Risk focus | Over-hiring and paid UA before retention; privacy drift in ads |

**Illustrative monthly burn:** build band (~$12k–34k) — **[EST]**. Higher capacity ≠ higher revenue until Market/packs exist.

### 5.4 Scenario comparison (summary table)

| | Conservative | Base | Optimistic |
|-|--------------|------|------------|
| P0–2 revenue | ≈ $0 | ≈ $0 | ≈ $0 |
| First revenue phase | Late / delayed P3 | P3 on schedule | P3 then faster P5–P6 |
| Monthly burn (illustrative) | Lean | Mid | Build |
| Paid UA | Essentially off | Tiny tests | Capped experiments |
| Break-even path | Stretch runway; delay Market until ops ready | Market contribution → packs/placements | Same path, more capacity risk |
| Main failure mode | Stall / under-build | Thin Market margin | Burn too fast |

---

## 6. Cash burn & runway

### 6.1 Burn identity

```text
Monthly net burn ≈ fixed opex + variable opex − product revenue
Phases 0–2: product revenue ≈ 0  ⇒  burn ≈ fixed + light variable
```

### 6.2 Runway

```text
Runway (months) ≈ available cash / expected monthly net burn
```

**Founder must supply:** available cash (or monthly self-fund capacity). This pack does **not** invent founder bankroll.

### 6.3 What increases burn fastest (watch list)

1. Hiring eng/moderation before Social retention is proven  
2. Live streaming infra (Phase 7) — bandwidth  
3. SMS OTP at scale (**[D] E9** correctly keeps SMS off default)  
4. Paid UA without payback model  
5. Media storage without lifecycle/retention policy  
6. Becoming a de-facto money transmitter (avoid — **[D] F2**)

---

## 7. Break-even analysis (conditions, not dates)

### 7.1 Definitions

| Term | Meaning |
|------|---------|
| **Contribution (Market)** | Take rate revenue − PSP − refunds/chargebacks − variable review/support tied to volume |
| **Fixed opex** | Eng, baseline cloud, counsel, core moderation, admin |
| **Cash break-even** | Monthly contribution from all streams ≥ monthly fixed opex + remaining variable |

### 7.2 Earliest plausible break-even shape

**Not before Phase 3** in the base narrative — and only if:

1. GMV is large enough that contribution covers fixed Market + platform opex, **or**  
2. Packs (P5) + placements/business (P6) add enough non-GMV revenue, **and**  
3. Dispute/loss rates stay within modeled bounds  

**Conservative narrative:** break-even may require delaying Market until review capacity and PSP terms are acceptable — extending pre-revenue burn deliberately.

**Optimistic narrative:** packs + placements shorten time-to-break-even **after** Market exists — they do **not** create MVP-era revenue.

### 7.3 Break-even checklist (replace guesses with data)

- [ ] F1 PSP fee card in hand  
- [ ] Seller interviews on ~5% take  
- [ ] Observed dispute/chargeback rate from pilot  
- [ ] Fully loaded cost per moderated listing / report  
- [ ] Tax/VAT treatment of commissions (**[RESEARCH]** counsel)  
- [ ] Cloud bill under realistic beta load (after E4)  

Until then, any “break-even month” claim is **fiction**.

---

## 8. Go-to-market cost posture

| Stage | Spend posture |
|-------|----------------|
| Closed alpha | Near-zero marketing; founder invites |
| Invite Tunisian beta | Soft community; localization QA; moderation hours > ads |
| Post–Social MVP | Optional tiny paid UA tests with kill criteria |
| Market launch | Seller onboarding cost; not mass consumer ads first |
| International | Budget only after KPI gate (**[OPEN]** §40) |

Trademark (**[D] A4**) gates public brand spend.

---

## 9. Key risks (financial) & mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Pre-revenue longer than expected | Runway death | Lean burn; delay Market/Live; founder cash plan |
| 5% take < PSP + losses | Negative unit economics | Validate C1; renegotiate PSP; raise take; cut categories |
| Dispute spike | Margin wipeout + trust loss | F3 policy; reserves; seller quality gates |
| Counsel/compliance delay | Beta blocked | Engage G1 early; treat as critical path |
| Cloud bill surprise (media) | Burn spike | Lifecycle policies; E4 comparison with storage scenarios |
| Ads that sell data | Strategic brand loss | Hard **[D] C2** enforcement — revenue secondary |
| Optimistic hiring | High fixed burn | Hire behind retention/Market milestones |

---

## 10. Assumptions register (finance)

| ID | Assumption | Tag | Action |
|----|------------|-----|--------|
| FA-1 | ≈ $0 product revenue in Phases 0–2 | **[ASSUMPTION]** | Revisit only if founder changes monetization timing |
| FA-2 | First material revenue = Market commission (P3) | **[ASSUMPTION]** / roadmap | Keep aligned to B2 |
| FA-3 | Starting take rate 5% configurable | **[VERIFIED] C1** | Validate sellers + PSP |
| FA-4 | PSP fees unknown and material | **[VERIFIED]** gap F1 | Obtain quotes |
| FA-5 | USD-eq bands useful until TND model exists | **[ASSUMPTION]** | Accountant + FX policy |
| FA-6 | Lean/mid/build burn bands are order-of-magnitude only | **[EST]** | Replace with quotes |
| FA-7 | SMS not default saves early opex | **[VERIFIED] E9** | Keep until security/cost analysis |
| FA-8 | Media-safety vendors required before public media scale | **[VERIFIED] E10** | Budget before public media |
| FA-9 | Licensed PSP avoids money-transmitter posture | **[VERIFIED] F2** | Legal confirm |
| FA-10 | Business pricing unknown | **[VERIFIED] C4 deferred** | No invented TND SKUs |
| FA-11 | Creator subs only with Live maturity | **[VERIFIED] C3** | Don’t model P2 creator GMV |
| FA-12 | Hypothetical 2.5% PSP in §4 is teaching-only | **[EST]** | Delete when F1 lands |
| FA-13 | Tax/VAT on take rate TBD | **[RESEARCH]** | Counsel |
| FA-14 | Paid UA ROI unproven pre-retention | **[ASSUMPTION]** | Cap experiments |
| FA-15 | International opex out of scope until KPI gate | **[ASSUMPTION]** | Define §40 metrics |

---

## 11. Decisions requiring founder approval (finance-facing)

| Decision | Status | Needed for |
|----------|--------|------------|
| **H1** pack acceptance | Deferred | Any Phase 1 spend plan formalization |
| Initial cash envelope / self-fund monthly capacity | **Needs founder** | Runway math |
| Planning currency (TND vs USD books) | **Needs founder + accountant** | Real model |
| Which burn scenario to staff against (lean/mid/build) | **Needs founder** | Hiring |
| **F1** PSP comparison | Deferred | Market contribution model |
| **C1** validation outcome (keep/change 5%) | Approved start; validation pending | Pricing |
| **C4** business pricing | Deferred | P6 revenue |
| **F3/F4/F5** ops parameters | Deferred | Variable cost model |
| **E4/E5** cloud + residency | Deferred | Hosting quotes |
| Whether a general Premium membership exists | Not decided | Avoid false revenue line |
| Buyer protection reserve / insurance | Open §34 | Balance sheet risk |

---

## 12. What would make projections “real”

1. PSP fee cards from shortlisted providers (F1)  
2. Pilot seller interviews on willingness to pay ~5%  
3. Beta support/moderation hours observed  
4. Counsel input on tax/VAT on commissions  
5. Cloud bill from a non-production load test on chosen provider (E4)  
6. Founder-stated cash envelope and scenario choice (lean/mid/build)  
7. Dated FX / TND conversion policy  

---

## 13. Document control

| Field | Value |
|-------|-------|
| Review pass | Business plan & financial model review (Phase 0 docs) |
| Does **not** approve | **H1** |
| Update when | C1 validation, F1 quotes, counsel tax guidance, E4 choice, or founder cash envelope |

Keep assumptions labeled. Prefer updating this file over scattering numbers into chat.
