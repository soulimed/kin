# KIN — Screen-to-Component Integration Map

Maps every prototype screen to its implementation in the approved Expo/React Native architecture.

**Existing Phase 1A screens** are marked ✅. Everything else is new for Phase 1B+.

---

## Auth: Sign In / Sign Up

| Attribute | Value |
|-----------|-------|
| **Existing screen** | ✅ `app/index.tsx` (welcome), `app/login.tsx`, `app/register.tsx` |
| **Proposed RN screen** | `app/index.tsx` → enhanced welcome, `app/login.tsx` → email+password, `app/register.tsx` → links to KYC |
| **Design system components** | `KinButton`, `KinInput`, `KinText`, `KinCard`, `KinAvatar` (logo) |
| **New components needed** | `GradientButton` (gradient bg), `SocialLoginButton` (outline with icon) |
| **Navigation** | Stack: index → login → register → (tabs), index → kyc |
| **Backend endpoints** | `POST /api/v1/auth/login`, `POST /api/v1/auth/register`, `POST /api/v1/auth/forgot-password`, `POST /api/v1/auth/verify-email` |
| **Database entities** | `users`, `sessions`, `email_verifications` |
| **Realtime** | None |
| **Loading state** | Button spinner on submit |
| **Error state** | Inline field errors, toast for server errors |
| **Empty state** | N/A |
| **Mobile/web diff** | Same layout; web may have wider max-width |

---

## Home Feed

| Attribute | Value |
|-----------|-------|
| **Existing screen** | ✅ `app/(tabs)/home.tsx` (placeholder) |
| **Proposed RN screen** | `app/(tabs)/home.tsx` — full implementation |
| **Design system components** | `KinAvatar`, `KinText`, `KinBadge`, `KinCard` |
| **New components needed** | `StoryBar`, `StoryAvatar`, `FeedPost`, `FeedFilterPills`, `PostActions` (like/comment/share), `MediaImage` |
| **Navigation** | Tab screen; stories tap → Live or Messages; header → Search, Notifications, Messages |
| **Backend endpoints** | `GET /api/v1/feed` (paginated), `POST /api/v1/posts/{id}/like`, `DELETE /api/v1/posts/{id}/like`, `GET /api/v1/stories` |
| **Database entities** | `posts`, `post_media`, `likes`, `comments`, `stories` |
| **Realtime** | WebSocket for new posts in feed, like count updates |
| **Loading state** | Skeleton cards while feed loads |
| **Error state** | "Could not load feed" with retry button |
| **Empty state** | "Welcome! Follow people to see their posts here" |
| **Mobile/web diff** | FlatList on mobile, virtualized list on web; stories horizontal scroll |

---

## Stories Bar

| Attribute | Value |
|-----------|-------|
| **Existing screen** | None |
| **Proposed RN component** | `components/stories/StoryBar.tsx`, `StoryAvatar.tsx` |
| **Design system components** | `KinAvatar` (with gradient ring variant) |
| **New components needed** | `StoryViewer` (full-screen story playback), `LiveBadge` |
| **Navigation** | Tap → StoryViewer modal or Live screen |
| **Backend endpoints** | `GET /api/v1/stories`, `POST /api/v1/stories` (create), `POST /api/v1/stories/{id}/view` |
| **Database entities** | `stories`, `story_views` |
| **Realtime** | Live indicator from presence channel |
| **Loading state** | Shimmer circles |
| **Empty state** | Only "You" (+) button |
| **Mobile/web diff** | Horizontal ScrollView on both |

---

## Global Search

| Attribute | Value |
|-----------|-------|
| **Existing screen** | None |
| **Proposed RN screen** | `app/search.tsx` |
| **Design system components** | `KinInput`, `KinAvatar`, `KinCard`, `KinBadge` |
| **New components needed** | `SearchResultPeople`, `SearchResultItem`, `SearchResultPost`, `TrendingTags` |
| **Navigation** | Stack screen; results tap → Messages (people), Market (items), Feed (posts) |
| **Backend endpoints** | `GET /api/v1/search?q=&type=` (unified search), `GET /api/v1/search/trending` |
| **Database entities** | Uses existing entities with full-text search indexes |
| **Realtime** | None (search is request-response) |
| **Loading state** | Spinner below search bar |
| **Error state** | "Search failed, try again" |
| **Empty state** | Trending tags + "Search people, posts, items..." |
| **Mobile/web diff** | Same layout |

