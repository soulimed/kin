# Contributing to KIN

Thanks for helping build KIN. This guide covers how we collaborate in this private repository.

## Before you start

1. Confirm you have access to `soulimed/kin`.
2. Read [README.md](./README.md) and [SECURITY.md](./SECURITY.md).
3. Never commit secrets, `.env` files, private keys, certificates, customer data, or large binaries.

## Development workflow

1. Sync with the latest `main`:

   ```bash
   git checkout main
   git pull origin main
   ```

2. Create a topic branch with a clear name:

   ```bash
   git checkout -b feature/short-description
   # or: fix/short-description
   # or: docs/short-description
   # or: chore/short-description
   ```

3. Make focused changes. Keep the diff reviewable.

4. Commit with a descriptive message (what changed and why):

   ```bash
   git add <paths>
   git commit -m "Add user session middleware for API auth"
   ```

5. Push your branch and open a pull request into `main`:

   ```bash
   git push -u origin HEAD
   ```

6. Request review. Address feedback before merge.

## Branch strategy

| Branch | Role |
|--------|------|
| `main` | Default integration branch. Keep it releasable. |
| `feature/*`, `fix/*`, `docs/*`, `chore/*` | Short-lived work branched from `main`. |

- Prefer small, mergeable pull requests over long-lived branches.
- Rebase or merge `main` into your branch as needed to resolve conflicts locally.
- Delete topic branches after they merge.

## Commit guidelines

- Prefer **descriptive** commits over vague ones (`fix login timeout` beats `wip` / `updates`).
- One logical change per commit when practical.
- Do not rewrite published history on shared branches.

## Force-push policy

- **Do not** force-push to `main`.
- **Do not** force-push shared collaboration branches without **explicit approval** from a maintainer.
- Force-push on your own unshared topic branch is acceptable when cleaning history before the first review, if the team agrees.

## Pull requests

A good PR:

- States the problem and the approach in a few sentences.
- Links related issues or decisions when they exist.
- Notes risk, migrations, or follow-ups.
- Passes agreed checks (lint/tests/CI) once those exist.

## Local environment

- Copy `.env.example` → `.env` and fill placeholders locally.
- Keep `.env` out of Git (it is listed in `.gitignore`).
- Prefer documented scripts under `scripts/` for repeatable setup steps.

## Code and docs

- Put application code under `src/` unless a later stack convention says otherwise.
- Put lasting project docs under `docs/`.
- Prefer clarity over cleverness; match existing style once code lands.

## Questions

Ask a maintainer in the project’s agreed channel before large refactors or new top-level directories.
