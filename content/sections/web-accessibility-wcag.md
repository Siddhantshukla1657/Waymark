---
id: web-accessibility-wcag
title: Web accessibility (WCAG 2.2 AA)
kind: learn
stage: core
baseHours: 7
prerequisites:
  - semantic-html
  - react-components-and-state
lastReviewed: "2026-12-16"
summary: Build interfaces usable by keyboard, screen reader, high-zoom, and colour-vision-diverse users to WCAG 2.2 AA standards.
whyItMatters: Accessibility is a baseline quality bar for professional frontend engineering—not a late-stage checklist item.
whatToLearn:
  - Keyboard-only navigation, visible focus rings, and focus management in modals/sheets
  - ARIA roles, states (aria-expanded, aria-pressed, aria-live), and when NOT to use ARIA
  - Colour contrast ratios (4.5:1 text, 3:1 UI indicators) and never relying on colour alone
  - Testing with keyboard Tab, axe-core, and a screen reader (NVDA/VoiceOver)
howToLearn:
  - mode: read
    guidance: Read web.dev Learn Accessibility and the WAI-ARIA Authoring Practices Guide (APG) for disclosure and dialog patterns.
  - mode: drill
    guidance: Navigate your own app for 10 minutes using only Tab, Shift+Tab, Enter, Space, and Escape with your mouse unplugged.
proofOfSkill: Audit a multi-view React app with axe-core and keyboard-only navigation, fixing all focus-trap, contrast, and label issues to zero serious violations.
commonMistakes:
  - "Removing browser focus outlines with outline: none without providing a high-contrast :focus-visible replacement"
  - Adding redundant or incorrect ARIA attributes onto native buttons and links
  - Conveying completed/error status solely via green/red dots with no text or shape difference
resources:
  - title: web.dev — Learn Accessibility
    url: https://web.dev/learn/accessibility
    type: read
    free: true
    checkedOn: "2026-12"
  - title: W3C WAI-ARIA Authoring Practices Guide (APG)
    url: https://www.w3.org/WAI/ARIA/apg/patterns/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: WebAIM Contrast Checker
    url: https://webaim.org/resources/contrastchecker/
    type: drill
    free: true
    checkedOn: "2026-12"
---

Accessibility starts with semantic HTML and finishes with real keyboard and screen-reader testing. First rule of ARIA: if a native HTML element (`<button>`, `<a href>`, `<details>`) already provides the semantics and keyboard behaviour you need, use it instead of building a `<div>` wrapped in `role` attributes.

Focus management matters most on dynamic drawers and dialogs. When a modal or slide-over sheet opens, move focus inside it, keep `Escape` closing it, and restore focus to the button that opened it when it closes. Never hide `:focus-visible` outlines; style a crisp `2px` focus ring with at least `3:1` contrast instead.

Finally, never encode state by colour alone. Pair green/yellow status markers with distinct shapes, icons, or visible/screen-reader text labels so colour-vision differences never obscure meaning.

```css
:focus-visible {
  outline: 2px solid var(--link);
  outline-offset: 2px;
}
```

### Recap
- Prefer native HTML controls (`<button>`, `<a href>`) over custom ARIA widgets whenever possible.
- Test every user flow keyboard-only (`Tab`, `Enter`, `Space`, `Esc`) and verify `:focus-visible` rings stay clear.
- Pair status colours with shapes and text labels, maintaining >= 4.5:1 text contrast.
