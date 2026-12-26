# KIN — MVP scope review notes (Phase 0)

**Review date:** 2026-12-25 (Africa/Tunis)  
**Revision:** 3 (final consistency pass — B2/B3 numbering, age honesty, Gate 1, admin, deletion)  
**Branch / PR:** `cursor/phase-0-docs-453c` · PR #1  
**Scope of work:** Docs-only. No app code. No Phase 1 start. No merge. No force-push. **H1 not approved.**

**Authoritative cut-line after this review:** [mvp-scope.md](./mvp-scope.md)  
**Founder MVP decisions still open:** [mvp-open-questions.md](./mvp-open-questions.md)  
**Decision register (outcomes unchanged):** [founder-approval-list.md](./founder-approval-list.md)

---

## 1. Files inspected (Revision 3)

| Path | Role in review |
|------|----------------|
| `docs/phase-0/founder-approval-list.md` | Authoritative decisions A1–H3 — Decision outcomes not changed; B2/B3 rationale labels aligned |
| `docs/phase-0/mvp-scope.md` | Primary rewrite target |
| `docs/phase-0/mvp-review-notes.md` | This file |
| `docs/phase-0/mvp-open-questions.md` | Remove M31/M32 B3 re-approval; keep real open items |
| `docs/phase-0/roadmap.md` | Market=P3, Messenger=P4 |
| `docs/phase-0/phase-acceptance-criteria.md` | Phase order + age/deletion honesty |
| `docs/phase-0/README.md`, `docs/README.md`, `docs/architecture.md` | Index / pointer sync |
| `docs/phase-0/product-blueprint.md`, `prd-summary.md`, `identity-strategy.md`, `technical-blueprint.md` | Sequencing + age honesty |
| `docs/phase-0/open-questions.md`, `business-plan.md` | Drop B3 re-open; phase labels |

Also cross-checked: founder-brief, security-architecture, privacy-requirements, risks-and-compliance, legal-risk-register (no stack/decision outcome edits).

---

## 2. Validation against approved decisions

| Decision / constraint | Validation result |
|-----------------------|-------------------|
| Privacy-first integrated ecosystem; not a clone (A5) | Pass |
| Tunisia; 18+; Android/iOS first; web later | Pass |
| AR+FR primary; EN secondary (A2) | Pass |
| Asymmetric follow (A1) | Pass — privacy model A/B/C still OPEN |
| MVP = Social + accounts/security/admin/moderation (B1) | Pass — Phase 1+2 combined |
| Market next after Social; Market > Messenger if forced (B2–B3) | Pass — **Approved; not reopened**. Roadmap numbers aligned to Market=3, Messenger=4 |
| Stack RN+Expo+TS / FastAPI / Postgres / Redis / React+TS admin / WebSockets / modular monolith | Pass — unchanged |
| No Flutter/NestJS as current recs | Pass |
| Email verify + optional TOTP; SMS not default (E9) | Pass |
| Exclusions intact | Pass — phase pointers updated |
| Never sell DMs/ID/biometrics; no public gov ID/biometrics; ID ≠ trust; no fraud-elimination claims | Pass |
| Proprietary; counsel + reviewed policies before public beta (G1–G3) | Pass |
| H1 still deferred | Pass — explicitly not approved by this revision |

**No approved decision outcome was changed.**

---

## 3. Exact B2 / B3 vs numbering resolution

| Fact | Detail |
|------|--------|
| **What B2/B3 Approved** | Market follows Social MVP; if forced to choose Messenger vs Market, prioritize Market |
| **Previous roadmap labels** | **Messenger = Phase 3**, **Market = Phase 4** — leftover labeling, **not** independently approved founder decisions |
| **Was Messenger=3 / Market=4 an explicit founder numbering decision?** | **No.** No decision ID locks that numbering. Rev2 rationale text *mentioned* those labels as then-current roadmap numbers, which conflicted with B2/B3 product priority |
| **Revision 3 action** | Align roadmap delivery order to: P1 Foundation → P2 Social → **P3 Market** → **P4 Messenger** → P5 Studio → P6 Ads/business → P7 Live → P8 Security/compliance/prod readiness |
| **Numbering vs priority** | Phase numbers now **match** B2/B3 delivery priority. No need to distinguish a conflicting “priority override” for ordinary sequencing |
| **Do not reopen** | B2/B3 are Approved — removed M31/M32-style questions that asked founder to re-confirm B3 or re-approve numbering |

---

