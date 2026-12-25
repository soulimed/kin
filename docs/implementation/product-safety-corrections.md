# KIN — Product and Safety Corrections

Corrections required before implementing the prototype's concepts in production. Each item references the founder-approved decision that governs it.

---

## 1. Absolute claims

### Prototype says
- "Zero bots • Every member is Gov ID verified"
- "100% ID-verified viewers"
- "Zero bots • 100% verified users"
- "No anonymous bots. Every person is verified."

### Why this is wrong
No system can guarantee zero bots or 100% verification. Making absolute claims creates legal liability and misleads users. Identity verification reduces risk but does not eliminate it.

### Correction
Use risk-reduction language only (D2). Replace with:
- "Identity-checked community"
- "Members are identity-verified"
- "Verified viewers" (without percentage)

**Governs:** D1 — verification badge wording: "Identity checked" / level labels; never imply auto-trustworthy. D2 — risk-reduction language only; no fraud-elimination promises.

---

## 2. Mandatory face matching on every post

### Prototype says
- "Anti-Catfish Protection: Clicking Publish opens your camera to confirm you match your Gov ID"
- "Selfie Gate Active" on create post screen
- "Mandatory face-match to publish" in navigation label
- Every feed post shows "Selfie Matched ✓"

### Why this is wrong
The founder decisions do not require biometric scanning for ordinary posting. Mandatory face matching on every post would:
- Create extreme friction for routine social posting
- Require camera permissions and biometric processing per post
- Raise disproportionate privacy concerns
- Block posting when lighting/angle makes matching unreliable

### Correction
Face matching is part of **identity verification during onboarding** (KYC), not a per-post gate. Remove the mandatory selfie gate from post creation. Identity-verification status is established once and displayed as a profile-level badge, not re-verified per post.

**Governs:** D4 — doc/biometric verification after legal counsel + vendor evaluation. D3 — no gov ID or biometrics on public profiles.

---

## 3. Public exposure of government identity

### Prototype says
- "Display Name (Locked to Gov ID)" in edit profile
- "Gov-ID verified real person" in DM chat
- "Verified Host • Gov ID & Live Selfie Matched" on live streams
- "Gov ID verified" labels throughout

### Why this is wrong
D3 explicitly forbids government ID numbers and biometrics on public profiles. Labeling names as "locked to Gov ID" implies the display name is the government name, which:
- Exposes legal identity unnecessarily
- May conflict with privacy regulations
- Prevents pseudonymous use by verified users

### Correction
- Remove all references to "Gov ID" in user-facing UI
- Display names are user-chosen, not locked to legal identity
- Verification badge says "Identity Checked" (D1), not "Gov ID Verified"
- Backend stores identity verification result as a boolean/level; never exposes document details to other users
- Identity verification details visible only to the account holder and admin/moderation

**Governs:** D1, D3

---

## 4. Minor onboarding

### Prototype says
- KYC screen has "Minor (Under 18)" tab
- Minor flow requires parent/guardian email link
- "Users under 18 must link a verified parent account"

### Why this is wrong
A3 explicitly approves **18+ only** for initial launch. Minors are excluded until a legal and safety review is completed.

### Correction
Remove the minor onboarding flow entirely from Phase 1B and MVP scope. The registration flow enforces age 18+ with date-of-birth verification. Minors-only features are deferred until A3 is revisited.

**Governs:** A3 — 18+ initial launch; minors only after legal/safety review.

---

## 5. KIN directly holding customer funds

### Prototype says
- "Kin holds the money. Sellers only get paid after you confirm delivery. Zero scams."
- "Lock Funds in Kin Escrow"
- "Funds Safely Held!"
- "Escrow Released! [Seller] has been paid $[amount]"

### Why this is wrong
F2 explicitly approves "prefer licensed PSP checkout/settlement; avoid unauthorized money transmitter." If KIN directly holds and releases funds, it becomes an unlicensed money transmitter, which is illegal in most jurisdictions including Tunisia.

### Correction
- Escrow is facilitated through a **licensed payment service provider**
- KIN never holds funds directly
- UI language changes: "Payment held by [PSP name]" instead of "Kin holds the money"
- Payment confirmation comes from the PSP, not from KIN's application logic
- The "Zero scams" claim is replaced with risk-reduction language (D2)
- PSP selection is deferred (F1) pending comparison

