# KIN — Phase acceptance criteria (Phase 0)

**Status:** Proposed exit criteria aligned to founder decisions (2026-12-25 Africa/Tunis). Dates omitted.  
**Related:** [roadmap.md](./roadmap.md), [mvp-scope.md](./mvp-scope.md), [founder-approval-list.md](./founder-approval-list.md)

---

## Phase 0 — Planning

**Accept when:**

- [x] Decision matrix A1–H3 recorded (2026-12-25 Africa/Tunis)
- [ ] **H1:** Founder accepts full Phase 0 pack (or explicitly authorizes a subset)
- [ ] Pack internally consistent (stack, MVP, legal posture) — this revision targets that
- [ ] Open questions narrowed to true leftovers ([open-questions.md](./open-questions.md))

**Fail if:** Phase 1 code starts without H1/H2 clarity.

---

## Phase 1 — Social MVP + foundations **[D H2]**

**Start only when:** MVP scope approved (B1), stack approved (E1–E3, E6–E7, E9), legal strategy path clear (G1–G2, G4), and H1 (or subset) given.

**Accept when:**

- [ ] Android + iOS apps (RN + Expo) against FastAPI modular monolith
- [ ] Email verification + optional TOTP; session revoke
- [ ] Asymmetric follow, posts (text+images), feed, react/comment, block, notifications (WebSockets)
- [ ] Report → moderation queue → enforce → audit (React + TS admin)
- [ ] 18+ gate; AR/FR primary, EN secondary as available
- [ ] Media-safety **requirements** documented; no public media scale without E10 providers
- [ ] Closed alpha → invite Tunisian beta (count TBD — B4)
- [ ] No open P0 security issues; secrets hygiene held
- [ ] Counsel path: policies ready for beta (G2) before widening invites
- [ ] Founder accepts UX polish bar

---

## Phase 2 — Market v1

**Accept when:**

- [ ] Listings with AI-assisted + human review (providers after F5)
- [ ] Licensed PSP checkout/settlement (F2); PSP choice after F1 comparison
- [ ] Configurable ~5% commission; validation notes recorded (C1)
- [ ] Orders + simple delivery tracking
- [ ] Disputes + buyer protection v1 (window after F3)
- [ ] No public gov ID/biometrics; seller signals honest (D1–D3)
- [ ] Unit economics reviewed vs PSP fees; support playbooks live

---

## Phase 3 — Messenger

**Accept when:**

- [ ] Reliable 1:1 messaging at beta scale; block/report
- [ ] Never-sell-messages controls documented
- [ ] E2E requirements documented even if E2E not yet shipped (E8)
- [ ] Chat abuse moderation path works

---

## Phase 4 — Studio + placements

**Accept when:**

- [ ] Studio paid packs available (C3)
- [ ] Sponsored placements labeled; privacy-conscious targeting policy live (C2)
- [ ] Business accounts exist (pricing may still iterate — C4)

---

## Phase 5 — Live + creator monetization

**Accept when:**

- [ ] Stable streams at target concurrency
- [ ] Moderation tooling adequate for live harm cases
- [ ] Creator payouts policy drafted; subscriptions only when ready (C3)

---

## Phase 6 — Web + international readiness

**Accept when:**

- [ ] Web client usable for core loops
- [ ] Tunisia KPIs meet founder gate
- [ ] Cloud (E4) + residency (E5) decisions applied
- [ ] Legal/compliance pack for country #2; feature-flagged launch

---

## Cross-phase always-red lines

- Selling DMs / ID docs / biometrics  
- Fraud-elimination or auto-trustworthy verification claims  
- Public gov ID / biometrics on profiles  
- Unauthorized money transmitter behavior  
- Open-sourcing without founder approval (G3)  
- Publishing roadmap publicly without founder (H3)
