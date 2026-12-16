---
id: backend-rest-api-project
title: Project — Production-ready REST API
kind: project
stage: core
baseHours: 16
prerequisites:
  - auth-sessions-and-jwt
  - orm-and-migrations
  - api-integration-testing
  - web-security-owasp
  - docker-containers
lastReviewed: "2026-12-16"
summary: Build, test, containerize, and deploy a multi-user backend service combining PostgreSQL migrations, auth, validation, and observability.
whyItMatters: Real confidence comes from integrating every piece together under realistic constraints—not isolated tutorial snippets.
whatToLearn:
  - Combining auth, validation, migrations, logging, and health checks in one cohesive repo
  - Handling graceful shutdown (SIGTERM) so in-flight requests and DB pools close cleanly
  - Writing a clear README with architecture decisions and one-command local boot
  - Deploying to a free-tier PaaS or Linux VM with managed PostgreSQL
howToLearn:
  - mode: build
    guidance: Pick one concrete domain (expense tracker, link shortener with analytics, or team issue board) and implement all CRUD, auth, pagination, and integration tests.
  - mode: drill
    guidance: Simulate a clean clone on another folder and confirm docker compose up + migrations + tests pass end-to-end.
proofOfSkill: A public or local repository with passing unit and Postgres integration tests, Dockerfile + compose.yaml, structured logs, /readyz check, and clear API documentation.
commonMistakes:
  - Picking an overly huge app idea with 20 tables instead of 3–4 tables done thoroughly
  - Skipping tests and deployment until the very end
  - Leaving hardcoded localhost URLs or default secrets in compose or source code
resources:
  - title: The Twelve-Factor App Methodology
    url: https://12factor.net/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Node.js — Graceful Shutdown Practices
    url: https://nodejs.org/en/learn/command-line/how-to-exit-from-a-nodejs-program
    type: read
    free: true
    checkedOn: "2026-12"
---

This project pulls together everything from Foundations and Core into one portfolio-grade backend service. Keep the domain tight—3 or 4 tables such as a multi-user bookmark manager, expense splitter, or team task API—so you spend your energy on engineering quality rather than endless CRUD boilerplate.

Your service should include: schema-validated request boundaries, Argon2/bcrypt authentication with resource ownership checks, forward-only PostgreSQL migrations, cursor or offset pagination, structured JSON logs with request IDs, `/readyz` health verification, and an integration test suite hitting a real test Postgres database.

Wire up graceful shutdown on `SIGINT`/`SIGTERM` so the HTTP server stops accepting new requests, finishes active queries, and closes the database pool cleanly before exiting.

```ts
process.on("SIGTERM", async () => {
  await app.close();
  await pool.end();
  process.exit(0);
});
```

### Recap
- Keep scope narrow (3–4 tables) and execute auth, validation, migrations, tests, and logging thoroughly.
- Ensure a clean clone boots with one command (`docker compose up`) and passes integration tests.
- Handle `SIGTERM` gracefully so active requests finish and database connections close cleanly.
