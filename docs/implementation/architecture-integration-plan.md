# KIN — Architecture Integration Plan

How the prototype's features map to the approved FastAPI modular monolith, the Expo/React Native frontend, and the existing Phase 1A foundation.

---

## 1. Modular backend architecture

### Approved stack (E1–E7)
- **Language:** Python 3.12+
- **Framework:** FastAPI
- **Database:** PostgreSQL
- **Cache/Jobs:** Redis
- **Realtime:** WebSockets
- **Architecture:** Modular monolith (E3)

### Module boundaries

Each module owns its database tables (schema namespace), API routes, and business logic. Cross-module communication is via Python function calls within the monolith, not HTTP.

```
backend/app/
├── main.py                    # FastAPI app factory, middleware, CORS
├── config.py                  # Settings (existing)
├── errors.py                  # Error conventions (existing)
├── db/                        # Database engine, session, migrations
│   ├── base.py
│   └── migrations/
├── modules/
│   ├── auth/                  # Authentication & accounts
│   │   ├── router.py
│   │   ├── service.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── tests/
│   ├── profiles/              # Profiles & relationships (follows)
│   ├── social/                # Posts, feed, stories, reactions, comments
│   ├── notifications/         # Push + in-app notifications
│   ├── search/                # Unified search (full-text + filters)
│   ├── media/                 # Media upload, processing, safety
│   ├── moderation/            # Reporting, content review, admin actions
│   ├── admin/                 # Admin API (separate from member API)
│   ├── messaging/             # Direct messages, threads
│   ├── marketplace/           # Listings, categories, orders
│   ├── escrow/                # Escrow transactions (PSP integration)
│   ├── live/                  # Live streaming management
│   ├── identity/              # KYC, verification status
│   └── studio/                # Creator monetization (future)
└── tests/
```

### Module responsibilities

| Module | Owns | Prototype screens served |
|--------|------|------------------------|
| **auth** | User accounts, sessions, email verification, password reset, TOTP | Auth screen |
| **profiles** | User profiles, follow graph, display names, bios, avatars | Profile screen |
| **social** | Posts, post media, likes, comments, stories, feed assembly | Feed, Stories, Create Post |
| **notifications** | Notification records, delivery (push + in-app), read status | Notifications |
| **search** | Search indexes, trending, unified query API | Search screen |
| **media** | Pre-signed upload URLs, image processing, CDN references, safety scanning | All screens with images |
| **moderation** | Reports, review queue, content actions, user sanctions | Admin only |
| **admin** | Admin dashboard API, user management, system stats | Admin app |
| **messaging** | Threads, messages, read receipts, typing indicators | Messages screen |
| **marketplace** | Listings, categories, listing search, seller info | Marketplace screen |
| **escrow** | Transaction lifecycle, PSP webhook handling, dispute resolution | Escrow checkout |
| **live** | Stream records, viewer tracking, chat persistence, gifts | Live screen |
| **identity** | KYC submissions, document storage, verification status, vendor API | KYC screen |
| **studio** | Creator subscriptions, paid content packs (future) | — |

---

## 2. Database entities

### Core entities (MVP Social)

