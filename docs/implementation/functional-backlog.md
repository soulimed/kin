# KIN — Functional Implementation Backlog

Prioritized backlog derived from the prototype audit, organized by product phase. Each feature includes user stories, API and data requirements, frontend screens, security considerations, acceptance criteria, test requirements, and dependencies.

---

## Phase ordering (approved in B1–B3)

| Phase | Product area | Dependency |
|-------|-------------|-----------|
| **1. Social MVP** | Auth, profiles, feed, posts, comments, notifications, search, admin, moderation | None (foundation) |
| **2. Marketplace** | Listings, categories, escrow, PSP integration | Social MVP + PSP selection (F1) |
| **3. Messenger** | Threads, messages, typing, presence, E2E consideration | Social MVP |
| **4. Live** | Streaming, chat, gifts, viewer tracking | Social MVP + streaming infrastructure |
| **5. KIN ID & Studio** | KYC, verification vendor, creator monetization | Social MVP + vendor selection (D4) |

---

## Phase 1: Social MVP

### Epic 1.1: Authentication & Accounts

#### Feature: Email/Password Registration
- **User story:** As a new user, I can create an account with email, password, and date of birth so I can join KIN.
- **API:** `POST /api/v1/auth/register` — validates email uniqueness, enforces 18+ DOB (A3), hashes password, sends verification email
- **Data model:** `users` table, `email_verifications` table
- **Frontend:** `app/register.tsx` (enhance existing)
- **Security:** Password strength validation, rate limiting, CSRF protection, DOB verification for 18+ (A3)
- **Acceptance criteria:**
  - User can register with valid email, password (min 8 chars), and DOB ≥ 18 years
  - Duplicate email returns clear error
  - Verification email sent on registration
  - Under-18 DOB is rejected with explanation
- **Tests:** Unit: registration service, password hashing. Integration: register → verify → login flow. E2E: full registration.
- **Dependencies:** Email delivery service configuration

#### Feature: Email/Password Login
- **User story:** As a registered user, I can sign in with my email and password.
- **API:** `POST /api/v1/auth/login` — validates credentials, creates session, returns JWT
- **Data model:** `sessions` table
- **Frontend:** `app/login.tsx` (enhance existing)
- **Security:** Bcrypt password verification, JWT with expiry, session invalidation, brute-force protection
- **Acceptance criteria:**
  - Valid credentials → JWT token + redirect to feed
  - Invalid credentials → "Invalid email or password" (no field-specific hint)
  - Unverified email → "Please verify your email" with resend link
- **Tests:** Unit: credential validation. Integration: login flow. E2E: login → feed.
- **Dependencies:** Registration feature

#### Feature: Email Verification
- **User story:** As a new user, I must verify my email before accessing the app.
- **API:** `POST /api/v1/auth/verify-email`, `POST /api/v1/auth/resend-verification`
- **Security:** Time-limited tokens, single-use, rate limiting on resend
- **Acceptance criteria:** Clicking verification link activates account, expired links show clear message
- **Tests:** Unit: token generation/validation. Integration: register → email → verify.
- **Dependencies:** Email service

#### Feature: Password Reset
- **User story:** As a user who forgot my password, I can request a reset link.
- **API:** `POST /api/v1/auth/forgot-password`, `POST /api/v1/auth/reset-password`
- **Security:** Time-limited token, rate limiting, no email enumeration
- **Acceptance criteria:** Reset email sent if account exists, same response for non-existent emails
- **Tests:** Integration: request → email → reset → login with new password.
- **Dependencies:** Email service

#### Feature: Optional TOTP 2FA
- **User story:** As a security-conscious user, I can enable TOTP-based two-factor authentication (E9).
- **API:** `POST /api/v1/auth/totp/enable`, `POST /api/v1/auth/totp/verify`, `DELETE /api/v1/auth/totp`
- **Security:** TOTP secret encrypted at rest, recovery codes
- **Acceptance criteria:** Enable → scan QR → verify code → 2FA active on future logins
- **Dependencies:** Registration + Login

#### Feature: Session Management & Logout
- **User story:** As a user, I can sign out and invalidate my session.
- **API:** `POST /api/v1/auth/logout`, `GET /api/v1/auth/sessions`, `DELETE /api/v1/auth/sessions/{id}`
- **Acceptance criteria:** Logout invalidates token, all API calls with old token return 401
- **Tests:** Integration: login → use token → logout → token rejected.

---

### Epic 1.2: User Profiles & Relationships

#### Feature: Profile Setup & Editing
- **User story:** As a user, I can set my display name, handle, bio, avatar, and location.
- **API:** `PUT /api/v1/users/me/profile`, `GET /api/v1/users/{id}/profile`
- **Data model:** `user_profiles` table
- **Frontend:** Profile screen + Edit Profile modal
- **Security:** Display name is user-chosen (D3), not locked to government ID. Input sanitization.
- **Acceptance criteria:** Changes saved and visible immediately, handle unique across platform
- **Tests:** Unit: profile validation. Integration: edit → fetch → verify changes.
- **Dependencies:** Auth