**Governs:** F2, F1, D2

---

## 6. Simulated identity verification

### Prototype says
- Face scan animation with "99.4% confidence"
- "Checking liveness & matching your face to Gov ID"
- KYC "Simulate ID Upload & Continue"

### Why this is wrong
D4 defers document/biometric verification until after legal counsel and vendor evaluation. The prototype simulates a complete verification flow that implies specific technology choices (liveness detection, face matching, government document OCR) that have not been evaluated or approved.

### Correction
- Identity verification technology selection requires legal review and privacy impact assessment (D4)
- Phase 1B implements the **account structure and verification status model** without committing to a specific verification vendor
- The verification flow UI is designed but gated behind vendor integration
- "99.4% confidence" is removed — confidence scores are internal metrics, not user-facing

**Governs:** D4, E10 — media/safety vendor selection before public scale.

---

## 7. Fake payment confirmations

### Prototype says
- Escrow step 2: "Funds Safely Held!"
- Escrow step 3: "Escrow Released! [Seller] has been paid"
- "Escrow Payment Held" notification
- "Order #KIN-4092 completed!" toast

### Why this is wrong
Displaying payment confirmations without actual payment processing is dangerous if any real-money context is added. Even in a prototype, the pattern establishes UI flows that must map to real financial transactions.

### Correction
- Payment flows in development show "SIMULATED — no real payment" labels
- Production payment confirmation only after PSP webhook confirms the transaction
- Order numbers are generated by the payment system, not hardcoded
- Payment notifications come from server-side events triggered by PSP, not client-side state

**Governs:** F2, D2

---

## 8. Fake live viewer counts and realtime activity

### Prototype says
- "1,284 watching" (static)
- "892" viewers on second stream
- Chat messages from other users (hardcoded)

### Why this is wrong
Inflated or fake engagement metrics are deceptive. Users making decisions based on viewer counts (e.g., whether to watch, whether to trust a host) are misled.

### Correction
- Viewer counts come from the WebSocket connection manager (real-time, server-authoritative)
- Chat messages come from WebSocket events
- If the live feature is in a prototype/mock state, counts show "Live — Preview Mode" rather than fake numbers
- Never show inflated or artificial engagement metrics

**Governs:** D2 — risk-reduction language only; no fraud-elimination promises.

---

## 9. Privacy decisions requiring resolution

The following founder-deferred decisions (M8, M25, M26 from open questions) **must be resolved before production database and authorization design** depends on them:

| ID | Topic | Current status | Why it blocks |
|----|-------|---------------|---------------|
| D4 | Document/biometric verification timing | **Deferred** | Verification flow design and vendor selection |
| E8 | End-to-end encryption for messaging | **Deferred** | Message storage architecture |
| E10 | Media/CSAM scanning vendor | **Deferred** | Media upload pipeline design |
| F1 | PSP for Tunisia | **Deferred** | Payment flow implementation |
| E4 | Cloud provider | **Deferred** | Infrastructure and data residency |
| E5 | Data residency | **Deferred** | Database hosting location |

### Recommendation
Implement the data models and API contracts with **abstraction layers** at each deferred decision point. Use interfaces/protocols that can plug in the selected vendor without restructuring the codebase.

---

## 10. Summary of approved constraints to apply

| Prototype pattern | Approved correction |
|-------------------|---------------------|
| "Zero bots" / "100% verified" | Risk-reduction language only (D1, D2) |
| Mandatory selfie per post | Selfie for onboarding KYC only (D4) |
| "Gov ID verified" public labels | "Identity checked" labels (D1, D3) |
| Display name locked to Gov ID | User-chosen display name (D3) |
| Minor onboarding tab | 18+ only (A3) |
| "Kin holds the money" | Licensed PSP holds funds (F2) |
| Simulated face scan + 99.4% | Vendor-dependent, deferred (D4) |
| Fake payment confirmations | Real PSP integration required (F2) |
| Fake viewer counts | Server-authoritative real-time data |
| "End-to-End Verified" messaging | TLS + at-rest first; E2E deferred (E8) |
