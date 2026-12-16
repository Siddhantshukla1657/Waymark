---
id: testing-fundamentals
title: Automated testing fundamentals
kind: learn
stage: core
baseHours: 8
prerequisites:
  - git-basics
lastReviewed: "2026-12-16"
summary: Write fast, deterministic unit tests for pure business logic using Vitest or pytest, covering boundaries and edge cases.
whyItMatters: Automated tests catch regressions before users do and let you refactor complex logic without fear.
whatToLearn:
  - Unit tests vs integration tests vs end-to-end tests (testing trophy mindset)
  - Arrange-Act-Assert structure and clear test naming
  - Testing edge cases (empty lists, invalid inputs, boundary values, dates)
  - Keeping business logic pure so it tests without mocks or databases
howToLearn:
  - mode: read
    guidance: Read the Vitest getting started guide and Martin Fowler's practical test pyramid overview.
  - mode: build
    guidance: Extract a pure pricing/discount or scheduling module and write 10 unit tests covering edge cases.
proofOfSkill: Achieve full unit-test coverage of a pure business module (discounts, time estimates, or validation rules) with zero mocked network calls.
commonMistakes:
  - Mocking every dependency so tests pass even when the real integration is broken
  - Writing tests tightly coupled to private internal helper names instead of observable outputs
  - Skipping failure-path and boundary tests and only testing the happy path
resources:
  - title: Vitest Official Guide
    url: https://vitest.dev/guide/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Martin Fowler — The Practical Test Pyramid
    url: https://martinfowler.com/articles/practical-test-pyramid.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Tests exist to buy confidence quickly. The cheapest way to make code easy to test is architectural: push calculations, state transitions, and validation rules into **pure functions** that take plain inputs and return plain outputs without touching clocks, networks, or databases.

Structure each test cleanly with **Arrange, Act, Assert**: set up the inputs, call one behaviour, and assert the observable result. Test the dull boundary cases where real bugs hide—empty arrays, `0`, negative numbers, duplicate entries, and invalid dates.

Reserve mocks for genuine external side effects like payment gateways or email providers. When you mock your own database layer in a unit test, you end up testing your mock setup instead of your application.

```ts
it("applies zero discount when cart is empty", () => {
  expect(calculateTotal([], "SAVE20")).toBe(0);
});
```

### Recap
- Keep core business rules in pure functions so unit tests run in milliseconds with no mocks.
- Follow Arrange-Act-Assert and test boundaries, empties, and failure paths—not just happy paths.
- Avoid excessive mocking; test real behaviour against real dependencies at the integration layer.