#### Feature: Follow / Unfollow
- **User story:** As a user, I can follow and unfollow other users (A1: asymmetric follow model).
- **API:** `POST /api/v1/users/{id}/follow`, `DELETE /api/v1/users/{id}/follow`
- **Data model:** `follows` table
- **Frontend:** Follow button on profile screens
- **Acceptance criteria:** Follow creates relationship, unfollow removes it, follower/following counts update
- **Tests:** Integration: follow → check counts → unfollow → check counts.
- **Dependencies:** Auth, Profiles

#### Feature: Verification Badge
- **User story:** As a verified user, my profile shows an "Identity Checked" badge.
- **Data model:** `verification_level` on `user_profiles`
- **Frontend:** `KinBadge` component on profile, posts, messages
- **Security:** Badge text is "Identity Checked" (D1), never "Gov ID Verified" or "Trusted"
- **Acceptance criteria:** Badge appears only for identity_checked level, not for unverified users
- **Dependencies:** Auth, Profiles (badge display); Identity module (badge grant, Phase 5)

---

### Epic 1.3: Social Posts & Feed

#### Feature: Create Text/Media Post
- **User story:** As a user, I can create a post with optional text and images.
- **API:** `POST /api/v1/posts`, `POST /api/v1/media/upload-url`
- **Data model:** `posts`, `post_media`
- **Frontend:** `app/create.tsx`
- **Security:** No mandatory selfie gate (corrected from prototype). Media safety scanning before publish (E10, deferred vendor).
- **Acceptance criteria:** Post with text only, image only, or both. Post appears in author's profile and followers' feeds.
- **Tests:** Integration: create → appears in feed.
- **Dependencies:** Auth, Media upload

#### Feature: Home Feed Assembly
- **User story:** As a user, I see posts from people I follow, ordered by recency.
- **API:** `GET /api/v1/feed` (paginated, cursor-based)
- **Frontend:** `app/(tabs)/home.tsx` (enhance from placeholder)
- **Acceptance criteria:** Feed shows posts from followed users, pagination works, pull-to-refresh
- **Tests:** Integration: follow users → see their posts in feed → unfollow → posts disappear.
- **Dependencies:** Posts, Follows

#### Feature: Feed Filters
- **User story:** As a user, I can filter my feed by All, Friends, Media, Groups.
- **API:** `GET /api/v1/feed?filter=` query parameter
- **Frontend:** Filter pills component
- **Acceptance criteria:** Each filter shows relevant subset, "All" shows everything
- **Dependencies:** Feed

#### Feature: Like / Unlike
- **User story:** As a user, I can like and unlike posts.
- **API:** `POST /api/v1/posts/{id}/like`, `DELETE /api/v1/posts/{id}/like`
- **Data model:** `likes` table
- **Acceptance criteria:** Like toggles, count updates, generates notification for author
- **Dependencies:** Posts

#### Feature: Comments
- **User story:** As a user, I can comment on posts and reply to comments.
- **API:** `GET /api/v1/posts/{id}/comments`, `POST /api/v1/posts/{id}/comments`
- **Data model:** `comments` table (with parent_id for threading)
- **Acceptance criteria:** Comments appear threaded, generates notification for post author
- **Dependencies:** Posts

#### Feature: Stories
- **User story:** As a user, I can post ephemeral stories visible for 24 hours and view others' stories.
- **API:** `GET /api/v1/stories`, `POST /api/v1/stories`, `POST /api/v1/stories/{id}/view`
- **Data model:** `stories`, `story_views`
- **Frontend:** `StoryBar` component on home feed
- **Acceptance criteria:** Stories expire after 24h, view count tracked, horizontal scroll
- **Dependencies:** Posts, Media upload

---

### Epic 1.4: Notifications

#### Feature: In-App Notifications
- **User story:** As a user, I receive notifications for likes, comments, follows, and mentions.
- **API:** `GET /api/v1/notifications`, `PUT /api/v1/notifications/{id}/read`
- **Data model:** `notifications` table
- **Frontend:** `app/(tabs)/notifications.tsx` (enhance from placeholder)
- **Realtime:** WebSocket push for new notifications
- **Acceptance criteria:** Notifications appear in real-time, mark-as-read works, unread count in nav badge
- **Dependencies:** Social (likes, comments, follows)

---

### Epic 1.5: Search

#### Feature: Unified Search
- **User story:** As a user, I can search for people and posts by keyword.
- **API:** `GET /api/v1/search?q=&type=`
- **Frontend:** `app/search.tsx`
- **Acceptance criteria:** Returns relevant people and posts, trending tags shown when empty
- **Dependencies:** Profiles, Posts

---

### Epic 1.6: Moderation & Admin

