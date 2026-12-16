---
id: state-architecture-and-caching
title: Client state architecture and caching
kind: learn
stage: depth
baseHours: 6
prerequisites:
  - forms-routing-and-data-fetching
lastReviewed: "2026-12-16"
summary: Separate server/async cache state from local UI state and choose cleanly between Context, reducers, and stores.
whyItMatters: Putting everything in one giant global store causes unnecessary re-renders and stale-data headaches as apps grow.
whatToLearn:
  - "Four categories of state: URL state, server/async cache, local UI state, and persistent client state"
  - useReducer for complex multi-action state transitions
  - Avoiding Context re-render storms by splitting read/write or scoping providers
  - Optimistic UI updates with clean rollback on failure
howToLearn:
  - mode: read
    guidance: Read React docs on Scaling Up with Reducer and Context.
  - mode: build
    guidance: Refactor a multi-step builder or undoable list to a typed pure reducer tested outside React.
proofOfSkill: Extract a complex multi-action UI workflow into a pure reducer with Vitest tests covering undo, reset, and invalid transitions.
commonMistakes:
  - Installing Redux or heavy state libraries before using URL params, props, and React Context cleanly
  - Caching API responses manually in plain Context without deduplication, loading, or invalidation handling
resources:
  - title: React Docs — Extracting State Logic into a Reducer
    url: https://react.dev/learn/extracting-state-logic-into-a-reducer
    type: read
    free: true
    checkedOn: "2026-12"
  - title: React Docs — Scaling Up with Reducer and Context
    url: https://react.dev/learn/scaling-up-with-reducer-and-context
    type: read
    free: true
    checkedOn: "2026-12"
---

Most state complexity vanishes when you sort data into the right bucket before choosing a tool. Put navigation and filters in the **URL**; keep form drafts and open/closed toggles in **local component state**; use a dedicated query cache (or server components) for remote **server data**; and keep shared client settings in **Context or a small store**.

When a workflow has several interdependent actions—like adding, reordering, weighting, and undoing items—extract transitions into a pure **reducer function**. A pure `(state, action) => nextState` function tests cleanly in milliseconds with Vitest and keeps components focused purely on rendering.

Avoid reaching for heavy external state managers by default; add one only when profiling proves Context updates or cross-tree subscriptions are actually a bottleneck.

```ts
type Action = { type: "toggle"; id: string } | { type: "reset" };
function reducer(state: State, action: Action): State {
  return action.type === "reset" ? initialState : toggleItem(state, action.id);
}
```

### Recap
- Classify state first (URL, local UI, server cache, client store) instead of putting everything in global state.
- Move complex multi-action workflows into pure reducers that can be unit-tested independently of React.
- Reach for heavy external state libraries only when simpler built-in tools show a real limitation.
