---
id: ui-ux-figma-components-and-tokens
title: Figma auto-layout, components, and design tokens
kind: learn
stage: core
baseHours: 14
prerequisites:
  - ui-ux-wireframing-and-flows
lastReviewed: "2026-12-16"
summary: Build responsive Figma components using Auto Layout, interactive variants, semantic Variables, and clean developer handoff specs.
whyItMatters: Structured Figma files translate directly into clean CSS Flexbox/Grid and Tailwind design tokens without back-and-forth guesswork.
whatToLearn:
  - Auto Layout (hug, fill container, gap, padding) mirroring CSS Flexbox
  - Component sets with variants (default, hover, focus, disabled, error)
  - Figma Variables mapped 1:1 to light/dark CSS custom properties
  - Preparing responsive breakpoints (320/375px mobile, 768px tablet, 1280px desktop) for developer handoff
howToLearn:
  - mode: read
    guidance: Follow Figma Official Auto Layout and Variables guides.
  - mode: build
    guidance: Build a mini component library (Button, Input, Status Badge, List Row, Sheet) using Variables for Light/Dark switching.
proofOfSkill: Deliver a Figma component sheet where switching one Variable mode flips all components cleanly between light and dark themes and frames resize from 320px to 1280px via Auto Layout.
commonMistakes:
  - Dragging elements manually at fixed pixel positions instead of using Auto Layout frames
  - Creating 40 detached copies of a row instead of one clean master Component
resources:
  - title: Figma Help — Guide to Auto Layout
    url: https://help.figma.com/hc/en-us/articles/360040451373-Explore-auto-layout-properties
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Figma Help — Guide to Variables
    url: https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma
    type: read
    free: true
    checkedOn: "2026-12"
---

Think of **Figma Auto Layout** as CSS Flexbox inside a design canvas. Using `Fill container`, `Hug contents`, and consistent gap tokens ensures your frames stretch and wrap realistically when resized from `375px` mobile to `1280px` desktop—just as they will in production HTML/CSS.

Define your colours and spacing as **Figma Variables** named by semantic role (`paper`, `panel`, `line`, `ink`, `done`, `next`) with separate Light and Dark mode columns. When engineers inspect your file, every value maps 1:1 onto CSS custom properties and Tailwind tokens.

Document interactive states (`default`, `hover`, `focus-visible`, `disabled`, `error`) directly inside component variants so developers never have to invent focus rings or error states at implementation time.

```text
Figma Variable -> CSS Custom Property -> Tailwind @theme (e.g. --paper -> bg-paper)
```

### Recap
- Build every frame with Auto Layout (`Fill`, `Hug`, `gap`) instead of manual fixed-pixel placement.
- Use semantic Figma Variables for Light/Dark modes matching engineering CSS token names.
- Include `focus-visible`, `disabled`, and `error` variants on every interactive component.
