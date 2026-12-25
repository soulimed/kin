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
| Architecture | Modular monolith (Phase 1) |

Deferred: cloud provider (E4), data residency (E5), messaging E2E (E8), media-safety **providers** (E10 — requirements defined in Phase 0).

Decision record: [phase-0/founder-approval-list.md](./phase-0/founder-approval-list.md).  
Sketches: [phase-0/db-design-sketch.md](./phase-0/db-design-sketch.md), [phase-0/security-architecture.md](./phase-0/security-architecture.md).

Earlier drafts mentioning Flutter or NestJS are **historical alternatives only** — not the approved path.

## Expected sections (implementation detail — later)

Once Phase 1 begins under the approved stack (after **H1** / **H2** gates), expand this file (or module-specific docs) with:

- System context and primary users
- Major components and boundaries (as built)
- Data stores and external integrations (concrete vendors)
- Authn/authz model (as implemented)
- Deployment topology

Until then, treat `src/` as the future home of application code and keep design notes in `docs/phase-0/` rather than scattering them in chat-only artifacts.
