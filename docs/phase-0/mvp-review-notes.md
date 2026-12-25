# KIN — MVP scope review notes (Phase 0)

**Review date:** 2026-12-25 (Africa/Tunis)  
**Branch / PR:** `cursor/phase-0-docs-453c` · PR #1  
**Scope of work:** Docs-only MVP cut-line review. No app code. No Phase 1 start. No merge.

**Authoritative cut-line after this review:** [mvp-scope.md](./mvp-scope.md)  
**Founder MVP decisions still open:** [mvp-open-questions.md](./mvp-open-questions.md)

---

## 1. Files inspected

| Path | Role in review |
|------|----------------|
| `docs/phase-0/mvp-scope.md` | Primary rewrite target |
| `docs/phase-0/founder-approval-list.md` | Approved decisions A1–H3 (not changed) |
| `docs/phase-0/founder-brief.md` | Source intent |
| `docs/phase-0/product-blueprint.md` | Module / UX alignment |
| `docs/phase-0/technical-blueprint.md` | Stack / architecture alignment |
| `docs/phase-0/business-plan.md` | Objectives / metrics |
| `docs/phase-0/roadmap.md` | Sequencing |
| `docs/phase-0/phase-acceptance-criteria.md` | Exit criteria cross-check |
| `docs/phase-0/prd-summary.md` | Compact PRD cross-check |
| `docs/phase-0/security-architecture.md` | Security foundations |
| `docs/phase-0/privacy-requirements.md` | Privacy / deletion |
| `docs/phase-0/identity-strategy.md` | Age / ID ladder |
| `docs/phase-0/risks-and-compliance.md` | Risk posture |
| `docs/phase-0/legal-risk-register.md` | Legal gates |
| `docs/phase-0/open-questions.md` | Leftovers; link update |
| `docs/phase-0/README.md` | Pack index; link update |
| `docs/phase-0/db-design-sketch.md` | Skim — domains only |
| `docs/phase-0/financial-projections.md` | Skim — no financial invention |

Approved decisions were **not** modified.

---

## 2. Validation against approved decisions

| Decision / constraint | Validation result |
|-----------------------|-------------------|
| Privacy-first integrated ecosystem; not a clone (A5) | Pass — restated in MVP objective |
| Tunisia; 18+; Android/iOS first; web later | Pass |
| AR+FR primary; EN secondary (A2) | Pass |
| Asymmetric follow (A1) | Pass |
| MVP = Social + accounts/security/admin/moderation (B1) | Pass — expanded into testable requirements without new modules |
| Market next; Market > Messenger if forced (B2–B3) | Pass — exclusions + sequencing |
| Stack RN+Expo+TS / FastAPI / Postgres / Redis / React+TS admin / WebSockets / modular monolith | Pass |
| No Flutter/NestJS as current recs | Pass — called out as not current |
| Email verify + optional TOTP; SMS not default (E9) | Pass |
| Exclusions: Market payments, Messenger, A/V calls, Live, paid ads, Studio marketplace, doc/biometric ID | Pass — explicit exclusion table |
| Never sell DMs/ID/biometrics; no public gov ID/biometrics; ID ≠ trust; no fraud-elimination claims | Pass |
| Proprietary; counsel + reviewed policies before public beta (G1–G3) | Pass — release gates |
| H1 still deferred | Pass — documented; no false “pack accepted” claim |

**No approved decision was changed.** Objective wording was tightened only where the prior MVP doc was thin or left foundations as unchecked prose.

---

## 3. Conflicts, outdated items, duplicates, gaps found

### 3.1 Conflicts / inconsistencies (objective corrections only)

