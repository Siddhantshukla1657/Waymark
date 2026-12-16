---
id: frontend-ui-testing
title: Practice — Component and end-to-end UI tests
kind: practice
stage: core
baseHours: 6
prerequisites:
  - react-components-and-state
  - testing-fundamentals
lastReviewed: "2026-12-16"
summary: Write resilient component and browser end-to-end tests querying by accessible roles and user behaviour rather than CSS classes.
whyItMatters: Testing implementation internals breaks on every refactor; role-based E2E tests verify real browser rendering and accessibility together.
practice:
  exercise: Write 5 Playwright end-to-end tests (plus axe-core accessibility scans) covering navigation, form validation errors, completion toggling, reload persistence, and mobile viewport layout.
  frequency: Two 90-minute sessions on your frontend application.
  whatGoodLooksLike: Tests locate controls via getByRole and getByLabel, pass reliably in headless Chromium at both 375px and 1280px, and fail only when real user flows break.
howToLearn:
  - mode: read
    guidance: Read Playwright locators and Testing Library guiding principles.
  - mode: drill
    guidance: "Replace any fragile CSS/test-id selectors with getByRole('button', { name: '...' }) and getByLabel()."
proofOfSkill: A passing Playwright suite testing 3 core user flows across desktop and mobile viewports with an integrated @axe-core/playwright check.
commonMistakes:
  - Querying elements by brittle Tailwind class names or deep DOM paths
  - Adding fixed sleep(1000) waits instead of Playwright auto-retrying web-first assertions
resources:
  - title: Playwright Docs — Writing Tests and Locators
    url: https://playwright.dev/docs/locators
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Testing Library — Guiding Principles
    url: https://testing-library.com/docs/guiding-principles/
    type: read
    free: true
    checkedOn: "2026-12"
---

The more your tests resemble how a person actually uses your site, the more confidence they buy. Querying by `getByRole('button', { name: 'Mark as completed' })` or `getByLabel('Hours per week')` tests two things at once: that the flow works and that your controls have real accessible names.

Never sprinkle `waitForTimeout(500)` sleeps into browser tests—they make suites slow and flaky under load. Use Playwright's built-in retrying assertions like `await expect(locator).toBeVisible()` which resolve immediately once the DOM updates.

Test at both mobile (`375×812`) and desktop (`1280×800`) viewports, and pair each key page test with an automated `axe-core` accessibility scan so regressions never sneak in quietly.

```ts
await page.getByRole("button", { name: "Mark as completed" }).click();
await expect(page.getByRole("status")).toContainText("Marked as completed");
```

### Recap
- Locate UI elements by accessible role and label (`getByRole`, `getByLabel`), never CSS utility classes.
- Rely on auto-retrying assertions (`expect(...).toBeVisible()`) instead of arbitrary `sleep` delays.
- Run E2E suites at both mobile and desktop widths alongside `axe-core` accessibility checks.
