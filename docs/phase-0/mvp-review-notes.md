# KIN — MVP scope review notes (Phase 0)

**Review date:** 2026-12-25 (Africa/Tunis)  
**Revision:** 2 (roadmap consistency + privacy/media/age/invite/DoD gaps)  
**Branch / PR:** `cursor/phase-0-docs-453c` · PR #1  
**Scope of work:** Docs-only. No app code. No Phase 1 start. No merge. No force-push. **H1 not approved.**

**Authoritative cut-line after this review:** [mvp-scope.md](./mvp-scope.md)  
**Founder MVP decisions still open:** [mvp-open-questions.md](./mvp-open-questions.md)  
**Decision register (unchanged outcomes):** [founder-approval-list.md](./founder-approval-list.md)

---

## 1. Files inspected (Revision 2)

| Path | Role in review |
|------|----------------|
| `docs/phase-0/founder-approval-list.md` | Authoritative decisions A1–H3 — outcomes not changed |
| `docs/phase-0/mvp-scope.md` | Primary rewrite target |
| `docs/phase-0/mvp-review-notes.md` | This file |
| `docs/phase-0/mvp-open-questions.md` | Founder MVP questions refresh |
| `docs/phase-0/roadmap.md` | Renumber to agreed Phase 0–8 |
| `docs/phase-0/phase-acceptance-criteria.md` | Align exit criteria to new phases |
| `docs/phase-0/README.md` | Pack index sync |
| `docs/phase-0/open-questions.md` | Pointers / phase wording |
| `docs/phase-0/product-blueprint.md` | Module sequencing sync |
| `docs/phase-0/prd-summary.md` | Phase 1+2 wording |
| `docs/phase-0/identity-strategy.md` | Age attestation vs DOB clarity |
| `docs/phase-0/technical-blueprint.md` | Phase label sync (stack unchanged) |
| `docs/README.md` | Index links for review artifacts |

Also cross-checked: founder-brief, business-plan, security-architecture, privacy-requirements, risks-and-compliance, legal-risk-register (no stack/decision outcome edits).

---

## 2. Validation against approved decisions

| Decision / constraint | Validation result |
|-----------------------|-------------------|
| Privacy-first integrated ecosystem; not a clone (A5) | Pass |
| Tunisia; 18+; Android/iOS first; web later | Pass |
| AR+FR primary; EN secondary (A2) | Pass |
| Asymmetric follow (A1) | Pass — privacy model A/B/C documented as OPEN without weakening A1 |
| MVP = Social + accounts/security/admin/moderation (B1) | Pass — mapped to Phase 1+2 combined without renumbering roadmap |
| Market next; Market > Messenger if forced (B2–B3) | Pass — both preserved; phase numbers keep Messenger=3, Market=4; conflict left for founder |
| Stack RN+Expo+TS / FastAPI / Postgres / Redis / React+TS admin / WebSockets / modular monolith | Pass — unchanged |
| No Flutter/NestJS as current recs | Pass |
| Email verify + optional TOTP; SMS not default (E9) | Pass |
| Exclusions intact | Pass — phase pointers updated |
| Never sell DMs/ID/biometrics; no public gov ID/biometrics; ID ≠ trust; no fraud-elimination claims | Pass |
| Proprietary; counsel + reviewed policies before public beta (G1–G3) | Pass |
| H1 still deferred | Pass — explicitly not approved by this revision |

**No approved decision outcome was changed.**

---

## 3. Revision 2 — material changes

| Change | Why |
|--------|-----|
| Roadmap → Phase 0–8 titles (Foundation, Social, Messenger, Market, Studio, Ads, Live, Security/compliance/prod readiness) | Founder-agreed structure; remove old “Phase 1 = Social+foundations” numbering collision |
| MVP doc maps to **combined Phase 1+2** without renumbering | Keeps cut-line useful while roadmap stays authoritative for phase IDs |
| Document B3 vs Phase 3/4 numbering as open reconciliation note | Preserve both; do not invent reorder |
| Privacy/follow options A/B/C + behavior matrix | Remove AuthZ/UX ambiguity; recommend A as OPEN |
| Profile vs post privacy called out | Gap was underspecified |
| Image safety catalog + gates (alpha / invite beta / wider public) | Credible baseline; no guaranteed-safety claims; F-MOD-07 no user-copy evidence |
| Recommend images disabled until closed-alpha minimum controls | Residual risk needs founder record |
| Adult onboarding: separate attestation vs DOB+calculation; fix F-AGE IDs | Stop implying age calculation without DOB; attestation ≠ proof |
| Invite-only mechanics (allowlist / codes / admin); no referrals/public reg | Implement B4 without inventing viral growth |
| DoD vs testing reconciled; P0 security definition; proposed perf targets labeled | Avoid full-coverage / invented guarantees |
| Mod vs super-admin + sensitive report audit; staffed moderation meaning | Gaps recorded without inventing full RBAC |
| Deletion before invite beta restated | Keep deferred windows deferred but require a working path |
| Sync acceptance criteria, README, product/PRD/identity/tech pointers | No conflicting duplicates |

**Not changed:** Decision outcomes A1–H3; approved stack; Market/Messenger/Live product exclusions for MVP; E4/E5/E8/E10 deferred status.

---

## 4. Conflicts / duplicates / remaining contradictions

### 4.1 Resolved in Revision 2

| Issue | Resolution |
|-------|------------|
| Old roadmap Phase 1 = “Social MVP + foundations” vs new Foundation/Social split | Split; MVP = 1+2 combined requirements |
| Old Phase 2 Market / Phase 3 Messenger vs new Messenger=3 Market=4 | Adopted new numbers; B2/B3 preserved as product notes |
| F-AGE implied calculation without DOB | Split F-AGE-01..04 |
| “Public media scale” vague vs invite beta | Three gates: closed-alpha / invite-beta / wider public media |
| DoD “all journeys automated” ambiguity | Manual Android+iOS+admin acceptance; limited automated critical path |

### 4.2 Remaining (explicit — for founder)

1. **B3 vs roadmap order:** Phase 3 Messenger before Phase 4 Market numerically, while B3 says Market wins if forced. Documented; needs founder confirmation only if capacity forces the choice.  
2. **Privacy model A vs B vs C:** Recommended A; not decided.  
3. **Invite mechanics + count:** Recommended simplest path; not decided.  
4. **Image disable-until-ready vs shipping images early:** Recommended disable until gate (1); not decided.  
5. **Whether invite beta requires E10 vendors:** Still OPEN (M10).  
6. **Numeric perf targets:** Proposed only (M28).

### 4.3 Duplicates (acceptable)

- `prd-summary.md` and `phase-acceptance-criteria.md` summarize; **cut-line authority** remains `mvp-scope.md`.  
- Approval register remains authoritative for decision outcomes.

---

## 5. Risks & recommendations

1. Answer [mvp-open-questions.md](./mvp-open-questions.md) (especially M1–M3, M8/M25–M27, M10, M24, M28) before treating B1 wording as final.  
2. Do **not** start Phase 1 code until H1 (or explicit subset) + H2.  
3. Prefer Option A privacy for first gates unless private accounts are non-negotiable.  
4. Keep images off until closed-alpha minimum controls exist.  
5. Staff moderation meaning is “named human coverage,” not 24/7 — match invite rate to capacity.  
6. For suspected CSAM/illegal: escalation to counsel/designated responders only — never user-forwarded copies as evidence.

---

## 6. Commit intent

Docs-only updates on `cursor/phase-0-docs-453c` via Github `push_files`. No merge. No force-push. Secret scan on changed markdown before push. **H1 remains deferred.**
