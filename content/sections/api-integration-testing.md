---
id: api-integration-testing
title: Practice — API and database integration tests
kind: practice
stage: core
baseHours: 6
prerequisites:
  - rest-api-design
  - testing-fundamentals
  - orm-and-migrations
lastReviewed: "2026-12-16"
summary: Test real HTTP routes end-to-end against a disposable PostgreSQL database to verify auth, status codes, and constraints.
whyItMatters: Most backend bugs happen at the seams between HTTP parsing, auth middleware, and SQL queries—places unit tests never touch.
practice:
  exercise: Spin up a clean test PostgreSQL instance (Docker or local test DB), run migrations before the suite, truncate tables between tests, and write 8 HTTP integration tests covering auth, validation, and ownership rules.
  frequency: Two focused 90-minute sessions on your active API project.
  whatGoodLooksLike: Running npm test creates a fresh test database, exercises full HTTP requests through your router and Postgres, and cleans up reliably in under 10 seconds.
howToLearn:
  - mode: build
    guidance: Wire Vitest with Supertest or Fastify inject() against a dedicated test database.
  - mode: drill
    guidance: Write tests specifically trying to bypass auth, send invalid payloads, and trigger unique-constraint 409 conflicts.
proofOfSkill: A passing integration test suite proving signup, duplicate-email 409 handling, protected-route 401 rejection, and cross-user 403/404 isolation against real Postgres.
commonMistakes:
  - Running tests against your development or production database instead of an isolated test DB
  - Letting test ordering leak state so test B fails when run alone
resources:
  - title: Fastify Docs — Testing with inject()
    url: https://fastify.dev/docs/latest/Guides/Testing/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: PostgreSQL Docs — TRUNCATE
    url: https://www.postgresql.org/docs/current/sql-truncate.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Integration tests verify that your HTTP router, schema validation, auth middleware, and PostgreSQL schema actually agree with one another. Mocking the database misses constraint violations, broken SQL joins, and serialization mismatches like dates turning into strings.

Run migrations automatically when your test suite starts, and reset table rows between tests with `TRUNCATE ... RESTART IDENTITY CASCADE` (or wrap each test in a rolled-back transaction) so tests stay independent regardless of execution order.

Focus integration tests on real contracts: status codes, JSON payload shape, database persistence across requests, and permission boundaries—especially proving that unauthenticated or unauthorized callers are rejected.

```ts
const res = await app.inject({
  method: "POST",
  url: "/api/tasks",
  payload: { title: "" },
});
expect(res.statusCode).toBe(400);
```

### Recap
- Test HTTP routes against a real, isolated test PostgreSQL database—never mock away SQL.
- Truncate tables or roll back transactions between tests so every test runs independently.
- Prioritize auth rejections (`401`/`403`), validation errors (`400`), and constraint conflicts (`409`).
