---
id: database-indexing-and-plans
title: Database indexing and query plans
kind: learn
stage: depth
baseHours: 7
prerequisites:
  - sql-query-drills
  - orm-and-migrations
lastReviewed: "2026-12-16"
summary: Speed up slow PostgreSQL queries by reading EXPLAIN ANALYZE plans and designing targeted B-tree and composite indexes.
whyItMatters: Unindexed tables work fine with 100 test rows and stall completely at 100,000 rows in production.
whatToLearn:
  - How B-tree indexes work and the read-speed vs write-overhead tradeoff
  - Reading EXPLAIN (ANALYZE, BUFFERS) output (Seq Scan vs Index Scan)
  - Composite index column order (equality columns before range columns) and partial indexes
  - Avoiding non-indexable query predicates (functions on indexed columns, leading % LIKE)
howToLearn:
  - mode: read
    guidance: Read Use The Index, Luke! chapters on B-tree anatomy, composite indexes, and sorting.
  - mode: drill
    guidance: Seed 100,000 synthetic rows into Postgres, run EXPLAIN ANALYZE before and after adding a composite index, and compare execution time.
proofOfSkill: Capture EXPLAIN (ANALYZE, BUFFERS) output demonstrating a slow sequential scan dropping from >50 ms to <2 ms after adding the right composite index.
commonMistakes:
  - Adding an index on every single column without checking actual query patterns
  - Putting the range column (created_at) before the equality column (user_id) in a composite index
  - Calling LOWER(email) in WHERE without creating a matching expression index
resources:
  - title: Use The Index, Luke! (SQL Indexing Guide)
    url: https://use-the-index-luke.com/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: PostgreSQL Docs — Using EXPLAIN
    url: https://www.postgresql.org/docs/current/using-explain.html
    type: read
    free: true
    checkedOn: "2026-12"
---

When an API slows down as traffic grows, the database is usually scanning every row on disk because no index covers the `WHERE` or `ORDER BY` clause. A **B-tree index** keeps a sorted lookup structure alongside the table so PostgreSQL jumps straight to matching rows in logarithmic time instead of reading the whole table.

Always measure before guessing by running `EXPLAIN (ANALYZE, BUFFERS)`. Look for expensive `Seq Scan` nodes on large tables or high `Buffers: shared read` counts. Remember that every index speeds up `SELECT` queries while adding small overhead to `INSERT`, `UPDATE`, and `DELETE`, so index columns your queries actually filter or sort on.

For **composite indexes** on multiple columns, put equality filters first and range or sort columns second—for example `(user_id, created_at DESC)` serves `WHERE user_id = $1 ORDER BY created_at DESC` cleanly.

```sql
CREATE INDEX idx_orders_user_created
ON orders (user_id, created_at DESC);
```

### Recap
- Run `EXPLAIN (ANALYZE, BUFFERS)` on realistic row counts instead of guessing why queries are slow.
- In composite indexes, order equality columns before range or `ORDER BY` columns.
- Avoid wrapping indexed columns in functions (`LOWER(col)`) unless the index uses the same expression.
