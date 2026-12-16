---
id: fullstack-capstone-project
title: Project — End-to-end full-stack product
kind: project
stage: depth
baseHours: 24
prerequisites:
  - fullstack-deployment-and-envs
  - web-accessibility-wcag
  - testing-fundamentals
lastReviewed: "2026-12-16"
summary: Design, build, test, and deploy one complete full-stack web product combining accessible React UI, Postgres API, auth, and CI.
whyItMatters: One cohesive, deployed product with tests across both layers beats ten half-finished tutorials in every engineering interview.
whatToLearn:
  - Designing a shared TypeScript/Zod contract between frontend forms and backend endpoints
  - Implementing end-to-end auth, optimistic/error-safe mutations, and relational data persistence
  - Writing backend integration tests plus at least 3 Playwright end-to-end tests
  - Shipping live over HTTPS with clean README, seed script, and zero console errors
howToLearn:
  - mode: build
    guidance: Choose one realistic multi-user domain (study group tracker, invoice manager, or clinic appointment tool) and ship a clean MVP in 3 vertical slices.
  - mode: drill
    guidance: Test the live deployment from a fresh mobile browser and run Playwright end-to-end checks against it.
proofOfSkill: A live deployed full-stack web application with PostgreSQL persistence, authenticated CRUD flows, passing API + Playwright tests, and mobile responsiveness.
commonMistakes:
  - Building all backend endpoints for two weeks before rendering a single UI screen (build thin vertical slices instead)
  - Skipping error states and loading indicators on network mutations
resources:
  - title: Next.js Official Documentation
    url: https://nextjs.org/docs
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Playwright Docs — Running End-to-End Tests
    url: https://playwright.dev/docs/running-tests
    type: read
    free: true
    checkedOn: "2026-12"
---

Build your capstone in **vertical slices** rather than horizontal layers. Instead of spending two weeks finishing every database table and API route before touching the UI, ship slice 1—user login plus one real list/create flow—from Postgres through the API to the browser on day two.

Share Zod validation schemas between frontend form validation and backend request validation so both sides enforce identical field rules without drifting apart. Handle network failures honestly in the UI: show inline errors, preserve typed form inputs, and prevent duplicate submits.

Before marking the project done, run your backend tests against PostgreSQL, run a Playwright flow covering signup -> create -> reload -> delete, and test the live deployed URL on your phone.

```text
Slice 1: Auth + 1 entity end-to-end -> Slice 2: Core workflow -> Slice 3: Tests, deploy, polish
```

### Recap
- Deliver in vertical slices (DB -> API -> UI) so you always have a working integrated product.
- Reuse shared Zod contracts across form validation and API request boundaries.
- Verify with both Postgres integration tests and Playwright browser E2E checks on the deployed app.
