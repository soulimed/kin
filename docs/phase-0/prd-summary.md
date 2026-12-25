# KIN — PRD summary (Phase 0)

**Status:** Concise product requirements summary aligned to founder decisions (2026-12-25 Africa/Tunis). Not a full engineering backlog.  
**Scope focus:** Phase 1 Social MVP + foundations. Detail: [mvp-scope.md](./mvp-scope.md), [product-blueprint.md](./product-blueprint.md).

---

## 1. Problem

Users in Tunisia juggle fragmented apps with weak privacy control, opaque ads, and risky commerce. KIN offers one privacy-conscious ecosystem — starting with usable Social and strong account/moderation foundations.

## 2. Goals (Phase 1)

| Goal | Measure (proposed) |
|------|--------------------|
| Secure accounts | Email verification; optional TOTP; session revoke; low takeover rate |
| Usable Social | Follow, post, feed, react/comment, block, notify |
| Operator control | Report → queue → action → audit |
| Honest trust UX | No fraud-elimination or auto-trustworthy claims |
| Tunisia-ready UX | AR + FR primary; EN secondary; 18+ gate |

## 3. Non-goals (Phase 1)

Market, Messenger product, Studio packs, ads inventory, Live, doc/biometric ID vault, web client, SMS OTP as default, E2E messaging, public branding before trademark clearance.

## 4. Personas (MVP)

- **Member (18+):** Creates account, follows, posts, reports abuse.
- **Moderator / admin:** Triages reports, enforces actions, audited.
- **Founder / ops:** Reviews metrics, policies, beta invites.

## 5. Core user stories (MVP)

1. As a new user, I verify email and set up a secure session (optional TOTP).
2. As a user, I follow others and see a home feed of posts (text + images).
3. As a user, I react/comment, block, and report content or accounts.
4. As a user, I control basic profile visibility settings.
5. As a moderator, I resolve reports with an audit trail.
6. As ops, I run a closed alpha then invite Tunisian beta users.

## 6. Functional requirements (MVP)

- Auth: register, email verify, login, recovery, logout, sessions, optional TOTP
- Social: profile, posts, follow graph, feed, reactions, comments, notifications, block
- Trust: report taxonomy, privacy settings, honest copy strings
- Admin: role-gated console, report queue, enforce actions, audit log
- Platform: Android + iOS via React Native + Expo; FastAPI backend; WebSocket notifications

## 7. Non-functional requirements (MVP)

- TLS in transit; secrets never in git
- Rate limits and abuse-resistant defaults for new accounts
- Basic observability + crash reporting
- i18n ready for AR/FR/EN
- Media-safety **requirements** documented; providers before public media scale

## 8. Dependencies & risks

- **H1** pack acceptance; counsel path before public beta (G1–G2)
- Trademark before public branding (A4)
- Cloud/residency still deferred (E4–E5) — choose before production hardening bets

## 9. Success

Founder accepts polish bar; beta users complete Social loops; moderation operational; no open P0 security issues. See [phase-acceptance-criteria.md](./phase-acceptance-criteria.md).
