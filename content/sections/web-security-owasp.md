---
id: web-security-owasp
title: Web security and OWASP essentials
kind: learn
stage: core
baseHours: 7
prerequisites:
  - http-and-the-web
lastReviewed: "2026-12-16"
summary: Defend APIs against broken access control, injection, CSRF, XSS, SSRF, and leaked secrets using OWASP Top 10 habits.
whyItMatters: Security bugs cannot be bolted on at the end of a project; understanding attack patterns changes how you write every handler.
whatToLearn:
  - Broken access control (IDOR) and enforcing server-side ownership
  - SQL injection, XSS escaping, and CSRF protection (SameSite + tokens)
  - Security headers (CSP, HSTS, X-Content-Type-Options) and strict CORS allowlists
  - Rate limiting login/sensitive endpoints and keeping secrets out of Git
howToLearn:
  - mode: read
    guidance: Read the OWASP Top 10 overview and PortSwigger Web Security Academy primers on access control and SQLi.
  - mode: drill
    guidance: Complete two interactive PortSwigger labs (access control and SQL injection) to see exploits firsthand.
proofOfSkill: Audit your API against an OWASP checklist, fixing CORS wildcard origins, adding rate limiting on /login, and verifying security headers in HTTP responses.
commonMistakes:
  - Setting Access-Control-Allow-Origin to * alongside credentials
  - Relying on frontend hidden fields or disabled buttons to enforce admin permissions
  - Committing .env files or API keys into Git history
resources:
  - title: OWASP Top 10 Web Application Security Risks
    url: https://owasp.org/www-project-top-ten/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: PortSwigger Web Security Academy
    url: https://portswigger.net/web-security
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: OWASP REST Security Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Most real-world breaches come from simple oversights rather than exotic cryptography breaks. **Broken Access Control** tops the OWASP list: an endpoint checks that you are logged in, then trusts a client-supplied `userId` or `orderId` without confirming ownership.

Always treat every byte from a browser or client as untrusted. Parameterized SQL stops injection; schema validation stops unexpected types; strict `Access-Control-Allow-Origin` allowlists stop arbitrary sites from reading authenticated browser responses; and rate limiting slows credential stuffing against `/login` and password resets.

Finally, protect your repository. Never commit `.env` files or API keys—even deleting a secret in a later commit leaves it permanently inside Git history, where automated scanners scrape public repos within seconds.

```ts
// Never echo raw Origin blindly; match an explicit allowlist
const allowed = new Set(["https://app.example.com"]);
```

### Recap
- Check authorization and record ownership on the server for every protected endpoint.
- Combine parameterized queries, input schemas, rate limiting, and explicit CORS allowlists.
- Keep secrets strictly in runtime environment variables, never committed to version control.
