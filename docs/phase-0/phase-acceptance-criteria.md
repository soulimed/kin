# KIN — Phase acceptance criteria (Phase 0)

**Status:** Proposed exit criteria aligned to founder decisions and **roadmap Phase 0–8** (Revision 3 — Market=P3, Messenger=P4; 2026-12-25 Africa/Tunis). Dates omitted.  
**Related:** [roadmap.md](./roadmap.md), [mvp-scope.md](./mvp-scope.md), [founder-approval-list.md](./founder-approval-list.md)

**MVP note:** Social MVP Definition of Done spans **Phase 1 (Foundation) + Phase 2 (KIN Social)** combined. See [mvp-scope.md](./mvp-scope.md) §11.

---

## Phase 0 — Business, product and technical planning

**Accept when:**

- [x] Decision matrix A1–H3 recorded (2026-12-25 Africa/Tunis)
- [ ] **H1:** Founder accepts full Phase 0 pack (or explicitly authorizes a subset)
- [ ] Pack internally consistent (stack, MVP, roadmap numbers, legal posture) — Revision 3 targets that
- [ ] Open questions narrowed to true leftovers ([open-questions.md](./open-questions.md); MVP blockers in [mvp-open-questions.md](./mvp-open-questions.md))

**Fail if:** Phase 1 code starts without H1/H2 clarity.

---

## Phase 1 — Foundation **[D H2]**

**Start only when:** MVP scope approved (B1), stack approved (E1–E3, E6–E7, E9), legal strategy path clear (G1–G2, G4), and H1 (or subset) given.

**Accept when:**

- [ ] Auth: register (invite-gated), email verification, login/recovery, session revoke, optional TOTP
- [ ] PostgreSQL schema/migrations + Redis for sessions/limits/jobs path ready for Social
- [ ] App structure (RN + Expo + FastAPI modular monolith) and design-system / shared UI baseline
- [ ] Admin shell (React + TS) with role gates and audit hooks
- [ ] Security baselines for auth/session surfaces; no open P0 security issues on those surfaces

---

## Phase 2 — KIN Social

**Accept when:**

- [ ] Android + iOS Social loops against FastAPI: follow (per privacy model), posts (text+images per media gates), feed, react/comment, block, notifications (WebSockets)
- [ ] 18+ onboarding controls per founder choice: attestation rejects self-declared under-18 / refusal where applicable; DOB path rejects calculated age < 18 from supplied date when DOB ships; **no** claim that attestation-only reliably blocks actual under-18s who falsely attest; AR/FR primary, EN secondary as available
- [ ] Report → moderation queue → enforce → audit; staffed moderation meaning met for the gate; sensitive report access logged
- [ ] Privacy model (A/B/C) AuthZ enforced on API (including blocks)
- [ ] Image controls match Gate 1 / invite-beta gate in [mvp-scope.md](./mvp-scope.md) §6.4; E10 providers before wider public media; residual risk without proactive detection acknowledged
- [ ] Closed alpha → invite Tunisian beta path (count TBD — B4); no public registration
- [ ] Deletion path works before invite beta: **member-visible removal when deletion accepted**; permanent delete/anonymize per counsel-reviewed policy (windows may remain open); no open P0 security issues; secrets hygiene held
- [ ] Counsel path: policies ready for beta (G2) before widening invites
- [ ] Founder accepts UX polish bar
- [ ] Combined with Phase 1: [mvp-scope.md](./mvp-scope.md) Definition of Done satisfied

---

## Phase 3 — KIN Market

**Accept when:**

- [ ] Listings with AI-assisted + human review (providers after F5)
- [ ] Licensed PSP checkout/settlement (F2); PSP choice after F1 comparison
- [ ] Configurable ~5% commission; validation notes recorded (C1)
- [ ] Orders + simple delivery tracking
- [ ] Disputes + buyer protection v1 (window after F3)
- [ ] No public gov ID/biometrics; seller signals honest (D1–D3)
- [ ] Unit economics reviewed vs PSP fees; support playbooks live

**Sequencing:** After Social MVP per **[D] B2**; before Messenger per **[D] B3**.

---

## Phase 4 — KIN Messenger

**Accept when:**

- [ ] Reliable 1:1 messaging at beta scale; block/report
- [ ] Never-sell-messages controls documented
- [ ] E2E requirements documented even if E2E not yet shipped (E8)
- [ ] Chat abuse moderation path works

---

## Phase 5 — KIN Studio

**Accept when:**

- [ ] Studio paid packs available (C3)
- [ ] Pack purchase/refund basics published

---

## Phase 6 — Advertising and business accounts

**Accept when:**

- [ ] Sponsored placements labeled; privacy-conscious targeting policy live (C2)
- [ ] Business accounts exist (pricing may still iterate — C4)

---

## Phase 7 — KIN Live

**Accept when:**

- [ ] Stable streams at target concurrency
- [ ] Moderation tooling adequate for live harm cases
- [ ] Creator payouts policy drafted; subscriptions only when ready (C3)

---

## Phase 8 — Security, compliance and production readiness

**Accept when:**

- [ ] Cloud (E4) + residency (E5) decisions applied for production posture
- [ ] Counsel-driven compliance / incident-response checklist exercised
- [ ] Tunisia KPIs meet founder gate before international bets
- [ ] Web client (if included in this wave) usable for core loops; feature-flagged country #2 pack when ready

*Security workstreams also run from Phase 1 onward; Phase 8 is the production-readiness gate.*

---

## Cross-phase always-red lines

- Selling DMs / ID docs / biometrics  
- Fraud-elimination or auto-trustworthy verification claims  
- Public gov ID / biometrics on profiles  
- Unauthorized money transmitter behavior  
- Open-sourcing without founder approval (G3)  
- Publishing roadmap publicly without founder (H3)  
- Asking users to download/forward/upload copies of suspected CSAM/illegal media as evidence  
- Claiming attestation-only reliably blocks actual under-18s who falsely attest
