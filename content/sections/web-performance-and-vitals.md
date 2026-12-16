---
id: web-performance-and-vitals
title: Web performance and Core Web Vitals
kind: learn
stage: depth
baseHours: 7
prerequisites:
  - css-layout-and-responsive
  - react-components-and-state
lastReviewed: "2026-12-16"
summary: Measure and optimize LCP, CLS, INP, font loading, and JavaScript bundle budgets on real mid-range mobile devices.
whyItMatters: Slow bundles and shifting layouts feel broken on 4G mobile networks and directly hurt user retention.
whatToLearn:
  - "Core Web Vitals: Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), Interaction to Next Paint (INP)"
  - Self-hosting WOFF2 fonts with font-display swap and zero layout shift
  - Code-splitting heavy modals/charts with dynamic imports and inspecting bundle treemaps
  - Reserving layout dimensions for client-hydrated badges, images, and skeletons
howToLearn:
  - mode: read
    guidance: Read web.dev Core Web Vitals guides for LCP, CLS, and INP.
  - mode: drill
    guidance: Record a Performance trace in Chrome DevTools under Slow 4G + 4x CPU slowdown and eliminate one main-thread bottleneck.
proofOfSkill: Optimize a multi-page app to achieve mobile LCP < 2.0 s and CLS = 0.00 in Chrome DevTools Lighthouse by reserving badge space and lazy-loading non-critical dialogs.
commonMistakes:
  - Rendering client-only spinners over static content, delaying LCP unnecessarily
  - Injecting banners or progress badges after hydration that shift page text downward (high CLS)
  - Loading five icon libraries and unused font weights synchronously on initial load
resources:
  - title: web.dev — Web Vitals Overview
    url: https://web.dev/articles/vitals
    type: read
    free: true
    checkedOn: "2026-12"
  - title: web.dev — Optimize Cumulative Layout Shift (CLS)
    url: https://web.dev/articles/optimize-cls
    type: read
    free: true
    checkedOn: "2026-12"
---

Performance on a developer's fast laptop hides problems that immediately frustrate students on a budget Android phone over 4G. Focus on three numbers: **LCP** (how fast the main heading or content paints, target `< 2.0 s`), **CLS** (whether elements jump around after load, target `0`), and **INP** (how quickly clicks respond).

The easiest LCP win is rendering core content directly in static HTML rather than fetching JSON in a client `useEffect`. For CLS, reserve explicit dimensions (`min-width`, `min-height`) for any status badge or progress counter that hydrates from `localStorage` so text never jumps sideways after paint.

Finally, inspect your JavaScript chunks. Lazy-load secondary views (backup modals, search dialogs, heavy syntax highlighters) so the initial reading route stays lean and quick to parse.

```css
/* Reserve badge slot width before client hydration to keep CLS at 0 */
.status-slot {
  min-width: 84px;
  min-height: 24px;
}
```

### Recap
- Ship core text in static HTML for fast LCP instead of waiting on client-side data waterfalls.
- Reserve explicit layout space for client-hydrated badges and images to hold CLS at `0`.
- Test under DevTools 4× CPU slowdown and lazy-load secondary dialogs outside the critical bundle.
