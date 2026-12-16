---
id: sql-analytics-window-functions
title: Advanced analytical SQL (window functions and cohorts)
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - sql-query-drills
lastReviewed: "2026-12-16"
summary: Compute running totals, month-over-month deltas, sessionization, and retention cohorts directly in SQL using window functions.
whyItMatters: Analytical SQL interviews heavily test rolling averages, LAG/LEAD comparisons, and cohort retention tables.
whatToLearn:
  - "Window frames (`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`) for rolling 7-day metrics"
  - "`LAG()` and `LEAD()` for period-over-period growth and gap detection"
  - "`DENSE_RANK()` vs `RANK()` vs `ROW_NUMBER()` for top-N ties"
  - Writing a 30/60/90-day cohort retention matrix in pure SQL
howToLearn:
  - mode: read
    guidance: Read PostgreSQL Window Function reference and Mode's analytical SQL chapters.
  - mode: drill
    guidance: Write SQL queries for 7-day rolling active users, month-over-month revenue growth, and Month-0-to-Month-3 user retention.
proofOfSkill: Write one clean SQL query producing a monthly signup cohort retention table (cohort_month, months_since_signup, retention_pct) using CTEs and window functions.
commonMistakes:
  - Confusing RANGE vs ROWS frames when multiple rows share the same date (leading to unexpected rolling sums)
  - Using ROW_NUMBER() when ties actually require DENSE_RANK()
resources:
  - title: PostgreSQL Docs — Window Function Calls
    url: https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-WINDOW-FUNCTIONS
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Mode — SQL Window Functions Tutorial
    url: https://mode.com/sql-tutorial/sql-window-functions/
    type: read
    free: true
    checkedOn: "2026-12"
---

When dashboards need running 7-day revenue, week-over-week percent change, or user retention cohorts, **window functions** let you compute them cleanly in one SQL pass instead of writing brittle self-joins.

Every window call splits into `PARTITION BY` (which bucket to reset inside, such as per customer), `ORDER BY` (how rows sort inside that bucket), and an optional frame clause. Specify `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` when you want an exact 7-row rolling average—note that PostgreSQL's default `RANGE` frame groups duplicate timestamps together!

Pair `LAG(revenue) OVER (ORDER BY month)` to compare each month against the prior month without self-joining the table.

```sql
SELECT day, revenue,
       AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rolling_7d
FROM daily_sales;
```

### Recap
- Use `LAG()`/`LEAD()` for period comparisons and `ROWS BETWEEN` frames for exact rolling windows.
- Know exact tie differences between `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`.
- Master monthly cohort retention queries—they are a staple of analyst technical screens.
