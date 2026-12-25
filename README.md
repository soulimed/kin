# KIN

Private source repository for the **KIN** project — a Tunisia-first, people-first digital ecosystem (social, messaging, marketplace, identity, personalization, live), with collaboration, application code, and project documentation.

> **Philosophy:** Built by people. Powered by people. For people.

> **License:** Not chosen yet. The founder may add a `LICENSE` file later. Until then, all rights reserved; do not redistribute outside authorized collaborators.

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

## Prerequisites

- Git
- Access to this private repository (`soulimed/kin`)
- A local copy of secrets via `.env` (never commit it)

Exact language/runtime tooling will be documented once the stack is **founder-approved** (see [docs/phase-0/technical-blueprint.md](./docs/phase-0/technical-blueprint.md) and [docs/phase-0/founder-approval-list.md](./docs/phase-0/founder-approval-list.md)).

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

3. Install dependencies and run the app once the stack and `package` / lockfiles land in this repo. Until then, use `scripts/` helpers as they appear.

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
| **Phase 0 — business & technical planning** | **Docs drafted — awaiting founder approval** |
| Phase 1 — Social MVP + foundations | Not started (blocked on Phase 0 approval) |

Start here for planning: **[docs/phase-0/README.md](./docs/phase-0/README.md)**  
Founder decisions: **[docs/phase-0/founder-approval-list.md](./docs/phase-0/founder-approval-list.md)**