| Issue | Resolution in this review |
|-------|---------------------------|
| Prior `mvp-scope.md` mixed a long **Market-next** mini-spec into the MVP doc | Kept short sequencing + exclusions; Market detail stays in roadmap / product blueprint |
| “Data deletion request path **stub**” underspecified vs privacy doc’s stronger “process must exist” | Clarified: self-serve **or** fulfilled request required before invite beta; export labeled unresolved |
| E10 “providers before public media scale” vs MVP **image posts** | Split: basic upload safety **in MVP**; full vendor pipeline before **public media scale**; founder must say if invite beta counts as that scale |
| Open question “groups in MVP?” vs blueprints excluding communities from MVP | MVP doc **excludes** groups; left as founder confirm in mvp-open-questions |
| Open question on video limits vs MVP text+image only | Confirmed **video out**; limits questions apply to **images** for MVP |

### 3.2 Duplicates (acceptable overlap)

- `prd-summary.md`, `phase-acceptance-criteria.md`, and `mvp-scope.md` overlap by design. **Cut-line authority** is now `mvp-scope.md`; others remain summaries/checklists.
- Privacy/security details remain in dedicated docs; MVP doc carries **testable** subset only.

### 3.3 Gaps addressed in rewrite

- Self-contained sections: objective/users, geography/age, journeys, functional + NFR IDs, privacy/security, moderation, admin, tech deps, exclusions, risks/assumptions, acceptance, testing, release/ops gates
- Realistic human-first moderation (no fake ML ops model)
- Image upload safety controls table
- Account deletion / retention / legal hold labeled
- 18+ approach that is operable without inventing Tunisian legal conclusions
- Measurable DoD checklist

### 3.4 Gaps left open (not invented)

- Exact image size/count limits, feed ranking choice, DOB retention, deletion windows, moderation hours, whether invite beta requires E10 vendors, push/email providers, cloud/residency (E4/E5)
- Broader Market/Messenger/Live questions remain in `open-questions.md` (out of MVP)

---

## 4. Material proposed changes (with why)

| Change | Why |
|--------|-----|
| Rewrite `mvp-scope.md` into a self-contained, testable cut-line | Prior doc was a cut-line sketch; B1/H1 review needs acceptance-grade requirements |
| Add stable requirement IDs (F-\* / NFR-\*) | Enables Phase 1 backlog without expanding scope |
| Add journeys J1–J8 | Makes “usable Social” demonstrable |
| Add image safety controls without selecting a vendor | Images are in MVP; E10 vendors stay deferred |
| Strengthen deletion language | Privacy requirements already demanded a real path |
| Add testing + release/ops gates | Needed for realistic alpha→beta without premature complexity |
| Create `mvp-review-notes.md` | Traceability for founder H1 review |
| Create `mvp-open-questions.md` | Separate **founder MVP decisions** from the long leftover list |
| Link both from README + `open-questions.md` | Discoverability |

**Not proposed:** Changing A1–H3; adding Market/Messenger/calls/Live/ads/Studio/ID vault; picking cloud/PSP/AI vendors; inventing financials.

---

## 5. Risks & recommendations

### Risks

1. **Invite beta without E10 clarity** — image posts without a defined “public media scale” gate can create safety exposure.  
2. **Moderation capacity** — invite rate must match human queue capacity (B4 count still TBD).  
3. **Age gate honesty** — attestation-only is weak; overclaiming “verified adult” creates legal/trust risk.  
4. **Deletion timelines unpublished** — shipping delete UX without policy windows confuses users and counsel.  
5. **H1 still deferred** — engineering must not start on doc enthusiasm alone (H2).

### Recommendations

1. Founder answers [mvp-open-questions.md](./mvp-open-questions.md) before treating B1 as final.  
2. Treat **closed alpha** as validation-limited media; decide explicitly whether **invite beta** requires E10 providers.  
3. Staff a minimal moderator roster (AR/FR) before widening invites.  
4. Keep Phase 1 backlog strictly mapped to P0 IDs in `mvp-scope.md`.  
5. After H1, update `phase-acceptance-criteria.md` checkboxes only — avoid forking a second cut-line.

---

## 6. Commit intent

Docs-only updates on `cursor/phase-0-docs-453c` via Github `push_files`. No merge. No force-push. Secret scan on new/changed content before push.
