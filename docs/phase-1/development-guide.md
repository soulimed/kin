# KIN — Development Guide (Phase 1A)

## Prerequisites

- **Node.js** >= 20.x
- **Python** >= 3.11
- **Git**
- For iOS: macOS with Xcode
- For Android: Android Studio with SDK + emulator

## Initial setup

```bash
git clone git@github.com:soulimed/kin.git
cd kin
cp .env.example .env
npm install
```

## Running the mobile app

### Web (browser)
```bash
npm run mobile:web
# Opens at http://localhost:8081
```

### iOS Simulator (macOS only)
```bash
cd apps/mobile
npx expo start --ios
```

### Android Emulator
```bash
cd apps/mobile
npx expo start --android
```

### Expo Go (physical device)
```bash
cd apps/mobile
npx expo start
# Scan QR code with Expo Go app
```

## Running the admin app

```bash
npm run admin
# Opens at http://localhost:5173
```

## Running the backend

```bash
cd backend/app
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Health check: `curl http://localhost:8000/api/v1/health`

API docs (dev only): http://localhost:8000/api/docs

## Running tests

### Backend tests
```bash
cd backend/app
python -m pytest tests/ -v
```

### Python linting
```bash
cd backend/app
ruff check .
ruff format --check .
```

### TypeScript type-check
```bash
npm run typecheck
```

### All checks
```bash
npm run test:all
```

## Project structure

See [architecture.md](./architecture.md) for full monorepo layout.

## Environment variables

See `.env.example` at root and in `backend/app/` and `apps/admin/`.

Never commit real values. The `.gitignore` excludes all `.env` files except `.env.example`.

## Important notes

- Phase 1A uses **mock data only** — no real backend connections from frontend
- The NON-PRODUCTION banner appears on every screen and must remain
- PostgreSQL and Redis are configuration boundaries only — no live connections
- No authentication is implemented — auth screens are visual mocks
