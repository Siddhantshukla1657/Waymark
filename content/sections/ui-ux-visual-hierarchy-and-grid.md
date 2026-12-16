---
id: ui-ux-visual-hierarchy-and-grid
title: Visual hierarchy, spacing, and layout grids
kind: learn
stage: foundations
baseHours: 8
prerequisites: []
lastReviewed: "2026-12-16"
summary: Guide a reader's eye effortlessly using size, weight, spacing rhythm, alignment, and multi-column responsive grids.
whyItMatters: Users scan screens in two seconds before reading a word; messy spacing makes even great features feel untrustworthy.
whatToLearn:
  - Gestalt principles (proximity, similarity, figure-ground) in interface grouping
  - 4px / 8px spacing scales and consistent outer vs inner padding rules
  - Desktop 12-column and mobile 4-column grids, gutters, and margins
  - Single primary action per view and removing decorative boxes/borders
howToLearn:
  - mode: read
    guidance: Study Refactoring UI or Material/Apple layout spacing guides and Gestalt grouping basics.
  - mode: drill
    guidance: Take a cluttered screenshot and redraw it in grayscale using only spacing and alignment—no colours or drop shadows.
proofOfSkill: Deliver a before/after grayscale wireframe redesign proving clear primary-secondary-tertiary hierarchy using only type scale, alignment, and an 8px spacing grid.
commonMistakes:
  - Wrapping every group of text inside a rounded bordered card instead of using whitespace
  - Giving equal visual weight to Cancel, Edit, and Primary Submit buttons on one screen
resources:
  - title: Laws of UX — Gestalt Principles & Visual Hierarchy
    url: https://lawsofux.com/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Material Design — Layout & Spacing Foundations
    url: https://m3.material.io/foundations/layout/understanding-layout/overview
    type: read
    free: true
    checkedOn: "2026-12"
---

Good interface layout feels calm because every element's importance is obvious without thinking. Use **proximity** first: place labels closer to the value they describe (`4–8px`) than to the next unrelated row (`24–32px`). Whitespace separates groups far more cleanly than heavy box borders.

Adopt a strict **4px/8px spacing scale** (`4, 8, 12, 16, 24, 32, 48`) and resist inventing `13px` or `19px` gaps arbitrarily. Give each screen **one clear primary action**, making secondary actions visually quieter (outline or plain text).

Test every layout in **grayscale first**: if the hierarchy still reads smoothly without colour, your spacing and weight choices are doing real work.

```text
Tight inner gap (4-8px) -> Medium item gap (16px) -> Generous section gap (32-48px)
```

### Recap
- Group related elements with proximity and whitespace before reaching for extra boxes or dividers.
- Stick to a disciplined `4px`/`8px` spacing scale and one primary action per screen.
- Design layouts in grayscale first so hierarchy never depends on colour gimmicks.
