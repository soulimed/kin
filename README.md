# KIN

Private source repository for the **KIN** project — a Tunisia-first, people-first digital ecosystem (social, messaging, marketplace, identity, personalization, live), with collaboration, application code, and project documentation.

> **Philosophy:** Built by people. Powered by people. For people.

> **License:** Proprietary. No open-source license without founder approval. Until a `LICENSE` file says otherwise, all rights reserved; do not redistribute outside authorized collaborators.

---

## Repository layout

| Path | Purpose |
|------|---------|
| `apps/mobile/` | **Expo** (React Native + Web) member app |
| `apps/admin/` | **React + TypeScript** admin shell |
| `backend/app/` | **FastAPI** backend foundation |
| `packages/shared/` | Shared TypeScript types, constants, i18n |
| `packages/api-client/` | API client abstraction |
| `packages/design-system/` | Design tokens, theme, components |
| `docs/` | Project documentation |
| `docs/phase-0/` | **Phase 0** business & technical planning pack |
| `docs/phase-1/` | **Phase 1A** architecture, guides, design system docs |
| `infrastructure/` | Infrastructure placeholders |
| `scripts/` | Helper scripts |
| `.env.example` | Environment variable template (no secrets) |
| `CONTRIBUTING.md` | How to contribute and the branch/commit strategy |
| `SECURITY.md` | How to report vulnerabilities |

## Approved stack (Phase 0 decisions)

| Layer | Choice |
|-------|---------|
| Mobile | React Native + Expo + TypeScript |
| Backend | Python + FastAPI |
| Database | PostgreSQL |
| Cache / jobs | Redis |
| Admin | React + TypeScript |
| Realtime | WebSockets |
| Architecture | Modular monolith |

Cloud provider and data residency are **deferred**. See [docs/phase-0/technical-blueprint.md](./docs/phase-0/technical-blueprint.md) and [docs/phase-0/founder-approval-list.md](./docs/phase-0/founder-approval-list.md).

---

## Quick start (Phase 1A)

### Prerequisites

- Node.js >= 20.x
- Python >= 3.11
- Git

### Setup

```bash
git clone git@github.com:soulimed/kin.git
cd kin
cp .env.example .env
npm install
```

### Run the mobile app (web)

```bash
npm run mobile:web
```

### Run the admin app

```bash
npm run admin
```

### Run the backend

```bash
cd backend/app
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Health check: `curl http://localhost:8000/api/v1/health`

See [docs/phase-1/development-guide.md](./docs/phase-1/development-guide.md) for full instructions.

---

## Status

| Phase | State |
|-------|--------|
| Repo scaffolding | Done |
| **Phase 0 — business & technical planning** | **Decision matrix recorded; H1 (full pack acceptance) deferred** |
| **Phase 1A — hybrid app foundation** | **In progress (limited authorization; H1 NOT approved)** |
| Phase 1 — Social MVP + foundations | Not started (blocked on H1 / H2) |

> **\u26a0\ufe0f Phase 1A is a non-production prototype with mock data only.** No real authentication, database connections, or production deployment.

Start here for planning: **[docs/phase-0/README.md](./docs/phase-0/README.md)**  
Founder decisions: **[docs/phase-0/founder-approval-list.md](./docs/phase-0/founder-approval-list.md)**  
Phase 1A architecture: **[docs/phase-1/architecture.md](./docs/phase-1/architecture.md)**  
Phase 1A delivery gate: **[docs/phase-1/delivery-gate.md](./docs/phase-1/delivery-gate.md)**

---

## Branch strategy (summary)

- **`main`** — default protected integration branch.
- **Feature / fix branches** — branch from `main`, e.g. `feature/short-description` or `fix/issue-123`.
- Prefer descriptive commits; avoid force-push to shared branches without explicit approval.

Details: [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

Do not commit secrets, `.env` files, keys, certificates, or production data. See [SECURITY.md](./SECURITY.md) for vulnerability reporting.

**Privacy hard rules (product):** ads sell placements (not private data); never sell DMs, identity documents, or biometrics; KIN ID must not expose government ID or biometrics on public profiles. See Phase 0 docs.
