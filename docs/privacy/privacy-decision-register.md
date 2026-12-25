# KIN — Privacy Decision Register (M8, M25, M26)

**Purpose:** Record the status, analysis, and proposed resolution for the three outstanding privacy decisions. This supplements the main founder approval list.

**Status:** All three decisions are **OPEN — PENDING FOUNDER APPROVAL**. Recommendations below are proposals only.

**Related:** [founder-approval-list.md](../phase-0/founder-approval-list.md), [mvp-open-questions.md](../phase-0/mvp-open-questions.md)

---

## Decision M8 — Privacy / Follow Model

| Field | Value |
|-------|-------|
| **ID** | M8 |
| **Status** | OPEN — PENDING FOUNDER APPROVAL |
| **Question** | Which privacy model for KIN Social MVP: Option A (public-only), Option B (public + private with follow requests), or Option C (public profiles + per-post audience)? |
| **Source** | [mvp-scope.md](../phase-0/mvp-scope.md) §3.3; [mvp-open-questions.md](../phase-0/mvp-open-questions.md) |
| **Existing doc recommendation** | Option A for simplicity (mvp-scope.md §3.3); privacy-first analysis favors Option B |
| **This paper's recommendation** | **Option B** — aligns with privacy-first positioning and Tunisia social context |
| **Alternative** | Option A for closed alpha → Option B before invite beta |
| **Depends on** | A1 (asymmetric follow — Approved) |
| **Blocks** | M25, M26, all read-path authorization, follow service, privacy settings, feed assembly, search filtering, notification events |
| **Functional requirements affected** | F-PRIV-01, F-PROF-03, F-PROF-04, F-PROF-05, F-PROF-06, F-POST-04, F-NOTIF-01 |
| **Sub-question (if B)** | Default account state: private (recommended) or public? |
| **Sub-question (if B)** | Private→public toggle: auto-accept pending requests, or discard them? Recommend auto-accept. |
| **Sub-question (if B)** | Can private accounts create marketplace listings? Recommend yes — listings public, social profile limited. |
| **Decision date** | — |
| **Decided by** | — |

---

## Decision M25 — Behavior Matrix Confirmation

| Field | Value |
|-------|-------|
| **ID** | M25 |
| **Status** | OPEN — PENDING FOUNDER APPROVAL |
| **Question** | For the chosen privacy model (A, B, or C), confirm the §3.3 behavior matrix: follow, block, feed, post audience, direct profile + API AuthZ. |
| **Source** | [mvp-scope.md](../phase-0/mvp-scope.md) §3.3 matrix; [mvp-open-questions.md](../phase-0/mvp-open-questions.md) |
| **Purpose** | Lock down exact behaviors so backend and frontend implement consistently. Prevents AuthZ/UX drift. |
| **Proposed matrix** | See [privacy-decision-paper.md](./privacy-decision-paper.md) §2 and [authorization-privacy-rules.md](./authorization-privacy-rules.md) §4–§6 |
| **Depends on** | M8 (must choose model first) |
| **Blocks** | Implementation of all read-path endpoints, feed assembly, search, media AuthZ, admin moderation context |
| **Key behaviors to confirm** | Profile visibility (full vs limited), follower/following list visibility, follow mechanism, unfollow effects, block effects, feed composition, search result filtering, API AuthZ enforcement |
| **Decision date** | — |
| **Decided by** | — |

---

## Decision M26 — Profile Privacy vs Post Audience Coupling

| Field | Value |
|-------|-------|
| **ID** | M26 |
| **Status** | OPEN — PENDING FOUNDER APPROVAL |
| **Question** | How do profile privacy and post audience relate in the chosen model? |
| **Source** | [mvp-scope.md](../phase-0/mvp-scope.md) §3.4; [mvp-open-questions.md](../phase-0/mvp-open-questions.md) |
| **Options** | Tight coupling (private account = all posts followers-only) · Loose coupling (independent per-post audience) · One-way coupling (private locked, public flexible) |
| **This paper's recommendation** | **Tight coupling** for MVP — simplest, most defensible, matches Instagram model |
| **Depends on** | M8 (model determines which coupling options are possible) |
| **Blocks** | Post schema design (audience column or not), post creation UX, post read authorization |
| **Functional requirements affected** | F-POST-04, F-PRIV-01, F-PROF-06 |
| **Decision date** | — |
| **Decided by** | — |

---

## Related approved decisions (context)

| ID | Decision | Status | Relevance to M8/M25/M26 |
|----|----------|--------|-------------------------|
| A1 | Asymmetric follow (not mutual friendship) | **Approved** | Follow model is settled; privacy model builds on top |
| A3 | Adult platform (18+) | **Approved** | Age gate is independent of privacy model |
| A5 | Privacy-first integrated ecosystem | **Approved** | Strengthens case for Option B |
| D1 | Verification labels ≠ "Trusted" | **Approved** | Privacy model does not change identity labels |
| D3 | No gov ID / biometrics on profiles | **Approved** | Independent of privacy model |
| E9 | Email verify + optional TOTP; SMS not default | **Approved** | Auth is independent of privacy model |

---

## Related open questions (not part of this paper)

These are listed for awareness — they interact with M8/M25/M26 but are not being decided here:

| ID | Question | Interaction |
|----|----------|-------------|
| M1–M3 | Age verification method | Independent |
| M9–M11 | Image handling / Gate 1 | Media AuthZ inherits from privacy model but image safety is separate |
| M12–M14 | Account deletion | Deletion respects privacy state but is a separate concern |
| M22–M23 | H1 pack acceptance | Phase 1B authorization depends on privacy decisions but H1 is a separate gate |
| M24 | Invite mechanics | Independent of privacy model |
| M27 | Image disable-until-Gate-1 | Independent |
| M28 | Performance targets | Independent |
| M29 | Admin dangerous-action matrix | Admin actions reference privacy state but matrix is separate |
| M30 | P0 release block wording | Independent |

---

## Contradictions and duplicates found during investigation

| Issue | Location | Resolution |
|-------|----------|------------|
| mvp-scope.md §3.3 recommends Option A; privacy-requirements.md emphasizes privacy-first | Both in `docs/phase-0/` | Not a contradiction — §3.3 recommends A for simplicity while noting founder may choose B/C. This paper recommends B for alignment with privacy-first principles. Founder decides. |
| "Post audience" row in §3.3 matrix is ambiguous for Option A | mvp-scope.md §3.3 | Clarified: under Option A, posts are public to all authenticated non-blocked members. Feed is still follow-based (you see posts from accounts you follow), but any member can read any post via direct access. |
| mvp-open-questions.md lists M25 as dependent on M8 | mvp-open-questions.md | Correct — M25 cannot be confirmed until M8 is decided. This paper proposes the matrix for all options so the founder can confirm in one pass. |
| product-blueprint.md references "Audience / profile visibility per founder-chosen model (OPEN)" without detailing options | product-blueprint.md Social module | Correct — it defers to mvp-scope.md §3.3 which has the full analysis. No conflict. |
| "Follow requests exist only if Option B (or equivalent) is chosen" appears in multiple places | mvp-scope.md F-PROF-04, mvp-open-questions.md | Consistent — no duplicate definition conflict. |
