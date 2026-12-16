---
id: data-analyst-readiness-checkpoint
title: Checkpoint — Data analyst portfolio and SQL case screen
kind: checkpoint
stage: depth
baseHours: 4
prerequisites:
  - analytics-case-study-project
  - sql-analytics-window-functions
lastReviewed: "2026-12-16"
summary: Verify live SQL problem-solving speed, dashboard clarity, and structured product-sense metric answers before applying.
whyItMatters: Analyst interviews pair live SQL/Python screens with product-sense questions like "Active users dropped 10% yesterday—how do you investigate?".
whatToLearn:
  - Structured metric-investigation frameworks (data bug vs seasonality vs funnel segment drop)
  - Explaining your case study findings in 3 minutes to non-technical stakeholders
  - Reviewing SQL joins, cohorts, and A/B test pitfalls before live technical screens
howToLearn:
  - mode: drill
    guidance: Practice answering two "metric drop" product-sense prompts aloud using a systematic checklist (logging -> segments -> external -> funnel).
  - mode: build
    guidance: Ensure your portfolio case study links, dashboard screenshots, and README takeaways load clearly on mobile.
proofOfSkill: Deliver a 3-minute walkthrough of your analytics case study and solve two timed analytical SQL questions (joins + window functions) cleanly in under 30 minutes.
commonMistakes:
  - Jumping straight to wild product guesses when asked why a metric dropped instead of checking logging/pipeline integrity and segment breakdowns first
  - Presenting technical tool lists instead of business decisions supported by your analysis
resources:
  - title: Mode — SQL Analytics Exercises
    url: https://mode.com/sql-tutorial/
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: Kaggle Learn — Data Visualization
    url: https://www.kaggle.com/learn/data-visualization
    type: read
    free: true
    checkedOn: "2026-12"
---

Data analyst hiring loops test three skills together: **SQL speed**, **business sense**, and **clarity of communication**. Before applying, verify you can write multi-table joins and window-function comparisons under a 25-minute timer without relying on trial-and-error execution.

Also rehearse the classic product-sense prompt: *"Signup conversion fell 12% yesterday—what do you check?"* Walk through a disciplined diagnostic funnel instead of guessing: (1) check telemetry/ETL breaks first, (2) verify whether it's seasonal or a holiday effect, (3) slice by platform, OS, region, and acquisition channel to isolate the drop, and (4) inspect recent product releases or payment failures in that exact segment.

```text
Metric drop check: Logging/ETL intact? -> Seasonality? -> Slice platform/channel/geo -> Funnel step break
```

### Recap
- Practice structured metric-drop investigations: verify data pipelines first, then slice segments systematically.
- Keep your flagship case study concise, visual, and focused on decisions rather than tool buzzwords.
- Time yourself on two analytical SQL prompts (`LEFT JOIN` + window functions) before scheduling interviews.
