---
id: validation-and-error-handling
title: Input validation and error handling
kind: learn
stage: core
baseHours: 5
prerequisites:
  - rest-api-design
lastReviewed: "2026-12-16"
summary: Validate every request boundary with schemas like Zod and map internal failures to safe, actionable HTTP error responses.
whyItMatters: Unvalidated inputs cause crashes, subtle data corruption, and injection bugs; raw stack traces leak internals to attackers.
whatToLearn:
  - Schema validation at the boundary (body, params, query, environment variables)
  - Distinguishing expected client errors (400/422) from unexpected server bugs (500)
  - Centralized error-handling middleware and RFC 9457 problem details shape
  - Startup validation for required environment variables
howToLearn:
  - mode: read
    guidance: Read Zod documentation on safeParse and schema coercion for query strings.
  - mode: build
    guidance: Add a central error middleware and Zod request-validation wrapper to your practice API.
proofOfSkill: Reject malformed JSON bodies and out-of-range query params with 400 responses listing exact field errors, while logging full stack traces server-side for 500s without leaking them to clients.
commonMistakes:
  - Trusting TypeScript types at runtime without validating incoming JSON payloads
  - Returning raw database constraint errors or stack traces in HTTP 500 responses
  - Letting a server boot cleanly when required env vars like DATABASE_URL are missing
resources:
  - title: Zod Documentation
    url: https://zod.dev/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: RFC 9457 — Problem Details for HTTP APIs
    url: https://www.rfc-editor.org/rfc/rfc9457.html
    type: read
    free: true
    checkedOn: "2026-12"
---

TypeScript types disappear at runtime. Whatever arrives in an HTTP body, URL parameter, or environment variable is untrusted data until your code verifies its shape. Validating at the system boundary with a schema library like **Zod** turns scattered `if (!req.body.email)` checks into one declarative contract.

Separate errors into two buckets: **operational client errors** (bad input, missing record, duplicate email) and **unexpected programmer or infrastructure errors** (null dereference, database unreachable). Client errors return `400`, `404`, or `409` with a clean message telling the caller what to fix. Unexpected errors log full details internally and return a generic `500` to the client so internal table names and file paths never leak.

Also validate `process.env` at startup. Failing fast within 10 milliseconds of boot beats discovering a missing API key three hours later in production.

```ts
const CreateTaskSchema = z.object({
  title: z.string().min(1).max(120),
  dueHours: z.number().int().positive(),
});
```

### Recap
- Validate every external input (HTTP requests, query strings, env vars) at runtime using schemas.
- Return structured `4xx` messages for caller mistakes, and generic `500` responses for internal crashes.
- Fail immediately on startup if required configuration variables are missing or malformed.
