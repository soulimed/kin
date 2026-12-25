# KIN — MVP open questions (founder decisions)

**Purpose:** Only decisions the **founder** (and where noted, counsel) should make so the Social MVP cut-line in [mvp-scope.md](./mvp-scope.md) can be accepted under **B1 / H1**.  

**Not in this file:** Market/Messenger/Live monetization, PSP choice, cloud provider, and other post-MVP leftovers — see [open-questions.md](./open-questions.md).  

**Do not invent answers in docs.** Record outcomes on [founder-approval-list.md](./founder-approval-list.md) when a Deferred/Revised row is affected, then strike the question here.

**Review notes:** [mvp-review-notes.md](./mvp-review-notes.md)

---

## A. Age & onboarding

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M1 | Capture **date of birth** vs **checkbox-only** 18+ affirmation (or both)? | Implements F-AGE-01/02; affects privacy data minimization | Counsel input welcome; no legal conclusion assumed |
| M2 | If DOB is collected, store DOB long-term or only an `is_adult` / age-band flag? | Retention & breach impact | Label in Privacy Policy |
| M3 | Is attestation-only acceptable through **invite Tunisian beta**, or is stronger assurance required before that gate? | Release gate honesty | Doc/biometric age checks stay out (D4) unless founder changes D4 |

---

## B. Social product cut-line

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M4 | Confirm **groups/communities stay out** of MVP? | Prevents scope creep vs open-questions #2 | Current mvp-scope excludes them |
| M5 | Home feed: **chronological** only, or allow a simple non-ML ranking? | Engineering scope / NFR | Avoid recommender complexity |
| M6 | Minimum **reaction set** (e.g. like-only vs small emoji set)? | UX + API shape | Keep small |
| M7 | Comments: **flat** list vs one-level thread? | Complexity | Prefer flat unless founder wants threads |
| M8 | Profile visibility model: which options (public / followers-only / private)? | F-PRIV-01 | Prefer 2–3 options max |

---

## C. Media & safety gates

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M9 | Exact **image** limits: max files per post, max MB, max dimensions? | Upload validation | Video remains out of MVP |
| M10 | Does **invite Tunisian beta** count as “public media scale” for **[D] E10** vendor selection? | Safety vs speed | Closed alpha can be stricter-limited |
| M11 | Until a vendor exists, is **type/size validation + human reports** accepted for alpha (and beta if M10 = no)? | Explicit risk acceptance | Do not pretend this equals CSAM scanning |

---

## D. Privacy, deletion, accounts

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M12 | Account deletion: **self-serve complete** in MVP, or **request + ops fulfill** enough for invite beta? | F-PRIV-03 | One path must work |
| M13 | Soft-delete → hard-delete **window** (days) for posts/media/profile? | Policy + jobs | Needs founder/legal |
| M14 | Is **data export** required before invite beta? | Privacy rights | Default in mvp-scope: not required unless counsel says so |

---

## E. Moderation & ops

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M15 | Moderator **coverage** for beta (hours + AR/FR language)? | SLA realism | Keep human-first |
| M16 | Target report **triage SLA** for invite beta (e.g. same business day for P0 categories)? | Ops + acceptance | Not Market listing SLA (F4) |
| M17 | Exact **report taxonomy** labels approved (AR/FR/EN)? | Product copy | Include under-age suspicion |
| M18 | Ship **appeals (P1)** in first MVP release or immediately after alpha? | Scope | mvp-scope marks P1 |

---

## F. Beta shape & polish

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M19 | Exact **invite beta count** / cohort definition (B4 left count deferred)? | Capacity planning | Closed alpha → invite Tunisian beta already approved |
| M20 | What is the founder **UX polish bar** for Social core flows (must-fix vs known issues allowed)? | Acceptance criterion #11 | Subjective but decisive for H1/B1 |
| M21 | Closed alpha audience: founder-only, friends/family, or named testers? | Ops | Affects moderation load |

---

## G. Process / pack acceptance

| ID | Question | Why it blocks / shapes MVP | Notes |
|----|----------|----------------------------|-------|
| M22 | **H1:** Accept this MVP cut-line ([mvp-scope.md](./mvp-scope.md)) as the Phase 0 baseline? | Unlocks Phase 1 under H2 | May accept with listed revisions |
| M23 | Any **explicit subset** authorization if full H1 waits? | H2 partial unblock | State what is in/out of the subset |

---

## Already decided (do not re-open here)

Asymmetric follow; AR+FR+EN; 18+; Social+foundations MVP; Market next / Market over Messenger; email verify + optional TOTP; SMS not default; stack choices; no doc/biometric ID in MVP; no Market/Messenger/Live/ads/Studio marketplace in MVP; counsel + policies before public beta; proprietary LICENSE.

When M1–M23 are answered, update [mvp-scope.md](./mvp-scope.md) only where the answer changes a labeled unresolved item — do not expand exclusions into new modules without a new founder decision.
