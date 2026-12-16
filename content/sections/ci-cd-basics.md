---
id: ci-cd-basics
title: CI/CD pipelines and automated checks
kind: learn
stage: depth
baseHours: 5
prerequisites:
  - git-basics
  - testing-fundamentals
lastReviewed: "2026-12-16"
summary: Automate linting, type checking, tests, and Docker builds on every commit so broken code never ships silently.
whyItMatters: Manual pre-deploy checklists get skipped under deadline pressure; automated pipelines enforce quality every time.
whatToLearn:
  - "Continuous integration steps: install, lint, typecheck, unit + integration tests, build"
  - Running PostgreSQL service containers inside CI workflows
  - Continuous deployment flow, environment secrets, and migration safety
  - Keeping CI fast with dependency caching and clean fail-fast ordering
howToLearn:
  - mode: read
    guidance: Read GitHub Actions or GitLab CI docs on Node/Docker testing with service containers.
  - mode: build
    guidance: Write a complete local CI script or workflow YAML that boots a Postgres container, runs migrations, and runs your test suite.
proofOfSkill: Demonstrate a single automated pipeline script or workflow file that runs typecheck, tests against Postgres, and builds the production Docker image cleanly from scratch.
commonMistakes:
  - Running tests only locally where uncommitted files or cached env vars mask failures
  - Hardcoding secrets in workflow files instead of encrypted CI secrets
  - Letting CI suites grow so slow (>20 min) that developers stop paying attention to them
resources:
  - title: GitHub Actions Docs — Building and Testing Node.js
    url: https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-nodejs
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Martin Fowler — Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Continuous Integration (CI) means every change is verified automatically in a clean environment before it merges. A clean CI environment catches missing dependencies, unapplied migrations, and OS case-sensitivity bugs (`User.ts` vs `user.ts`) that pass on your laptop and crash in production.

Order pipeline checks from fastest to slowest so failures report in seconds: static checks (`lint`, `typecheck`), unit tests, integration tests against a fresh Postgres service container, and finally the Docker image build. Cache package downloads so runs stay under a few minutes.

Continuous Deployment (CD) builds on green CI by rolling the verified image out automatically, running database migrations cleanly, and verifying `/readyz` before shifting traffic.

```yaml
steps:
  - run: npm ci
  - run: npm run typecheck
  - run: npm test
  - run: docker build -t api:ci .
```

### Recap
- Run typecheck, unit tests, DB integration tests, and container builds in a clean environment on every change.
- Order fast static checks first so broken commits fail within seconds.
- Never store production secrets in pipeline definitions; inject them via encrypted runner secrets.
