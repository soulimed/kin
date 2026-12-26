# KIN — Open questions (Phase 0)

Questions **still open** after founder decisions (2026-12-25 Africa/Tunis). Resolved items are struck or moved to “Resolved.” Related decisions: [founder-approval-list.md](./founder-approval-list.md).

**MVP founder decisions (cut-line review):** Prefer [mvp-open-questions.md](./mvp-open-questions.md) for items that block **B1 / H1** acceptance of [mvp-scope.md](./mvp-scope.md). Review context: [mvp-review-notes.md](./mvp-review-notes.md).

**Finance / GTM:** See also assumptions registers in [business-plan.md](./business-plan.md) and [financial-projections.md](./financial-projections.md). Do not invent Tunisian market stats or TND prices in answers without research/quotes.

---

## Resolved by founder decisions (do not re-litigate)

| Was | Resolution |
|-----|------------|
| Follow vs friend for MVP? | **Asymmetric follow**; close friends later (A1) |
| Languages day one? | **AR + FR primary; EN secondary** (A2) |
| Minimum age? | **18+** launch; minors after legal/safety review (A3); **method** of age gate still open (M1–M3) |
| Positioning vs clones? | Privacy-conscious integrated ecosystem (A5) |
| MVP cut-line? | Social + accounts/security/admin/moderation (B1) — **final wording under MVP doc review** |
| Market vs Messenger priority? | Market next after Social; Market over Messenger if forced (B2–B3) — **Approved**. Roadmap: **Market = Phase 3**, **Messenger = Phase 4** — [roadmap.md](./roadmap.md) |
| Beta shape? | Closed alpha → invite Tunisian beta; count TBD (B4) |
| Commission? | Configurable 5%; validate vs PSP/sellers (C1) |
| Ads model? | Placements + privacy-conscious targeting (C2) |
| Studio vs creator subs? | Studio paid packs first; creator subscriptions later (C3) |
| Badge wording? | “Identity checked” / levels; never auto-trustworthy (D1) |
| Fraud copy? | Risk-reduction only (D2) |
| Public ID fields? | No gov ID/biometrics on profiles (D3) |
| Mobile / backend stack? | RN+Expo+TS; FastAPI; Postgres; Redis (E1–E2) |
| Architecture? | Modular monolith from Phase 1 Foundation (E3) |
| Admin / realtime? | React+TS admin; WebSockets (E6–E7) |
| Auth MVP? | Email verification + optional TOTP; SMS not default (E9) |
| Money role? | Licensed PSP; avoid unauthorized money transmitter (F2) |
| Counsel / policies / LICENSE / LE? | G1–G4 as approved |
| Phase 1 gate / roadmap publicity? | H2 / H3 as approved |
| Near-term revenue expectation? | **Near-zero product revenue through Phase 0–2** — planning baseline in finance docs (not a separate decision ID) |

---

## Still open — Product

1. Exact media limits (image file size / count / dimensions) for MVP posts? *(MVP: [mvp-open-questions.md](./mvp-open-questions.md) M9; video out of MVP)*
2. Groups/communities in MVP or strictly post-MVP? *(MVP default: out — confirm M4)*
2b. Privacy/follow model Option A/B/C? *(MVP: M8 / M25–M26)*
3. Studio: cosmetic-only, or also layout/accessibility packs in v1?
4. Live: creator application / gating requirements?
5. What’s the brand voice (formal vs youth-casual) in AR/FR?
6. Exact invite beta count (B4 left count deferred)? *(also M19)*

---

## Still open — Trust & ID

7. Which verification levels exist at Market launch vs Social-only? (docs/biometrics deferred — D4)
8. Will KIN ever require government ID for ordinary social users, or only sellers/businesses?
9. Biometrics: on-device only, or server-side templates with a vendor? (after D4)
10. How long are ID documents retained after check?
11. Exact badge strings approved (localized AR/FR/EN)?
11b. Adult onboarding method: attestation, DOB, or both? *(MVP: M1–M3 — 18+ approved; method open)*