---

## Kin Live

| Attribute | Value |
|-----------|-------|
| **Existing screen** | None |
| **Proposed RN screen** | `app/live/[id].tsx` (viewer), `app/live/create.tsx` (host) |
| **Design system components** | `KinAvatar`, `KinBadge`, `KinText` |
| **New components needed** | `LivePlayer`, `LiveChat`, `LiveHostPill`, `HeartReaction`, `GiftButton`, `StreamSwitcher` |
| **Navigation** | Full-screen modal (hides tab bar + header); close → back to previous screen |
| **Backend endpoints** | `GET /api/v1/live/streams`, `POST /api/v1/live/streams` (create), `GET /api/v1/live/streams/{id}`, `POST /api/v1/live/streams/{id}/gift` |
| **Database entities** | `live_streams`, `live_chat_messages`, `live_gifts`, `live_viewers` |
| **Realtime** | WebSocket: chat messages, viewer count, heart reactions, stream state |
| **Loading state** | Gradient background + spinner while stream connects |
| **Error state** | "Stream ended" or "Connection lost, reconnecting..." |
| **Empty state** | "No live streams right now" (in listing) |
| **Mobile/web diff** | Native video player on mobile; HLS.js on web |

---

## Marketplace

| Attribute | Value |
|-----------|-------|
| **Existing screen** | None |
| **Proposed RN screen** | `app/(tabs)/market.tsx` (listing), `app/market/[id].tsx` (detail) |
| **Design system components** | `KinInput`, `KinCard`, `KinBadge`, `KinButton`, `KinAvatar` |
| **New components needed** | `MarketCard`, `CategoryChips`, `EscrowBanner`, `PriceTag`, `SellerInfo` |
| **Navigation** | Tab screen; item tap → detail → escrow checkout |
| **Backend endpoints** | `GET /api/v1/market/listings` (paginated, filterable), `GET /api/v1/market/listings/{id}`, `POST /api/v1/market/listings` (create), `GET /api/v1/market/categories` |
| **Database entities** | `market_listings`, `market_categories`, `market_images` |
| **Realtime** | None for MVP; eventually listing status updates |
| **Loading state** | Skeleton grid |
| **Error state** | "Could not load marketplace" with retry |
| **Empty state** | "No items yet. Be the first to list!" |
| **Mobile/web diff** | 2-column grid on mobile; 3-4 columns on web |

---

## Escrow Checkout

| Attribute | Value |
|-----------|-------|
| **Existing screen** | None |
| **Proposed RN screen** | `app/market/checkout/[id].tsx` (multi-step) |
| **Design system components** | `KinButton`, `KinCard`, `KinText` |
| **New components needed** | `EscrowStep`, `EscrowProgress`, `PaymentConfirmation` |
| **Navigation** | Modal over marketplace; 3-step flow; done → back to marketplace |
| **Backend endpoints** | `POST /api/v1/escrow/create` (via PSP), `POST /api/v1/escrow/{id}/confirm-delivery`, `GET /api/v1/escrow/{id}/status` |
| **Database entities** | `escrow_transactions`, `escrow_events` |
| **Realtime** | WebSocket for payment status updates |
| **Loading state** | Payment processing spinner |
| **Error state** | "Payment failed — contact support" |
| **Empty state** | N/A |
| **Mobile/web diff** | Bottom sheet on mobile; centered modal on web |
| **Security note** | Payment via licensed PSP only (F2). KIN never holds funds. |

---

## Direct Messages

