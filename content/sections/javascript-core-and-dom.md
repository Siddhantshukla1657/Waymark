---
id: javascript-core-and-dom
title: JavaScript core and DOM manipulation
kind: learn
stage: foundations
baseHours: 18
prerequisites:
  - semantic-html
  - css-layout-and-responsive
lastReviewed: "2026-12-16"
summary: Master JavaScript data structures, closures, ES modules, events, and DOM updates before reaching for a UI framework.
whyItMatters: Every React or Next.js bug traces back to JavaScript scoping, array/object references, closures, or browser event behaviour.
whatToLearn:
  - Variables (const/let), primitives vs object references, and immutability
  - Array methods (map, filter, reduce, find, some) and destructuring
  - Closures, lexical scope, higher-order functions, and ES modules
  - Querying the DOM, event delegation, preventDefault, and updating accessible attributes
howToLearn:
  - mode: read
    guidance: Study JavaScript.info Part 1 (Language) and Part 2 (Browser events and DOM).
  - mode: build
    guidance: Build an interactive filterable task list in vanilla JS with localStorage persistence and zero libraries.
proofOfSkill: Build a vanilla JavaScript interactive filter + sort list using event delegation and immutable array updates with zero global variable leaks.
commonMistakes:
  - Mutating arrays or objects in place and expecting UI state comparisons to detect changes
  - Attaching hundreds of individual click listeners instead of using event delegation
  - Ignoring stale closures inside event handlers or timers
resources:
  - title: The Modern JavaScript Tutorial (javascript.info)
    url: https://javascript.info/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MDN — JavaScript Guide
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MDN — Introduction to Events
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events
    type: read
    free: true
    checkedOn: "2026-12"
---

Before learning React, build genuine comfort in plain JavaScript. Frameworks abstract DOM updates, yet every day you will rely on `map`, `filter`, object destructuring, closures, and understanding why mutating an array in place causes subtle bugs.

Two mental models pay off immediately. First, **values vs references**: numbers and strings copy by value, while objects and arrays share references unless copied (`[...items]`, `{ ...obj, done: true }`). Immutable updates make state changes predictable everywhere.

Second, understand **browser events and bubbling**: events travel up from the clicked element through its ancestors. Listening at a parent container (**event delegation**) and checking `event.target.closest('button')` handles dynamic lists cleanly with a single listener.

```js
const nextItems = items.map((item) =>
  item.id === targetId ? { ...item, done: !item.done } : item
);
```

### Recap
- Prefer `const`, pure array methods (`map`, `filter`), and immutable object/array updates.
- Understand closures and reference equality—React state and hooks depend directly on both.
- Practice vanilla DOM updates and event delegation before adding any framework layer.
