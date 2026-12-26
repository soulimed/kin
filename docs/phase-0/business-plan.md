# KIN — Business plan (Phase 0)

**Status:** Aligned to founder decisions (2026-12-25 Africa/Tunis). **H1** (full pack acceptance) still deferred. Business / finance review pass (docs only). Revision 3 roadmap: Market=Phase 3, Messenger=Phase 4.  
**Source brief:** [founder-brief.md](./founder-brief.md)  
**Decisions:** [founder-approval-list.md](./founder-approval-list.md)  
**Financial model:** [financial-projections.md](./financial-projections.md)  
**Honesty rule:** No fabricated market statistics or precise Tunisian price points. Figures that need supplier quotes or research are marked **[EST]** / **[RESEARCH]**.

---

## Executive summary

KIN is a **Tunisia-first**, privacy-conscious **integrated** digital ecosystem (Social → Market → Messenger → Studio → Ads/business → Live) — not a Meta feature-parity clone (**[D] A5**).

**Near-term reality:** Through **Phase 0–2** (planning, Foundation, Social MVP), expect **near-zero product revenue**. Spend is R&D, infra, counsel, and trust/safety staffing for closed alpha → invite Tunisian beta (**[D] B4**). First meaningful revenue unlock is **Market commission** at **Phase 3** (~5% configurable — **[D] C1**), still thin until PSP fees, disputes, and ops mature. Studio packs (Phase 5), placements/business accounts (Phase 6), and creator/Live monetization (Phase 7) are **later** streams — not launch cashflow.

**Strategic bet:** Win trust and habit in Social, then attach safer commerce workflows; monetize transparently without selling private data, DMs, ID docs, or biometrics.

**Gates:** Do not start Phase 1 app implementation until **H1** (or explicit subset) plus **H2** (MVP + stack + legal path). This document does **not** approve H1.

---

## 1. Vision

KIN unifies social networking, private messaging, marketplace commerce, verified identity signals, personalization (Studio), and live streaming — starting in **Tunisia**, designed to scale internationally.

**Philosophy:** Built by people. Powered by people. For people.

**Mission:** respect users, protect privacy, enable genuine connections, make online commerce safer (without false guarantees), and create opportunity for creators and businesses.

**Positioning [D A5]:** Privacy-conscious **integrated** ecosystem — not a feature-parity clone of Meta apps.

---

## 2. Market strategy (Tunisia-first)

### Why Tunisia first

- Founder focus and go-to-market proximity
- Ability to validate product-market fit, trust, payments, logistics, and moderation in one primary locale
- Learn local buyer/seller behavior before multi-country expansion

**[RESEARCH]:** Formal TAM/SAM/SOM, competitor share, and category GMV for Tunisia are **not** asserted here. Replace with dated primary/secondary research before investor-grade claims.

### Platforms & localization

| Choice | Decision |
|--------|----------|
| Clients | **Android + iOS** first (React Native + Expo); **web later** |
| Languages **[D] A2** | Arabic + French primary; English secondary |
| Age **[D] A3** | **18+** initial launch; minors only after legal/safety review |
| Brand **[D] A4** | Trademark clearance for “KIN” before public branding (deferred) |

### Competition & differentiation (qualitative)

Users today stitch together Facebook / Instagram / TikTok / Snapchat / WhatsApp and local marketplaces. KIN does **not** win by matching every incumbent feature on day one.

| Differentiator | How it shows up |
|----------------|-----------------|
| Integration | One account across Social → Market → Messenger (progressive ship) |
| Privacy-conscious monetization | Placements, not private-data sales (**[D] C2**) |
| Honest trust | “Identity checked” levels; never “verified = trustworthy” (**[D] D1–D2**) |
| Safer commerce workflows | AI-assisted + human listing review; licensed PSP; disputes (Phase 3+) |
| Progressive scope discipline | MVP = Phase 1+2 Social only; Market before Messenger (**[D] B2/B3**) |

### Go-to-market (GTM)