| Attribute | Value |
|-----------|-------|
| **Existing screen** | None |
| **Proposed RN screen** | `app/messages/index.tsx` (inbox), `app/messages/[id].tsx` (chat) |
| **Design system components** | `KinAvatar`, `KinInput`, `KinBadge`, `KinText` |
| **New components needed** | `ThreadItem`, `ChatBubble`, `ChatInput`, `OnlineIndicator`, `EscrowThreadBadge` |
| **Navigation** | Stack: inbox → chat; header shortcut from feed |
| **Backend endpoints** | `GET /api/v1/messages/threads` (paginated), `GET /api/v1/messages/threads/{id}`, `POST /api/v1/messages/threads/{id}/messages`, `POST /api/v1/messages/threads` (create) |
| **Database entities** | `message_threads`, `messages`, `thread_participants` |
| **Realtime** | WebSocket: new messages, typing indicators, read receipts, online presence |
| **Loading state** | Skeleton thread list; spinner on chat history load |
| **Error state** | "Could not load messages" with retry |
| **Empty state** | "No messages yet. Start a conversation!" |
| **Mobile/web diff** | Same on mobile; split-pane (inbox + chat) on wide web |
| **Security note** | TLS + at-rest encryption first; E2E deferred (E8). Remove "End-to-End Verified" label. |

---

## Create Post

| Attribute | Value |
|-----------|-------|
| **Existing screen** | None |
| **Proposed RN screen** | `app/create.tsx` |
| **Design system components** | `KinButton`, `KinInput`, `KinText` |
| **New components needed** | `MediaPicker`, `CaptionEditor`, `PostPreview` |
| **Navigation** | Modal (bottom nav center button); publish → feed |
| **Backend endpoints** | `POST /api/v1/posts` (with media upload), `POST /api/v1/media/upload` (pre-signed URL) |
| **Database entities** | `posts`, `post_media` |
| **Realtime** | None |
| **Loading state** | Upload progress bar |
| **Error state** | "Upload failed, try again" |
| **Empty state** | Gallery prompt |
| **Mobile/web diff** | Native image picker on mobile; file input on web |
| **Safety correction** | No mandatory selfie gate per post. Verification status is profile-level (D4). |

---

## User Profile

| Attribute | Value |
|-----------|-------|
| **Existing screen** | ✅ `app/(tabs)/profile.tsx` (placeholder) |
| **Proposed RN screen** | `app/(tabs)/profile.tsx` — enhanced, `app/profile/[id].tsx` (other users) |
| **Design system components** | `KinAvatar`, `KinText`, `KinBadge`, `KinButton`, `KinCard` |
| **New components needed** | `ProfileHeader`, `ProfileStats`, `ProfileTabs`, `PostGrid`, `ListingGrid` |
| **Navigation** | Tab screen; edit → modal; other user → stack push |
| **Backend endpoints** | `GET /api/v1/users/{id}/profile`, `PUT /api/v1/users/me/profile`, `GET /api/v1/users/{id}/posts`, `GET /api/v1/users/{id}/listings`, `POST /api/v1/users/{id}/follow`, `DELETE /api/v1/users/{id}/follow` |
| **Database entities** | `user_profiles`, `follows` |
| **Realtime** | None |
| **Loading state** | Skeleton header + grid |
| **Error state** | "Profile not found" |
| **Empty state** | "No posts yet" / "No listings yet" / "No saved items yet" |
| **Mobile/web diff** | Same layout |
| **Safety correction** | Badge says "Identity Checked" not "Gov ID Verified" (D1). Display name is user-chosen (D3). |

---

## KYC Onboarding

| Attribute | Value |
|-----------|-------|
| **Existing screen** | None |
| **Proposed RN screen** | `app/kyc/index.tsx` (multi-step wizard) |
| **Design system components** | `KinButton`, `KinInput`, `KinText`, `KinCard` |
| **New components needed** | `KycProgress`, `DocumentUpload`, `SelfieCapture`, `KycSuccess` |
| **Navigation** | Stack screen from register; step progression within screen |
| **Backend endpoints** | `POST /api/v1/kyc/start`, `POST /api/v1/kyc/document` (upload), `POST /api/v1/kyc/selfie` (upload), `GET /api/v1/kyc/status` |
| **Database entities** | `kyc_submissions`, `kyc_documents` (encrypted) |
| **Realtime** | Polling or webhook for verification result |
| **Loading state** | "Verifying your identity..." spinner |
| **Error state** | "Verification failed — try again or contact support" |
| **Empty state** | N/A |
| **Mobile/web diff** | Camera capture native on mobile; file upload on web |
| **Safety corrections** | 18+ only (A3). No minor flow. Vendor-dependent (D4). No "99.4% confidence" UI. |

