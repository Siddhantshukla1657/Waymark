---
id: ui-ux-information-architecture
title: Information architecture and navigation design
kind: learn
stage: core
baseHours: 8
prerequisites:
  - ui-ux-user-research-and-interviews
lastReviewed: "2026-12-16"
summary: Organize content, mental models, labels, and navigation hierarchies so users always know where they are and where to go next.
whyItMatters: Users leave sites when categories overlap, labels use internal jargon, or key tasks are buried three menus deep.
whatToLearn:
  - Card sorting (open vs closed) to discover how users group concepts naturally
  - Flat vs deep navigation hierarchies, breadcrumbs, and persistent top/bottom nav limits
  - Writing plain, mutually exclusive navigation labels (avoiding clever jargon)
  - Designing empty, loading, populated, and error states for every view
howToLearn:
  - mode: read
    guidance: Read Nielsen Norman Group IA and card sorting primers.
  - mode: build
    guidance: Map a complete site/app navigation tree and run a quick 15-card sort with 3 peers to test your labels.
proofOfSkill: Produce a complete sitemap + state matrix (empty, loading, error, populated) for a multi-screen product validated by a 3-person tree or card test.
commonMistakes:
  - Mirroring internal database table names or org charts in user-facing navigation menus
  - Designing only the ideal "populated" screen while ignoring first-visit empty and error states
resources:
  - title: Nielsen Norman Group — Information Architecture
    url: https://www.nngroup.com/articles/ia-study-guide/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Usability.gov / Digital.gov — Card Sorting Context
    url: https://digital.gov/topics/usability/
    type: read
    free: true
    checkedOn: "2026-12"
---

Before drawing high-fidelity buttons, settle **structure and words**. Information Architecture (IA) answers three questions on every screen: *Where am I? What can I do here? Where can I go from here?*

Keep top-level navigation small (`4–6` plain, mutually exclusive items). Avoid vague clever labels when ordinary words (`Roadmaps`, `My plans`, `Backup`) match how a user thinks. When unsure how concepts group together, run a quick **card sort** with three people using sticky notes or a simple list.

Crucially, map every screen across **four states**—empty (first visit), loading, error, and populated—before moving to visual polish. Real users hit empty and error states on their very first session.

```text
Every screen spec: [Empty state] -> [Loading state] -> [Populated state] -> [Error recovery]
```

### Recap
- Keep navigation shallow and labels plain, mutually exclusive, and free of internal jargon.
- Validate category names with quick card sorts or tree tests before locking menus.
- Specify empty, loading, error, and populated states for every core view.