---

## Still open — Market & monetization

12. Is 5% commission inclusive or exclusive of payment processing fees?
13. Who pays shipping by default? Platform-suggested rates?
14. Allowed categories at Market launch (and banned categories)?
15. Inventory model: single-item C2C, SMB catalogs, or both?
16. Refunds: KIN-mediated escrow vs seller-direct with dispute escalation?
17. Ads: which placements first (feed, Market home, profile)?
18. Premium pack SKUs and prices in TND? (C4 business pricing also deferred) — **do not invent prices; need research/quotes**
19. Buyer protection window length (F3)?
20. Listing review SLA hours (F4)?
20b. Does KIN offer a **general premium membership** (beyond Studio packs), or packs-only until Live? *(finance review — not decided; avoid false revenue line)*
20c. Founder **cash envelope** / monthly self-fund capacity for runway math? *(finance — required for real runway)*
20d. Planning **books currency** (TND vs USD) and FX policy? *(finance + accountant)*
20e. Which **burn scenario** to staff against (lean / mid / build in [financial-projections.md](./financial-projections.md))? *(finance)*
20f. After seller + PSP validation, keep / raise / lower the **5%** starting take? *(C1 validation outcome)*

---

## Still open — Technical

21. Cloud provider comparison outcome (E4)?
22. Data residency after Tunisian legal + market assessment (E5)?
23. E2E messaging requirements document content (E8 deferred — write when Messenger nears)?
24. Push providers (FCM/APNs) and whether/when SMS OTP vendor in Tunisia (E9)?
25. Passkeys evaluation timeline (E9)?
26. Media-safety / CSAM provider shortlist before wider public media (E10)? *(MVP gate clarity: M10–M11, M27)*
27. Self-host vs managed AI for listing moderation (F5)?
28. Multi-region active-active needed before international, or single region + DR?
29. Expo workflow details (EAS, OTA updates policy) for Phase 1?

---

## Still open — Legal / ops

30. Exact personal-data registration and DPO-like obligations in Tunisia?
31. Content categories illegal or restricted under Tunisian law (counsel list)?
32. Business entity that contracts with users and PSP?
33. Support hours / language for beta moderation? *(also M15–M16)*
34. Insurance or reserve for buyer protection payouts?
35. Trademark clearance status for “KIN” (A4)?
36. Local/regional PSP shortlist (F1)?
36b. Deletion retention windows / counsel-reviewed permanent-deletion policy? *(MVP: M12–M14 — no invented periods)*
36c. Admin dangerous-action matrix before invite beta? *(MVP: M29)*
36d. Tax/VAT treatment of Market commissions and Studio packs? *(finance + counsel — [RESEARCH])*

---

## Still open — Go-to-market

37. First beachhead audience (university, creators, SMB vertical)?
38. Invite-only growth mechanics detail? *(MVP: M24 — allowlist/codes/admin; no referrals/public registration)*
39. App Store / Play listing localization and screenshots ownership?
40. Metrics thresholds that unlock international expansion?
40b. Any paid UA before Social D7/D30 retention is proven, or invite-only until then? *(finance/GTM recommendation: invite-only first)*

---

## Still open — Process

41. **H1:** When does founder accept the full Phase 0 pack? *(MVP cut-line: M22–M23)* — **still Deferred; docs alone do not approve H1**
42. Preferred cadence for founder review of Phase 0 revisions?
43. Should any Phase 0 docs be shared outside the private repo? (roadmap stays internal — H3)

---

As answers arrive, update the relevant blueprint and the decision row on [founder-approval-list.md](./founder-approval-list.md) if a Deferred item is resolved; remove or strike questions here. For MVP-blocking answers, also update [mvp-open-questions.md](./mvp-open-questions.md) and [mvp-scope.md](./mvp-scope.md) unresolved labels.
