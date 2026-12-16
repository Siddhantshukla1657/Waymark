---
id: ui-ux-usability-testing-drills
title: Practice — Moderated usability testing
kind: practice
stage: depth
baseHours: 8
prerequisites:
  - ui-ux-accessibility-and-contrast
lastReviewed: "2026-12-16"
summary: Run 5-person task-based usability tests on an interactive prototype, spot hesitation points quietly, and iterate fixes.
whyItMatters: Watching five real people try to complete a task exposes blind spots no internal design critique will ever catch.
practice:
  exercise: Build a clickable Figma prototype for 3 core tasks, recruit 4–5 test participants, give neutral task prompts without leading hints, record where they hesitate or misclick, and ship a v2 fix pass.
  frequency: Two 2-hour testing + synthesis sessions over one week.
  whatGoodLooksLike: You resist jumping in to rescue testers, log concrete task-completion bottlenecks, and verify the revised prototype resolves those exact snags.
howToLearn:
  - mode: read
    guidance: Read Steve Krug / Nielsen Norman Group guerrilla usability testing guides.
  - mode: drill
    guidance: Run 4 fifteen-minute usability sessions asking participants to think aloud while completing unguided tasks.
proofOfSkill: Document a usability test report listing 3 task success rates, top 5 observed friction points, and before/after prototype changes that fixed them.
commonMistakes:
  - Explaining how the UI works during the test ("Click the icon on the top right") instead of watching silently
  - Testing only with fellow designers instead of representative target users
resources:
  - title: Nielsen Norman Group — Usability Testing 101
    url: https://www.nngroup.com/articles/usability-testing-101/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Nielsen Norman Group — Why You Only Need to Test with 5 Users
    url: https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/
    type: read
    free: true
    checkedOn: "2026-12"
---

The hardest part of usability testing is **staying quiet**. When a participant pauses for five seconds wondering what button opens settings, resist the urge to point or say *"Oh, that's just a prototype quirk."* That pause is pure gold—it proves a real user would hesitate or abandon the task.

Give neutral, realistic scenarios rather than UI instructions: say *"You have 6 hours a week and want to see when you'll finish—try finding out"* instead of *"Click Plan settings and change Hours"*. Ask them to think aloud, and if they ask *"What does this button do?"*, gently answer *"What would you expect to happen if you clicked it?"*

Testing with just five people uncovers the vast majority of major usability snags, letting you fix labels and layouts immediately.

```text
Session rule: Neutral task prompt -> Silent observation -> Log friction -> Fix & re-test
```

### Recap
- Give goal-based prompts without naming buttons or rescuing confused participants.
- Five focused usability sessions catch most major navigation and wording bottlenecks.
- Turn every hesitation into a concrete layout or microcopy revision and verify it on a second pass.
