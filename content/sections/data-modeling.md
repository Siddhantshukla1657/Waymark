---
id: data-modeling
title: Relational data modeling and constraints
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - sql-fundamentals
lastReviewed: "2026-12-16"
summary: Design clean tables with primary keys, foreign keys, uniqueness constraints, and sensible normalization.
whyItMatters: Bad schemas create duplicate bugs and painful migrations; database constraints enforce invariants even when application code slips.
whatToLearn:
  - One-to-one, one-to-many, and many-to-many relationships (join tables)
  - Primary keys, foreign keys, ON DELETE behaviors, NOT NULL, CHECK, and UNIQUE
  - First through third normal form (practical normalization vs over-splitting)
  - Representing money (integer minor units), timestamps (UTC), and enums safely
howToLearn:
  - mode: read
    guidance: Study PostgreSQL constraint docs and practical schema design patterns.
  - mode: build
    guidance: Sketch and create SQL DDL for an e-commerce schema with users, products, orders, and line items.
  - mode: drill
    guidance: Test inserting invalid nulls, duplicate emails, and orphan foreign keys to see PostgreSQL reject bad data.
proofOfSkill: Author a schema.sql script for a multi-user task app with projects, tasks, and tags (many-to-many), enforcing integrity via foreign keys and CHECK constraints.
commonMistakes:
  - Storing floating-point numbers for money instead of integer paise/cents or NUMERIC
  - Leaving columns nullable by default when values are always required
  - Storing comma-separated IDs in a text column instead of a proper join table
resources:
  - title: PostgreSQL Docs — Constraints
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: PostgreSQL Docs — Data Types
    url: https://www.postgresql.org/docs/current/datatype.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Application code often runs in multiple processes at once, making it easy for race conditions or bugs to slip invalid data past validation checks. Putting **constraints** directly in PostgreSQL (`NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK`) guarantees that corrupted states cannot enter your database.

Model relationships cleanly by cardinality. A **one-to-many** link (one user has many orders) places a `user_id` foreign key on the child table. A **many-to-many** link (tasks and tags) uses a small join table holding both foreign keys as a composite primary key.

Store data types honestly: always store timestamps in `TIMESTAMPTZ` (UTC), store currency in integer minor units (paise/cents) or exact `NUMERIC`, and normalize repeated facts into their own table so updates happen in one place.

```sql
CREATE TABLE order_items (
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);
```

### Recap
- Enforce `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, and `CHECK` constraints inside the database itself.
- Model many-to-many links with a join table rather than comma-separated strings.
- Store timestamps in `TIMESTAMPTZ` and money in exact `NUMERIC` or integer minor units.
