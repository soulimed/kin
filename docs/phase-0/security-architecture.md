# KIN — Security architecture (Phase 0)

**Status:** Planning baseline aligned to founder decisions (2026-12-25 Africa/Tunis). Not a penetration-test report.  
**Related:** [technical-blueprint.md](./technical-blueprint.md), [identity-strategy.md](./identity-strategy.md), [privacy-requirements.md](./privacy-requirements.md)

---

## 1. Objectives

- Protect accounts, content, and (later) identity/payment data
- Enable moderation without silent mass surveillance
- Preserve hard rules: never sell DMs/ID/biometrics; no public gov ID/biometrics
- Prefer licensed PSP so KIN avoids raw PAN / unauthorized money transmission (**[D] F2**)

## 2. Trust boundaries

```text
Mobile apps (RN+Expo) ──TLS──► FastAPI modular monolith
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
               PostgreSQL          Redis          Object storage
                    │                                   │
                    └──────── admin (React+TS) ─────────┘
                                      │
                         optional: PSP · email · (later) ID vendor
```

Assume clients are hostile; enforce AuthZ on every API read/write. Admin is a separate high-privilege surface.

## 3. Authentication & sessions (MVP) **[D E9]**

| Control | Requirement |
|---------|-------------|
| Email verification | Required for full account trust signals |
| Password | Modern hashing (e.g. Argon2/bcrypt — pick in Phase 1); never log plaintext |
| TOTP | **Optional** second factor |
| SMS OTP | **Not default**; evaluate security/cost separately |
| Passkeys | Evaluate separately for a later iteration |
| Sessions | Refresh tokens rotatable; device list + revoke |
| Recovery | Email-based; rate-limited |

## 4. Authorization

- Role-based admin (moderator vs super-admin)
- Resource AuthZ for posts/profiles (audience + blocks)
- Least privilege for workers accessing media or future ID vault
- Dual control **assumption** for break-glass access to restricted identity (when D4 unlocks)

## 5. Application security baseline

- TLS everywhere; secure cookie/header practices on admin web
- Input validation (Pydantic/FastAPI); parameterized SQL (ORM or bound queries)
- Rate limits (Redis) on auth, signup, report, media upload
- CSRF protections on admin cookie sessions if applicable
- Dependency scanning + SAST in CI
- Secrets only in secret manager / `.env` local — never git
- Security headers on admin; mobile certificate pinning **optional later**

## 6. Data protection

| Data | At rest | In transit | Access |
|------|---------|------------|--------|
| Passwords / TOTP | Hash / encrypt | TLS | Auth service only |
| Posts / profiles | DB encryption at rest (cloud default) | TLS | AuthZ |
| Media | Object storage encryption | TLS | Signed URLs; scan state |
| DMs (later) | Encrypt at rest; **E2E deferred (E8)** | TLS | Never sold |
| ID docs (later) | Separate vault | TLS | Strict ACL + audit |

## 7. Realtime **[D E7]**

- Authenticated WebSocket connections; short-lived tickets
- No sensitive secrets over WS payloads
- Backpressure and per-user connection limits

## 8. Moderation & media safety **[D E10]**

**Requirements (define now; providers later):**

- Hash/known-bad media checks where feasible before public media scale
- CSAM / illegal content detection and escalation path
- Human review queue with audit
- Preserve evidence under legal hold policy (counsel)
- Abuse reporting private channel (SECURITY.md today; LE process **[D] G4**)

## 9. Payments (Phase 3+ / Market)

- Hosted/checkout or tokenization via licensed PSP
- Store PSP references, not PANs
- Ledger immutability for commissions/refunds (append-only events)

## 10. Monitoring & response

- Auth anomaly signals (impossible travel, credential stuffing)
- Admin action audit logs
- Incident response runbook before public beta (assumption — counsel on breach duties)
- No public bug bounty until process ready; private reporting exists

## 11. Deferred security decisions

| Item | Decision |
|------|----------|
| Cloud / residency | E4 / E5 deferred |
| Messaging E2E | E8 deferred — document requirements before Messenger scale |
| Media-safety vendors | E10 — select before public media launch |
| SMS OTP / passkeys | E9 — separate eval |
| Doc/biometric vault | D4 deferred |