#### Feature: Content Reporting
- **User story:** As a user, I can report posts, comments, or users for violating guidelines.
- **API:** `POST /api/v1/reports`
- **Data model:** `reports` table
- **Acceptance criteria:** Report submitted with reason, admin notified
- **Dependencies:** Social

#### Feature: Admin Dashboard
- **User story:** As an admin, I can review reports, manage users, and view system stats.
- **Frontend:** `apps/admin` (enhance existing)
- **API:** Admin-namespaced endpoints
- **Security:** Admin role check on all admin endpoints
- **Dependencies:** All MVP modules

---

## Phase 2: Marketplace

### Epic 2.1: Listings
- Create, edit, delete listings with images, price, category, condition
- **API:** Full CRUD for `/api/v1/market/listings`
- **Data model:** `market_listings`, `market_listing_images`, `market_categories`
- **Dependencies:** Social MVP (auth, profiles, media)

### Epic 2.2: Escrow Transactions
- 3-step escrow: lock funds → confirm delivery → release payment
- **API:** `/api/v1/escrow/*`
- **Data model:** `escrow_transactions`, `escrow_events`
- **Security:** Licensed PSP integration only (F2). KIN never holds funds. PSP selection required (F1).
- **Dependencies:** Listings, PSP vendor (F1 — deferred)
- **Blocker:** PSP selection (F1) must be resolved before implementation

### Epic 2.3: Seller Ratings
- Buyer rates seller after escrow completion
- **Data model:** `seller_ratings`
- **Dependencies:** Escrow

---

## Phase 3: Messenger

### Epic 3.1: Direct Messaging
- Thread list, message sending, real-time delivery
- **Realtime:** WebSocket for messages, typing indicators, read receipts, online presence
- **Security:** TLS + at-rest encryption (E8). E2E deferred.
- **Dependencies:** Social MVP

### Epic 3.2: Escrow Chat
- Escrow-linked threads for buyer/seller communication
- **Dependencies:** Messenger + Escrow

---

## Phase 4: Live

### Epic 4.1: Live Streaming
- Go-live, viewer joining, stream listing
- **Realtime:** WebSocket for chat, reactions, viewer count
- **Dependencies:** Social MVP + streaming infrastructure vendor
- **Blocker:** Streaming infrastructure selection

### Epic 4.2: Live Gifts
- Send gifts to hosts during streams
- **Dependencies:** Live + payment integration

---

## Phase 5: KIN ID & Studio

### Epic 5.1: Identity Verification (KYC)
- Document upload, selfie capture, vendor verification
- **Security:** 18+ only (A3). Vendor-dependent (D4). No biometrics on public profiles (D3).
- **Dependencies:** Social MVP + identity vendor (D4 — deferred)
- **Blocker:** Identity vendor selection (D4) and legal review

### Epic 5.2: Creator Studio
- Paid content packs, creator subscriptions
- **Dependencies:** Social MVP + payment integration

---

## Security and privacy blockers summary

| Blocker | Decision ID | Blocks |
|---------|------------|--------|
| PSP selection | F1 | Escrow, marketplace payments, gifts |
| Identity verification vendor | D4 | KYC flow, verification badges beyond email |
| Cloud provider | E4 | All infrastructure deployment |
| Data residency | E5 | Database hosting |
| Media safety vendor | E10 | Media upload pipeline at scale |
| E2E encryption decision | E8 | Messaging encryption level |
| Tunisian counsel engagement | G1 | Public beta, terms of service |
| Buyer protection window | F3 | Escrow dispute resolution timing |

---

## Recommended first implementation milestone

**Social MVP Core** (a subset of Phase 1):
1. Auth (register, login, email verification, logout)
2. Profiles (create, edit, follow/unfollow)
3. Posts (create text+image post, feed, like)
4. Notifications (in-app, basic types)
5. Admin (user list, basic moderation)

This gives a usable social network with verified accounts, without requiring any deferred vendor decisions. It maps to the prototype's Auth, Feed, Profile, and Notifications screens.

### Complexity assessment

| Module | Screens | Endpoints | Entities | Complexity |
|--------|---------|-----------|----------|------------|
| Auth | 3 (existing) | 7 | 3 | Medium |
| Profiles | 2 (1 existing) | 6 | 2 | Low-Medium |
| Social (posts/feed) | 3 (1 existing) | 10 | 5 | High |
| Notifications | 1 (existing) | 3 | 1 | Low |
| Search | 1 | 2 | 0 (indexes) | Medium |
| Admin/Moderation | 1 (existing) | 5+ | 1 | Medium |
| **Social MVP total** | **11** | **33** | **12** | **—** |
| Marketplace + Escrow | 4 | 10 | 5 | High (PSP) |
| Messaging | 2 | 5 | 3 | High (realtime) |
| Live | 2 | 5 | 3 | Very High (streaming) |
| KYC | 1 | 4 | 2 | High (vendor) |
