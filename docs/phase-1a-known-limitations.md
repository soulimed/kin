# KIN Phase 1A — Known Limitations

> **H1 NOT Approved** — Phase 1A foundation only. No production features.

## Platform Status

### Web (Expo Web via Metro)
- **Status**: Working
- Expo web bundling with Metro works correctly
- NON-PRODUCTION banner displays on all screens
- All mock screens render: welcome, login, register, home feed, notifications, profile, settings

### Admin App (Vite + React)
- **Status**: Working
- Separate admin shell builds and runs independently
- NON-PRODUCTION banner displayed
- Vite production build succeeds (27 modules, 147KB gzipped)

### Backend (FastAPI + Python)
- **Status**: Working
- 4/4 pytest tests pass
- GET /api/v1/health returns HTTP 200 with expected JSON
- Lifespan context manager (no deprecation warnings)
- Python 3.12+ compatible (tested on 3.14.8)

### iOS Simulator
- **Status**: Native build succeeds; JS bundle loads; window rendering blocked
- **Xcode**: 27.2 (Apple Silicon)
- **Simulator**: iPhone 27.2 (iOS 27.2)
- **Native build**: Succeeds with two patches:
  - `expo-localization`: Added `@unknown default` case for new Calendar.Identifier variants in iOS 27
  - `query-string`: Downgraded from v10 to v9.1.1 (v10 uses `/v` regex flag unsupported by Hermes)
- **JS bundle**: Metro serves 1066 modules successfully, no errors
- **Blocker**: iOS 27 requires UIScene-based lifecycle. React Native 0.76's `RCTAppDelegate.loadReactNativeWindow:` creates windows with `initWithFrame:` instead of `initWithWindowScene:`. This is a framework-level incompatibility, not a project issue.
- **Workaround**: Upgrade to React Native 0.78+ or Expo SDK 53+ which add scene lifecycle support
- **Honest assessment**: Config + native build + JS bundle load achieved. Runtime rendering requires RN/Expo version upgrade.

### Android
- **Status**: Not tested — no Android SDK on this VM
- No `adb` binary found, no `ANDROID_HOME` set
- Expo config and React Native setup are Android-ready
- Testing requires Android Studio / SDK installation

## What's NOT Implemented (by design)

- Real user authentication (mock only)
- Database connections (config boundary placeholders only)
- File uploads / media storage
- Payment processing
- Push notifications
- Real-time messaging (WebSocket structure only)
- Production deployment
- EAS cloud builds
- Privacy/GDPR features
- Age verification (M8 not finalized)
- Email/push providers (M25/M26 not finalized)

## Dependencies Requiring Attention

- `react-native@0.76.5` — Expo recommends 0.76.9 for SDK 52
- `@expo/vector-icons@14.1.0` — Expo recommends ~14.0.4
- `query-string@9.1.1` — Downgraded from v10 for Hermes compatibility
- Python `pydantic-core` — Requires pre-built wheel for Python 3.14+
