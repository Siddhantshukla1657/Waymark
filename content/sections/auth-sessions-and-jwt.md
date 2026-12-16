---
id: auth-sessions-and-jwt
title: Authentication, sessions, and JWTs
kind: learn
stage: core
baseHours: 8
prerequisites:
  - rest-api-design
  - sql-fundamentals
lastReviewed: "2026-12-16"
summary: Implement password hashing, cookie-based sessions, JWTs, and role-based authorization without common auth pitfalls.
whyItMatters: Broken authentication or missing authorization checks are among the fastest ways to compromise user data.
whatToLearn:
  - Authentication (who are you) vs authorization (what can you access)
  - Salted password hashing with Argon2id or bcrypt (never plain hashes)
  - Server-side sessions in HttpOnly cookies vs stateless signed JWTs + refresh rotation
  - Protecting routes with middleware and checking resource ownership on every query
howToLearn:
  - mode: read
    guidance: Read OWASP Authentication and Session Management cheat sheets.
  - mode: build
    guidance: Add signup, login, logout, and an ownership-checked /orders/:id endpoint to your API.
proofOfSkill: Build auth endpoints storing Argon2/bcrypt hashes, returning HttpOnly cookies or short-lived JWTs, and proving user A receives 403/404 when requesting user B's private record.
commonMistakes:
  - Checking authentication (is logged in) while forgetting authorization (owns this record)
  - Storing JWTs in localStorage where XSS scripts can steal them instead of HttpOnly cookies
  - Rolling custom cryptography or using unsalted SHA-256 for passwords
resources:
  - title: OWASP Authentication Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OWASP Session Management Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MDN — Using HTTP Cookies
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
    type: read
    free: true
    checkedOn: "2026-12"
---

Authentication verifies **who** a user is; authorization verifies **what** that user is allowed to touch. Many junior backends nail login and forget the second half, allowing any logged-in user to fetch `/api/invoices/42` simply by changing the ID in the URL.

Never store plaintext or plain SHA-256 passwords. Use a slow, salted memory-hard hash such as **Argon2id** or **bcrypt** so stolen database dumps resist brute-force cracking.

For web apps, **server-side sessions** backed by Redis or PostgreSQL and delivered via `HttpOnly`, `Secure`, `SameSite=Lax` cookies remain the simplest, safest choice because sessions can be revoked instantly. Stateless **JWTs** shine for short-lived service tokens, but remember a signed JWT is readable by anyone—never put secrets inside its payload, and keep expiry short.

```ts
// Always scope queries by the authenticated userId
const order = await db.orders.findFirst({
  where: { id: orderId, userId: req.user.id },
});
```

### Recap
- Hash passwords exclusively with Argon2id or bcrypt; never invent password crypto.
- Prefer `HttpOnly`, `Secure`, `SameSite` cookies over `localStorage` for browser auth tokens.
- Enforce resource ownership (`where: { id, userId }`) on every protected read, update, and delete.
