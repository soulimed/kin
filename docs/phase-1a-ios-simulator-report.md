# KIN Phase 1A — iOS Simulator Detailed Report

## Environment
- **Host**: macOS Apple Silicon VM
- **Xcode**: 27.2 (`/Applications/Xcode-27.2.app`)
- **Simulator**: iPhone 27.2 (iOS 27.2, device ID: 9F256545-D5C8-4211-A20D-E169D3D3E5D2)
- **Expo SDK**: 52
- **React Native**: 0.76.5

## Steps Completed

### 1. expo prebuild --platform ios
- Generated native iOS project (`ios/` directory)
- Created `KIN.xcodeproj` and `Podfile`

### 2. pod install
- Installed 73 dependencies, 72 total pods
- Linked: Expo, ExpoAsset, ExpoFont, ExpoHead, ExpoLinking, ExpoLocalization, ExpoModulesCore

### 3. Patches Applied

#### expo-localization (LocalizationModule.swift)
Swift `switch` on `Calendar.Identifier` missing new iOS 27 cases:
```swift
@unknown default:
  return calendar.identifier.debugDescription
```

#### query-string
Downgraded v10.0.1 → v9.1.1. Version 10 uses `/v` regex flag (Unicode sets) which Hermes engine doesn't support.

#### expo-asset version alignment
Installed `expo-asset@~11.0.5` (compatible with SDK 52) instead of v58.

#### expo-linking, expo-constants
Added as explicit dependencies for native module autolinking.

### 4. xcodebuild
- **Result**: BUILD SUCCEEDED
- Configuration: Debug, arm64, iphonesimulator
- Warnings: Hermes script phase, RN script phases (non-blocking)

### 5. simctl install + launch
- App installed successfully on simulator
- App icon ("KIN") visible on home screen
- App launches (PID assigned, no crash)

### 6. Metro JS Bundle
- Metro serves iOS bundle: 1066 modules, 2981ms
- No JS errors in Metro output
- Bundle endpoint responding: `http://localhost:8081/.expo/.virtual-metro-entry.bundle?platform=ios`

### 7. Rendering Blocker
The app shows a black screen because:
- iOS 27 requires `UIScene` lifecycle (`UIApplicationSceneManifest` in Info.plist)
- React Native 0.76 `RCTAppDelegate` creates `UIWindow` with `initWithFrame:[UIScreen mainScreen].bounds`
- iOS 27 requires windows to be created with `initWithWindowScene:` to render
- Multiple workarounds attempted (scene manifest, dynamic config, separate SceneDelegate)
- None work because the window initialization is deep in RCTAppDelegate's implementation

### Resolution Path
- **React Native 0.78+**: Adds scene lifecycle support
- **Expo SDK 53+**: Built for iOS 18+ with scene support
- This is a framework upgrade, not a project code change

## Test Level Assessment
| Level | Status |
|-------|--------|
| Expo config | ✅ Complete |
| Native iOS build | ✅ Succeeds (with 2 patches) |
| CocoaPods integration | ✅ 72 pods linked |
| JS bundle serving | ✅ 1066 modules, no errors |
| Simulator install | ✅ App installs and launches |
| Simulator runtime rendering | ❌ Blocked by iOS 27 scene lifecycle |
| Physical device | ⬜ Not attempted |
