---
id: css-layout-and-responsive
title: CSS box model, Flexbox, Grid, and responsive design
kind: learn
stage: foundations
baseHours: 12
prerequisites:
  - semantic-html
lastReviewed: "2026-12-16"
summary: Master CSS cascade, box-sizing, Flexbox, CSS Grid, fluid units, and mobile-first media queries without layout hacks.
whyItMatters: Modern CSS solves alignment, two-dimensional page shells, and responsive reflow cleanly without brittle positioning or heavy frameworks.
whatToLearn:
  - Box model, box-sizing border-box, margin collapse, and specificity
  - Flexbox for one-dimensional rows/columns (gap, align-items, justify-content)
  - CSS Grid for two-dimensional layouts (grid-template-columns, minmax, auto-fit)
  - Mobile-first breakpoints, rem/ch/clamp() units, and logical properties
howToLearn:
  - mode: read
    guidance: Read web.dev Learn CSS modules on Box Model, Flexbox, Grid, and Typography.
  - mode: drill
    guidance: Play Flexbox Froggy and CSS Grid Garden to internalize axes and tracks.
  - mode: build
    guidance: Build a responsive 3-column desktop / 1-column mobile dashboard shell with pure CSS Grid and Flexbox.
proofOfSkill: Create a responsive page that reflows cleanly from 320 px mobile to 1440 px desktop with zero horizontal overflow and zero fixed pixel widths on containers.
commonMistakes:
  - Fighting specificity with !important instead of keeping selectors flat
  - Setting fixed heights on text containers, causing overflow when text wraps or zooms to 200%
  - Designing desktop first and struggling to strip multi-column grids down on mobile
resources:
  - title: web.dev — Learn CSS
    url: https://web.dev/learn/css
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MDN — CSS Layout (Flexbox and Grid)
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout
    type: read
    free: true
    checkedOn: "2026-12"
  - title: CSS-Tricks — Complete Guide to Grid
    url: https://css-tricks.com/snippets/css/complete-guide-grid/
    type: read
    free: true
    checkedOn: "2026-12"
---

Most CSS frustration disappears once you separate **one-dimensional alignment** from **two-dimensional layout**. Use **Flexbox** when items flow along a single row or column (navbars, button groups, aligned icon-text pairs). Use **CSS Grid** when you want rows and columns aligned together across a page or card layout.

Always start pages mobile-first: write the clean single-column layout as your default, then layer `min-width` media queries as space opens up. Combine `box-sizing: border-box` globally with fluid units (`rem` for font scale, `ch` for readable line lengths around `60–70ch`, `%` or `minmax(0, 1fr)` for columns) so content never overflows a `320px` screen.

Avoid fixed heights on boxes holding text. Letting content dictate height prevents overlapping labels when users scale text up to `200%`.

```css
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
}
@media (min-width: 960px) {
  .layout { grid-template-columns: 240px minmax(0, 720px); }
}
```

### Recap
- Reach for Flexbox on 1D rows/toolbars and CSS Grid on 2D page regions.
- Write mobile-first styles and guard grid tracks with `minmax(0, 1fr)` to prevent overflow.
- Never lock text containers to fixed `px` heights; let content wrap and grow naturally.
