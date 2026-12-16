---
id: bi-dashboards-powerbi-tableau
title: BI dashboards (Power BI / Tableau / Looker Studio)
kind: learn
stage: core
baseHours: 14
prerequisites:
  - sql-fundamentals
  - data-visualization-principles
lastReviewed: "2026-12-16"
summary: Model star schemas, calculated measures (DAX/calculated fields), and interactive filters in a self-service BI dashboard.
whyItMatters: Most Data Analyst roles ask candidates to build and maintain recurring executive dashboards in Power BI or Tableau.
whatToLearn:
  - Star schema data modeling (fact tables vs dimension tables) inside BI tools
  - Calculated measures (revenue, YoY growth, rolling 7-day averages) and KPI cards
  - Interactive cross-filtering, date slicers, and drill-down views
  - Designing uncluttered 1-screen dashboards scoped to a clear user persona
howToLearn:
  - mode: read
    guidance: Follow Microsoft Learn Power BI or Tableau Public starter paths on star schemas and calculated fields.
  - mode: build
    guidance: Connect a multi-table sales dataset into Power BI Desktop or Tableau Public and publish a 1-page interactive dashboard.
proofOfSkill: Publish or export an interactive 1-screen BI dashboard backed by a star schema (1 fact table, 2+ dimension tables) with working date and category slicers.
commonMistakes:
  - Dumping one flat 40-column table into BI instead of building clean fact and dimension relationships
  - Packing 14 tiny charts onto one canvas until nothing is legible
resources:
  - title: Microsoft Learn — Get Started with Power BI
    url: https://learn.microsoft.com/en-us/training/powerplatform/power-bi
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Tableau Public — Free Resources & Learning
    url: https://www.tableau.com/learn/training
    type: read
    free: true
    checkedOn: "2026-12"
---

Business Intelligence (BI) dashboards turn repeated SQL requests into self-serve tools stakeholders can filter daily. Keep your underlying model clean with a **star schema**: one central **fact table** recording events or transactions (orders, clicks) linked to smaller **dimension tables** describing who, what, and when (customers, products, calendar).

Design each dashboard view around one audience and three to five specific questions—for instance, *"Where did revenue grow or shrink this quarter, and which category drove it?"*. Put 3–4 high-level KPI cards along the top, trend and breakdown visuals in the middle, and a filterable detail table at the bottom.

Avoid cramming twelve unrelated charts onto one tab. A dashboard that answers five questions clearly gets used every week; a noisy wall of widgets gets ignored.

```text
Fact_Orders (amount, qty, date_key, prod_key) -> Dim_Calendar + Dim_Product + Dim_Region
```

### Recap
- Structure BI models as a star schema (fact events linked to clean dimension tables).
- Scope each dashboard page to one decision-maker and 3–5 clear metrics.
- Prefer calculated measures over pre-aggregated static columns so slicers stay accurate.
