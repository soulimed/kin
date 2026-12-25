#!/usr/bin/env bash
# Create a local .env from .env.example when missing.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [[ -f .env ]]; then
  echo "KIN: .env already exists — leaving it unchanged."
  exit 0
fi

if [[ ! -f .env.example ]]; then
  echo "KIN: .env.example is missing; cannot bootstrap." >&2
  exit 1
fi

cp .env.example .env
echo "KIN: created .env from .env.example — fill in local values (do not commit)."