```
users
├── id: UUID (PK)
├── email: VARCHAR (unique)
├── password_hash: VARCHAR
├── email_verified: BOOLEAN
├── is_active: BOOLEAN
├── created_at: TIMESTAMP
└── updated_at: TIMESTAMP

user_profiles
├── user_id: UUID (FK → users, PK)
├── display_name: VARCHAR
├── handle: VARCHAR (unique)
├── bio: TEXT
├── avatar_url: VARCHAR
├── location: VARCHAR
├── verification_level: ENUM (none, identity_checked)
├── is_public: BOOLEAN
└── updated_at: TIMESTAMP

sessions
├── id: UUID (PK)
├── user_id: UUID (FK → users)
├── token_hash: VARCHAR
├── expires_at: TIMESTAMP
└── created_at: TIMESTAMP

follows
├── follower_id: UUID (FK → users)
├── following_id: UUID (FK → users)
├── created_at: TIMESTAMP
└── PK: (follower_id, following_id)

posts
├── id: UUID (PK)
├── author_id: UUID (FK → users)
├── caption: TEXT
├── post_type: ENUM (text, media, group_post)
├── group_id: UUID (FK → groups, nullable)
├── is_published: BOOLEAN
├── created_at: TIMESTAMP
└── updated_at: TIMESTAMP

post_media
├── id: UUID (PK)
├── post_id: UUID (FK → posts)
├── media_url: VARCHAR
├── media_type: ENUM (image, video)
├── width: INTEGER
├── height: INTEGER
└── position: INTEGER

likes
├── user_id: UUID (FK → users)
├── post_id: UUID (FK → posts)
├── created_at: TIMESTAMP
└── PK: (user_id, post_id)

comments
├── id: UUID (PK)
├── post_id: UUID (FK → posts)
├── author_id: UUID (FK → users)
├── body: TEXT
├── parent_id: UUID (FK → comments, nullable)
├── created_at: TIMESTAMP
└── updated_at: TIMESTAMP

stories
├── id: UUID (PK)
├── author_id: UUID (FK → users)
├── media_url: VARCHAR
├── media_type: ENUM (image, video)
├── expires_at: TIMESTAMP
└── created_at: TIMESTAMP

notifications
├── id: UUID (PK)
├── user_id: UUID (FK → users)
├── type: ENUM (like, comment, follow, mention, live, escrow, system)
├── data: JSONB
├── read_at: TIMESTAMP (nullable)
└── created_at: TIMESTAMP
```

### Messaging entities

```
message_threads
├── id: UUID (PK)
├── thread_type: ENUM (direct, escrow)
├── created_at: TIMESTAMP
└── updated_at: TIMESTAMP

thread_participants
├── thread_id: UUID (FK → message_threads)
├── user_id: UUID (FK → users)
├── last_read_at: TIMESTAMP
└── PK: (thread_id, user_id)

messages
├── id: UUID (PK)
├── thread_id: UUID (FK → message_threads)
├── sender_id: UUID (FK → users)
├── body: TEXT (encrypted at rest)
├── created_at: TIMESTAMP
└── updated_at: TIMESTAMP
```

### Marketplace entities

```
market_categories
├── id: UUID (PK)
├── name: VARCHAR
├── slug: VARCHAR (unique)
└── position: INTEGER

market_listings
├── id: UUID (PK)
├── seller_id: UUID (FK → users)
├── category_id: UUID (FK → market_categories)
├── title: VARCHAR
├── description: TEXT
├── price_amount: DECIMAL
├── price_currency: VARCHAR (default: TND)
├── condition: ENUM (new, like_new, good, fair)
├── status: ENUM (draft, active, sold, removed)
├── location: VARCHAR
├── created_at: TIMESTAMP
└── updated_at: TIMESTAMP

market_listing_images
├── id: UUID (PK)
├── listing_id: UUID (FK → market_listings)
├── image_url: VARCHAR
└── position: INTEGER

escrow_transactions
├── id: UUID (PK)
├── order_number: VARCHAR (unique, generated)
├── listing_id: UUID (FK → market_listings)
├── buyer_id: UUID (FK → users)
├── seller_id: UUID (FK → users)
├── amount: DECIMAL
├── fee: DECIMAL
├── currency: VARCHAR
├── status: ENUM (pending, funds_held, delivered, released, disputed, refunded)
├── psp_reference: VARCHAR
├── created_at: TIMESTAMP
└── updated_at: TIMESTAMP
```

### Live streaming entities

```
live_streams
├── id: UUID (PK)
├── host_id: UUID (FK → users)
├── title: VARCHAR
├── status: ENUM (scheduled, live, ended)
├── started_at: TIMESTAMP
├── ended_at: TIMESTAMP
└── created_at: TIMESTAMP

live_chat_messages
├── id: UUID (PK)
├── stream_id: UUID (FK → live_streams)
├── user_id: UUID (FK → users)
├── body: TEXT
└── created_at: TIMESTAMP

live_gifts
├── id: UUID (PK)
├── stream_id: UUID (FK → live_streams)
├── sender_id: UUID (FK → users)
├── gift_type: VARCHAR
├── amount: DECIMAL
└── created_at: TIMESTAMP
```

