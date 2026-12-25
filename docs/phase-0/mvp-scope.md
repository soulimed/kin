# KIN — MVP scope (Phase 0)

**Status:** Draft for founder approval.  
**Principle [from brief]:** Design the complete ecosystem; **build progressively**.  
**MVP priority [from brief]:** Usable **Social** + **accounts / security / admin / moderation** foundations.  
Market, Messenger, Studio, ads, and Live come **later** (Market next after foundations).

---

## 1. Progressive delivery model

```text
Phase 0  Planning & founder approval          ← you are here
Phase 1  Social MVP + foundations
Phase 2  Market (payments, review, disputes)
Phase 3  Messenger depth
Phase 4  Studio + early placements/ads
Phase 5  Live + creator monetization
Phase 6+ International expansion (after validation)
```

Roadmap detail: [roadmap.md](./roadmap.md).

---

## 2. MVP definition (Phase 1)

**MVP succeeds if** a Tunisian user can create a secure account, use a polished Social experience, report abuse, and KIN operators can moderate — without shipping Market/Messenger/Studio/Live/ads.

### 2.1 In scope

| Area | Includes |
|------|----------|
| **Accounts** | Registration/login (email and/or phone — exact mix TBD), password or OTP, logout, basic profile |
| **Security** | Session management, password reset / OTP recovery, rate limits, basic 2FA **proposal** (TOTP or SMS — approve), device/session revoke |
| **Social (usable)** | Profile, create/view posts (text + images), follow or friend model (**pick one for MVP** — approval), home feed, like/react + comment (minimal), notifications for core actions, block user |
| **Trust UX** | Report content/user; clear privacy settings for profile visibility |
| **Admin / moderation** | Admin auth, report queue, enforce hide/remove/suspend/ban, audit log of moderator actions |
| **Platform** | Android + iOS apps against backend API; crash reporting; basic observability |
| **Compliance basics** | Privacy policy / terms placeholders ready for legal; in-app links; data deletion request path **stub** if not full |

### 2.2 Explicitly out of MVP

| Area | Deferred to |
|------|-------------|
| Market (listings, payments, commission, disputes, delivery) | Phase 2 |
| AI listing review | Phase 2 (with Market) |
| Messenger (full DM product) | Phase 3 |
| Studio paid themes / deep personalization | Phase 4 |
| Sponsored ads / placements product | Phase 4 |
| Live streaming / Live monetization | Phase 5 |
| Document / biometric KIN ID vault | After compliance + vendor approvals (may parallel Phase 2 for sellers) |
| Public web app | After mobile validation |
| International markets | After Tunisia validation |
| Advanced discovery / viral growth loops | Post-MVP Social iterations |

---

## 3. “Foundations” checklist (must ship with Social MVP)

These are not optional add-ons; they are part of MVP per brief:

- [ ] Account lifecycle (create, authenticate, recover, delete/request delete)
- [ ] Security baseline (sessions, rate limits, secrets hygiene, TLS)
- [ ] Admin role model (least privilege)
- [ ] Moderation workflow (report → queue → action → audit)
- [ ] Abuse-resistant defaults (limits on new accounts)
- [ ] Honest product copy (no “fraud-free” / “verification = trust” claims)
- [ ] Privacy settings reachable from profile/settings
- [ ] Mobile apps store-ready quality bar (founder-defined polish threshold)

---

## 4. Definition of Done for MVP (proposed)

1. Closed alpha or limited Tunisia beta with real users (size TBD — approval)
2. Moderators can clear a report queue with documented SLAs
3. No P0 security issues open
4. Retention and activation metrics instrumented ([business-plan.md](./business-plan.md) §9)
5. Founder accepts UX polish bar for Social core flows

---

## 5. What “Market next” means

After MVP:

1. Seller onboarding + listing draft
2. AI-assisted + human listing review pipeline
3. Payments via PSP; configurable commission (start from **5% proposal**)
4. Order + delivery tracking (simple)
5. Disputes + buyer protection policy v1
6. Seller signals via KIN ID **without** public gov ID/biometrics

Messenger may start as Market-order chat or general 1:1 — founder chooses sequencing if resources conflict ([founder-approval-list.md](./founder-approval-list.md)).

---

## 6. Non-goals for MVP engineering

- Rewriting stack mid-MVP without approval
- Building all six modules in parallel “thinly”
- Selling or building ad targeting based on private DM/ID data
- Claiming fraud elimination in any user-facing string
