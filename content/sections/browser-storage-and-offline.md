---
id: browser-storage-and-offline
title: Browser storage, cross-tab sync, and offline PWAs
kind: learn
stage: depth
baseHours: 5
prerequisites:
  - async-js-and-fetch
lastReviewed: "2026-12-16"
summary: Persist user data safely in localStorage/IndexedDB with schema versioning, cross-tab sync, and offline service worker caching.
whyItMatters: Local-first web apps let users work without accounts or constant connectivity, provided storage is versioned and recoverable.
whatToLearn:
  - localStorage vs IndexedDB tradeoffs, quotas, and private-browsing fallbacks
  - Versioning stored JSON payloads (`schemaVersion`) and running safe migrations
  - Syncing state across open tabs via the window `storage` event
  - Web App Manifest and Service Worker cache-first / stale-while-revalidate strategies
howToLearn:
  - mode: read
    guidance: Read MDN guides on Web Storage API, storage event, and Service Worker lifecycle.
  - mode: build
    guidance: Add schema-versioned localStorage persistence, cross-tab sync, and a basic offline service worker to a static app.
proofOfSkill: Demonstrate two open browser tabs staying synchronized on state changes, plus an offline reload in DevTools Network Offline mode serving cached pages cleanly.
commonMistakes:
  - Writing unversioned JSON to localStorage so future schema edits crash returning users
  - Caching HTML aggressively without an update notification or cache-busting strategy
  - Assuming localStorage writes never throw in Safari private mode or full-quota environments
resources:
  - title: MDN — Using the Web Storage API
    url: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MDN — Service Worker API
    url: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
    type: read
    free: true
    checkedOn: "2026-12"
---

Storing data locally in the browser removes login friction completely, but brings two engineering responsibilities: **schema evolution** and **resilience**. Wrap every `localStorage.getItem` and `setItem` in `try/catch` so private-browsing modes or full quotas fall back gracefully to in-memory state with a clear notice to the user.

Always attach a `schemaVersion` field to every stored object and validate reads with a schema like Zod. When you rename or add fields six months later, a migration function upgrades old user data smoothly instead of throwing a blank white screen.

To support commuters and spotty Wi-Fi, register a **Service Worker** that caches your app shell and visited pages, pairing it with a `storage` event listener so two open tabs never overwrite each other silently.

```ts
window.addEventListener("storage", (e) => {
  if (e.key === "waymark:v1:progress") reloadFromStorage();
});
```

### Recap
- Version every local storage payload (`schemaVersion`) and validate reads safely on startup.
- Guard all `localStorage` calls in `try/catch` and sync open tabs via the `storage` event.
- Pair a Web Manifest with a Service Worker so visited content remains readable offline.
