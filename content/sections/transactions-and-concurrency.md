---
id: transactions-and-concurrency
title: Transactions, locks, and concurrency bugs
kind: learn
stage: depth
baseHours: 7
prerequisites:
  - sql-fundamentals
  - orm-and-migrations
lastReviewed: "2026-12-16"
summary: Prevent double-spends, lost updates, and race conditions using ACID transactions, isolation levels, and atomic SQL updates.
whyItMatters: Concurrent requests break naive "read-check-write" code in ways local single-user testing never exposes.
whatToLearn:
  - ACID guarantees and BEGIN / COMMIT / ROLLBACK transaction blocks
  - Race conditions (check-then-act) in balances, inventory, and quota counters
  - Pessimistic locking (SELECT ... FOR UPDATE), atomic conditional updates, and optimistic locking (version column)
  - Idempotency keys for retrying payment or order creation safely
howToLearn:
  - mode: read
    guidance: Read PostgreSQL docs on Transactions and Explicit Locking / Concurrency Control.
  - mode: drill
    guidance: Fire 20 parallel requests to decrement a stock count from 5 to 0 and verify inventory never goes negative.
proofOfSkill: Fix a concurrent balance/inventory race using a single atomic conditional UPDATE or SELECT FOR UPDATE inside a transaction, verified by a parallel-request test.
commonMistakes:
  - Checking "if balance >= amount" in JavaScript and updating in a separate query outside a lock
  - Holding database transactions open while calling slow external HTTP APIs
  - Ignoring unique constraint violations instead of handling retries with idempotency keys
resources:
  - title: PostgreSQL Docs — Concurrency Control
    url: https://www.postgresql.org/docs/current/mvcc.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: PostgreSQL Docs — Tutorial on Transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
    type: read
    free: true
    checkedOn: "2026-12"
---

A classic backend bug passes every unit test and fails in production: two requests read `balance = 100` at the exact same millisecond, both see enough funds to spend `80`, and both subtract `80`, leaving `-60`. Single-user testing hides these **check-then-act race conditions** completely.

Wrap multi-step state changes in a **database transaction** (`BEGIN` ... `COMMIT`) so they succeed or roll back atomically. When two rows or counters contend under concurrency, either perform a single atomic conditional update (`UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1`) or lock the row explicitly inside the transaction with `SELECT ... FOR UPDATE`.

Keep transactions short and strictly local to database statements. Never make third-party HTTP calls inside an open transaction, or slow external networks will hold database locks and stall your connection pool.

```sql
UPDATE inventory
SET stock = stock - 1
WHERE product_id = $1 AND stock >= 1
RETURNING stock;
```

### Recap
- Never read a balance in app code, check it in an `if`, and write back later without locking or atomic SQL.
- Prefer atomic conditional `UPDATE ... WHERE` or `SELECT ... FOR UPDATE` inside short transactions.
- Keep external HTTP requests outside database transactions so locks are released in milliseconds.
