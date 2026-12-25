# KIN — PRD summary (Phase 0)

**Status:** Concise product requirements summary aligned to founder decisions (2026-12-25 Africa/Tunis). Not a full engineering backlog. Revision 3 sequencing: Market=Phase 3, Messenger=Phase 4.  
**Scope focus:** MVP = **Phase 1 Foundation + Phase 2 KIN Social** combined. Detail: [mvp-scope.md](./mvp-scope.md), [product-blueprint.md](./product-blueprint.md), [roadmap.md](./roadmap.md).

---

## 1. Problem

Users in Tunisia juggle fragmented apps with weak privacy control, opaque ads, and risky commerce. KIN offers one privacy-conscious ecosystem — starting with usable Social and strong account/moderation foundations.

## 2. Goals (MVP = Phase 1 + 2)

| Goal | Measure (proposed) |
|------|--------------------|
| Secure accounts | Email verification; optional TOTP; session revoke; invite-gated registration; low takeover rate |
| Usable Social | Follow (per privacy model), post, feed, react/comment, block, notify |
| Operator control | Report → queue → action → audit |
| Honest trust UX | No fraud-elimination or auto-trustworthy claims; attestation ≠ proof of age; DOB calc ≠ proof of truthfulness |
| Tunisia-ready UX | AR + FR primary; EN secondary; 18+ controls |

## 3. Non-goals (MVP)

Market (Phase 3), Messenger product (Phase 4), Studio packs (Phase 5), ads inventory / business accounts (Phase 6), Live (Phase 7), doc/biometric ID vault, web client, SMS OTP as default, E2E messaging, public branding before trademark clearance, referral/public beta registration.

## 4. Personas (MVP)

- **Member (18+):** Creates account (invite-gated), follows, posts, reports abuse.
- **Moderator / admin:** Triages reports, enforces actions, audited.
- **Founder / ops:** Reviews metrics, policies, beta invites.

## 5. Core user stories (MVP)

1. As an invited new user, I verify email and set up a secure session (optional TOTP).
2. As a user, I follow others and see a home feed of posts (text + images when media gates allow).
3. As a user, I react/comment, block, and report content or accounts.
4. As a user, I understand and use the chosen privacy model controls.
5. As a moderator, I resolve reports with an audit trail (without asking users for illegal-media copies).
6. As ops, I run a closed alpha then invite Tunisian beta users (no public registration).

## 6. Functional requirements (MVP)

- Auth: invite gate, register, email verify, login, recovery, logout, sessions, optional TOTP
- Social: profile, posts, follow graph, feed, reactions, comments, notifications, block
- Trust: report taxonomy, privacy settings, honest copy strings, staged image safety (Gate 1)
- Admin: role-gated console, report queue, enforce actions, audit log, invites; least privilege; no silent admin
- Platform: Android + iOS via React Native + Expo; FastAPI backend; WebSocket notifications

## 7. Non-functional requirements (MVP)

- TLS in transit; secrets never in git
- Rate limits and abuse-resistant defaults for new accounts
- Basic observability + crash reporting
- i18n ready for AR/FR/EN (RTL for AR)
- Media-safety **requirements** + staged gates; providers before wider public media (**[D] E10**); residual risk without proactive detection stated
- Numeric perf targets only if founder approves proposals in mvp-scope

## 8. Dependencies & risks

- **H1** pack acceptance; counsel path before public beta (G1–G2)
- Trademark before public branding (A4)
- Privacy model A/B/C and invite mechanics still OPEN
- Cloud/residency still deferred (E4–E5) — choose before production hardening bets (Phase 8)

## 9. Success

Founder accepts polish bar; beta users complete Social loops; moderation operational; no open P0 security issues. See [phase-acceptance-criteria.md](./phase-acceptance-criteria.md) and [mvp-scope.md](./mvp-scope.md) §11.
