# KIN — Identity strategy (Phase 0)

**Status:** Aligned to founder decisions (2026-12-25 Africa/Tunis). Doc/biometric verification deferred (**[D] D4**). Age controls clarified in MVP Revision 3.  
**Related:** [product-blueprint.md](./product-blueprint.md), [security-architecture.md](./security-architecture.md), [privacy-requirements.md](./privacy-requirements.md), [mvp-scope.md](./mvp-scope.md) §2.1

---

## 1. Purpose of KIN ID

Provide **trust signals** and account security — not a public doxxing surface and not a guarantee of good behavior.

**Hard rules:**

- Never sell ID docs or biometrics
- No gov ID numbers or biometrics on public profiles (**[D] D3**)
- Labels must not imply auto-trustworthy (**[D] D1**)
- Fraud/risk copy stays honest (**[D] D2**)

---

## 2. Verification ladder (proposed)

| Level | Signal | When |
|-------|--------|------|
| L0 Unverified email | Account exists | Transient |
| L1 Email verified | Secure email verification | **MVP** (**[D] E9**) |
| L2 Optional TOTP on | User enabled 2FA | **MVP optional** |
| L3 Phone verified | If SMS OTP approved later | After E9 security/cost analysis — **not default** |
| L4 Identity checked | Document (and/or biometric) check via approved provider | **After D4** + legal/privacy/provider eval |
| L5 Business checked | Business registration / seller checks | Market era — assumption |

Exact badge strings (AR/FR/EN) TBD — open question.

**Approved wording direction [D D1]:** “Identity checked” / level labels — never “Trusted”.

---

## 3. MVP identity (Foundation + Social)

- Email + password + email verification
- Optional TOTP
- Session management and revoke
- Profile fields exclude any government ID or biometric data
- **Adult onboarding (18+)** — age approved (**[D] A3**); **method open** (M1–M3):
  - **Explicit 18+ attestation** — rejects self-declared under-18 / refusal only; **cannot prove age**; does **not** reliably block users who falsely attest
  - **DOB + server age calculation** — only if founder chooses to collect DOB; calculates from the **supplied** date; **not** proof of truthfulness
  - Combination allowed; neither is a legal age-verification method without founder + counsel
  - **Stronger verification** (docs/biometrics/third-party) = founder + counsel only
- Invite-gated registration for closed alpha / invite beta (no public self-registration)

Out of MVP: document upload UI, biometric capture, KYC vendors, third-party legal age-verification products, public “verified celebrity” systems that imply trustworthiness.

Open choices: [mvp-open-questions.md](./mvp-open-questions.md) M1–M3.

---

## 4. Document / biometric phase (deferred — D4)

Before enabling:

1. Tunisian (and relevant) legal review  
2. Privacy impact assessment (internal)  
3. Provider evaluation (security, residency, retention, subprocessors)  
4. UX that never surfaces raw docs or biometrics on profiles  
5. Vault design: encrypted objects, separate credentials, audit, retention limits  

Prefer selective disclosure APIs (boolean/level + date) over sharing document images with clients or counterparties.

---

## 5. Market linkage

Seller/business signals may require higher levels than ordinary Social users. Ordinary Social users should not be forced into government ID for basic posting unless law or founder policy later requires it (open question).

Payments identity (KYC) may be **PSP-owned** under licensed checkout (**[D] F2**) — prefer not duplicating regulated KYC inside KIN without counsel.

---

## 6. User rights (direction)

- Show users what identity data KIN stores (especially vault items when they exist)
- Deletion/export paths consistent with privacy policy and counsel (**[D] G2**) — member-visible removal when deletion accepted; permanent deletion per counsel-reviewed policy
- Legal hold exceptions documented

---

## 7. Anti-patterns (forbidden)

- Showing CIN / passport numbers on profiles
- Using “Verified = safe to buy from”
- Selling verification data to advertisers
- Requiring biometrics for Social MVP
- Claiming attestation or DOB gate equals proof of age, proof of truthfulness, or completed legal age verification without counsel-approved method
- Claiming attestation-only reliably blocks actual under-18s who falsely attest
