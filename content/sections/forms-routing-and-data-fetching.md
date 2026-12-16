---
id: forms-routing-and-data-fetching
title: Forms, client routing, and data mutations
kind: learn
stage: core
baseHours: 8
prerequisites:
  - react-components-and-state
lastReviewed: "2026-12-16"
summary: Handle multi-field forms, inline validation, URL-driven state, and clean async mutation feedback in React applications.
whyItMatters: Users spend most of their time in web apps navigating views and submitting forms; broken URL state or confusing form errors ruin trust.
whatToLearn:
  - Controlled vs uncontrolled inputs, FormData, and schema validation on blur/submit
  - Linking inline field errors to inputs via aria-describedby and aria-invalid
  - Storing shareable UI state (active item, filters, tabs) in URL paths/search params
  - Handling pending submit states, disabling duplicate submits, and error recovery
howToLearn:
  - mode: read
    guidance: Read React docs on sharing state via URL and MDN guides on client-side validation.
  - mode: build
    guidance: Build a multi-field planner form validating on blur and submit with URL-synced filter state.
proofOfSkill: Implement a form with accessible inline error messages (aria-invalid + aria-describedby), double-submit protection, and URL-persisted active filters that survive page reload.
commonMistakes:
  - Keeping search filters only in local component state so refreshing or sharing the URL loses the view
  - Showing a single vague "Something went wrong" toast instead of inline field errors
  - Forgetting to disable or guard submit buttons while a mutation is in flight
resources:
  - title: React Docs — Managing State
    url: https://react.dev/learn/managing-state
    type: read
    free: true
    checkedOn: "2026-12"
  - title: web.dev — Learn Forms
    url: https://web.dev/learn/forms
    type: read
    free: true
    checkedOn: "2026-12"
---

Forms and URLs are the backbone of real applications. Whenever a user selects a tab, applies a filter, or opens an item detail panel, putting that selection in the URL path or search parameters makes browser Back/Forward buttons and shared links work naturally.

For forms, validate at two moments: when a user leaves a field (`onBlur`) so errors do not bark mid-word while typing, and on submit (`onSubmit`). Place each error message directly next to its input and connect them with `aria-describedby` and `aria-invalid="true"` so screen readers announce the exact mistake.

During async submission, show a clear pending state and ignore duplicate clicks while the request is running so slow connections never submit a form twice.

```tsx
<input
  id="hours"
  aria-invalid={Boolean(error)}
  aria-describedby={error ? "hours-err" : undefined}
/>
{error && <p id="hours-err">{error}</p>}
```

### Recap
- Keep navigation, active detail views, and sharable filters in the URL so refresh preserves state.
- Validate forms on blur and submit, wiring field errors via `aria-invalid` and `aria-describedby`.
- Guard async form submissions against duplicate clicks and always preserve user input on failure.
