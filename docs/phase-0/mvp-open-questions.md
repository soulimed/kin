# KIN — MVP open questions (founder decisions)

**Purpose:** Only decisions the **founder** (and where noted, counsel) should make so the Social MVP cut-line in [mvp-scope.md](./mvp-scope.md) can be accepted under **B1 / H1**.  

**Not in this file:** Market/Messenger/Live monetization depth, PSP choice, cloud provider, and other post-MVP leftovers — see [open-questions.md](./open-questions.md).  

**Do not invent answers in docs.** Record outcomes on [founder-approval-list.md](./founder-approval-list.md) when a Deferred/Revised row is affected, then strike the question here.  
**H1 is not approved by documentation alone.**

**Review notes:** [mvp-review-notes.md](./mvp-review-notes.md)  
**Roadmap numbers:** [roadmap.md](./roadmap.md) (Phase 1 Foundation + Phase 2 Social = MVP delivery; **Market = Phase 3**, **Messenger = Phase 4** per **[D] B2 / B3**)

---

## A. Age & onboarding

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M1 | Ship **explicit 18+ attestation**, **DOB + calculation**, or **both**? | Implements F-AGE-01..03; 18+ age approved (A3); **method open** | Attestation rejects self-declared under-18 only — cannot prove age. DOB calc uses supplied date — not proof of truthfulness. Stronger verification = founder + counsel |
| M2 | If DOB is collected, store DOB long-term or only an `is_adult` / age-band flag? | Retention & breach impact | Label in Privacy Policy |
| M3 | Is attestation-only acceptable through **invite Tunisian beta**, or is stronger assurance required before that gate? | Release gate honesty | Attestation-only does **not** reliably block actual under-18s who falsely attest. Doc/biometric age checks stay out (D4) unless founder changes D4 |

---

## B. Social product cut-line & privacy model

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M4 | Confirm **groups/communities stay out** of MVP? | Prevents scope creep | Current mvp-scope excludes them |
| M5 | Home feed: **chronological** only, or allow a simple non-ML ranking? | Engineering scope / NFR | Avoid recommender complexity |
| M6 | Minimum **reaction set** (e.g. like-only vs small emoji set)? | UX + API shape | Keep small |
| M7 | Comments: **flat** list vs one-level thread? | Complexity | Prefer flat unless founder wants threads |
| M8 | **Privacy / follow model:** Option **A** Public-only MVP · **B** Public+private with follow requests · **C** other clear model? | F-PRIV-01, F-PROF-04..06, API AuthZ | Docs **recommend A** (OPEN — not decided) |
| M25 | If A/B/C chosen, confirm the §3.3 behavior matrix (follow, block, feed, post audience, direct profile + API AuthZ) | Prevents AuthZ/UI drift | Edit mvp-scope only after answer |
| M26 | How do **profile privacy** and **post audience** couple (e.g. private account ⇒ all posts followers-only)? | Schema + AuthZ | Keep simple |

---

## C. Media & safety gates

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M9 | Exact **image** limits: max files per post, max MB, max dimensions? | Upload validation | Video remains out of MVP |
| M10 | Does **invite Tunisian beta** require **[D] E10** vendors, or only before **wider public media**? | Safety vs speed | Closed-alpha Gate 1 ≠ public-scale scanning; residual risk without proactive detection is explicit |
| M11 | Until a vendor exists, is **Gate 1 control set + human reports** accepted for alpha (and beta if M10 = no)? | Explicit risk acceptance | No guarantee re-encode / malware tooling / human report detects illegal content |
| M27 | Keep **images disabled** until Gate 1 (§6.4.2) controls are operational? | F-POST-01 | Docs **recommend yes** (OPEN) |

---

## D. Privacy, deletion, accounts

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M12 | Account deletion: **self-serve complete** in MVP, or **request + ops fulfill** enough for invite beta? | F-PRIV-03 | One path must work before invite beta; member-visible removal on accept is required |
| M13 | Soft-delete → hard-delete / anonymize / backup-expiry **windows**? | Policy + jobs | **No invented legal periods** in docs; counsel-reviewed policy; windows stay OPEN |
| M14 | Is **data export** required before invite beta? | Privacy rights | Default in mvp-scope: not required unless counsel says so |

---

## E. Moderation & ops

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M15 | Moderator **coverage** for beta (hours + AR/FR language)? | “Staffed moderation” realism | Not 24/7 unless staffed |
| M16 | Target report **triage SLA** for invite beta (e.g. same business day for P0 categories)? | Ops + acceptance | Not Market listing SLA (F4) |
| M17 | Exact **report taxonomy** labels approved (AR/FR/EN)? | Product copy | Include under-age + illegal/CSAM concern |
| M18 | Ship **appeals (P1)** in first MVP release or immediately after alpha? | Scope | mvp-scope marks P1 |
| M29 | Approve short **moderator vs super-admin dangerous-action matrix** (named bounded actions; confirmations; what stays unavailable — bulk export, impersonation, irreversible delete)? | F-ADM boundaries | Scoped **pre-beta** decision; no vague break-glass |

---

## F. Beta shape, invites & polish

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M19 | Exact **invite beta count** / cohort definition (B4 left count deferred)? | Capacity planning | Closed alpha → invite Tunisian beta already approved |
| M20 | What is the founder **UX polish bar** for Social core flows (must-fix vs known issues allowed)? | Acceptance criterion | Subjective but decisive for H1/B1 |
| M21 | Closed alpha audience: founder-only, friends/family, or named testers? | Ops | Affects moderation load |
| M24 | Invite mechanics: **allowlist**, **single-use codes with expiry**, **admin invites**, or combination? | F-INV-01/02 | Docs **recommend** allowlist (alpha) + admin single-use codes (beta); **no referrals / no public registration** |

---

## G. DoD / testing / targets

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M28 | Accept proposed **perf/reliability targets** in mvp-scope §11.2, revise numbers, or defer all numeric targets? | Avoid invented guarantees | Targets are proposals only until approved |
| M30 | Confirm P0 security definition + invite-beta **release block** wording in §11.3? | Release discipline | |

---

## H. Pack acceptance

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M22 | **H1:** Accept this MVP cut-line ([mvp-scope.md](./mvp-scope.md)) as the Phase 0 baseline? | Unlocks Phase 1 under H2 | May accept with listed revisions |
| M23 | Any **explicit subset** authorization if full H1 waits? | H2 partial unblock | State what is in/out of the subset |

---

## Already decided (do not re-open here)

Asymmetric follow; AR+FR+EN; **18+ launch age** (method still open — M1–M3); Social+foundations MVP intent; **Market next after Social** and **Market over Messenger if forced** (**[D] B2 / B3** — Approved; roadmap **Market = Phase 3**, **Messenger = Phase 4**); email verify + optional TOTP; SMS not default; stack choices; no doc/biometric ID in MVP; no Market/Messenger/Live/ads/Studio marketplace in MVP product; counsel + policies before public beta; proprietary LICENSE; closed alpha → invite Tunisian beta (count TBD).

**Removed in Revision 3:** former M31/M32 (roadmap numbering / B3 re-confirmation) — B2/B3 are Approved; do not re-ask.

When questions above are answered, update [mvp-scope.md](./mvp-scope.md) only where the answer changes a labeled unresolved item — do not expand exclusions into new modules without a new founder decision. **Do not mark H1 Approved in the register without an explicit founder acceptance.**
