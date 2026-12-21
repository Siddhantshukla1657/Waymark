---
id: fde-reliable-integrations-and-enterprise-auth
title: Reliable enterprise integrations and auth
kind: learn
stage: core
baseHours: 10
prerequisites:
  - http-and-the-web
  - rest-api-design
  - auth-sessions-and-jwt
lastReviewed: "2026-12-21"
summary: Connect AI applications reliably to third-party enterprise APIs using retries, idempotency, webhooks, OAuth 2.0/OIDC, SSO, and MCP.
whyItMatters: Customer value lives inside Salesforce, Jira, Slack, ERPs, and legacy APIs that rate-limit, drop packets, and enforce strict enterprise identity.
whatToLearn:
  - Retries with exponential backoff, jitter, timeouts, and circuit breaking for flaky APIs
  - Idempotency keys, pagination cursors, rate limiting, and webhook signature verification
  - "Enterprise identity flows: OAuth 2.0, OpenID Connect (OIDC), SAML SSO, and SCIM provisioning"
  - Connecting tools safely through standardized interfaces like the Model Context Protocol (MCP)
howToLearn:
  - mode: read
    guidance: Review OAuth 2.0 RFC guides, Stripe's idempotency and webhook docs, and the official MCP specification.
  - mode: build
    guidance: Build a Python API client wrapper that handles pagination, 429 backoff with jitter, idempotent writes, and structured error logging.
proofOfSkill: Deliver a tested integration client against a mock flaky API that survives random 429/503 errors, deduplicates retried writes, and logs per-request latency.
commonMistakes:
  - Retrying non-idempotent POST requests without an idempotency key and creating duplicate records
  - Hammering rate-limited APIs with fixed tight retry loops instead of exponential backoff plus jitter
  - Confusing authentication (OIDC/SAML) with user-level authorization inside downstream enterprise tools
resources:
  - title: Model Context Protocol (MCP) Official Documentation
    url: https://modelcontextprotocol.io/docs/getting-started/intro
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OAuth 2.0 Simplified Reference
    url: https://www.oauth.com/
    type: read
    free: true
    checkedOn: "2026-12"
---

Enterprise integrations fail in predictable ways: flaky networks, `429 Too Many Requests` quotas, silent pagination cutoffs, and expired tokens. Treat every external system as unreliable by default.

Design outbound connectors around three invariants: **strict timeouts** so hung sockets never stall workers, **exponential backoff with jitter** to prevent retry storms, and **idempotency keys** so retrying a timed-out write never duplicates invoices or tickets.

On the identity side, separate **SSO authentication** (SAML or OIDC proving who a user is), **directory sync** (SCIM keeping group memberships current), and **OAuth 2.0 delegated access** (scoped tokens for acting inside CRMs, wikis, and ticketing tools). When exposing enterprise systems to LLM agents, protocols like **MCP** standardize tool discovery and permission boundaries.

```python
delay = min(max_delay, base * (2 ** attempt)) * random.uniform(0.5, 1.0)
await asyncio.sleep(delay)
```

### Recap
- Always pair retries with timeouts, exponential backoff plus jitter, and idempotency keys on writes.
- Verify webhook signatures and handle duplicate or out-of-order event deliveries gracefully.
- Understand how OIDC, SAML SSO, SCIM, and OAuth 2.0 fit together before deploying into enterprise tenants.