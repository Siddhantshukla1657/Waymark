---
id: caching-with-redis
title: Caching and Redis basics
kind: learn
stage: core
baseHours: 6
prerequisites:
  - rest-api-design
  - sql-fundamentals
lastReviewed: "2026-12-16"
summary: Speed up slow reads and protect databases using in-memory caching with Redis, TTLs, and cache invalidation patterns.
whyItMatters: A small cache layer absorbs read spikes cheaply, while bad caching introduces stale data bugs and thundering herds.
whatToLearn:
  - Cache-aside (lazy loading) pattern and when NOT to cache
  - Redis core structures (strings, hashes, sorted sets) and TTL expiration
  - Cache invalidation strategies and handling stale reads safely
  - Rate limiting and distributed counters in Redis
howToLearn:
  - mode: read
    guidance: Read Redis University or official Redis docs on data types and caching patterns.
  - mode: build
    guidance: Add a 60-second Redis cache-aside layer and sliding-window rate limiter to an API endpoint.
proofOfSkill: Demonstrate a cached GET endpoint hitting Postgres once on cache miss, serving subsequent requests from Redis, and invalidating or expiring cleanly on update.
commonMistakes:
  - Caching without a TTL so stale entries linger forever after a database update
  - Caching personalized data under a shared non-user-scoped key
  - Reaching for Redis before fixing obvious missing database indexes
resources:
  - title: Redis Official Documentation — Data Types
    url: https://redis.io/docs/latest/develop/data-types/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: AWS — Caching Best Practices
    url: https://aws.amazon.com/caching/best-practices/
    type: read
    free: true
    checkedOn: "2026-12"
---

Caching trades a small amount of memory and potential staleness for dramatically lower read latency. Before adding Redis, always check whether a slow query simply needs a proper PostgreSQL index—caching a broken query only hides the problem until the cache misses.

When reads genuinely repeat (public product catalogs, session lookups, rate-limit counters), the **cache-aside** pattern is the standard starting point: check Redis first; on a miss, query PostgreSQL, store the result in Redis with an explicit **TTL** (time-to-live), and return it.

Always set a finite TTL on every cached key, and include user or tenant IDs in keys whenever data is private. Also design your application so that if Redis restarts empty, traffic degrades gracefully rather than crashing.

```ts
const cached = await redis.get(cacheKey);
if (cached) return JSON.parse(cached);
const fresh = await loadFromDb();
await redis.set(cacheKey, JSON.stringify(fresh), { EX: 60 });
```

### Recap
- Fix missing SQL indexes first; use Redis for genuinely repeated reads, sessions, or rate limits.
- Use the cache-aside pattern and attach an explicit TTL to every cached entry.
- Scope cache keys cleanly (for example `user:42:profile`) so private data never leaks across users.
