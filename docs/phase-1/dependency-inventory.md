# KIN — Dependency Inventory (Phase 1A)

## Mobile App (`apps/mobile`)

| Package | Version | Purpose |
|---------|---------|--------|
| expo | ~52.0.0 | App framework |
| expo-router | ~4.0.0 | File-based navigation |
| expo-status-bar | ~2.0.0 | Status bar control |
| expo-font | ~13.0.0 | Custom font loading |
| expo-localization | ~16.0.0 | Locale detection |
| expo-constants | ~17.0.0 | App constants |
| react | 18.3.1 | UI library |
| react-native | 0.76.5 | Native runtime |
| react-native-web | ~0.19.13 | Web target |
| react-dom | 18.3.1 | Web rendering |
| react-native-safe-area-context | ~4.12.0 | Safe area insets |
| react-native-screens | ~4.4.0 | Native screen containers |
| @expo/vector-icons | ^14.0.0 | Icon library |

### Dev dependencies
| Package | Version | Purpose |
|---------|---------|--------|
| @babel/core | ^7.25.0 | Transpilation |
| @types/react | ~18.3.0 | TypeScript types |
| typescript | ~5.6.0 | Type system |

## Admin App (`apps/admin`)

| Package | Version | Purpose |
|---------|---------|--------|
| react | ^18.3.1 | UI library |
| react-dom | ^18.3.1 | DOM rendering |

### Dev dependencies
| Package | Version | Purpose |
|---------|---------|--------|
| @types/react | ^18.3.0 | TypeScript types |
| @types/react-dom | ^18.3.0 | TypeScript types |
| @vitejs/plugin-react | ^4.3.0 | Vite React plugin |
| typescript | ~5.6.0 | Type system |
| vite | ^6.0.0 | Build tool |

## Backend (`backend/app`)

| Package | Version | Purpose |
|---------|---------|--------|
| fastapi | 0.115.6 | Web framework |
| uvicorn[standard] | 0.34.0 | ASGI server |
| pydantic | 2.10.3 | Data validation |
| pydantic-settings | 2.7.0 | Env config |
| httpx | 0.28.1 | HTTP client (testing) |
| pytest | 8.3.4 | Test framework |
| ruff | 0.8.4 | Python linter/formatter |

## Root tooling

| Package | Version | Purpose |
|---------|---------|--------|
| eslint | (peer) | JavaScript/TypeScript linting |
| prettier | (peer) | Code formatting |
| @typescript-eslint/parser | (peer) | ESLint TypeScript support |
