# KIN — Known Limitations (Phase 1A)

## By design (Phase 1A scope)

1. **Mock data only** — All frontend data is hardcoded. No real API calls from mobile or admin apps.
2. **No authentication** — Login and register screens are visual mocks. No session management, tokens, or protected routes.
3. **No database connections** — PostgreSQL and Redis appear in config as architectural boundaries but are not connected.
4. **No production deployment** — Apps run locally only. No CI/CD pipeline.
5. **No media upload** — Avatar and post images use initials/text only.
6. **No real moderation** — Admin app is a navigation shell with placeholder content.
7. **No push notifications** — Notification screen shows mock data.
8. **No WebSocket connections** — Realtime features are not implemented.
9. **Health endpoint only** — Backend serves only GET /api/v1/health.

## Technical limitations

1. **Custom fonts not bundled** — Outfit and DM Sans load from Google Fonts on web. Native apps need font files added to assets before native builds.
2. **RTL requires app restart** — `I18nManager.forceRTL()` changes take effect after reload on native.
3. **No lockfiles committed** — `package-lock.json` and Python lockfile should be generated and committed after first `npm install` / `pip install`.
4. **No E2E tests** — Only backend unit tests exist.
5. **No CI pipeline** — TypeScript/lint/test checks are manual via npm scripts.
6. **Monorepo path aliases** — `@kin/*` paths work in bundlers but not in bare `tsc` without project references. Build-time resolution only.

## Deferred (per founder decisions)

1. Cloud provider selection (E4)
2. Data residency (E5)
3. E2E messaging encryption (E8)
4. Media-safety provider selection (E10)
5. SMS OTP / passkeys evaluation (E9)
6. PSP / AI vendors (F1, F5)
7. Brand/trademark clearance (A4)
