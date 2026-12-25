# KIN — Design System (Phase 1A)

## Overview

The KIN design system provides a premium social media feel with Tunisia-first cultural considerations. It is intentionally lightweight — built on React Native primitives with no heavy UI library dependency.

## Colors

### Primary — Deep Teal
- 500 (main): `#0D7C66`
- Full scale from 50 (`#E6F5F2`) to 900 (`#04342B`)

### Accent — Warm Gold
- 500 (main): `#C8A951`
- Luxurious touch without the cream+terracotta cliché

### Neutral
- Full greyscale from 0 (`#FFFFFF`) to 950 (`#0F0F11`)
- Provides depth without competing with primary

### Semantic
- Success: `#16A34A`
- Warning: `#D97706`
- Error: `#DC2626`
- Info: `#2563EB`

## Typography

| Role | Font | Weight | Why |
|------|------|--------|-----|
| Display/Heading | Outfit | 600–700 | Geometric sans with personality; modern, not generic |
| Body | DM Sans | 400–500 | Clean readability; distinctive without being decorative |
| Monospace | JetBrains Mono | 400 | Code/data display |

Deliberate choice to avoid Inter and Roboto (too ubiquitous / generic for a premium social brand).

## Spacing scale

`xxs(2) xs(4) sm(8) md(12) lg(16) xl(20) 2xl(24) 3xl(32) 4xl(40) 5xl(48) 6xl(64) 7xl(80) 8xl(96)`

## Radius

`none(0) xs(4) sm(8) md(12) lg(16) xl(20) 2xl(24) full(9999)`

## Elevation

Platform-aware: Android uses `elevation`, iOS uses `shadow*` properties.

`none sm(2) md(4) lg(8) xl(12)`

## Themes

- **Light theme:** White surfaces, dark text, teal primary
- **Dark theme:** Near-black surfaces, light text, lighter teal primary

Both themes share the same spacing, radius, elevation, and typography scales.

## Components

| Component | Purpose |
|-----------|---------|
| `KinText` | Typography with variant system and RTL support |
| `KinButton` | Primary, secondary, outline, ghost variants |
| `KinCard` | Flat, elevated, outlined surface containers |
| `KinAvatar` | Image or initials, 4 sizes |
| `KinBadge` | Status labels (primary, accent, semantic) |
| `KinInput` | Text input with label, error, hint |
| `NonProductionBanner` | Red banner indicating prototype status |

## RTL support

- Arabic (RTL): `I18nManager.forceRTL(true)` with `writingDirection: 'rtl'`
- French/English (LTR): Standard left-to-right
- All components respect `I18nManager.isRTL` for layout direction

## Brand

The KIN wordmark is rendered in Outfit Bold at display size within a teal rounded-square mark. This is a **proposal** — formal brand identity requires founder approval and trademark clearance (A4 deferred).
