---
id: sql-query-drills
title: Practice — Multi-table SQL drills
kind: practice
stage: foundations
baseHours: 6
prerequisites:
  - sql-fundamentals
  - data-modeling
lastReviewed: "2026-12-16"
summary: Build speed and confidence writing joins, CTEs, and window aggregations on realistic relational datasets.
whyItMatters: Reading SQL syntax feels easy until you face a blank editor with a multi-table reporting question under time pressure.
practice:
  exercise: Set up a local PostgreSQL database with 4 related tables (users, courses, enrollments, payments) and write 15 queries using joins, CTEs, subqueries, and window functions without ORM help.
  frequency: Three 60-minute sessions across one week, writing every query from scratch.
  whatGoodLooksLike: You can write multi-table LEFT JOINs, GROUP BY reports, and simple ROW_NUMBER() queries accurately on the first or second run without guessing syntax.
howToLearn:
  - mode: drill
    guidance: Complete PGExercises Joins and Aggregates tracks without peeking at solutions until you attempt each twice.
  - mode: build
    guidance: Seed 500 synthetic rows into a local Postgres instance and benchmark your queries.
proofOfSkill: Produce a saved .sql file containing 10 verified queries covering CTEs, LEFT JOIN anti-joins (finding rows with no match), and top-N-per-group using ROW_NUMBER().
commonMistakes:
  - Copying solutions after 30 seconds instead of reading the error message and table schema
  - Confusing rows multiplied by a 1-to-many join when computing SUM totals
resources:
  - title: PostgreSQL Exercises — Joins and Subqueries
    url: https://pgexercises.com/questions/joins/
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: PostgreSQL Docs — Window Functions
    url: https://www.postgresql.org/docs/current/tutorial-window.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Fluency in SQL comes from writing queries repeatedly, not memorizing syntax diagrams. When queries involve three or more tables, beginners commonly hit two traps: losing records with an accidental `INNER JOIN`, or inflating `SUM()` totals because joining a child table duplicated parent rows.

Break complex questions into small named steps using **Common Table Expressions** (`WITH`). Aggregate child rows inside a CTE *before* joining back to parent summaries so row counts stay accurate and queries stay readable.

When you need rankings such as "the most recent order per customer", reach for **window functions** (`ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC)`). Unlike `GROUP BY`, window functions compute values across related rows without collapsing them.

```sql
WITH ranked AS (
  SELECT user_id, id, created_at,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn
  FROM orders
)
SELECT user_id, id, created_at FROM ranked WHERE rn = 1;
```

### Recap
- Use CTEs (`WITH`) to aggregate before joining and keep multi-step queries readable.
- Check row counts after every join so one-to-many links do not inflate `SUM` or `COUNT`.
- Use window functions like `ROW_NUMBER()` for per-group rankings without collapsing rows.
