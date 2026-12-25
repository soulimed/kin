# Local setup (expanded)

1. Obtain GitHub access to the private repo `soulimed/kin`.
2. Clone via SSH or HTTPS with credentials that can reach this private repository.
3. Copy `.env.example` to `.env` and fill placeholders. Never commit `.env`.
4. Install language/runtime tooling once the stack decision lands (documented in the root README and here).
5. Use helpers under `scripts/` when available.

## Cursor / cloud agents

Workers that lack GitHub credentials for `soulimed` cannot `git clone` or `git push` this repository. Until the `soulimed` GitHub account is connected for the Project in Cursor, prefer the authenticated GitHub API / MCP path for file updates, or clone from a machine that already has access.
