# KIN — Privacy requirements (Phase 0)

**Status:** Product/engineering requirements aligned to founder decisions (2026-12-25 Africa/Tunis). **Not legal advice.** Counsel review required before public beta (**[D] G1–G2**).  
**Related:** [risks-and-compliance.md](./risks-and-compliance.md), [identity-strategy.md](./identity-strategy.md)

---

## 1. Non-negotiable product rules

1. Privacy-first design and monetization  
2. Ads = **placements** + privacy-conscious targeting — never sell private data (**[D] C2**)  
3. Never sell DMs, identity documents, or biometrics  
4. No government ID numbers or biometrics on public profiles (**[D] D3**)  
5. Honest trust/fraud language (**[D] D1–D2**)

---

## 2. Data minimization

| Collect for MVP | Do not collect for MVP |
|-----------------|------------------------|
| Email, password hash, profile basics, posts/media, follows, reports, sessions | Gov ID images, biometrics, precise stalking-grade location (unless later justified), SMS phone by default |

Purpose limitation: each field needs a stated purpose in Privacy Policy drafts.

---

## 3. User controls (MVP requirements)

- Profile visibility settings reachable from settings/profile  
- Block and report  
- Session list + revoke  
- Optional TOTP enable/disable  
- Path to request account deletion (full automation may be stubbed; process must exist)  
- Language preference (AR/FR/EN)

---

## 4. Ads & analytics (when enabled)

- Label sponsored placements  
- Targeting limited to contextual / declared interests / coarse geo — privacy review before launch  
- No resale of private profiles or DM-derived targeting  
- Analytics warehouse (later) requires privacy review before shipping identifiable logs off-box

---

## 5. Messaging (later)

- Message content never sold  
- E2E deferred (**[D] E8**) — until then: TLS + at-rest encryption; document future E2E requirements  
- Retention policy for DMs TBD with counsel

---

## 6. Identity vault (after D4)

- Separate storage and ACL  
- Access logged; least privilege  
- Retention minimized  
- Never copied into public profile schema

---

## 7. Processors & residency

- Cloud provider deferred (**[D] E4**)  
- Data residency deferred after Tunisian legal + market assessment (**[D] E5**)  
- Maintain a processors list before beta (email, hosting, future PSP, media-safety)

---

## 8. Age

- **18+** initial launch (**[D] A3**)  
- Minors only after legal/safety review — no under-18 product path in MVP

---

## 9. Policy artifacts before beta **[D G2]**

Counsel-reviewed:

- Privacy Policy  
- Terms of Service  
- Community Guidelines  

In-app links required for beta.
