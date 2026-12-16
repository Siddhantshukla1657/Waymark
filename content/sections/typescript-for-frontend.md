---
id: typescript-for-frontend
title: TypeScript for UI and component contracts
kind: learn
stage: core
baseHours: 8
prerequisites:
  - javascript-core-and-dom
lastReviewed: "2026-12-16"
summary: Use TypeScript interfaces, discriminated unions, generics, and strict narrowing to make invalid UI states unrepresentable.
whyItMatters: Explicit component props and union states catch missing edge cases in your editor before a browser ever loads the page.
whatToLearn:
  - Strict compiler mode, type inference, interfaces vs union types
  - Discriminated unions for UI state machines (loading | error | ready)
  - Typing event handlers, props, and generic helper functions
  - Avoiding `any` by using `unknown` and runtime validation at API boundaries
howToLearn:
  - mode: read
    guidance: Read the TypeScript Handbook Everyday Types and Narrowing chapters.
  - mode: build
    guidance: Convert an existing vanilla JS or React mini-project to strict TypeScript with zero `any` types.
proofOfSkill: "Model a fetch/form workflow with a discriminated union type and verify tsc --noEmit passes with strict: true and zero type assertions."
commonMistakes:
  - Silencing errors with `as any` or `@ts-ignore` instead of fixing the underlying mismatch
  - Modeling async state with three separate booleans (`isLoading`, `isError`, `hasData`) instead of one discriminated union
  - Assuming TypeScript validates JSON payloads returned from external APIs at runtime
resources:
  - title: TypeScript Handbook — Everyday Types
    url: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: TypeScript Handbook — Narrowing
    url: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
    type: read
    free: true
    checkedOn: "2026-12"
---

TypeScript shines brightest in frontend codebases when you use it to model **valid states**. Instead of juggling separate flags like `isLoading: boolean` and `error: string | null`—which allow impossible states like loading and errored at the same time—model states as a **discriminated union**.

When you switch on `state.status`, TypeScript narrows the remaining branches automatically and verifies every case is handled. Keep `"strict": true` enabled in `tsconfig.json`, and reach for `unknown` rather than `any` whenever external JSON arrives so the compiler reminds you to check shapes before reading fields.

Let TypeScript infer local variables wherever obvious, and write explicit types primarily on function parameters, return types, and component props.

```ts
type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: T };
```

### Recap
- Enable `"strict": true` and replace `any` with `unknown` + narrowing at external boundaries.
- Model multi-stage UI flows with discriminated unions instead of conflicting boolean flags.
- Type component props and shared contracts explicitly; let local variables infer.
