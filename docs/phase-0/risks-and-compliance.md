# KIN — Risks & compliance notes (Phase 0)

**Status:** Aligned to founder decisions (2026-12-25 Africa/Tunis). Many regulatory items remain **assumptions** pending Tunisian counsel (**[D] G1**).  
**This document is not legal advice.**  
**Related:** [legal-risk-register.md](./legal-risk-register.md), [privacy-requirements.md](./privacy-requirements.md)

**Hard product rules [from brief] + decisions:**

- Do **not** claim fraud elimination (**[D] D2**)
- Do **not** claim that verification guarantees trustworthiness (**[D] D1**)
- Never sell DMs, ID documents, or biometrics
- Ads sell placements, not private user information (**[D] C2**)
- KIN ID must not expose government ID / biometrics on public profiles (**[D] D3**)
- Doc/biometric verification deferred (**[D] D4**)
- 18+ initial launch (**[D] A3**)
- Counsel-reviewed ToS / Privacy / Community Guidelines before beta (**[D] G2**)
- Legally reviewed LE request process (**[D] G4**)
- Proprietary code; no open-source license without founder approval (**[D] G3**)

---

## 1. Privacy & data protection

### Principles (product + engineering)

- Data minimization and purpose limitation
- User-visible controls for profile and content audience
- Separate storage and ACL for restricted identity artifacts (when D4 unlocks)
- No secondary market for private messages or biometric/ID docs

### Assumptions — Tunisia / regional **[A]**

| Topic | Assumption | Action needed |
|-------|------------|---------------|
| Personal data law | Tunisia has personal data protection rules that may require registration, lawful basis, and user rights | Counsel confirms obligations (**[D] G1**) |
| Cross-border hosting | Hosting outside Tunisia/EU may need safeguards | Residency deferred (**[D] E5**); cloud deferred (**[D] E4**) |
| Auth / OTP | Email verification + optional TOTP for MVP; SMS OTP not default | Security/cost analysis before SMS (**[D] E9**) |
| Minors | 18+ at launch | Minors only after legal/safety review (**[D] A3**) |
| Breach notification | Incident response timelines may be regulated | Draft IR plan before launch |

### User-facing honesty

Privacy policy and help center must describe what is collected, why, and what is **not** sold. Sponsored placements must be distinguishable from organic content.

---

## 2. Fraud, scams & trust (honest posture)

### Reality

Marketplaces and social platforms attract fraud, impersonation, counterfeits, and social engineering. Controls **reduce risk**; they do not remove it.

### Allowed messaging (guidance) **[D D1–D2]**

- “Listings are reviewed using automated checks and human moderators.”
- “Identity checks confirm certain attributes; they do not guarantee someone will behave honestly.”
- “Buyer protection covers eligible cases under published policy.”
- Labels like “Identity checked” / level names — never “Trusted” as auto-trustworthy.

### Disallowed messaging

- “Fraud-free marketplace”
- “Verified users are safe / trustworthy”
- “AI eliminates scams”

### Control layers (proposed)

1. Account security (email verification, optional TOTP, rate limits, device sessions)
2. Social graph abuse controls (block/report)
3. Market listing AI + human review (providers after F5)
4. Payments via licensed PSP (**[D] F2**); hold/release policies TBD
5. Disputes & buyer protection (window after F3)
6. Enforcement & law-enforcement process (**[D] G4**)

---

## 3. Marketplace / payments / consumer risk **[A]**

| Risk | Notes | Mitigation direction |
|------|-------|----------------------|
| Payment regulation | Money transmission / escrow rules may apply | Licensed PSP; avoid unauthorized money transmitter (**[D] F2**); compare PSPs (**[D] F1**) |
| Commission (~5%) | Tax/VAT treatment of fees | Finance + counsel; validate rate (**[D] C1**) |
| Consumer protection | Cooling-off, returns, advertising rules | Market policies + UX; protection window after F3 |
| Counterfeit / IP | Brand complaints | Notice-and-action process |
| Delivery liability | Lost packages | Clear risk allocation in policy |

---

## 4. Identity, biometrics & KYC-like flows

- Storing government ID images or biometrics increases regulatory and breach impact — **deferred** (**[D] D4**)
- Prefer vendors with compliance certifications when unlocked; encrypt at rest; minimize retention
- Public profiles: **no** gov ID numbers, document scans, or biometric data (**[D] D3**)
- If seller verification is required for Market, treat as restricted vault data

---

## 5. Content moderation & media safety

- Publish Community Guidelines before or with Social beta (**[D] G2**)
- Moderation must be auditable
- Local illegal content categories (exact list — counsel) must be blocked
- **[D] E10:** Define moderation/media-safety **requirements** now; select providers before public media launch
- Live (later) raises realtime harm risk — staff and tooling before scale

---

## 6. Advertising & monetization ethics

- Placements only; privacy-conscious targeting; no sale of private user dossiers (**[D] C2**)
- Label sponsored content
- Targeting policy must be privacy-reviewed before ads launch
- Premium packs / subscriptions: clear cancel and billing disclosure; Studio packs before creator subs (**[D] C3**)
- Business account pricing deferred (**[D] C4**)

---

## 7. Security risks

| Risk | Impact | Direction |
|------|--------|-----------|
| Account takeover | Impersonation, scam vector | Email verification, optional TOTP, session revoke, anomaly detection |
| Insider access to ID vault | Severe privacy incident | Dual control, audit, least privilege (when vault exists) |
| Media malware / CSAM | Legal & safety | Requirements now; providers before public media (**[D] E10**) |
| API abuse | Spam, scraping | Auth, rate limits, bot defense |
| Supply chain | Compromised deps | Lockfiles, scanning, review |

See [security-architecture.md](./security-architecture.md).

---

## 8. Operational & business risks

- Scope creep across six modules → stick to [mvp-scope.md](./mvp-scope.md); Market before Messenger if forced
- Single-country payment/logistics fragility → phased Market
- Trust incident early in Tunisia → brand damage; invest in moderation staffing plan
- Public branding before trademark clearance → defer (**[D] A4**)
- International expansion before PMF → delayed until metrics gate
- Roadmap leak → keep internal until founder publishes (**[D] H3**)

---

## 9. Compliance work before / during Phase 1

Proposed checklist (not exhaustive):

1. Engage Tunisian counsel (**[D] G1**)
2. Draft Terms of Service, Privacy Policy, Community Guidelines — counsel-reviewed before beta (**[D] G2**)
3. Design legally reviewed LE request process (**[D] G4**)
4. Decide data residency and processors list when E4/E5 unlock
5. Enforce 18+ age policy (**[D] A3**)
6. Security baseline review before public beta
7. Trademark clearance before public branding (**[D] A4**)
8. Before Market: payments/escrow legal opinion; dispute policy; commission tax treatment; PSP comparison

---

## 10. Document control

When counsel provides guidance, update this file and [legal-risk-register.md](./legal-risk-register.md); move resolved items off [open-questions.md](./open-questions.md). Keep [founder-approval-list.md](./founder-approval-list.md) as the decision record.
