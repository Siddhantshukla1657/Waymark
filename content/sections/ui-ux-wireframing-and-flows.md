---
id: ui-ux-wireframing-and-flows
title: User flows, wireframing, and microcopy
kind: learn
stage: core
baseHours: 8
prerequisites:
  - ui-ux-information-architecture
lastReviewed: "2026-12-16"
summary: Sketch end-to-end task flows, low-fidelity wireframes, and clear action-oriented microcopy before committing to visual polish.
whyItMatters: Catching dead-end steps and confusing wording in fast paper/wireframe flows saves days of wasted Figma component work.
whatToLearn:
  - Task flows with decision branches (first visit vs returning, valid vs error path)
  - Low-fidelity wireframing (paper or monochrome blocks) to test flow speed
  - "Voice & microcopy: consistent verb naming across button, toast, and status badge"
  - Undoable actions vs destructive confirmation patterns
howToLearn:
  - mode: read
    guidance: Study GOV.UK / Material writing guides on button labels, error messages, and undo patterns.
  - mode: build
    guidance: Draw 3 complete user flows (onboarding, core action + undo, error recovery) as connected low-fidelity wireframes with final copy.
proofOfSkill: Deliver a connected multi-screen wireframe flow with realistic microcopy (no Lorem Ipsum) covering happy path, undo, and inline validation errors.
commonMistakes:
  - Writing "Lorem ipsum" placeholder text during wireframing (real copy breaks layouts and exposes unclear steps!)
  - Using different verbs for the same action across screens ("Complete" on button, "Finished" in toast)
resources:
  - title: GOV.UK Design System — Error Messages Pattern
    url: https://design-system.service.gov.uk/components/error-message/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Material Design — Writing Guidelines
    url: https://m3.material.io/foundations/content-design/overview
    type: read
    free: true
    checkedOn: "2026-12"
---

Never use *"Lorem ipsum"* in wireframes. Real titles, honest two-line summaries, and real error sentences expose wrapping issues and unclear steps right away when changes take two minutes on paper or monochrome boxes.

Lock **consistent microcopy** across the whole flow: if a button says `"Mark as completed"`, the toast confirmation should say `"Marked as completed"` and the badge should say `"Completed"`. When an error occurs, never apologize or blame the user vaguely—state calmly what happened and exactly how to fix it.

Prefer **Undo** to nagging `"Are you sure?"` popups on reversible actions, reserving explicit confirmations strictly for irreversible resets or deletions.

```text
Error copy formula: [What failed] + [What to do next] -> "Enter hours between 1 and 80."
```

### Recap
- Always wireframe with real, realistic copy—never Lorem Ipsum.
- Keep action verbs identical across buttons, confirmations, and status indicators.
- Replace confirmation modals with quick Undo toasts wherever actions are safely reversible.