---

## Notifications

| Attribute | Value |
|-----------|-------|
| **Existing screen** | ✅ `app/(tabs)/notifications.tsx` (placeholder) |
| **Proposed RN screen** | `app/(tabs)/notifications.tsx` — enhanced |
| **Design system components** | `KinText`, `KinAvatar`, `KinBadge`, `KinCard` |
| **New components needed** | `NotificationItem`, `NotificationBadge` |
| **Navigation** | Tab screen; tap → relevant screen (post, escrow, live, profile) |
| **Backend endpoints** | `GET /api/v1/notifications` (paginated), `PUT /api/v1/notifications/{id}/read`, `PUT /api/v1/notifications/read-all` |
| **Database entities** | `notifications` |
| **Realtime** | WebSocket push for new notifications; badge count |
| **Loading state** | Skeleton list |
| **Error state** | "Could not load notifications" |
| **Empty state** | "No notifications yet" |
| **Mobile/web diff** | Same layout |

---

## Settings

| Attribute | Value |
|-----------|-------|
| **Existing screen** | ✅ `app/(tabs)/settings.tsx` (placeholder) |
| **Proposed RN screen** | `app/(tabs)/settings.tsx` — full implementation |
| **Design system components** | `KinButton`, `KinText`, `KinCard` |
| **New components needed** | `SettingsRow`, `SettingsSection` |
| **Navigation** | Tab screen; rows navigate to sub-screens |
| **Backend endpoints** | `GET /api/v1/users/me/settings`, `PUT /api/v1/users/me/settings`, `POST /api/v1/auth/logout` |
| **Database entities** | `user_settings` |
| **Realtime** | None |
| **Loading state** | Skeleton rows |
| **Error state** | "Could not load settings" |
| **Empty state** | N/A |
| **Mobile/web diff** | Same layout |

---

## Bottom Navigation

| Attribute | Value |
|-----------|-------|
| **Existing** | ✅ `app/(tabs)/_layout.tsx` — 4 tabs (Home, Notifications, Profile, Settings) |
| **Prototype** | 5 tabs: Home, Live, Create (+), Market, Profile |
| **Change needed** | Restructure tabs: add Live, Market, Create; move Notifications to header; move Settings to profile |
| **Design system** | Custom tab bar with gradient center button for Create |

---

## Phase 1A reuse summary

| Component | Status | Reusable? |
|-----------|--------|-----------|
| Monorepo structure | ✅ | Yes — no changes needed |
| expo-router navigation | ✅ | Yes — extend with new routes |
| Root layout + NonProductionBanner | ✅ | Yes — keep as-is |
| ThemeProvider + ErrorBoundary | ✅ | Yes |
| Design system (7 components) | ✅ | Yes — extend with new components |
| Theme tokens (colors, spacing, etc.) | ✅ | Yes — may add gradient tokens |
| i18n framework | ✅ | Yes — add new keys |
| Welcome/Login/Register screens | ✅ | Yes — enhance visually |
| Tab layout (4 tabs) | ✅ | Restructure to 5 prototype tabs |
| Placeholder screens (home, profile, etc.) | ✅ | Replace with full implementations |
| FastAPI backend skeleton | ✅ | Yes — add modules |
| CI pipeline | ✅ | Yes — extend as needed |
| Brand assets + logo | ✅ | Yes |
| query-string ESM fix | ✅ | Yes |
| iOS scene lifecycle plugin | ✅ | Yes |
| Android Kotlin version plugin | ✅ | Yes |
