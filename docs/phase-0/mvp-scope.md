# KIN — MVP scope (Phase 0)

**Status:** Aligned to founder decisions (2026-12-25 Africa/Tunis). **[D] B1** Approved — subject to final MVP doc review as part of **H1**.  
**Principle [from brief]:** Design the complete ecosystem; **build progressively**.  
**MVP priority [from brief]:** Usable **Social** + **accounts / security / admin / moderation** foundations.  
Market, Messenger, Studio, ads, and Live come **later** (Market next — **[D] B2**; if forced to choose Messenger vs Market, Market wins — **[D] B3**).

**Approved stack:** React Native + Expo + TypeScript · Python + FastAPI · PostgreSQL · Redis · React + TypeScript admin · WebSockets · modular monolith. See [technical-blueprint.md](./technical-blueprint.md).

---

## 1. Progressive delivery model

```text
Phase 0  Planning & founder acceptance (H1)   ← decisions recorded; H1 deferred
Phase 1  Social MVP + foundations
Phase 2  Market (payments, review, disputes)
Phase 3  Messenger depth
Phase 4  Studio + early placements/ads
Phase 5  Live + creator monetization
Phase 6+ International expansion (after validation)
```

Roadmap detail: [roadmap.md](./roadmap.md). Acceptance criteria: [phase-acceptance-criteria.md](./phase-acceptance-criteria.md).

---

## 2. MVP definition (Phase 1)

**MVP succeeds if** an **18+** Tunisian user (**[D] A3**) can create a secure account, use a polished Social experience (AR/FR primary, EN secondary — **[D] A2**), report abuse, and KIN operators can moderate — without shipping Market/Messenger/Studio/Live/ads.

### 2.1 In scope

| Area | Includes |
|------|----------|
| **Accounts** | Registration/login with **email verification**; password; logout; basic profile |
| **Security** | Session management; recovery; rate limits; **optional TOTP**; device/session revoke. SMS OTP / passkeys **not** default — evaluate separately (**[D] E9**) |
| **Social (usable)** | Profile; create/view posts (text + images); **asymmetric follow** (**[D] A1**); home feed; like/react + comment (minimal); notifications for core actions; block user |
| **Trust UX** | Report content/user; privacy settings for profile visibility; honest copy (**[D] D1–D2**) |
| **Admin / moderation** | Admin auth (React + TypeScript); report queue; enforce hide/remove/suspend/ban; audit log; media-safety **requirements** documented (**[D] E10**) |
| **Platform** | Android + iOS (RN + Expo) against FastAPI; crash reporting; basic observability |
| **Compliance basics** | Links for counsel-reviewed ToS / Privacy / Guidelines before beta (**[D] G2**); data deletion request path stub if not full |

### 2.2 Explicitly out of MVP

| Area | Deferred to |
|------|-------------|
| Market (listings, payments, commission, disputes, delivery) | Phase 2 |
| AI listing review | Phase 2 (with Market); AI providers deferred (**[D] F5**) |
| Messenger (full DM product) | Phase 3 (after Market if resources conflict) |
| Studio paid themes / deep personalization | Phase 4 (**[D] C3** packs first when Studio ships) |
| Sponsored ads / placements product | Phase 4 (**[D] C2**) |
| Live streaming / Live monetization | Phase 5 |
| Document / biometric KIN ID vault | After legal + privacy + provider eval (**[D] D4**) |
| Messaging E2E encryption | Deferred; document future requirements (**[D] E8**) |
| Public web app | After mobile validation |
| International markets | After Tunisia validation |
| Advanced discovery / viral growth loops | Post-MVP Social iterations |
| Media-safety **provider** selection | Before public media launch (**[D] E10**) — requirements in Phase 0 |

---

## 3. “Foundations” checklist (must ship with Social MVP)

These are not optional add-ons; they are part of MVP per brief:

- [ ] Account lifecycle (create, email-verify, authenticate, recover, delete/request delete)
- [ ] Security baseline (sessions, optional TOTP, rate limits, secrets hygiene, TLS)
- [ ] Admin role model (least privilege)
- [ ] Moderation workflow (report → queue → action → audit)
- [ ] Media-safety requirements documented; provider not required until public media scale
- [ ] Abuse-resistant defaults (limits on new accounts)
- [ ] Honest product copy (no “fraud-free” / “verification = trust” claims)
- [ ] Privacy settings reachable from profile/settings
- [ ] Mobile apps store-ready quality bar (founder-defined polish threshold)
- [ ] Age gate: 18+

---

## 4. Definition of Done for MVP (proposed)

1. Closed alpha → invite Tunisian beta (**[D] B4**; exact count deferred)
2. Moderators can clear a report queue with documented SLAs (listing SLA is Market — **[D] F4** deferred)
3. No P0 security issues open
4. Retention and activation metrics instrumented ([business-plan.md](./business-plan.md) §9)
5. Founder accepts UX polish bar for Social core flows

---

## 5. What “Market next” means

After MVP (**[D] B2**):

1. Seller onboarding + listing draft
2. AI-assisted + human listing review pipeline (providers after F5)
3. Payments via licensed PSP (**[D] F2**); configurable commission starting from **5%** (**[D] C1**)
4. Order + delivery tracking (simple)
5. Disputes + buyer protection policy v1 (window after F3)
6. Seller signals via KIN ID **without** public gov ID/biometrics (**[D] D3**)

If resources conflict with Messenger, **Market wins** (**[D] B3**).

---

## 6. Non-goals for MVP engineering

- Rewriting stack mid-MVP without approval (stack is decided: RN+Expo / FastAPI / Postgres / Redis)
- Building all six modules in parallel “thinly”
- Selling or building ad targeting based on private DM/ID data
- Claiming fraud elimination in any user-facing string
- Defaulting to SMS OTP without security/cost analysis
- Public branding before trademark clearance (**[D] A4**)
