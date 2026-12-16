---
id: fullstack-readiness-checkpoint
title: Checkpoint — Full-stack architecture and readiness review
kind: checkpoint
stage: depth
baseHours: 4
prerequisites:
  - fullstack-capstone-project
  - ci-cd-basics
lastReviewed: "2026-12-16"
summary: Trace requests across browser, API, and database cleanly and audit your full-stack capstone for production polish.
whyItMatters: Full-stack interviews test how clearly you debug cross-layer issues—from CSS/hydration bugs down to SQL locks and CORS headers.
whatToLearn:
  - Tracing a bug end-to-end across Browser DevTools, HTTP response, API logs, and Postgres
  - Explaining full-stack tradeoffs (SSR vs SPA, cookies vs JWTs, SQL vs caches)
  - Auditing live project performance, accessibility, and setup documentation
howToLearn:
  - mode: drill
    guidance: Practice narrating a single user click from React handler -> HTTP request -> auth middleware -> SQL query -> UI re-render.
  - mode: build
    guidance: Run a full Lighthouse and keyboard-only audit on your live capstone and fix any warnings.
proofOfSkill: Pass a self-directed live walkthrough explaining every layer of your deployed full-stack app, with clean CI checks and >= 90 Lighthouse scores.
commonMistakes:
  - Knowing only frontend or only backend deeply while guessing across the boundary
  - Leaving broken demo credentials or cold-start errors unaddressed before sharing portfolio links
resources:
  - title: MDN — How the Web Works
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
    type: read
    free: true
    checkedOn: "2026-12"
  - title: web.dev — Web Vitals Overview
    url: https://web.dev/articles/vitals
    type: read
    free: true
    checkedOn: "2026-12"
---

Full-stack competence means owning the entire path of a user action without hand-waving at the boundary. When a form fails to save, you know how to open DevTools Network to inspect the status code and CORS headers, match the `X-Request-Id` in server logs, and verify the PostgreSQL constraint or transaction state.

Review your capstone project with fresh eyes: ensure a reviewer can explore a read-only demo or sign up in under 30 seconds, verify `>= 95` Lighthouse accessibility, and confirm your repository boots locally via Docker Compose or a concise three-step README.

Be ready to discuss why you picked your rendering strategy (static/SSR vs client-only), how session security works, and what breaks first as traffic scales.

```text
Click -> React state -> HTTP/CORS -> Zod validation -> Auth check -> SQL transaction -> UI update
```

### Recap
- Practice tracing any user action end-to-end from DOM event through HTTP and SQL back to screen update.
- Keep live demo flows frictionless with zero console warnings and verified mobile accessibility.
- Articulate cross-layer tradeoffs clearly: rendering mode, cookie vs token auth, and schema constraints.
