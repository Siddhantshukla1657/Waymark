---
id: react-components-and-state
title: React components, props, and state
kind: learn
stage: core
baseHours: 16
prerequisites:
  - async-js-and-fetch
  - typescript-for-frontend
lastReviewed: "2026-12-16"
summary: Build declarative UIs with React components, unidirectional data flow, state lifting, and disciplined useEffect usage.
whyItMatters: React powers a huge share of modern web apps; knowing when NOT to use effects or extra state keeps components fast and bug-free.
whatToLearn:
  - JSX, pure rendering, stable `key` props on lists, and composition via children
  - useState, functional state updates, and deriving values during render instead of duplicating state
  - Lifting state up to the lowest common ancestor and controlled inputs
  - When you genuinely need useEffect (external sync) vs when you do not
howToLearn:
  - mode: read
    guidance: Read the official React docs (Describing the UI, Adding Interactivity, Managing State, and "You Might Not Need an Effect").
  - mode: build
    guidance: Build an interactive filterable, multi-tab checklist app with undo support and derived counts.
proofOfSkill: Build a React interface where filtered counts, totals, and validation messages are derived purely in render with zero redundant sync effects.
commonMistakes:
  - Using array index as React `key` on lists that can reorder, filter, or delete items
  - Mirroring props into useState and syncing them manually with useEffect
  - Calling fetch inside useEffect without cleanup/ignore flags for race conditions
resources:
  - title: React Official Docs — Learn React
    url: https://react.dev/learn
    type: read
    free: true
    checkedOn: "2026-12"
  - title: React Docs — You Might Not Need an Effect
    url: https://react.dev/learn/you-might-not-need-an-effect
    type: read
    free: true
    checkedOn: "2026-12"
---

React views UI as a pure function of state: given the same props and state, a component should render the exact same markup. Keep the minimal source of truth in `useState`, and compute everything derivable—filtered lists, totals, validation messages—directly during render.

One rule prevents half of all React bugs: **never store derived data in a second `useState` and sync it with `useEffect`**. If `items` and `query` are in state, `filteredItems` is just a `const` computed during render. Reserve `useEffect` strictly for synchronizing with external systems outside React: browser `localStorage`, `window` keyboard listeners, or subscriptions.

Always give list items a stable, unique ID as `key` (never the array index when items reorder or delete) so React preserves focus and input state accurately.

```tsx
const visible = useMemo(
  () => items.filter((item) => item.title.toLowerCase().includes(query)),
  [items, query]
);
```

### Recap
- Keep minimal state and derive counts, filters, and flags directly during render.
- Reserve `useEffect` for external browser/subscription sync, with proper cleanup functions.
- Always assign stable domain IDs as `key` on dynamic lists—never array indices.
