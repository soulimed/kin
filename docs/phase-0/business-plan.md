# KIN — Business plan (Phase 0)

**Status:** Draft for founder approval. Planning only.  
**Source brief:** [founder-brief.md](./founder-brief.md)  
**Uncertain decisions:** [founder-approval-list.md](./founder-approval-list.md)

---

## 1. Vision

KIN is a **people-first digital ecosystem** that unifies social networking, private messaging, marketplace commerce, verified identity signals, personalization (Studio), and live streaming — starting in **Tunisia**, designed to scale internationally.

**Philosophy:** Built by people. Powered by people. For people.

**Mission:** respect users, protect privacy, enable genuine connections, make online commerce safer (without false guarantees), and create opportunity for creators and businesses.

KIN positions itself as a coherent alternative to using many fragmented apps (social, chat, shopping, creator tools) that often prioritize engagement and opaque advertising over user control.

---

## 2. Market (Tunisia-first)

### Why Tunisia first

- Founder focus and go-to-market proximity
- Ability to validate product-market fit, trust, payments, logistics, and moderation in one primary locale
- Learn local buyer/seller behavior before multi-country expansion

### Expansion posture

- **Architecture and data model** should not hard-block internationalization (locale, currency, content policy, payments adapters)
- **Commercial expansion** only after Tunisia validation (metrics in §9)

### Competitive context (high level)

Users today stitch together Facebook / Instagram / TikTok / Snapchat / WhatsApp (and local marketplaces). KIN’s bet is **integration + privacy-conscious design + safer commerce workflows**, not feature parity with every incumbent on day one.

*Assumption:* Exact competitive positioning copy and brand naming/trademark clearance are founder-owned ([founder-approval-list.md](./founder-approval-list.md)).

---

## 3. Audiences

| Audience | Primary needs | Early value on KIN |
|----------|---------------|--------------------|
| Ordinary people | Social presence, control over personal info | Usable Social + strong account controls |
| Young adults / communities | Respectful social, less manipulation | Feed/UX that does not optimize only for addiction |
| Buyers | Safer shopping | Market with review, disputes, buyer protection (post-MVP) |
| Sellers / SMBs / shops / brands | Reach + trustworthy storefront | Market seller tools; later business accounts & promotions |
| Creators | Audience + monetization path | Social → Studio → Live (progressive) |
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

- Fraud is **not** eliminated
- Identity verification **does not** guarantee that a person or seller is trustworthy

Safer ≠ perfect. Messaging to users and partners must stay honest.

---

## 5. Modules overview

| Module | Role in the ecosystem | Monetization touchpoints (later or progressive) |
|--------|----------------------|--------------------------------------------------|
| **Social** | Core graph, posts, discovery, communities | Promoted content (later); retention for all revenue |
| **Messenger** | Private messaging | Never sold; may unlock premium features later |
| **Market** | Buy/sell, payments, delivery tracking, disputes | ~**5% commission proposal** (validate); promoted products |
| **ID** | Verification / trust signals | Business/verified tiers; never sell docs/biometrics |
| **Studio** | Themes / personalization | Some paid packs / subscriptions |
| **Live** | Streaming | Later creator/Live monetization |

Full product detail: [product-blueprint.md](./product-blueprint.md).

---

## 6. Monetization (transparent)

### Principles

1. **Ads sell placements**, not private user profiles or behavioral dossiers for third-party resale.
2. **Never sell** DMs, identity documents, or biometrics.
3. Revenue should be **understandable** to users (what is paid, what is sponsored, what is organic).
4. Monetization must remain **compatible with privacy-first priorities**.

### Proposed revenue streams (from brief)

| Stream | Notes |
|--------|-------|
| Market commissions | ~5% proposed; subject to validation (competitor rates, payment fees, seller willingness) |
| Premium packs | Studio / UX / convenience features |
| Subscriptions | Consumer and/or creator tiers (structure TBD — founder approval) |
| Sponsored ads / placements | Placement inventory; clear labeling |
| Business accounts | SMB tooling and visibility |
| Creator / Live monetization | After Live maturity |
| Promoted products / content | Market + Social |

*Assumption:* Exact pricing, tax treatment, and payout schedules for Tunisia need legal/finance validation ([risks-and-compliance.md](./risks-and-compliance.md)).

---

## 7. Launch strategy

1. **Geography:** Tunisia
2. **Clients:** Android + iOS first; **web later**
3. **Product:** Progressive modules — Social + foundations first ([mvp-scope.md](./mvp-scope.md))
4. **Validation gate before international:** retention, trust/safety incident rates, marketplace unit economics (when Market launches), support load
5. **Brand & acquisition:** TBD by founder (organic communities, campus/creator seeding, SMB outreach — proposals on approval list)

---

## 8. Risks (business summary)

| Risk | Mitigation direction |
|------|----------------------|
| Trust/safety failures (scams, abuse) | Strong accounts, moderation, Market review — without over-promising |
| Payments / logistics friction in Tunisia | Local payment partners; phased Market; clear dispute UX |
| Incumbent network effects | Niche communities + commerce utility; polish UX |
| Monetization vs privacy conflict | Placement ads only; hard bans on selling sensitive data |
| Regulatory / data protection gaps | Treat as assumptions until counsel reviews ([risks-and-compliance.md](./risks-and-compliance.md)) |
| Scope creep across six modules | Strict progressive roadmap; MVP discipline |

Detail: [risks-and-compliance.md](./risks-and-compliance.md).

---

## 9. Success metrics (proposed)

### Phase 0 (planning)

- Founder approval of blueprint pack
- Clear MVP cut-line and Phase 1 backlog readiness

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

## 10. Phase 0 gate

No feature implementation until founder approves this business plan together with the product/technical blueprints and the [founder-approval-list.md](./founder-approval-list.md).
