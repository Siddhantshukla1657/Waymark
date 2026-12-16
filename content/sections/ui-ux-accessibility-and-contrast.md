---
id: ui-ux-accessibility-and-contrast
title: Inclusive design, contrast, and non-colour signals
kind: learn
stage: core
baseHours: 7
prerequisites:
  - ui-ux-figma-components-and-tokens
lastReviewed: "2026-12-16"
summary: Design interfaces meeting WCAG 2.2 AA contrast, touch target sizing, reduced motion, and colour-blind-safe status encoding.
whyItMatters: Accessibility decisions locked in Figma prevent expensive redesigns later and make products calmer and clearer for everyone.
whatToLearn:
  - Text contrast >= 4.5:1, large text and UI border/icon contrast >= 3:1
  - Encoding status with shapes + text labels alongside colour (colour-blind safety)
  - Minimum 44x44px mobile touch targets and >= 24px desktop spacing
  - Designing keyboard focus order, skip links, and reduced-motion fallbacks
howToLearn:
  - mode: read
    guidance: Study WCAG 2.2 AA contrast, target size, and non-text contrast criteria.
  - mode: drill
    guidance: Test your Figma palette under deuteranopia/protanopia simulation and verify every label contrast ratio >= 4.5:1.
proofOfSkill: Produce an annotated accessibility spec for a multi-state screen verifying contrast ratios, focus order, touch targets, and non-colour state differentiation.
commonMistakes:
  - Designing low-contrast light-gray placeholder text and subtle disabled borders that vanish on sunny phone screens
  - Relying solely on red/green dots without distinct shapes or labels
resources:
  - title: W3C WAI — Accessibility Fundamentals Overview
    url: https://www.w3.org/WAI/fundamentals/accessibility-intro/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: WebAIM Contrast Checker
    url: https://webaim.org/resources/contrastchecker/
    type: drill
    free: true
    checkedOn: "2026-12"
---

Accessibility belongs in design reviews, not post-launch bug reports. Check every foreground/background pair—including muted captions, placeholder text, input borders, and focus rings—against **WCAG 2.2 AA**: `>= 4.5:1` for normal body text and `>= 3:1` for headings (`>= 24px` or `19px` bold) and UI indicators.

Never depend on colour alone to convey state. Pair green/yellow/red badges with distinct geometric shapes (`circle`, `square`, `check`) and plain text labels, and test your screens under a colour-vision simulator to confirm every status remains unmistakable.

Size clickable mobile controls at least `44 × 44 px` and annotate keyboard `Tab` order and `focus-visible` ring styles directly in your handoff frames.

```text
Status signal = Colour + Distinct Shape + Accessible Text Label (never colour alone)
```

### Recap
- Verify `>= 4.5:1` text contrast and `>= 3:1` UI indicator contrast across both Light and Dark themes.
- Always combine status colour with shape and text so colour-vision differences never lose meaning.
- Enforce `>= 44px` touch targets on mobile and specify keyboard focus rings in handoff specs.