1. **Closed alpha** → **invite Tunisian beta** (**[D] B4**; exact count/mechanics deferred — see [mvp-open-questions.md](./mvp-open-questions.md) M19/M21/M24). No public registration / no referral growth loops in MVP docs.
2. **Soft UA:** founder networks, community invites, organic word-of-mouth. Paid UA is **expensive-too-early** until retention and moderation SLAs are proven — treat paid acquisition as post–Social-MVP experiment with a hard budget cap (**[EST]** after channel tests).
3. **Beachhead [OPEN]:** university / creators / SMB vertical still open ([open-questions.md](./open-questions.md) §37). Prefer one beachhead over broad “everyone” messaging.
4. **Market after Social:** commerce GTM only after Social habit + trust/safety ops exist (roadmap Phase 3).
5. **Legal path:** Tunisian counsel before public beta (**[D] G1**); counsel-reviewed ToS / Privacy / Community Guidelines (**[D] G2**).
6. **Brand:** no public branding push until trademark clearance (**[D] A4**).
7. **Roadmap disclosure [D H3]:** keep public roadmap internal until founder publishes.

### International expansion (assumptions)

- **Architecture** should not hard-block i18n (locale, currency, content policy, payments adapters).
- **Commercial expansion** only after Tunisia validation: retention, trust/safety incident rates, support load, and (when Market is live) marketplace unit economics.
- **[ASSUMPTION]:** Country #2 is not planned until founder-defined KPI gates exist — thresholds still open ([open-questions.md](./open-questions.md) §40).

### Biggest failure modes + mitigations

| Failure mode | Why it kills early startups | Mitigation |
|--------------|----------------------------|------------|
| Trust/safety incident in Tunisia beta | Brand death in a small market | Staffed moderation; Gate 1 media controls; honest risk copy; counsel |
| Monetize before retention | Users leave; ads feel extractive | Near-zero revenue Phases 0–2; placements only at Phase 6; privacy rules |
| Scope creep (six modules at once) | Never ship usable Social | Strict Phase 1+2 MVP; Market before Messenger |
| Payments / logistics friction | Market GMV stalls | Licensed PSP (**[D] F2**); F1 comparison before Market launch |
| Privacy–ads conflict | Undermines positioning | Hard ban on selling private data/DMs/ID/biometrics |
| Paid UA before product-market fit | Burns runway | Invite beta first; paid UA only with measured CAC payback hypothesis |
| Overclaiming safety | Legal + trust damage | **[D] D1–D2** wording discipline |

---

## 3. Audiences

| Audience | Primary needs | Early value on KIN |
|----------|---------------|--------------------|
| Ordinary people (18+) | Social presence, control over personal info | Usable Social + strong account controls |
| Young adults / communities | Respectful social, less manipulation | Feed/UX that does not optimize only for addiction |
| Buyers | Safer shopping | Market with review, disputes, buyer protection (post-MVP) |
| Sellers / SMBs / shops / brands | Reach + trustworthy storefront | Market seller tools; later business accounts & promotions |
| Creators | Audience + monetization path | Social → Studio packs → Live (progressive) |
| Identity-conscious users | Control over digital identity | KIN ID signals without public gov ID / biometrics |

---

## 4. Problem statement

Today’s stack often means:

- Weak user control over personal information
- Product UX subordinated to engagement and ad systems
- Marketplace counterfeits and scams
- Bots and impersonation
- App fragmentation (social ≠ chat ≠ shop ≠ creator tools)
- Hard growth/monetization paths for creators and SMBs
- Limited meaningful personalization under user control

KIN addresses these through privacy-conscious design, transparent monetization, stronger account security, marketplace evidence review (AI-assisted + human), user controls, and an integrated ecosystem.

### What KIN must not claim

- Fraud is **not** eliminated (**[D] D2**)
- Identity verification **does not** guarantee that a person or seller is trustworthy (**[D] D1**)

Safer ≠ perfect. Messaging to users and partners must stay honest.

---

## 5. Modules overview

| Module | Role in the ecosystem | Monetization touchpoints (later or progressive) |
|--------|----------------------|--------------------------------------------------|
| **Social** | Core graph (follow MVP), posts, discovery | Promoted content (later); retention for all revenue |
| **Messenger** | Private messaging | Never sold; may unlock premium features later |
| **Market** | Buy/sell, payments, delivery tracking, disputes | Configurable **~5%** commission (**[D] C1**); promoted products |
| **ID** | Verification / trust signals | Business/verified tiers; never sell docs/biometrics; docs/biometrics deferred (**[D] D4**) |
| **Studio** | Themes / personalization | **Paid packs first** (**[D] C3**); creator subs later |
| **Live** | Streaming | Later creator/Live monetization |

Full product detail: [product-blueprint.md](./product-blueprint.md).

---

## 6. Revenue model (stream-by-stream)

### Principles

