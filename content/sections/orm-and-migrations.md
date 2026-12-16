---
id: orm-and-migrations
title: Database clients, ORMs, and migrations
kind: learn
stage: core
baseHours: 6
prerequisites:
  - sql-fundamentals
  - data-modeling
  - backend-language-core
lastReviewed: "2026-12-16"
summary: Connect your backend cleanly to PostgreSQL with connection pooling, typed queries, and repeatable schema migrations.
whyItMatters: Unmanaged manual database edits break deployments; migrations turn schema evolution into versioned, reviewable code.
whatToLearn:
  - Connection pooling and why opening a new connection per request fails under load
  - Typed query builders / ORMs (Drizzle, Prisma, or SQLAlchemy) vs raw SQL
  - Forward-only SQL migrations and zero-downtime migration habits
  - Parameterized queries to eliminate SQL injection completely
howToLearn:
  - mode: read
    guidance: Read Drizzle ORM or Prisma migration docs alongside PostgreSQL parameterized query guides.
  - mode: build
    guidance: Create an initial migration, add a column in a second migration, and apply both cleanly to a fresh database.
proofOfSkill: Configure a connection pool and run two sequential migrations that create tables, apply a foreign key, and add an index reproducibly from an empty Postgres database.
commonMistakes:
  - Editing production database tables directly via GUI instead of writing a migration file
  - Creating N+1 query loops by fetching child records inside a JavaScript map loop
  - Interpolating user strings directly into SQL templates instead of using bound parameters
resources:
  - title: Drizzle ORM — PostgreSQL Getting Started
    url: https://orm.drizzle.team/docs/get-started-postgresql
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Prisma Docs — Migrate Overview
    url: https://www.prisma.io/docs/orm/prisma-migrate
    type: read
    free: true
    checkedOn: "2026-12"
  - title: node-postgres (pg) — Pooling and Parameterized Queries
    url: https://node-postgres.com/features/pooling
    type: read
    free: true
    checkedOn: "2026-12"
---

Talking to a database in production requires two things: **reusing connections** through a pool, and **evolving schemas** cleanly through migration files checked into Git. Opening a fresh TCP and TLS handshake to PostgreSQL on every HTTP request burns milliseconds and quickly exhausts Postgres connection limits.

Whether you pick a thin typed query builder like Drizzle, a full ORM like Prisma, or parameterized `pg` queries, treat generated SQL as something you inspect rather than magic. Watch out for the classic **N+1 query problem**: fetching 50 orders in one query and then running 50 separate queries inside a loop to load each order's user.

Every schema change—adding a table, column, or index—belongs in a timestamped migration file. Running migrations in CI or pre-deploy ensures local, staging, and production databases match bit for bit.

```sql
-- 0002_add_user_role.sql
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'member';
```

### Recap
- Always reuse database connections via a connection pool and always parameterize user inputs.
- Store every schema edit as an ordered migration file in version control, never as ad-hoc GUI clicks.
- Watch the SQL your ORM emits to catch N+1 query loops before they hit production.
