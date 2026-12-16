---
id: async-js-and-fetch
title: Asynchronous JavaScript, Fetch, and JSON
kind: learn
stage: foundations
baseHours: 8
prerequisites:
  - javascript-core-and-dom
  - http-and-the-web
lastReviewed: "2026-12-16"
summary: Understand the browser event loop, Promises, async/await, Fetch error handling, and AbortController cancellation.
whyItMatters: Network requests can hang, fail, or arrive out of order; sloppy async handling freezes UIs and shows stale data.
whatToLearn:
  - Call stack, microtask queue, and why blocking loops freeze browser rendering
  - Promises, Promise.all, async/await, and try/catch error boundaries
  - Using fetch() safely (checking response.ok, parsing JSON, setting timeouts)
  - Cancelling stale searches with AbortController to avoid race conditions
howToLearn:
  - mode: read
    guidance: Read MDN Using Fetch and javascript.info Promises / Async-await chapters.
  - mode: build
    guidance: Build a debounced live search box that cancels prior in-flight fetch requests via AbortController and handles loading/error/empty states.
proofOfSkill: Implement a search UI that handles network errors, HTTP 404/500 responses (checking res.ok), and rapid typing without stale results overwriting newer queries.
commonMistakes:
  - Assuming fetch() throws on HTTP 404 or 500 (fetch only rejects on network failures, so always check res.ok)
  - Ignoring loading and error states in UI flows
  - Letting slow earlier responses overwrite faster newer responses when typing quickly
resources:
  - title: MDN — Using the Fetch API
    url: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
    type: read
    free: true
    checkedOn: "2026-12"
  - title: javascript.info — Promises, async/await
    url: https://javascript.info/async
    type: read
    free: true
    checkedOn: "2026-12"
---

JavaScript executes on a single main thread that also paints the screen and handles clicks. Whenever your code awaits a network response, the browser yields control back to the **event loop** so scrolling and buttons stay responsive while waiting.

With `fetch()`, remember one famous quirk: **HTTP `404` and `500` responses do not reject the Promise**. `fetch()` only throws if the network drops or DNS fails. Always inspect `if (!response.ok)` before parsing `await response.json()`.

Finally, real users type fast and click away mid-request. Passing an `AbortController` signal lets you cancel outdated requests when a user types a new query, preventing slow responses from flashing stale results onto the screen.

```ts
const controller = new AbortController();
const res = await fetch(`/api/items?q=${encodeURIComponent(query)}`, {
  signal: controller.signal,
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
```

### Recap
- Check `response.ok` after every `fetch()`—HTTP error codes do not throw automatically.
- Use `Promise.all` for independent requests and `AbortController` to cancel superseded ones.
- Always model four UI states for async reads: idle, loading, error, and populated.
