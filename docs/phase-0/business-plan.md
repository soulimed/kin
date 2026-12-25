# KIN — Business plan (Phase 0)

**Status:** Aligned to founder decisions (2026-12-25 Africa/Tunis). **H1** (full pack acceptance) still deferred. Revision 3: Market=Phase 3, Messenger=Phase 4.  
**Source brief:** [founder-brief.md](./founder-brief.md)  
**Decisions:** [founder-approval-list.md](./founder-approval-list.md)  
**Financial assumptions:** [financial-projections.md](./financial-projections.md)

---

## 1. Vision

KIN is a **people-first digital ecosystem** that unifies social networking, private messaging, marketplace commerce, verified identity signals, personalization (Studio), and live streaming — starting in **Tunisia**, designed to scale internationally.

**Philosophy:** Built by people. Powered by people. For people.

**Mission:** respect users, protect privacy, enable genuine connections, make online commerce safer (without false guarantees), and create opportunity for creators and businesses.

**Positioning [D A5]:** Privacy-conscious **integrated** ecosystem — not a feature-parity clone of Meta apps.

---

## 2. Market (Tunisia-first)

### Why Tunisia first

- Founder focus and go-to-market proximity
- Ability to validate product-market fit, trust, payments, logistics, and moderation in one primary locale
- Learn local buyer/seller behavior before multi-country expansion

### Expansion posture

- **Architecture and data model** should not hard-block internationalization (locale, currency, content policy, payments adapters)
- **Commercial expansion** only after Tunisia validation (metrics in §9)

### Languages & age

- **[D] A2:** Arabic + French primary; English secondary
- **[D] A3:** 18+ initial launch; minors only after legal/safety review

### Brand

- **[D] A4:** Trademark clearance for “KIN” before public branding (deferred)

### Competitive context (high level)

Users today stitch together Facebook / Instagram / TikTok / Snapchat / WhatsApp (and local marketplaces). KIN’s bet is **integration + privacy-conscious design + safer commerce workflows**, not feature parity with every incumbent on day one.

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

## 6. Monetization (transparent)

### Principles

1. **Ads sell placements**, not private user profiles — privacy-conscious targeting only (**[D] C2**).
2. **Never sell** DMs, identity documents, or biometrics.
3. Revenue should be **understandable** to users (what is paid, what is sponsored, what is organic).
4. Monetization must remain **compatible with privacy-first priorities**.

### Revenue streams

| Stream | Status / notes |
|--------|----------------|
| Market commissions | ~5% configurable; validate vs PSP fees/research/sellers (**[D] C1**) |
| Premium packs | Studio packs first (**[D] C3**) |
| Subscriptions | Creator subscriptions later (**[D] C3**) |
| Sponsored ads / placements | Placement inventory; clear labeling (**[D] C2**) |
| Business accounts | Pricing deferred (**[D] C4**) |
| Creator / Live monetization | After Live maturity |
| Promoted products / content | Market + Social |

Payments posture: prefer licensed PSP checkout/settlement; avoid unauthorized money transmitter (**[D] F2**). PSP comparison deferred (**[D] F1**).

*Assumption:* Exact tax treatment and payout schedules for Tunisia need legal/finance validation ([risks-and-compliance.md](./risks-and-compliance.md), [financial-projections.md](./financial-projections.md)).

---

## 7. Launch strategy

1. **Geography:** Tunisia
2. **Clients:** Android + iOS first (React Native + Expo); **web later**
3. **Product:** Progressive modules — Foundation + KIN Social first (MVP = Phase 1+2; [mvp-scope.md](./mvp-scope.md); [roadmap.md](./roadmap.md) — then Market Phase 3, Messenger Phase 4)
4. **Beta [D B4]:** Closed alpha → invite Tunisian beta; exact count/mechanics deferred (no public registration / no referrals in MVP docs)
5. **Validation gate before international:** retention, trust/safety incident rates, marketplace unit economics (when Market launches), support load
6. **Legal [D G1–G2]:** Tunisian counsel before public beta; counsel-reviewed ToS, Privacy, Community Guidelines before beta
7. **Brand [D A4]:** No public branding push until trademark clearance
8. **Roadmap disclosure [D H3]:** Keep public roadmap internal until founder publishes

---

## 8. Risks (business summary)

| Risk | Mitigation direction |
|------|----------------------|
| Trust/safety failures (scams, abuse) | Strong accounts, moderation, Market review — without over-promising |
| Payments / logistics friction in Tunisia | Licensed PSP; phased Market; clear dispute UX |
| Incumbent network effects | Niche communities + commerce utility; polish UX |
| Monetization vs privacy conflict | Placement ads only; hard bans on selling sensitive data |
| Regulatory / data protection gaps | Counsel before beta; residency TBD (**[D] E5**) |
| Scope creep across six modules | Strict progressive roadmap (Phase 0–8); MVP discipline; Market before Messenger (B2/B3 Approved) |

Detail: [risks-and-compliance.md](./risks-and-compliance.md), [legal-risk-register.md](./legal-risk-register.md).

---

## 9. Success metrics (proposed)

### Phase 0 (planning)

- Decision matrix recorded (done 2026-12-25)
- **H1** full pack acceptance still required
- Clear MVP cut-line and Phase 1 Foundation backlog readiness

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
| Dispute rate / resolution time | Trust operations |
| Listing rejection / appeal rates | Review pipeline quality |
| Seller NPS / buyer repeat purchase | Marketplace health |

### Hard rule for metrics storytelling

Never use “zero fraud” or “verified = trustworthy” as success narratives.

---

## 10. Phase 0 / Phase 1 Foundation gates

- **H1 Deferred:** Final Phase 0 acceptance after full doc review.
- **H2 Approved:** Phase 1 needs approved MVP, stack, and legal strategy — do not start app implementation until those are clear and H1 (or an explicit subset) authorizes it.
