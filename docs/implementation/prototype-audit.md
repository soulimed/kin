# KIN — Prototype Audit

**Source:** `kin_social_app_prototype.html` (1,676 lines, single-file Tailwind CSS + vanilla JS)
**Audit date:** 2026-12-25
**Branch:** `cursor/phase-0-docs-453c` — PR #1

---

## 1. Prototype overview

The prototype is a single self-contained HTML file that renders a mobile phone frame inside a desktop layout. It uses Tailwind CSS (CDN), Inter font, inline SVG branding, and ~770 lines of vanilla JavaScript for state management and screen switching. All data is hardcoded in JS arrays; there is no network communication, no persistence, and no real authentication.

### Visual identity

| Token | Prototype value | Phase 1A design system |
|-------|----------------|----------------------|
| Primary gradient | `#00C2CB → #3A7BD5 → #7B2CBF → #D63384 → #FF7A59` | Teal `#0D7C66` (single primary) |
| Navy | `#1A1A2E` | `neutral[900]` |
| Surface | `#F8F9FC` | `#F8F9FC` (matches) |
| Font | Inter 400–800 | Outfit + DM Sans |
| Border radius | `rounded-2xl` / `rounded-3xl` (16–24 px) | `radius` tokens (sm–3xl) |

The prototype uses a **five-colour gradient** throughout (teal → blue → purple → magenta → coral). The existing Phase 1A design system uses a single teal primary with gold accent. Reconciling these is a design decision for Phase 1B.

---

## 2. Complete screen inventory

### 2.1 Main screens (sections in `<main>`)

| # | Screen ID | Name | Description |
|---|-----------|------|-------------|
| 0 | `screen-auth` | Sign In / Sign Up | Email/password form, FaceID button, link to KYC |
| 1 | `screen-feed` | Home Feed | Stories bar, filter pills (All/Friends/Media/Groups), post cards |
| 2 | `screen-search` | Global Search | Search input, trending tags, filtered results (people/items/posts) |
| 3 | `screen-live` | Kin Live | Vertical live stream, host pill, chat overlay, hearts, gifts |
| 4 | `screen-market` | Marketplace | Search, category chips, escrow explainer banner, product grid |
| 5 | `screen-messages` | Direct Messages | Inbox list + individual chat view (toggled via JS) |
| 6 | `screen-create` | Create Post | Gallery picker, caption editor, selfie gate trigger |
| 7 | `screen-kyc` | KYC Onboarding | 3-step wizard, adult/minor toggle |
| 8 | `screen-profile` | User Profile | Gradient header, stats, tabs (Posts/Listings/Saved) |

### 2.2 Modals and overlays

| # | Modal ID | Name | Trigger |
|---|----------|------|---------|
| M1 | `escrow-modal` | Escrow Checkout | "Buy" button on marketplace items |
| M2 | `notif-modal` | Notifications | Bell icon in header |
| M3 | `edit-profile-modal` | Edit Profile | "Edit Profile" button on profile |
| M4 | `settings-modal` | Settings & Sign Out | Gear icon on profile header |
| M5 | `selfie-gate-modal` | Identity-Match Camera Gate | "Verify Face & Publish" on create post |

### 2.3 Persistent UI elements

| Element | Description |
|---------|-------------|
| Phone status bar | Simulated `9:41` / `5G` / battery |
| App header | Logo, search trigger, notifications bell, messages shortcut |
| Bottom navigation | Home, Live, Create (+), Market, Profile |
| Desktop side panel | Screen switcher with descriptions |
| Toast | Transient notification at top of phone frame |

---

## 3. Navigation paths

```
Auth ──→ Feed (sign in / FaceID)
Auth ──→ KYC (create account)
KYC step 3 ──→ Feed (account created)

Feed ──→ Search (header search bar)
Feed ──→ Live (story with LIVE badge)
Feed ──→ Messages (story tap on non-live user)
Feed ──→ Create (story "+" or bottom nav)
Feed ──→ Profile (bottom nav)
Feed ──→ Market (bottom nav)

Market ──→ Escrow Modal (buy button)
Messages ──→ DM Chat (thread tap)
Create ──→ Selfie Gate Modal (publish button)
Profile ──→ Edit Profile Modal
Profile ──→ Settings Modal (gear icon)
Profile ──→ Create (+ button)
Profile ──→ Market item (listings tab)
Settings ──→ KYC
Settings ──→ Auth (sign out)

Search ──→ Messages (people result)
Search ──→ Market + Escrow (item result)
Search ──→ Feed (post result)
```

