---
id: system-design-basics
title: System design and scaling basics
kind: learn
stage: depth
baseHours: 10
prerequisites:
  - caching-with-redis
  - database-indexing-and-plans
  - async-jobs-and-queues
lastReviewed: "2026-12-16"
summary: Reason clearly about bottlenecks, load balancing, read replicas, stateless scaling, and back-of-the-envelope capacity estimates.
whyItMatters: Interviews and real growth both ask how a single server evolves cleanly without premature microservices complexity.
whatToLearn:
  - Vertical vs horizontal scaling and keeping app servers stateless
  - Reverse proxies, load balancers, and health checks
  - "Database scaling path: indexes -> pooling -> read replicas -> partitioning"
  - Rate limiting, timeouts, circuit breakers, and back-of-the-envelope math
howToLearn:
  - mode: read
    guidance: Read the System Design Primer sections on scaling from one user to millions and latency numbers.
  - mode: drill
    guidance: Practice sketching a 1-page architecture diagram and identifying the first bottleneck for a URL shortener or notification service.
proofOfSkill: Write a concise 1-page design doc for a URL shortener estimating storage and QPS, justifying PostgreSQL + Redis, and naming two failure modes with mitigations.
commonMistakes:
  - Jumping straight to 12 microservices and Kafka for an app with 500 daily users
  - Storing uploaded files or session state in local server RAM when scaling to multiple instances
  - Designing without timeouts on downstream dependencies so one slow service stalls everything
resources:
  - title: System Design Primer (GitHub)
    url: https://github.com/donnemartin/system-design-primer
    type: read
    free: true
    checkedOn: "2026-12"
  - title: High Scalability — Latency Numbers Every Programmer Should Know
    url: https://colin-scott.github.io/personal_website/research/interactive_latency.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Good system design starts small and scales only at real bottlenecks. A single well-indexed PostgreSQL database and two stateless API instances behind a load balancer comfortably handle tens of thousands of daily active users. Splitting into microservices too early adds network failures, distributed tracing headaches, and deployment overhead with zero benefit.

To scale API servers horizontally, keep them **stateless**: store sessions in Redis or signed cookies, and put uploaded files in object storage (like S3), never on the container's local disk. When the database becomes the bottleneck, walk a disciplined ladder: fix slow queries and indexes, add connection pooling, offload hot reads to Redis, and add a read replica before ever considering sharding.

Always design for failure: put strict timeouts on every external call, bound retries with jitter, and know how your system degrades if Redis or an upstream API goes down.

```text
Client -> Load Balancer -> Stateless API (xN) -> Redis / Primary Postgres -> Read Replica
```

### Recap
- Keep API processes stateless so horizontal scaling behind a load balancer is trivial.
- Scale databases in order: indexes and pooling first, then caching and read replicas—avoid premature sharding or microservices.
- Protect every external boundary with explicit timeouts, rate limits, and graceful degradation.
