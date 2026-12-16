---
id: sql-fundamentals
title: SQL fundamentals
kind: learn
stage: foundations
baseHours: 10
prerequisites:
  - terminal-and-shell
lastReviewed: "2026-12-16"
summary: Query, filter, aggregate, and join relational data cleanly in PostgreSQL using standard SQL.
whyItMatters: Relational databases store the core state of most applications; fluent SQL prevents slow code workarounds and data corruption.
whatToLearn:
  - Tables, rows, columns, primary keys, and data types
  - SELECT, WHERE, ORDER BY, LIMIT, INSERT, UPDATE, and DELETE
  - Aggregations with COUNT, SUM, GROUP BY, and HAVING
  - INNER JOIN, LEFT JOIN, and avoiding accidental Cartesian products
howToLearn:
  - mode: read
    guidance: Read the PostgreSQL Tutorial chapters on querying, joins, and aggregates.
  - mode: drill
    guidance: Solve 20 progressive queries on SQLBolt or PGExercises using real joins and groupings.
  - mode: build
    guidance: Spin up PostgreSQL locally and query a 3-table sample dataset (users, orders, order_items).
proofOfSkill: Write a single SQL query returning the top 5 customers by total spend over the last 30 days, including customers with zero orders via LEFT JOIN.
commonMistakes:
  - Running UPDATE or DELETE without a WHERE clause
  - Fetching entire tables into application code and filtering in memory instead of SQL
  - Misusing WHERE instead of HAVING when filtering aggregated groups
resources:
  - title: PostgreSQL Official Documentation — The SQL Language
    url: https://www.postgresql.org/docs/current/sql.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: SQLBolt — Interactive SQL Lessons
    url: https://sqlbolt.com/
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: PostgreSQL Exercises (PGExercises)
    url: https://pgexercises.com/
    type: drill
    free: true
    checkedOn: "2026-12"
---

Relational databases organize data into structured tables linked by shared keys. Instead of writing loops to scan records yourself, **SQL** lets you describe *what* rows you want, and the database engine figures out *how* to fetch them efficiently.

Start by mastering `SELECT`, `WHERE`, and `ORDER BY` for single tables, then move to `GROUP BY` and aggregate functions (`COUNT`, `SUM`, `AVG`) to summarize records inside the database rather than pulling thousands of rows into memory. Keep in mind that `WHERE` filters individual rows before grouping, whereas `HAVING` filters groups after aggregation.

Real applications split entities across tables so facts live in one place. `INNER JOIN` keeps only matching pairs across tables, while `LEFT JOIN` keeps every row from the left table even when no match exists on the right—essential for reports like "users with zero orders".

```sql
SELECT u.id, COUNT(o.id) AS order_count
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id;
```

### Recap
- SQL is declarative: ask the database for filtered, aggregated results instead of looping in app code.
- `WHERE` filters rows before grouping; `HAVING` filters groups after `GROUP BY`.
- Understand `INNER JOIN` vs `LEFT JOIN` so missing related rows do not silently vanish.