---

## 4. Interaction classification

### 4.1 Functional interactions (JS state changes occur)

| Interaction | What actually happens |
|-------------|----------------------|
| Sign in form submit | Switches to feed screen, shows toast |
| FaceID login button | Shows toast, switches to feed after 450ms |
| Feed filter pills | Filters `feedPosts` array by category |
| Like toggle | Toggles `liked` boolean, increments/decrements count |
| Market category chips | Filters `marketItems` by `cat` field |
| Market search | Filters by title text match |
| Escrow checkout (3 steps) | Modal state progression through steps 1→2→3 |
| DM inbox → chat | Toggles inbox/chat views, marks unread=0 |
| Send DM message | Pushes to messages array, re-renders bubbles |
| Gallery picker | Updates preview image + caption text |
| Selfie scan → publish | Animated scan → creates new feedPost → switches to feed |
| KYC step progression | Advances through 3 steps, renders different UI |
| Adult/minor toggle | Switches KYC mode, resets to step 1 |
| Profile tab switching | Renders Posts/Listings/Saved content |
| Edit profile save | Updates DOM text for name/bio |
| Live stream switching | Updates background, host info, viewer count |
| Live chat send | Appends message bubble to chat |
| Heart reaction | Spawns floating heart animation |
| Gift send | Heart + toast |
| Global search | Filters people/posts/items arrays |
| Screen navigation | Shows/hides sections, updates nav state |

### 4.2 Simulated interactions (visual/toast only, no real logic)

| Interaction | What it claims | What actually happens |
|-------------|---------------|----------------------|
| FaceID authentication | "Quick Login with FaceID" | Toast message, no camera or biometric |
| Face scan for posting | "Checking liveness & matching face to Gov ID" | CSS animation, no camera, auto-succeeds after 1.4s |
| KYC document upload | "Upload Government ID" | Button click advances step, no file upload |
| KYC selfie match | "Live Liveness Selfie" | Button click advances step, no camera |
| Escrow payment lock | "Lock Funds in Kin Escrow" | Modal step progression, no payment |
| Escrow fund release | "Escrow Released!" | Modal completion, no transaction |
| Parent verification invite | "Send Parent Verification Invite" | Advances step, no email sent |
| Password reset | "Forgot Password?" | Toast only |
| Live viewer count | "1,284 watching" | Static number, no WebSocket |
| Verified badges | "Gov ID Verified ✓" | Decorative HTML, no verification |
| End-to-end encryption | "End-to-End Verified" | Label only, no encryption |
| Escrow order status | "Escrow Order #KIN-4092" | Toast message |
| Post share | "Post link copied!" | Toast only |
| Gift to host | "Sent a verified Star Gift" | Toast + heart animation |

### 4.3 Purely visual (no interaction)

- Phone status bar (9:41, 5G, battery)
- "Selfie Matched ✓" badges on feed posts
- "Real Person Since 2026" profile badge
- Escrow Trust rating (★ 4.9)
- Online status dots on DM avatars
- LIVE badge on stories
- Desktop side panel descriptions

---

## 5. Sample datasets

### Feed posts (3 items)

| ID | User | Category | Has image | Group |
|----|------|----------|-----------|-------|
| 1 | Maya Rahmani | media | Yes | — |
| 2 | Omar Khalil | friends | No | Neighborhood Builders |
| 3 | Sami Trabelsi | groups | Yes | Local Makers & Creators |

### Market items (4 items)

| ID | Category | Title | Price | Seller |
|----|----------|-------|-------|--------|
| 1 | electronics | Sony WH-1000XM5 | $240 | Amine S. |
| 2 | fashion | Vintage Denim Jacket | $58 | Salma B. |
| 3 | home | Handcrafted Ceramic Lamp | $75 | Youssef M. |
| 4 | local | Acoustic Guitar + Bag | $165 | Nour H. |

### Live streams (2 items)

| Host | Title | Viewers |
|------|-------|---------|
| Lina Benali | Community Q&A: Building Closer Cities | 1,284 |
| Karim Mansour | Late-Night Acoustic Jam Session | 892 |

### DM conversations (3 threads)

| Contact | Type | Unread | Online |
|---------|------|--------|--------|
| Maya Rahmani | Personal | 2 | Yes |
| Salma B. | Escrow #4092 | 0 | Yes |
| Omar Khalil | Personal | 0 | No |

