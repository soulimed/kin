# KIN

Private source repository for the **KIN** project — collaboration, application code, and project documentation.

> **License:** Not chosen yet. The founder may add a `LICENSE` file later. Until then, all rights reserved; do not redistribute outside authorized collaborators.

## Repository layout

| Path | Purpose |
|------|--------|
| `src/` | Application source (placeholder until the stack is chosen) |
| `docs/` | Project documentation |
| `scripts/` | Helper scripts for local setup and maintenance |
| `.env.example` | Environment variable template (no secrets) |
| `CONTRIBUTING.md` | How to contribute and the branch/commit strategy |
| `SECURITY.md` | How to report vulnerabilities |

## Prerequisites

- Git
- Access to this private repository (`soulimed/kin`)
- A local copy of secrets via `.env` (never commit it)

Exact language/runtime tooling will be documented here once the stack is finalized.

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

## Status

This repository was initialized with professional scaffolding. Application implementation and stack selection follow in later work.
