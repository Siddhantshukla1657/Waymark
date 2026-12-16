---
id: frontend-web-app-project
title: Project — Accessible interactive web app
kind: project
stage: core
baseHours: 16
prerequisites:
  - forms-routing-and-data-fetching
  - tailwind-and-design-systems
  - web-accessibility-wcag
  - frontend-ui-testing
lastReviewed: "2026-12-16"
summary: Ship a responsive, keyboard-accessible, type-safe React/Next.js web app with persistent state, tests, and clean design tokens.
whyItMatters: Completing a non-trivial frontend from design tokens to Playwright verification proves you can ship production-quality UI independently.
whatToLearn:
  - Integrating custom Tailwind design tokens with light/dark mode and responsive layouts
  - Managing URL-backed detail panels, local persistence, and undoable actions
  - Achieving >= 95 Lighthouse performance and accessibility scores on mobile
  - Deploying a static or SSR web app with clean metadata and zero console errors
howToLearn:
  - mode: build
    guidance: Build a focused tool (personal reading tracker, budget planner, or recipe scaler) with URL state, forms, light/dark themes, and localStorage backup.
  - mode: drill
    guidance: Run Lighthouse on mobile throttling and fix every contrast, layout shift, and bundle issue.
proofOfSkill: A deployed, zero-console-error web app passing Playwright E2E + axe-core checks and scoring >= 95 in Lighthouse mobile accessibility and performance.
commonMistakes:
  - Copying a UI component template blindly without tuning typography, responsive mobile sheets, or keyboard focus
  - Neglecting loading, empty, and invalid-input states
resources:
  - title: Next.js Official Documentation
    url: https://nextjs.org/docs
    type: read
    free: true
    checkedOn: "2026-12"
  - title: web.dev — Lighthouse Overview
    url: https://developer.chrome.com/docs/lighthouse/overview
    type: read
    free: true
    checkedOn: "2026-12"
---

Skip generic to-do clones and build one crisp, genuinely useful tool—such as a personal expense tracker, Markdown snippet organizer, or study planner—with real edge cases handled thoughtfully.

Anchor your build in three quality standards: **responsive polish** (works smoothly from `320px` phones to wide desktops without overflow), **keyboard and screen-reader parity** (every flow completable without a mouse), and **honest state handling** (empty state, invalid form input, undoable destructive actions, and light/dark themes with zero initial flash).

Verify your finished build using Playwright E2E tests and a Chrome DevTools Lighthouse audit under mobile throttling before calling it complete.

```text
Ship checklist: Semantic HTML -> Tokenized CSS -> Keyboard pass -> Playwright + axe -> Lighthouse >= 95
```

### Recap
- Build one focused app thoroughly instead of five half-finished clones.
- Handle empty states, validation errors, undoable actions, and mobile sheets as first-class design requirements.
- Verify with automated Playwright/axe checks and mobile Lighthouse audits before shipping.
