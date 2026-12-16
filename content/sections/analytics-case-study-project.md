---
id: analytics-case-study-project
title: Project — End-to-end business analytics case study
kind: project
stage: core
baseHours: 16
prerequisites:
  - sql-query-drills
  - descriptive-stats-and-ab-testing
  - bi-dashboards-powerbi-tableau
lastReviewed: "2026-12-16"
summary: Investigate a realistic multi-table business dataset using SQL, Python, and a BI dashboard, delivering actionable recommendations.
whyItMatters: Hiring managers care far less about tool checklists than seeing whether you can turn messy numbers into a clear business recommendation.
whatToLearn:
  - Framing a crisp business problem (retention drop, cart abandonment, regional margin leak)
  - Combining SQL extraction, pandas cleaning/cohort analysis, and BI visualization
  - Quantifying expected business impact of your recommendations honestly
  - Writing a concise 1-page executive memo backed by charts
howToLearn:
  - mode: build
    guidance: Pick a rich open dataset (e.g. Olist e-commerce or telecom churn), formulate 4 concrete business questions, analyze in SQL + pandas, and present findings in a BI dashboard + 1-page memo.
  - mode: drill
    guidance: Have a friend read only your 1-page memo and charts to verify recommendations are clear in 3 minutes.
proofOfSkill: A complete case study repository with reproducible SQL/Python notebooks, a linked BI dashboard screenshot/URL, and a 1-page executive recommendation memo.
commonMistakes:
  - Describing obvious facts ("Sales were highest in November") with zero "so what?" recommendation
  - Using toy 50-row datasets instead of realistic multi-table datasets with nulls and anomalies
resources:
  - title: Kaggle Datasets (Public Case Study Data)
    url: https://www.kaggle.com/datasets
    type: build
    free: true
    checkedOn: "2026-12"
  - title: Mode SQL Analytics Training
    url: https://mode.com/sql-tutorial/
    type: read
    free: true
    checkedOn: "2026-12"
---

Generic Kaggle notebooks that plot twenty colourful graphs and end abruptly do not impress hiring managers. Frame your portfolio project as an **actual business investigation** for a fictional stakeholder: *"Why did Q3 repeat-purchase rate fall 8%, and which customer segment should retention campaigns target first?"*

Follow an end-to-end workflow: load multi-table data into PostgreSQL or DuckDB, run cohort and funnel queries in SQL, clean and test hypotheses in Python/pandas, and build a clean 1-screen Power BI or Tableau dashboard for ongoing monitoring.

End with a crisp **Executive Memo** (300–500 words): state the problem, three quantified findings with charts, and two concrete recommendations noting tradeoffs or caveats in the data.

```text
Business question -> SQL funnel/cohorts -> Python validation -> BI dashboard -> 1-page Memo
```

### Recap
- Anchor your case study in a clear business decision, not random exploratory plots.
- Combine SQL, Python cleaning, and a BI dashboard in one reproducible project repo.
- Close with a short executive memo translating findings into concrete next actions.
