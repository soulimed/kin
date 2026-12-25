# KIN — Phase 1A Architecture

## Monorepo structure

```
kin/
├── apps/
│   ├── mobile/        # Expo (React Native + Web)
│   └── admin/         # Vite + React + TypeScript
├── backend/
│   └── app/           # FastAPI (Python)
├── packages/
│   ├── shared/        # @kin/shared — types, constants, i18n
│   ├── api-client/    # @kin/api-client — fetch wrapper
│   └── design-system/ # @kin/design-system — tokens, theme, components
├── docs/
│   ├── phase-0/       # Phase 0 planning (preserved)
│   └── phase-1/       # Phase 1A documentation
├── infrastructure/    # Docker/deployment placeholders
└── scripts/           # Helper scripts
```

## Workspace management

npm workspaces manage the TypeScript packages. Each package under `packages/` is a workspace, as are `apps/mobile` and `apps/admin`.

The Python backend is managed independently with pip + venv.

## Communication pattern

```
[Mobile App]  [Admin App]
     \            /
      \u2500\u2500\u2500 HTTPS \u2500\u2500\u2500
           |
    [FastAPI Backend]
     /api/v1/*
           |
     [PostgreSQL]  [Redis]
     (boundary)    (boundary)
```

In Phase 1A, the frontend apps use mock data. The backend serves only a health endpoint. PostgreSQL and Redis exist as configuration boundaries (env vars) with no live connections.

## Design decisions

| Decision | Choice | Rationale |
|----------|--------|----------|
| Package manager | npm workspaces | Simpler than Turborepo for foundation; upgradeable later |
| Mobile framework | Expo SDK 52 | Approved stack (E1); web support via expo-router |
| Admin framework | Vite + React | Approved stack (E6); fast dev server, separate from member app |
| Backend framework | FastAPI | Approved stack (E2); async, OpenAPI auto-docs |
| Design system | Custom tokens + RN components | Premium feel without heavy UI lib dependency |
| Styling | React Native StyleSheet | Cross-platform; no CSS-in-JS runtime overhead |
