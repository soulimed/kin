# Architecture

KIN’s **planning-stage** technical architecture is documented in:

**→ [phase-0/technical-blueprint.md](./phase-0/technical-blueprint.md)**

## Approved stack (founder decisions, 2026-12-25 Africa/Tunis)

| Layer | Choice |
|-------|--------|
| Mobile | React Native + Expo + TypeScript |
| Backend | Python + FastAPI |
| Database | PostgreSQL |
| Cache / jobs | Redis |
| Admin | React + TypeScript |
| Realtime | WebSockets |
| Architecture | Modular monolith (from Phase 1 Foundation) |

Deferred: cloud provider (E4), data residency (E5), messaging E2E (E8), media-safety **providers** (E10 — requirements defined in Phase 0; providers before wider public media).

Decision record: [phase-0/founder-approval-list.md](./phase-0/founder-approval-list.md).  
Roadmap: [phase-0/roadmap.md](./phase-0/roadmap.md) (Phase 0–8; Market=3, Messenger=4).  
MVP cut-line (Phase 1+2 combined): [phase-0/mvp-scope.md](./phase-0/mvp-scope.md).  
Sketches: [phase-0/db-design-sketch.md](./phase-0/db-design-sketch.md), [phase-0/security-architecture.md](./phase-0/security-architecture.md).

Earlier drafts mentioning Flutter or NestJS are **historical alternatives only** — not the approved path.

## Expected sections (implementation detail — later)

Once Phase 1 Foundation begins under the approved stack (after **H1** / **H2** gates), expand this file (or module-specific docs) with:

- System context and primary users
- Major components and boundaries (as built)
- Data stores and external integrations (concrete vendors)
- Authn/authz model (as implemented)
- Deployment topology

Application code lives in `apps/mobile/`, `apps/admin/`, `backend/app/`, and `packages/`. Keep design notes in `docs/` rather than scattering them in chat-only artifacts.
