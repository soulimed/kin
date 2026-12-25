# KIN — Risks & compliance notes (Phase 0)

**Status:** Draft. Many regulatory items are **assumptions** pending qualified legal counsel in Tunisia (and later target countries).  
**This document is not legal advice.**

**Hard product rules [from brief]:**

- Do **not** claim fraud elimination
- Do **not** claim that verification guarantees trustworthiness
- Never sell DMs, ID documents, or biometrics
- Ads sell placements, not private user information
- KIN ID must not expose government ID / biometrics on public profiles

---

## 1. Privacy & data protection

### Principles (product + engineering)

- Data minimization and purpose limitation
- User-visible controls for profile and content audience
- Separate storage and ACL for restricted identity artifacts
- No secondary market for private messages or biometric/ID docs

### Assumptions — Tunisia / regional **[A]**

| Topic | Assumption | Action needed |
|-------|------------|---------------|
| Personal data law | Tunisia has personal data protection rules that may require registration, lawful basis, and user rights (access/correction/deletion) | Counsel confirms obligations for KIN as controller |
| Cross-border hosting | Hosting outside Tunisia/EU may need safeguards or local preference | Founder chooses residency posture |
| Telecom / OTP | SMS OTP providers must meet local telecom rules | Vendor due diligence |
| Minors | Age gate and parental rules may apply | Define minimum age (proposal on approval list) |
| Breach notification | Incident response timelines may be regulated | Draft IR plan before launch |

### User-facing honesty

Privacy policy and help center must describe what is collected, why, and what is **not** sold. Sponsored placements must be distinguishable from organic content.

---

## 2. Fraud, scams & trust (honest posture)

### Reality

Marketplaces and social platforms attract fraud, impersonation, counterfeits, and social engineering. Controls **reduce risk**; they do not remove it.

### Allowed messaging (guidance)

- “Listings are reviewed using automated checks and human moderators.”
- “Identity checks confirm certain attributes; they do not guarantee someone will behave honestly.”
- “Buyer protection covers eligible cases under published policy.”

### Disallowed messaging

- “Fraud-free marketplace”
- “Verified users are safe / trustworthy”
- “AI eliminates scams”

### Control layers (proposed)

1. Account security (auth, rate limits, device sessions)
2. Social graph abuse controls (block/report)
3. Market listing AI + human review
4. Payments via reputable PSP; hold/release policies TBD
5. Disputes & buyer protection
6. Enforcement & law-enforcement process (legal channel)

---

## 3. Marketplace / payments / consumer risk **[A]**

| Risk | Notes | Mitigation direction |
|------|-------|----------------------|
| Payment regulation | Money transmission / escrow rules may apply | Use licensed PSP; legal review of KIN’s role |
| Commission (~5%) | Tax/VAT treatment of fees | Finance + counsel |
| Consumer protection | Cooling-off, returns, advertising rules | Market policies + UX |
| Counterfeit / IP | Brand complaints | Notice-and-action process |
| Delivery liability | Lost packages | Clear risk allocation in policy |

---

## 4. Identity, biometrics & KYC-like flows **[A]**

- Storing government ID images or biometrics increases regulatory and breach impact
- Prefer vendors with compliance certifications; encrypt at rest; minimize retention
- Public profiles: **no** gov ID numbers, document scans, or biometric data **[B]**
- If seller verification is required for Market, treat as restricted vault data

---

## 5. Content moderation & speech **[A]**

- Publish Community Guidelines before or with Social beta
- Moderation must be auditable; avoid arbitrary enforcement where possible
- Local illegal content categories (exact list — counsel) must be blocked
- Live (later) raises realtime harm risk — staff and tooling before scale

---

## 6. Advertising & monetization ethics

- Placements only; no sale of private user dossiers **[B]**
- Label sponsored content
- Targeting policy must be privacy-reviewed before ads launch
- Premium / subscriptions: clear cancel and billing disclosure

---

## 7. Security risks

| Risk | Impact | Direction |
|------|--------|-----------|
| Account takeover | Impersonation, scam vector | 2FA, session revoke, anomaly detection |
| Insider access to ID vault | Severe privacy incident | Dual control, audit, least privilege |
| Media malware / CSAM | Legal & safety | Scanning pipeline + report path (vendor TBD) |
| API abuse | Spam, scraping | Auth, rate limits, bot defense |
| Supply chain | Compromised deps | Lockfiles, scanning, review |

---

## 8. Operational & business risks

- Scope creep across six modules → stick to [mvp-scope.md](./mvp-scope.md)
- Single-country payment/logistics fragility → phased Market
- Trust incident early in Tunisia → brand damage; invest in moderation staffing plan
- International expansion before PMF → delayed until metrics gate

---

## 9. Compliance work before / during Phase 1

Proposed checklist (not exhaustive):

1. Engage Tunisian counsel for privacy, consumer, and platform liability overview
2. Draft Terms of Service, Privacy Policy, Community Guidelines (counsel-reviewed)
3. Decide data residency and processors list
4. Define age policy
5. Security baseline review before public beta
6. Before Market: payments/escrow legal opinion; dispute policy; commission tax treatment

---

## 10. Document control

When counsel provides guidance, update this file and move resolved items off [open-questions.md](./open-questions.md). Mark remaining items on [founder-approval-list.md](./founder-approval-list.md).
