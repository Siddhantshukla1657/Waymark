---
id: responsive-layout-drills
title: Practice — Responsive layout reproductions
kind: practice
stage: foundations
baseHours: 6
prerequisites:
  - css-layout-and-responsive
lastReviewed: "2026-12-16"
summary: Build three real-world responsive layouts from scratch in pure HTML and CSS to internalize spacing, typography, and breakpoints.
whyItMatters: Layout intuition comes from solving real alignment and overflow puzzles in the browser, not watching layout videos.
practice:
  exercise: Reproduce three clean layouts (a typographic directory with sidebar preview, a sticky-header reading page, and a responsive pricing/comparison table) using only semantic HTML and CSS Grid/Flexbox.
  frequency: Three 2-hour sessions across one week, testing every layout at 320px, 768px, and 1440px in DevTools.
  whatGoodLooksLike: Every layout adapts cleanly across mobile, tablet, and desktop with zero horizontal scrollbars, crisp spacing rhythm, and readable line lengths.
howToLearn:
  - mode: build
    guidance: Open DevTools responsive mode at 320px first and verify typography and spacing before widening.
  - mode: drill
    guidance: Inspect why any horizontal overflow occurs using outline debugging in DevTools.
proofOfSkill: Three static HTML/CSS pages passing a 320px-to-1440px resize check with zero horizontal overflow and keyboard-reachable controls.
commonMistakes:
  - Testing only at 1440px laptop width and ignoring 320px/375px phones
  - Adding wrapper divs unnecessarily when Grid gap and alignment solve spacing directly
resources:
  - title: MDN — Responsive Design Basics
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
    type: read
    free: true
    checkedOn: "2026-12"
  - title: web.dev — Learn Responsive Design
    url: https://web.dev/learn/design
    type: read
    free: true
    checkedOn: "2026-12"
---

Reading CSS properties feels effortless until you try placing a sticky sidebar, a wrapping navigation bar, and a wide table on the same page. Repeatedly building complete layouts from a blank stylesheet turns Grid tracks, `min-width: 0`, and `clamp()` into automatic muscle memory.

During each drill, start your browser DevTools at `320px` wide first. Make headings wrap cleanly, tables scroll horizontally inside their own wrapper (`overflow-x: auto`) rather than pushing the whole document wider, and buttons stay at least `44px` tall for touch accuracy.

Then widen smoothly up to `1440px`. Notice where lines of prose exceed `70` characters and constrain reading blocks with `max-width: 65ch` so long paragraphs stay comfortable to read.

```css
.table-wrap {
  overflow-x: auto;
  max-width: 100%;
}
```

### Recap
- Design and verify at `320px` first so mobile layout is never an afterthought.
- Wrap wide tables or code blocks in `overflow-x: auto` containers so the page itself never scrolls sideways.
- Practice three distinct layouts from scratch until Flexbox and Grid choices feel automatic.