### Identity verification entities

```
kyc_submissions
├── id: UUID (PK)
├── user_id: UUID (FK → users)
├── status: ENUM (pending, document_uploaded, selfie_uploaded, reviewing, approved, rejected)
├── document_type: ENUM (national_id, passport, drivers_license)
├── vendor_reference: VARCHAR
├── reviewed_at: TIMESTAMP
├── rejection_reason: TEXT
└── created_at: TIMESTAMP

kyc_documents (encrypted storage)
├── id: UUID (PK)
├── submission_id: UUID (FK → kyc_submissions)
├── document_url: VARCHAR (encrypted reference)
├── document_side: ENUM (front, back, selfie)
└── created_at: TIMESTAMP
```

---

## 3. API summary

### Auth
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/auth/register` | Create account (email + password, 18+ DOB) |
| POST | `/api/v1/auth/login` | Email/password login |
| POST | `/api/v1/auth/logout` | Invalidate session |
| POST | `/api/v1/auth/verify-email` | Confirm email verification token |
| POST | `/api/v1/auth/forgot-password` | Request password reset |
| POST | `/api/v1/auth/reset-password` | Reset with token |
| POST | `/api/v1/auth/totp/enable` | Enable optional TOTP (E9) |

### Profiles
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/users/{id}/profile` | Get public profile |
| PUT | `/api/v1/users/me/profile` | Update own profile |
| POST | `/api/v1/users/{id}/follow` | Follow user |
| DELETE | `/api/v1/users/{id}/follow` | Unfollow user |
| GET | `/api/v1/users/{id}/followers` | List followers |
| GET | `/api/v1/users/{id}/following` | List following |

### Social
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/feed` | Assembled feed (paginated) |
| POST | `/api/v1/posts` | Create post |
| GET | `/api/v1/posts/{id}` | Get post detail |
| DELETE | `/api/v1/posts/{id}` | Delete own post |
| POST | `/api/v1/posts/{id}/like` | Like post |
| DELETE | `/api/v1/posts/{id}/like` | Unlike post |
| GET | `/api/v1/posts/{id}/comments` | List comments |
| POST | `/api/v1/posts/{id}/comments` | Add comment |
| GET | `/api/v1/stories` | Get active stories |
| POST | `/api/v1/stories` | Create story |

### Search
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/search?q=&type=` | Unified search |
| GET | `/api/v1/search/trending` | Trending tags |

### Notifications
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/notifications` | List notifications (paginated) |
| PUT | `/api/v1/notifications/{id}/read` | Mark read |
| PUT | `/api/v1/notifications/read-all` | Mark all read |

### Messaging
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/messages/threads` | List threads |
| POST | `/api/v1/messages/threads` | Create thread |
| GET | `/api/v1/messages/threads/{id}` | Get thread messages |
| POST | `/api/v1/messages/threads/{id}/messages` | Send message |

### Marketplace
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/market/listings` | List/search listings |
| POST | `/api/v1/market/listings` | Create listing |
| GET | `/api/v1/market/listings/{id}` | Get listing detail |
| GET | `/api/v1/market/categories` | List categories |

### Escrow
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/escrow/create` | Initiate escrow (triggers PSP) |
| POST | `/api/v1/escrow/{id}/confirm-delivery` | Buyer confirms |
| GET | `/api/v1/escrow/{id}/status` | Check status |
| POST | `/api/v1/escrow/webhook` | PSP webhook handler |

### Live
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/live/streams` | List active streams |
| POST | `/api/v1/live/streams` | Create stream |
| GET | `/api/v1/live/streams/{id}` | Get stream info |
| POST | `/api/v1/live/streams/{id}/gift` | Send gift |

### Identity
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/kyc/start` | Begin verification |
| POST | `/api/v1/kyc/document` | Upload document |
| POST | `/api/v1/kyc/selfie` | Upload selfie |
| GET | `/api/v1/kyc/status` | Check verification status |