1. **Ads sell placements**, not private user profiles — privacy-conscious targeting only (**[D] C2**).
2. **Never sell** DMs, identity documents, or biometrics.
3. Revenue should be **understandable** to users (what is paid, what is sponsored, what is organic).
4. Monetization must remain **compatible with privacy-first priorities**.
5. **Do not treat every stream as immediately available.** Near-zero revenue through Phase 0–2 is expected.

Payments posture: prefer licensed PSP checkout/settlement; avoid unauthorized money transmitter (**[D] F2**). PSP comparison deferred (**[D] F1**).

### 6.1 Marketplace commission (~5% configurable) — **[D] C1**

| Dimension | Assessment |
|-----------|------------|
| How KIN earns | Platform take rate on eligible Market GMV (exact base: order total vs item only — **OPEN**, see open-questions §12) |
| Launch timing | **Phase 3** (after Social MVP). Not available in MVP |
| Costs / dependencies | Licensed PSP (**[D] F2**); PSP fee card (**[D] F1**); listing review ops (**[D] F4/F5**); disputes / buyer protection (**[D] F3**); tax/VAT on fees (**[RESEARCH]** + counsel) |
| Risks / legal | Thin or negative contribution if take rate ≤ PSP + refunds + ops; consumer/payment regulation; chargebacks |
| Initial vs growth | Initial: low GMV, high fixed review cost per listing. Growth: contribution margin improves only if dispute rates stay controlled and sellers accept ~5% after validation |

**Critical note:** 5% is a **starting hypothesis**, not proven Tunisia willingness-to-pay. Validate vs PSP fees, seller interviews, and competitor norms before locking.

### 6.2 Sponsored placements / advertising — **[D] C2**

| Dimension | Assessment |
|-----------|------------|
| How KIN earns | Sold placement inventory (feed / Market home / profile — placement order **OPEN** §17); labeled sponsored |
| Launch timing | **Phase 6** — after Social + Market maturity and privacy-reviewed targeting policy |
| Costs / dependencies | Ad ops tooling; policy/review; measurement without selling private dossiers; sales motion to SMBs |
| Risks / legal | Targeting that feels like surveillance destroys trust; unlabeled ads; regulatory advertising rules (**[RESEARCH]** counsel) |
| Initial vs growth | Initial: direct-sold local placements. Growth: self-serve only if privacy model holds |

**Too-early risk:** Shipping ads in Social MVP would conflict with privacy positioning and burn trust for little revenue.

### 6.3 Premium memberships

| Dimension | Assessment |
|-----------|------------|
| How KIN earns | Recurring user subscription for premium features (scope undefined) |
| Launch timing | **Not a primary early stream.** Studio path is **paid packs first** (**[D] C3**); broad “KIN Premium” membership is **not** decided |
| Costs / dependencies | App Store / Play billing (fees **[EST]** typically material); entitlement systems; support |
| Risks | Paywalling core Social harms growth; store fees compress margin |
| Recommendation | Defer general premium membership until packs prove willingness-to-pay; do not invent SKUs/prices in TND without research (**[D] C4** pattern) |

### 6.4 KIN Studio paid customization packs — **[D] C3**

| Dimension | Assessment |
|-----------|------------|
| How KIN earns | One-time or seasonal pack purchases (themes / personalization) |
| Launch timing | **Phase 5** |
| Costs / dependencies | Design pipeline; store billing or PSP; refund policy; moderation of UGC packs if any |
| Risks | Low demand if Social isn’t habitual; cosmetic-only may not convert; store fees |
| Initial vs growth | Packs first → creator subscriptions later with Live maturity (**[D] C3**) |

### 6.5 Business accounts — **[D] C4**

| Dimension | Assessment |
|-----------|------------|
| How KIN earns | Fees / subscriptions for business profiles, tools, or verification tiers (pricing **deferred**) |
| Launch timing | **Phase 6+** with ads/business workstream |
| Costs / dependencies | Seller KYC-like flows (after **[D] D4** if docs); support; fraud controls |
| Risks | Pricing without local SMB willingness research; conflating “business” with “trusted” |
| Initial vs growth | Start with simple paid business tools tied to Market; expand after C4 pricing decision |

### 6.6 Future creator monetization (Live / subs) — **[D] C3**

| Dimension | Assessment |
|-----------|------------|
| How KIN earns | Creator subscriptions, gifts, shopping-from-live (later); platform share TBD |
| Launch timing | **Phase 7** with Live maturity — **not** near-term |
| Costs / dependencies | Streaming infra (bandwidth-heavy); realtime moderation; payouts/tax; creator policies |
| Risks | Expensive infra before creator supply; payout compliance; toxic Live content |
| Recommendation | Treat as option value after Social graph + Studio demand exist |