---

## 6. Technology in prototype vs approved stack

| Concern | Prototype | Approved stack (Phase 0) |
|---------|-----------|--------------------------|
| Frontend | HTML + Tailwind CDN + vanilla JS | React Native + Expo + TypeScript |
| Styling | Tailwind utility classes | RN StyleSheet + design system tokens |
| State | Global JS variables | React state / context / external store |
| Routing | `switchScreen()` DOM toggle | expo-router file-based routing |
| Backend | None (all client-side) | Python + FastAPI |
| Database | JS arrays | PostgreSQL |
| Auth | Simulated | Email verification + optional TOTP (E9) |
| Realtime | None | WebSockets (E7) |
| Payments | Simulated | Licensed PSP (F2) |
| Media | Placeholder URLs | Object storage + CDN |

---

## 7. Features by product area

### Authentication & Registration
- Email/password sign-in
- FaceID quick login (simulated)
- Password reset link
- Create account via KYC flow
- Sign out

### Home Feed
- Stories bar (5 users, one with LIVE badge)
- Filter pills: All, Friends, Media, Groups
- Post card: avatar, username, verified badge, time, group tag, caption, image, like, comment, "Selfie Matched" badge
- Share action (toast)

### Stories
- Horizontal scrollable row
- Create story (+)
- Live indicator on avatars
- Gradient ring around avatars
- Verified checkmark on avatars

### Global Search
- Text input with placeholder
- Trending tags (4 hashtags)
- Results: Verified People, Marketplace Escrow, Posts
- Cancel to return to feed

### Live Streaming
- Full-bleed vertical layout (hides header)
- Host pill: avatar, name, verified badge, viewer count, live dot
- Stream title + "Zero bots" subtitle
- "Verified Host" badge
- Live chat (scrollable, multiple users)
- Send chat message
- Heart reaction animation
- Gift button
- Stream switcher (Q&A / Music Jam)
- Close button

### Marketplace
- Title + "Buyer Safe" badge
- Search bar
- Category chips: All, Electronics, Fashion, Home, Local
- Escrow explainer banner ("Kin holds the money")
- 2-column product grid: image, title, seller + rating, price, buy button

### Escrow Checkout (Modal)
- Step 1: Item details, escrow fee ($4), "Lock Funds" button
- Step 2: "Funds Safely Held" confirmation, "Confirm Item Received" button
- Step 3: "Escrow Released" success, seller paid, "Done" button

### Direct Messages
- Inbox: search, thread list with avatar, name, escrow badge, last message, time, unread count
- Chat: back button, contact info, escrow button, "Gov-ID verified real person" banner, message bubbles, send input
- Gradient bubbles for sent messages

### Post Creation
- Preview area with selected image
- Gallery picker (4 thumbnails)
- Caption textarea
- "Anti-Catfish Protection" info box
- "Verify Face & Publish Post" button (triggers selfie gate)

### Selfie Gate (Modal)
- Oval face outline
- Scan line animation
- Status text updates during scan
- Success overlay: checkmark, "Face Matched!", "99.4% confidence"
- Auto-publishes post after scan

### Profile
- Gradient header banner
- Settings gear button
- Avatar with gradient ring + verified badge
- Edit Profile + Create buttons
- Display name + "Real Person Since 2026" badge
- Handle + location
- Bio
- Stats grid: Followers (1.4k), Following (328), Escrow Trust (★ 4.9)
- Tabs: Posts (image grid), Listings (market items), Saved (empty state)

### KYC Onboarding
- Adult/minor toggle tabs
- Progress bar + step label
- **Adult path:**
  - Step 1: Upload Government ID (National ID / Passport / Driver's License)
  - Step 2: Live Liveness Selfie (match face to ID)
  - Step 3: "Identity Verified!" success
- **Minor path:**
  - Step 1: Parent/Guardian link required (email input)
  - Step 2: Parent & minor selfie check
  - Step 3: "Guardian-Linked Minor account" success

### Notifications (Modal)
- Escrow payment held notification
- Face-match verified notification
- Live stream notification

### Settings (Modal)
- KYC & ID Verification Status (Verified ✓)
- Escrow Payout Settings
- Sign Out

### Edit Profile (Modal)
- Display Name (labeled "Locked to Gov ID")
- Bio textarea
- Save Changes button
