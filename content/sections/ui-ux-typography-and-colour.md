---
id: ui-ux-typography-and-colour
title: Typography, measure, and functional colour
kind: learn
stage: foundations
baseHours: 10
prerequisites:
  - ui-ux-visual-hierarchy-and-grid
lastReviewed: "2026-12-16"
summary: Pair restrained typefaces with comfortable line lengths (55–68 ch), tabular numbers, and semantic light/dark colour roles.
whyItMatters: Interfaces are mostly words and numbers; crisp typography and disciplined colour immediately elevate readability and trust.
whatToLearn:
  - Modular type scales (display, heading, body >= 16px, metadata >= 13px)
  - Measure (55–68 characters per line), line height (1.4–1.6 for body), and tabular figures
  - Building semantic palettes (background, surface, border, primary/secondary ink, status)
  - Separate tuned dark-theme palettes (never pure #000/#FFF or crude light inversions)
howToLearn:
  - mode: read
    guidance: Read Butterick's Practical Typography summary chapters on line length, point size, and hierarchy.
  - mode: build
    guidance: Define a 9-token semantic palette (light + dark) and a 6-step type scale in Figma or CSS.
proofOfSkill: Produce a typography and semantic colour spec sheet passing >= 4.5:1 text contrast in both light and dark themes with zero pure black or pure white surfaces.
commonMistakes:
  - Letting article text stretch across 120 characters on wide desktop screens
  - Using 3 or 4 competing accent colours instead of reserving strong colour strictly for actions and signals
resources:
  - title: Butterick's Practical Typography — Key Rules
    url: https://practicaltypography.com/summary-of-key-rules.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: web.dev — Color and Contrast Accessibility
    url: https://web.dev/articles/color-and-contrast-accessibility
    type: read
    free: true
    checkedOn: "2026-12"
---

Ninety percent of interface design is typography. Start with a comfortable base body size (`16px` minimum for UI, `18–19px` for long reading), generous line height (`1.45–1.6`), and keep readable lines between **55 and 68 characters** wide so eyes track effortlessly from line end to next line start. Whenever displaying tables, timelines, or prices, enable **tabular numerals** so columns align vertically.

For colour, choose **semantic roles** rather than decorative palettes: a quiet paper background, one slightly shifted panel surface, subtle hairlines, high-contrast primary ink, muted secondary ink, one link hue, and one signal colour. Tuning light and dark modes separately—avoiding harsh `#000000` or `#FFFFFF`—keeps long study sessions comfortable.

```text
Scale: 44px Display -> 26px Section -> 16px Body -> 14px Metadata (1.5x line-height)
```

### Recap
- Keep prose between `55–68` characters wide with `>= 16px` body size and tabular numbers for data.
- Limit functional colour to semantic roles (surface, ink, hairline, link, status signal).
- Tune light and dark palettes independently and verify contrast in both modes.