### 6.7 Promoted products / content (cross-cutting)

Experimental promotions on Market (Phase 3+) and Social (closer to Phase 6). Must be labeled; must not become unlabeled engagement spam. Unit economics **[EST]** after experiments.

### Revenue timeline (aligned to roadmap)

```text
Phase 0–2  Social MVP          ≈ $0 product revenue (expected)
Phase 3    Market              First GMV commission (thin)
Phase 4    Messenger           No direct revenue (retention / commerce threads later)
Phase 5    Studio              Pack revenue
Phase 6    Ads + business      Placements + business accounts
Phase 7    Live                Creator / Live monetization
Phase 8    Prod readiness      Hardening — not a revenue phase
```

---

## 7. Cost structure (summary)

Detail and scenario bands: [financial-projections.md](./financial-projections.md).

| Category | Role |
|----------|------|
| Initial setup | Legal entity/counsel start, design system, accounts, CI/staging, trademark (**[D] A4**), app store accounts |
| Engineering / maintenance | RN+Expo, FastAPI, admin; modular monolith (**[D] E3**) |
| Hosting / storage / bandwidth | Cloud deferred (**[D] E4**); Postgres, Redis, object storage, CDN, push |
| Moderation / support | Human queue; media-safety vendors before public media scale (**[D] E10**) |
| Payment processing & Market ops | PSP fees; review; disputes; reserves (**[EST]** after F1/F3) |
| Marketing / UA | Invite ops first; paid UA later with caps |
| Legal / compliance / admin | Counsel (**[D] G1**); policies (**[D] G2**); LE process (**[D] G4**); accounting/tax |

**Phase 0–2 burn is almost entirely cost** — plan runway on opex, not on revenue optimism.

---

## 8. Launch strategy (product sequence)

1. **Geography:** Tunisia  
2. **Clients:** Android + iOS first; web later  
3. **Product:** Progressive modules — Foundation + KIN Social first (MVP = Phase 1+2; [mvp-scope.md](./mvp-scope.md); [roadmap.md](./roadmap.md)) — then Market Phase 3, Messenger Phase 4  
4. **Beta [D B4]:** Closed alpha → invite Tunisian beta  
5. **Validation gate before international:** retention, trust/safety incident rates, marketplace unit economics (when Market launches), support load  
6. **Legal [D G1–G2]:** Counsel + counsel-reviewed policies before beta  
7. **Brand [D A4]:** Trademark before public branding  
8. **Roadmap disclosure [D H3]:** Internal until founder publishes  

---

## 9. Financial scenarios (pointer)

Three planning scenarios — **Conservative / Base / Optimistic** — with burn, runway framing, and break-even conditions live in [financial-projections.md](./financial-projections.md). They are **assumptions**, not forecasts. No invented monthly GMV.

---

## 10. Risks (business summary)

| Risk | Mitigation direction |
|------|----------------------|
| Trust/safety failures (scams, abuse) | Strong accounts, moderation, Market review — without over-promising |
| Payments / logistics friction in Tunisia | Licensed PSP; phased Market; clear dispute UX |
| Incumbent network effects | Niche beachhead + commerce utility; polish UX |
| Monetization vs privacy conflict | Placement ads only; hard bans on selling sensitive data |
| Regulatory / data protection gaps | Counsel before beta; residency TBD (**[D] E5**) |
| Scope creep across six modules | Strict progressive roadmap; MVP discipline; Market before Messenger |
| Unrealistic revenue timing | Treat Phases 0–2 as pre-revenue; validate C1 before scaling Market spend |
| Expensive-too-early features | Defer Live infra, heavy ads stack, SMS OTP default, doc/biometric ID |

Detail: [risks-and-compliance.md](./risks-and-compliance.md), [legal-risk-register.md](./legal-risk-register.md).

---

## 11. Strategic recommendations (critical)

