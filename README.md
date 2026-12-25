# KIN

Private source repository for the **KIN** project — a Tunisia-first, people-first digital ecosystem (social, messaging, marketplace, identity, personalization, live), with collaboration, application code, and project documentation.

> **Philosophy:** Built by people. Powered by people. For people.

> **License:** Proprietary. No open-source license without founder approval. Until a `LICENSE` file says otherwise, all rights reserved; do not redistribute outside authorized collaborators.

## Repository layout

| Path | Purpose |
|------|--------|
| `src/` | Application source (placeholder until Phase 1 implementation) |
| `docs/` | Project documentation |
| `docs/phase-0/` | **Phase 0 business & technical planning pack** |
| `scripts/` | Helper scripts for local setup and maintenance |
| `.env.example` | Environment variable template (no secrets) |
| `CONTRIBUTING.md` | How to contribute and the branch/commit strategy |
| `SECURITY.md` | How to report vulnerabilities |

## Approved stack (Phase 0 decisions)

| Layer | Choice |
|-------|--------|
| Mobile | React Native + Expo + TypeScript |
| Backend | Python + FastAPI |
| Database | PostgreSQL |
| Cache / jobs | Redis |
| Admin | React + TypeScript |
| Realtime | WebSockets |
| Architecture | Modular monolith |

Cloud provider and data residency are **deferred**. See [docs/phase-0/technical-blueprint.md](./docs/phase-0/technical-blueprint.md) and [docs/phase-0/founder-approval-list.md](./docs/phase-0/founder-approval-list.md).

## Prerequisites

- Git
- Access to this private repository (`soulimed/kin`)
- A local copy of secrets via `.env` (never commit it)

Phase 1 tooling (Node for Expo/admin, Python for FastAPI, Postgres, Redis) will be documented in setup guides when implementation starts — **after** Phase 0 pack acceptance (**H1**) and Phase 1 gates (**H2**).

## Setup

1. Clone the repository (requires GitHub access to `soulimed/kin`):

   ```bash
   git clone git@github.com:soulimed/kin.git
   cd kin
   ```

2. Copy the environment template and fill in local values:

   ```bash
   cp .env.example .env
   ```

3. Install dependencies and run the app once lockfiles and app scaffolds land in this repo. Until then, use `scripts/` helpers as they appear.

4. Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## Branch strategy (summary)

- **`main`** — default protected integration branch.
- **Feature / fix branches** — branch from `main`, e.g. `feature/short-description` or `fix/issue-123`.
- Prefer descriptive commits; avoid force-push to shared branches without explicit approval.

Details: [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

Do not commit secrets, `.env` files, keys, certificates, or production data. See [SECURITY.md](./SECURITY.md) for vulnerability reporting.

**Privacy hard rules (product):** ads sell placements (not private data); never sell DMs, identity documents, or biometrics; KIN ID must not expose government ID or biometrics on public profiles. See Phase 0 docs.

## Status

| Phase | State |
|-------|--------|
| Repo scaffolding | Done |
| **Phase 0 — business & technical planning** | **Decision matrix recorded; H1 (full pack acceptance) deferred** |
| Phase 1 — Social MVP + foundations | Not started (blocked on H1 / H2) |

Start here for planning: **[docs/phase-0/README.md](./docs/phase-0/README.md)**  
Founder decisions: **[docs/phase-0/founder-approval-list.md](./docs/phase-0/founder-approval-list.md)**
