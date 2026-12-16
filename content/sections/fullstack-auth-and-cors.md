---
id: fullstack-auth-and-cors
title: Full-stack auth, cookies, and CORS integration
kind: learn
stage: core
baseHours: 6
prerequisites:
  - auth-sessions-and-jwt
  - forms-routing-and-data-fetching
lastReviewed: "2026-12-16"
summary: Connect a browser frontend and backend API cleanly across origins using cookies, CSRF protection, and strict CORS headers.
whyItMatters: Full-stack login flows break most often at the seam between browser cookie policies, CORS preflight requests, and SSR hydration.
whatToLearn:
  - Same-origin vs cross-origin requests and CORS preflight (OPTIONS)
  - Sending HttpOnly cookies across subdomains with credentials include
  - CSRF defenses (SameSite=Lax/Strict, custom headers, origin checks)
  - Handling 401 session expiry cleanly in client routing and fetch wrappers
howToLearn:
  - mode: read
    guidance: Read MDN's Cross-Origin Resource Sharing (CORS) guide and OWASP CSRF prevention sheet.
  - mode: build
    guidance: Connect a React/Next.js frontend on port 3000 to an API on port 4000 using session cookies and verified CSRF protection.
proofOfSkill: Demonstrate login, protected data fetch, and automatic redirect on 401 expiry between separate frontend and API origins using HttpOnly cookies.
commonMistakes:
  - Enabling Access-Control-Allow-Origin * alongside credentials true (browsers reject this)
  - Forgetting credentials include in browser fetch calls when using cookie sessions
  - Leaving CSRF unprotected on state-changing POST/DELETE endpoints
resources:
  - title: MDN — Cross-Origin Resource Sharing (CORS)
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OWASP Cross-Site Request Forgery Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
    type: read
    free: true
    checkedOn: "2026-12"
---

When your frontend runs on `app.example.com` and your API runs on `api.example.com`, browsers enforce **CORS** before letting JavaScript read responses. Any custom header like `Authorization` or JSON `Content-Type` triggers a preflight `OPTIONS` request asking the backend which origins and methods are allowed.

If you deliver auth sessions via `HttpOnly` cookies, three settings must agree: the backend must return an explicit `Access-Control-Allow-Origin` matching your frontend origin (never `*`) plus `Access-Control-Allow-Credentials: true`, and your browser `fetch()` must pass `credentials: 'include'`.

Pair cookies with `SameSite=Lax` and verify `Origin`/`Referer` or CSRF tokens on mutating endpoints so third-party websites cannot submit forms silently on a logged-in user's behalf.

```ts
await fetch("https://api.example.com/me", {
  credentials: "include",
});
```

### Recap
- Never use wildcard `*` with `Access-Control-Allow-Credentials: true`; allowlist exact frontend origins.
- Pass `credentials: "include"` on browser `fetch()` calls when authenticating with `HttpOnly` cookies.
- Protect cookie-authenticated mutations with `SameSite` flags and origin or CSRF token checks.
