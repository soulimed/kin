# KIN — Founder Review: Privacy Decisions M8, M25, M26

**You need to answer three questions.** Each has a recommended answer. Mark your choice and these decisions will be recorded on the founder approval register.

---

## Question 1 (M8): Which privacy model?

**Choose one:**

| | Option | What it means |
|---|--------|--------------|
| ☐ | **A — Public-only MVP** | All profiles and posts visible to any logged-in member. Follow = subscribe to feed. No private profiles. No follow requests. Simplest to build. |
| ☐ | **B — Public + Private** ⭐ RECOMMENDED | Users choose public or private profile. Private = only accepted followers see your posts and follower lists. Follow requests for private accounts. Matches Instagram model. Strongest privacy story. |
| ☐ | **C — Public profiles + per-post audience** | All profiles public. Each post has an audience picker (everyone / followers only). No follow requests. Middle complexity. |
| ☐ | **Other** | Describe: _________________ |

**Why B is recommended:** KIN's core positioning is privacy-first. In Tunisia's social context, private accounts are a baseline expectation, especially for women. Launching without private profiles weakens the privacy-first claim. The follow-request mechanism is a one-time engineering cost that is cheaper to build now than to retrofit later.

**If B feels too complex for the first closed alpha:** You can approve "A for closed alpha, B before invite beta" — this gets the alpha out fast and adds privacy controls before a wider audience sees it.

---

## Question 2 (M25): Confirm the behavior matrix

**If you chose Option B above, confirm these behaviors:**

| Behavior | Public account | Private account |
|----------|---------------|----------------|
| Who sees my profile? | Any logged-in member (except blocked) | Limited view for non-followers; full view for accepted followers |
| Who sees my posts? | Any logged-in member (except blocked) | Accepted followers only |
| Who sees my followers/following? | My accepted followers and me | My accepted followers and me |
| How does follow work? | Instant — no approval | Request → I accept or deny |
| What does unfollow do? | Removes them from my feed; they keep seeing my posts | Removes their access to my posts |
| What does block do? | We become invisible to each other; both follows severed | Same + any pending request cancelled |

**Confirm:** ☐ Yes, these behaviors are correct ☐ No — changes: _________________

---

## Question 3 (M26): How do profile privacy and post visibility relate?

**Choose one:**

| | Option | What it means |
|---|--------|--------------|
| ☐ | **Tight coupling** ⭐ RECOMMENDED | Private account = all posts are followers-only. Public account = all posts are public. No per-post audience picker. Simplest model. How Instagram works. |
| ☐ | **Loose coupling** | Account privacy and post privacy are separate settings. Users pick audience per post. More complex. Confusing edge cases. |
| ☐ | **One-way coupling** | Private account = all posts locked to followers (cannot override). Public account = posts default to public but can be set to followers-only. |

**Why tight coupling is recommended:** It's the simplest mental model — "my account is private, so everything I post is private." No mixed states, no accidental public posts from a private account. Per-post audience control can be added later if users ask for it.

---

## Sub-question (if Option B chosen): New account default

| | Default | Rationale |
|---|---------|-----------|
| ☐ | **Private by default** ⭐ RECOMMENDED | Privacy-first. Users who want public can opt in. Protects users who don't explore settings. |
| ☐ | **Public by default** | Growth-first. More content discoverable. Users who want privacy must opt in. |

---

## Sub-question (if Option B chosen): Private accounts and marketplace

| | Option | Rationale |
|---|--------|-----------|
| ☐ | **Listings are public even from private accounts** ⭐ RECOMMENDED | Commerce needs discoverability. Seller's social profile stays limited to non-followers. |
| ☐ | **Private accounts cannot list** | Simpler but forces sellers to go public. |

---

## What happens after your answers

1. Answers are recorded on `founder-approval-list.md` with decision IDs M8, M25, M26.
2. The behavior matrix and authorization rules become the specification for Phase 1B implementation.
3. Database schema, API authorization middleware, and frontend privacy controls can be designed.
4. No implementation begins until you also authorize Phase 1B (separate from these decisions).

**These decisions do not authorize Phase 1B implementation.** They only unblock the design that Phase 1B needs.