### Media
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/media/upload-url` | Get pre-signed upload URL |
| POST | `/api/v1/media/confirm` | Confirm upload complete |

---

## 4. Frontend architecture

### Directory structure (proposed extension of Phase 1A)

```
apps/mobile/app/
├── _layout.tsx                 # Root layout (existing ✅)
├── index.tsx                   # Welcome screen (existing ✅)
├── login.tsx                   # Login screen (existing ✅)
├── register.tsx                # Register screen (existing ✅)
├── search.tsx                  # Global search (new)
├── create.tsx                  # Create post (new)
├── kyc/
│   └── index.tsx               # KYC wizard (new)
├── live/
│   ├── [id].tsx                # Live viewer (new)
│   └── create.tsx              # Go live (new)
├── messages/
│   ├── index.tsx               # Inbox (new)
│   └── [id].tsx                # Chat (new)
├── market/
│   ├── [id].tsx                # Listing detail (new)
│   └── checkout/[id].tsx       # Escrow checkout (new)
├── profile/
│   └── [id].tsx                # Other user profile (new)
├── (tabs)/
│   ├── _layout.tsx             # Tab layout (restructure ✅)
│   ├── home.tsx                # Feed (enhance ✅)
│   ├── live.tsx                # Live listing (new)
│   ├── market.tsx              # Marketplace (new)
│   ├── notifications.tsx       # Notifications (enhance ✅)
│   ├── profile.tsx             # Own profile (enhance ✅)
│   └── settings.tsx            # Settings (enhance ✅)
```

### State management

For MVP, React Context + hooks is sufficient. As complexity grows (messaging, live), consider:
- **React Query / TanStack Query** for server state (feed, listings, profiles)
- **Zustand** or Context for client state (auth, theme, navigation)
- **WebSocket context** for real-time features

### Shared packages extensions

| Package | Current | Add |
|---------|---------|-----|
| `@kin/design-system` | 7 components + tokens | Gradient components, StoryAvatar, FeedPost, MarketCard, ChatBubble, etc. |
| `@kin/shared` | Types, i18n, constants | API types, WebSocket message types, shared validators |
| `@kin/api-client` | Fetch wrapper | Typed API client per module, WebSocket client |

---

## 5. Realtime architecture

| Feature | Protocol | Channel pattern |
|---------|----------|----------------|
| Feed updates | WebSocket | `feed:{user_id}` |
| Notifications | WebSocket | `notifications:{user_id}` |
| DM messages | WebSocket | `thread:{thread_id}` |
| Typing indicators | WebSocket | `thread:{thread_id}:typing` |
| Online presence | WebSocket | `presence` |
| Live chat | WebSocket | `live:{stream_id}:chat` |
| Live reactions | WebSocket | `live:{stream_id}:reactions` |
| Live viewer count | WebSocket | `live:{stream_id}:viewers` |
| Escrow status | WebSocket | `escrow:{transaction_id}` |

Implementation: FastAPI WebSocket endpoints with Redis pub/sub for horizontal scaling.

---

## 6. Admin app integration

The existing `apps/admin` (Vite + React + TS) needs:

| Feature | Backend module | Priority |
|---------|---------------|----------|
| User management | admin, profiles | MVP |
| Content moderation queue | moderation | MVP |
| Report review | moderation | MVP |
| KYC review | identity | Post-MVP |
| Marketplace listing review | marketplace, moderation | Marketplace phase |
| Escrow dispute resolution | escrow | Marketplace phase |
| Live stream management | live | Live phase |
| Analytics dashboard | admin | Post-MVP |
| System settings | admin | MVP |

---

## 7. Infrastructure requirements (deferred)

These are needed but cannot be selected without founder approval (E4, E5):

| Requirement | Depends on |
|-------------|-----------|
| Cloud provider (AWS/GCP/Azure) | E4 |
| PostgreSQL hosting | E4, E5 |
| Redis hosting | E4 |
| Object storage (media) | E4 |
| CDN | E4 |
| Live streaming infrastructure (RTMP ingest, HLS delivery) | E4, vendor selection |
| Push notification service (FCM/APNs) | E4 |
| Email delivery service | E4 |
| Identity verification vendor | D4, E10 |
| Payment service provider | F1 |
| CSAM/media safety scanner | E10 |