## 4. Revision 3 — material changes

| Change | Why |
|--------|-----|
| Roadmap Market=P3, Messenger=P4 everywhere | Align numbers with Approved B2/B3; remove false “conflict” |
| §0 previous-label wording + financial phase unlock map + security payments heading | State previous Messenger=3/Market=4 labels were not independently approved; B2/B3 already Approved and must not reopen; revenue unlock phases match Rev3 |
| Remove M31/M32 (and open-questions 41b) re-approval of B3 / numbering | B2/B3 already Approved |
| Adult onboarding honesty | Attestation rejects self-declared under-18 only; DOB calc from supplied date ≠ truthfulness; no test claim attestation-only reliably blocks actual under-18s; stronger verification = founder+counsel |
| Image Gate 1 full control list | Signature+MIME/ext; strict formats; size/dims/count; safe decode/re-encode; reject malformed/truncated/resource exhaustion; EXIF strip; private storage+AuthZ; rate limits; monitoring/logging rejects; human report+escalation; tested media-deletion; image-lib maintenance/limits/isolation; residual risk without E10 explicit |
| Keep recommend disable images until Gate 1; M9–M11, M27 open | Unchanged intent, clearer Gate 1 |
| Admin: remove vague break-glass; mod vs super-admin; confirmations; always-audit; sensitive report access logging; bulk export/impersonation/irreversible delete unavailable or separately approved; prefer ID/username search; least privilege; no silent admin; dangerous-action matrix = scoped pre-beta (M29) | Safer, bounded admin docs |
| Deletion stages | Request → member-visible unavailability → session/token revoke → primary DB delete/anonymize → media delete → backup expiry → justified audit retention; no invented legal periods; acceptance: immediate member-visible removal on accept; permanent deletion per counsel-reviewed policy; windows remain open |
| Consistency sync across pack indexes/blueprints/PRD/acceptance | No stack or decision-outcome changes |

**Not changed:** Decision outcomes A1–H3 (Approved/Deferred/Revised); approved stack; Market/Messenger/Live product exclusions for MVP; E4/E5/E8/E10 deferred status; H1 Deferred.

---

## 5. Conflicts / duplicates / remaining items

### 5.1 Resolved in Revision 3

| Issue | Resolution |
|-------|------------|
| Roadmap Messenger=3 / Market=4 vs B2/B3 Market-first | Numbers aligned to Market=3, Messenger=4 |
| M31/M32 re-asking B3 / numbering | Removed |
| Age DoD/tests over-claiming under-18 blocking | Honest acceptance + test wording |
| Vague admin “break-glass” | Removed; named bounded actions only |
| Deletion underspecified | Staged path + honest acceptance |
| Gate 1 incomplete checklist | Full list + residual risk |

### 5.2 Still open for founder (not B2/B3)

1. Privacy model A vs B vs C (recommend A).  
2. Invite mechanics + count.  
3. Image disable-until-Gate-1 vs early ship; limits; E10 timing for invite beta; residual risk acceptance (M9–M11, M27).  
4. Age method M1–M3 (18+ approved; method open).  
5. Deletion self-serve vs ops; windows; export (M12–M14).  
6. Admin dangerous-action matrix (M29).  
7. Perf targets (M28); P0 release block wording (M30).  
8. **H1** pack acceptance (M22–M23).

### 5.3 Duplicates (acceptable)

- `prd-summary.md` and `phase-acceptance-criteria.md` summarize; **cut-line authority** remains `mvp-scope.md`.  
- Approval register remains authoritative for decision outcomes.

---

## 6. Risks & recommendations

1. Answer [mvp-open-questions.md](./mvp-open-questions.md) (especially M1–M3, M8/M25–M27, M10, M24, M28–M30, M22) before treating B1 wording as final.  
2. Do **not** start Phase 1 code until H1 (or explicit subset) + H2.  
3. Prefer Option A privacy for first gates unless private accounts are non-negotiable.  
4. Keep images off until Gate 1 exists; accept residual risk without E10 explicitly.  
5. Staff moderation meaning is “named human coverage,” not 24/7 — match invite rate to capacity.  
6. For suspected CSAM/illegal: escalation to counsel/designated responders only — never user-forwarded copies as evidence.  
7. Do not reopen B2/B3.

---

## 7. Commit intent

Docs-only updates on `cursor/phase-0-docs-453c` via Github `push_files`. No merge. No force-push. Secret scan on changed markdown before push. **H1 remains deferred.**