1. **Fund Social trust before Market GMV fantasies.** Without retention and moderation SLAs, Market will import scams onto a cold graph.  
2. **Treat 5% commission as a hypothesis.** If PSP + disputes consume most of take rate, raise take, cut ops cost, or delay Market — do not “grow into” a negative unit.  
3. **Do not ship ads or broad premium paywalls early.** They harm the privacy/trust wedge KIN claims as differentiation.  
4. **Studio packs before creator economy theater.** Packs are cheaper to operate than Live gifts/payouts.  
5. **Cap paid UA until D7/D30 retention is real.** Invite beta is the correct early growth mode.  
6. **Budget counsel and moderation as first-class opex**, not afterthoughts — G1/G2/E10 are launch blockers for honest beta.  
7. **Messenger after Market is correct for monetization sequencing** (**[D] B2/B3**) — chat retains; Market earns.  
8. **International expansion is a vanity trap** until Tunisia KPIs and residency/cloud decisions (E4/E5) are settled.  
9. **Weakest assumptions today:** PSP fee stack, seller willingness at 5%, beta moderation capacity, beachhead audience, tax on commissions — all **[RESEARCH]** / deferred decisions.  
10. **H1 is still Deferred** — this review improves planning quality; it does **not** accept the pack.

---

## 12. Success metrics (proposed)

### Phase 0 (planning)

- Decision matrix recorded (done 2026-12-25)
- **H1** full pack acceptance still required
- Clear MVP cut-line and Phase 1 Foundation backlog readiness
- Business/finance docs usable for runway planning without fake precision

### MVP / early Social (proposed)

| Metric | Intent |
|--------|--------|
| Activation (account → first meaningful social action) | Onboarding quality |
| D1 / D7 / D30 retention | Habit / value |
| Report → action SLAs | Moderation responsiveness |
| Auth abuse rate (takeovers, spam accounts) | Security foundation |
| Crash-free sessions / app store ratings | Polish |

### Market (when launched — proposed)

| Metric | Intent |
|--------|--------|
| GMV and take rate vs target | Unit economics |
| Contribution after PSP + disputes + review cost | True marketplace health |
| Dispute rate / resolution time | Trust operations |
| Listing rejection / appeal rates | Review pipeline quality |
| Seller NPS / buyer repeat purchase | Marketplace health |

### Hard rule for metrics storytelling

Never use “zero fraud” or “verified = trustworthy” as success narratives.

---

## 13. Assumptions register (business)

| ID | Assumption | Status |
|----|------------|--------|
| BA-1 | Tunisia-first GTM is correct sequence | Founder intent — accepted for planning |
| BA-2 | Near-zero product revenue through Phase 0–2 | Planning baseline |
| BA-3 | Market at Phase 3 is first material revenue | Aligned to roadmap + C1 |
| BA-4 | ~5% take can eventually contribute positively after PSP/ops | **Hypothesis — validate** |
| BA-5 | Placement ads can fund growth without selling private data | **[D] C2** policy — ops still unproven |
| BA-6 | Invite beta can produce enough retention signal without paid UA | **Assumption** |
| BA-7 | Architecture i18n readiness ≠ commercial readiness | Accepted |
| BA-8 | Competitive differentiation via integration + privacy + honest commerce | Qualitative — **[RESEARCH]** for local competitor depth |
| BA-9 | Tax/VAT on commissions and packs needs counsel | **Open** |
| BA-10 | Beachhead audience still undecided | **Open** §37 |

Full financial assumptions: [financial-projections.md](./financial-projections.md) § Assumptions register.

---

## 14. Decisions requiring founder approval

| Item | Status | Why it matters |
|------|--------|----------------|
| **H1** Phase 0 pack acceptance | **Deferred** | Unlocks Phase 1 under H2 |
| **C4** Business account pricing | Deferred | Phase 6 monetization |
| **F1** PSP shortlist / fee cards | Deferred | Market unit economics |
| **F3 / F4 / F5** Protection window, listing SLA, AI vendors | Deferred | Market ops cost |
| **E4 / E5** Cloud + residency | Deferred | Hosting cost & compliance |
| **A4** Trademark | Deferred | Public GTM |
| **C1 validation** seller WTP vs 5% | Approved as start; validation still required | Contribution margin |
| Premium membership (beyond Studio packs) | **Not decided** | Avoid inventing a paywall |
| Beachhead audience / invite count | Open (M19, §37) | Burn & moderation capacity |
| International KPI gates | Open §40 | Expansion discipline |
| Finance: planning currency & initial budget envelope | **Needs founder** | See financial-projections “Founder finance decisions” |

Do **not** mark H1 Approved without explicit founder acceptance.

---

## 15. Phase 0 / Phase 1 Foundation gates

- **H1 Deferred:** Final Phase 0 acceptance after full doc review.
- **H2 Approved:** Phase 1 needs approved MVP, stack, and legal strategy — do not start app implementation until those are clear and H1 (or an explicit subset) authorizes it.
