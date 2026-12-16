---
id: data-visualization-principles
title: Data visualization and storytelling
kind: learn
stage: core
baseHours: 8
prerequisites:
  - pandas-and-data-cleaning
lastReviewed: "2026-12-16"
summary: Choose honest chart types, eliminate chart junk, and structure executive takeaways so insights drive decisions clearly.
whyItMatters: Brilliant analysis fails if a cluttered pie chart or misleading truncated axis confuses the person making the decision.
whatToLearn:
  - "Choosing charts by task: line (time trends), bar (categories), scatter (relationships), histogram (distributions)"
  - Honest axes (zero baselines on bar charts), direct labels, and restrained colour accents
  - Decluttering charts (removing 3D effects, heavy gridlines, redundant legends)
  - "Writing action titles that state the takeaway rather than \"Chart 1: Sales\""
howToLearn:
  - mode: read
    guidance: Read From Data to Viz decision guides and Storytelling with Data principles.
  - mode: build
    guidance: Redesign 3 cluttered charts into crisp, directly annotated visuals using Matplotlib/Seaborn or Tableau/Sheets.
proofOfSkill: Produce a 3-chart analytical brief where every chart uses an appropriate type, zero-baseline bars, direct annotations, and a clear headline takeaway.
commonMistakes:
  - Using pie charts with 8+ slices or 3D effects instead of horizontal sorted bar charts
  - Truncating bar chart y-axes to exaggerate a 1% difference
  - Using rainbow colours decoratively instead of highlighting only the key series
resources:
  - title: From Data to Viz — Chart Decision Tree
    url: https://www.data-to-viz.com/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Matplotlib Official Tutorials
    url: https://matplotlib.org/stable/tutorials/index.html
    type: read
    free: true
    checkedOn: "2026-12"
---

A chart's job is fast, honest visual comparison—not decoration. Pick the simplest form that matches your question: **line charts** for continuous change over time, **sorted horizontal bars** for comparing categories (especially with long labels), **histograms/box plots** for distributions, and **scatter plots** for relationships between two variables.

Keep bar chart axes anchored at zero so bar lengths stay proportional to true values. Strip out heavy borders, dark gridlines, and rotated labels; put muted gray on background context and use **one** focused accent colour strictly for the series or threshold that matters.

Finally, turn passive chart titles (`"Monthly Churn"`) into takeaway headlines (`"Onboarding churn dropped 4 points after April checklist"`).

```text
Pie with 9 slices -> Unreadable | Sorted horizontal bar with direct labels -> Instant comparison
```

### Recap
- Match chart type to comparison task (lines for time, bars for categories, scatter for correlation).
- Keep bar baselines at zero and highlight only the key takeaway in an accent colour.
- Write clear takeaway titles instead of generic metric labels.
