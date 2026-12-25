# KIN — Product blueprint (Phase 0)

**Status:** Draft for founder approval. Planning only.  
**Source brief:** [founder-brief.md](./founder-brief.md)

---

## 1. Product shape

KIN is one ecosystem with **six modules**. Users should feel a single product identity (shared account, profile, trust signals, settings) while each module has a clear job.

```text
                    ┌─────────────┐
                    │   KIN ID    │  trust signals (private docs/biometrics)
                    └──────┬──────┘
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
     ┌──────────┐   ┌──────────┐   ┌──────────┐
     │  Social  │◄─►│Messenger │   │  Market  │
     └────┬─────┘   └──────────┘   └────┬─────┘
          │                             │
          ▼                             ▼
     ┌──────────┐                 ┌──────────┐
     │  Studio  │                 │   Live   │
     └──────────┘                 └──────────┘
```

---

## 2. Module blueprints

### 2.1 Social

**Job:** People connect, share, and discover content and communities without opaque engagement-max UX.

**Core concepts (proposed):** profiles, posts (text/media), follow/friend graph (exact model TBD — approval), feed, comments/reactions, notifications, reporting/blocking, basic discovery.

**Privacy / trust:**

- Granular audience controls (who can see posts)
- Clear reporting path into moderation
- No dark-pattern “forced public” defaults without consent (*proposal:* private-by-choice defaults for sensitive fields)

**MVP:** Usable Social is the **primary** MVP surface ([mvp-scope.md](./mvp-scope.md)).

**Later:** advanced discovery, communities/groups depth, promoted content (labeled), richer media formats.

---

### 2.2 Messenger

**Job:** Private messaging between people (and later buyer–seller threads tied to Market).

**Core concepts (proposed):** 1:1 chats, media messages, read/delivery states, block/report, notifications.

**Hard constraint:** Message content is **never sold**. Ads must not be justified by reading DM contents for targeting resale.

**MVP:** Out of MVP core; foundation may include notification/account plumbing only.

**Later:** groups, business messaging, Market-order threads, optional E2E (*open question* — see [open-questions.md](./open-questions.md)).

---

### 2.3 Market

**Job:** Safer online commerce for Tunisian buyers and sellers — payments, delivery tracking, disputes, buyer protection, listing quality.

**Core concepts (proposed):**

- Buyer/seller roles on the same KIN account (or linked business profile)
- Listings with media, price, condition, category
- **AI-assisted listing checks + human review** before/during publish
- Checkout and payments (local partners TBD)
- Order states + delivery tracking
- Disputes and buyer protection workflows
- Seller performance signals (not the same as “verified = trustworthy”)

**Monetization:** ~**5% commission proposal**, subject to validation against payment fees and market norms.

**Privacy / trust:**

- Seller verification may use KIN ID **signals**, not public display of gov ID / biometrics
- Evidence retained for disputes under strict access control
- Honest copy: review reduces risk; it does not eliminate fraud

**MVP:** Out of first usable Social MVP; **next major module** after foundations.

**Later:** promoted products, multi-warehouse logistics partners, advanced analytics for SMBs.

---

### 2.4 ID (KIN ID)

**Job:** Give users control over digital identity and provide **trust signals** for accounts / sellers — without turning profiles into doxxing surfaces.

**Hard constraints:**

- Government ID numbers and biometrics must **not** appear on public profiles
- Identity documents and biometrics must **never** be sold
- Verification ≠ trustworthiness guarantee

**Core concepts (proposed):**

- Verification levels (e.g., email/phone → document-backed → business)
- Badge/signal language carefully worded (“identity checked”, not “trusted person”)
- Secure vault for sensitive artifacts (access-logged, least privilege)
- User ability to see what is stored and request deletion where legally allowed

**MVP:** Lightweight account identity (email/phone) + security; document/biometric flows deferred until compliance and vendor choices are approved.

**Later:** fuller KIN ID, seller/business verification, selective disclosure for disputes/support.

---

### 2.5 Studio

**Job:** Personalization — themes and presentation of the user’s KIN experience; some features paid.

**Core concepts (proposed):** theme packs, profile presentation options, accessibility-friendly variants, premium cosmetic packs.

**MVP:** Minimal theming hooks only if cheap; full Studio later.

**Later:** paid packs, subscriptions, creator profile skins aligned with brand guidelines.

---

### 2.6 Live

**Job:** Live streaming for creators and communities; monetization later.

**Core concepts (proposed):** live sessions, viewers, chat moderation, basic discovery from Social.

**MVP:** Out of scope.

**Later:** gifts/subscriptions, shopping-from-live, stronger moderation tooling.

---

## 3. UX principles

Aligned with founder priorities (users/privacy, security/trust, polished UX):

1. **People over engagement hacks** — no dark patterns that trick users into public sharing or endless addiction loops as the primary KPI.
2. **One ecosystem, clear modules** — shared account and navigation; each module has one primary job.
3. **Privacy visible in the UI** — audience pickers, data settings, and “why am I seeing this?” for ads/placements.
4. **Honest trust language** — never imply verified users cannot scam.
5. **Mobile-first polish** — Android/iOS primary; performance and offline-tolerant basics matter.
6. **Progressive disclosure** — full ecosystem designed; complexity revealed as modules ship.
7. **Moderation reachable** — report/block within 1–2 taps from content and profiles.
8. **Transparent commerce** — fees, shipping, and dispute steps explained before purchase.

---

## 4. Privacy & trust constraints (product-level)

| Constraint | Product implication |
|------------|---------------------|
| Privacy-first | Minimize collection; purpose limitation; user controls |
| Ads = placements | Sponsored slots labeled; no selling private data |
| Never sell DMs / ID docs / biometrics | Contractual + technical access controls; audit |
| No public gov ID / biometrics | Profile schema excludes these fields |
| Fraud honesty | Help/FAQ and Market copy avoid absolute safety claims |
| Tunisia first | Locale, language (AR/FR/EN mix TBD), local payment UX |

---

## 5. MVP vs later (product view)

| Area | MVP | Later |
|------|-----|-------|
| Social | Usable core (post, profile, graph, feed, report/block) | Rich discovery, communities depth, promotions |
| Accounts / security | Signup/login, recovery, sessions, basic 2FA proposal | Advanced device trust, passkeys |
| Admin / moderation | Admin console foundations, report queue, enforce actions | ML triage scale, appeals sophistication |
| Market | — | Listings, AI+human review, payments, disputes, ~5% take |
| Messenger | — | 1:1 then richer messaging |
| Studio | — / thin hooks | Paid themes & packs |
| Ads | — | Placement inventory + business accounts |
| Live | — | Streaming + monetization |
| KIN ID (docs/biometrics) | Phone/email foundations only | Full verification vault & signals |
| Web | — | After mobile validation |

Engineering cut-line: [mvp-scope.md](./mvp-scope.md). Phasing: [roadmap.md](./roadmap.md).
