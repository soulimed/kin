# Security Policy

## Supported versions

KIN is under active private development. Security fixes land on `main` and are backported only when maintainers explicitly say so.

## Reporting a vulnerability

**Do not** open a public issue for security problems.

Please report vulnerabilities privately to the repository owner / maintainers:

- Prefer a private channel to the founder / maintainers of `soulimed/kin` (for example a private GitHub security advisory if enabled, or a direct private message to an authorized maintainer).
- Include steps to reproduce, impact, and any suggested fix if you have one.
- Do not include real production secrets in the report; redact credentials and personal data.

We will acknowledge the report, assess impact, and coordinate a fix before any broader disclosure.

## Secrets and sensitive data

- Never commit `.env`, API keys, tokens, private keys, certificates, or production dumps.
- Use `.env.example` for placeholders only.
- Rotate any credential that may have been exposed and notify maintainers immediately.

## Safe collaboration

- Keep this repository private; do not fork publicly or mirror without authorization.
- Follow [CONTRIBUTING.md](./CONTRIBUTING.md) for branch and review practices.
