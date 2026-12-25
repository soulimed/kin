# KIN — Product blueprint (Phase 0)

**Status:** Aligned to founder decisions (2026-12-25 Africa/Tunis). **H1** (full pack acceptance) still deferred. MVP Revision 3 sequencing: Market=Phase 3, Messenger=Phase 4.  
**Source brief:** [founder-brief.md](./founder-brief.md)  
**Decisions:** [founder-approval-list.md](./founder-approval-list.md)

---

## 1. Product shape

KIN is one ecosystem with **six modules**. Users should feel a single product identity (shared account, profile, trust signals, settings) while each module has a clear job.

**Positioning [D A5]:** Privacy-conscious **integrated** ecosystem — not a feature-parity clone of Meta apps.

```text
                    ┌─────────────┐
                    │   KIN ID    │  trust signals (private docs/biometrics later)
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

**Launch languages [D A2]:** Arabic + French primary UI; English secondary.  
**Age [D A3]:** **18+** at initial launch; minors only after legal/safety review.  
**Brand [D A4]:** Trademark clearance for “KIN” before public branding (deferred).

---

## 2. Module blueprints

### 2.1 Social

**Job:** People connect, share, and discover content and communities without opaque engagement-max UX.

**Core concepts:** profiles, posts (text/media), **asymmetric follow** for MVP (**[D] A1**; close-friends lists later), feed, comments/reactions, notifications, reporting/blocking, basic discovery.

**Privacy / trust:**

- Audience / profile visibility per founder-chosen model (Public-only vs public+private follow requests vs other — OPEN in [mvp-open-questions.md](./mvp-open-questions.md) M8)
- Clear reporting path into moderation
- No dark-pattern “forced public” defaults without consent where private options exist

**MVP:** Usable Social is the **primary** MVP surface with Foundation (**Phase 1+2**) — [mvp-scope.md](./mvp-scope.md) — **[D] B1**.

**Later:** advanced discovery, communities/groups depth, promoted content (labeled), richer media formats, close friends.

---

### 2.2 Messenger

**Job:** Private messaging between people (and later buyer–seller threads tied to Market).

**Core concepts:** 1:1 chats, media messages, read/delivery states, block/report, notifications.

**Hard constraint:** Message content is **never sold**. Ads must not be justified by reading DM contents for targeting resale.

**MVP:** Out of MVP (roadmap **Phase 4**). Foundation may include notification/account plumbing only.  
**Sequencing:** Roadmap Phase 3 = Market; Phase 4 = Messenger — aligned to **[D] B2 / B3** (Approved; do not reopen).

**Later:** groups, business messaging, Market-order threads. **E2E encryption deferred [D E8]** — document future requirements; TLS + at-rest first.

---

### 2.3 Market

**Job:** Safer online commerce for Tunisian buyers and sellers — payments, delivery tracking, disputes, buyer protection, listing quality.

**Core concepts:**

- Buyer/seller roles on the same KIN account (or linked business profile)
- Listings with media, price, condition, category
- **AI-assisted listing checks + human review** before/during publish
- Checkout via **licensed PSP** (**[D] F2**); local/regional PSP comparison deferred (**[D] F1**)
- Order states + delivery tracking
- Disputes and buyer protection (window deferred — **[D] F3**)
- Seller performance signals (not the same as “verified = trustworthy”)

**Monetization [D C1]:** Configurable **~5%** commission; validate vs PSP fees, research, and sellers.  
**Business account pricing [D C4]:** Deferred.

**Privacy / trust:**

- Seller verification may use KIN ID **signals**, not public display of gov ID / biometrics (**[D] D3**)
- Honest copy: review reduces risk; it does not eliminate fraud (**[D] D2**)

**MVP:** Out of Social MVP (Phase 1+2). Roadmap **Phase 3**. **Next major commerce module** after Social (**[D] B2**); Market before Messenger (**[D] B3**).

---

### 2.4 ID (KIN ID)

**Job:** Give users control over digital identity and provide **trust signals** — without turning profiles into doxxing surfaces.

**Hard constraints / decisions:**

- Government ID numbers and biometrics must **not** appear on public profiles (**[D] D3**)
- Identity documents and biometrics must **never** be sold
- Verification ≠ trustworthiness; use “Identity checked” / level labels (**[D] D1**)
- Document/biometric verification **deferred** until legal + privacy + provider eval (**[D] D4**)

**MVP:** Email verification + account security (optional TOTP) — see E9 in [technical-blueprint.md](./technical-blueprint.md). Adult onboarding: 18+ approved; attestation and/or DOB method open (M1–M3); attestation ≠ proof of age.  
**Later:** fuller KIN ID vault & selective disclosure. Detail: [identity-strategy.md](./identity-strategy.md).

---

### 2.5 Studio

**Job:** Personalization — themes and presentation of the user’s KIN experience; some features paid.

**Monetization [D C3]:** Studio **paid packs first**; creator subscriptions later (with Live maturity).

**MVP:** Minimal theming hooks only if cheap; full Studio later (roadmap **Phase 5**).

---

### 2.6 Live

**Job:** Live streaming for creators and communities; monetization later.

**MVP:** Out of scope (roadmap **Phase 7**).  
**Later:** gifts/subscriptions, shopping-from-live, stronger moderation tooling.

---

## 3. UX principles

Aligned with founder priorities (users/privacy, security/trust, polished UX):

1. **People over engagement hacks** — no dark patterns that trick users into public sharing or endless addiction loops as the primary KPI.
2. **One ecosystem, clear modules** — shared account and navigation; each module has one primary job.
3. **Privacy visible in the UI** — audience pickers, data settings, and “why am I seeing this?” for ads/placements.
4. **Honest trust language** — never imply verified users cannot scam (**[D] D1–D2**).
5. **Mobile-first polish** — Android/iOS primary (React Native + Expo); performance and offline-tolerant basics matter.
6. **Progressive disclosure** — full ecosystem designed; complexity revealed as modules ship.
7. **Moderation reachable** — report/block within 1–2 taps from content and profiles.
8. **Transparent commerce** — fees, shipping, and dispute steps explained before purchase.

---

## 4. Privacy & trust constraints (product-level)

| Constraint | Product implication |
|------------|---------------------|
| Privacy-first | Minimize collection; purpose limitation; user controls |
| Ads = placements **[D C2]** | Sponsored slots labeled; privacy-conscious targeting; no selling private data |
| Never sell DMs / ID docs / biometrics | Contractual + technical access controls; audit |
| No public gov ID / biometrics **[D D3]** | Profile schema excludes these fields |
| Fraud honesty **[D D2]** | Help/FAQ and Market copy avoid absolute safety claims |
| Tunisia first | Locale; AR/FR primary, EN secondary **[D A2]**; local payment UX later |
| 18+ launch **[D A3]** | Age gate; no minors until legal/safety review; attestation ≠ proof of age |

See [privacy-requirements.md](./privacy-requirements.md).

---

## 5. MVP vs later (product view)

MVP = **Phase 1 Foundation + Phase 2 KIN Social** combined ([mvp-scope.md](./mvp-scope.md)). Roadmap numbers: [roadmap.md](./roadmap.md).

| Area | MVP (Phase 1+2) | Later (phase) |
|------|-----------------|---------------|
| Foundation | Auth, DB, app structure, design system | Continues as platform |
| Social | Usable core (post, profile, **follow**, feed, report/block) | Rich discovery, communities, close friends, promotions |
| Accounts / security | Invite-gated signup/login, email verification, recovery, sessions, **optional TOTP**; 18+ controls (attestation and/or DOB per founder — method open) | SMS OTP / passkeys if approved; advanced device trust; stronger age assurance only with founder + counsel |
| Admin / moderation | Admin console foundations, report queue, enforce actions; staged image-safety gates | E10 providers before wider public media; ML triage |
| Market | — | Phase 3 — Listings, AI+human review, PSP checkout, disputes, ~5% take |
| Messenger | — | Phase 4 — 1:1 then richer messaging; E2E requirements documented when ready |
| Studio | — / thin hooks | Phase 5 — Paid packs first; creator subs later |
| Ads / business accounts | — | Phase 6 — Placement inventory + business accounts (pricing TBD) |
| Live | — | Phase 7 — Streaming + monetization |
| Security / compliance / prod readiness | Baselines from Phase 1 | Phase 8 hardening gate |
| KIN ID (docs/biometrics) | Email foundations only | Full verification after D4 unlock |
| Web | — | After mobile validation (often with Phase 8 readiness) |

Engineering cut-line: [mvp-scope.md](./mvp-scope.md). Phasing: [roadmap.md](./roadmap.md). PRD summary: [prd-summary.md](./prd-summary.md).
