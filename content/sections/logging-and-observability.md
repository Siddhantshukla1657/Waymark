---
id: logging-and-observability
title: Structured logging and health checks
kind: learn
stage: core
baseHours: 5
prerequisites:
  - rest-api-design
lastReviewed: "2026-12-16"
summary: Emit structured JSON logs with request correlation IDs and expose honest health and readiness endpoints.
whyItMatters: You cannot fix production bugs you cannot see; plain console.log lines without request IDs become unreadable under concurrent traffic.
whatToLearn:
  - Structured JSON logs (Pino/Winston) and log levels (debug, info, warn, error)
  - Correlation / request IDs across every log line in a single request
  - Redacting passwords, tokens, and PII from logs automatically
  - /healthz (liveness) vs /readyz (database connectivity readiness) endpoints
howToLearn:
  - mode: read
    guidance: Read Pino logger docs and 12-Factor App guidance on treating logs as event streams.
  - mode: build
    guidance: Add request-ID middleware, structured JSON logging, and a /readyz endpoint checking Postgres SELECT 1.
proofOfSkill: Send two concurrent API requests and show structured JSON logs carrying distinct requestId values, latency in milliseconds, status codes, and zero logged passwords.
commonMistakes:
  - Logging full request bodies including passwords, JWTs, or credit card fields
  - Returning 200 OK from /readyz without actually verifying database connectivity
  - Writing logs to local text files instead of stdout on containerized hosts
resources:
  - title: The Twelve-Factor App — Logs
    url: https://12factor.net/logs
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Pino Logger Documentation
    url: https://getpino.io/#/docs/api
    type: read
    free: true
    checkedOn: "2026-12"
---

When ten users hit your API at once, plain `console.log("Fetching user")` lines interleave into useless noise. **Structured logging** emits one JSON line per event with consistent fields (`timestamp`, `level`, `requestId`, `method`, `path`, `statusCode`, `durationMs`), making logs searchable and filterable in seconds.

Attach a unique `requestId` (either from an incoming `X-Request-Id` header or generated with `crypto.randomUUID()`) to every request and include it on every log line during that request. When an error occurs, filtering by that single `requestId` reconstructs the full story.

Finally, separate `/healthz` (is the process alive?) from `/readyz` (can it reach PostgreSQL and Redis?). Load balancers use `/readyz` to avoid sending traffic to an instance whose database connection hasn't come up yet.

```json
{"level":"info","requestId":"9f3c","method":"GET","path":"/api/orders","status":200,"ms":14}
```

### Recap
- Emit single-line JSON logs to `stdout` with consistent `requestId`, `status`, and `durationMs` fields.
- Configure redaction rules so Authorization headers, passwords, and tokens never enter logs.
- Implement `/readyz` to verify real dependency health (`SELECT 1`) before accepting traffic.
