---
id: async-jobs-and-queues
title: Background jobs and message queues
kind: learn
stage: depth
baseHours: 7
prerequisites:
  - caching-with-redis
  - backend-rest-api-project
lastReviewed: "2026-12-16"
summary: Offload slow or flaky tasks (emails, exports, webhooks) to background workers with retries, backoff, and dead-letter queues.
whyItMatters: Users should not wait 5 seconds on an HTTP request while your server generates a PDF or retries a sluggish SMTP provider.
whatToLearn:
  - Deciding when work belongs in a background queue vs inline in the HTTP request
  - Producer, queue, worker, retries with exponential backoff, and dead-letter queues (DLQ)
  - Making job handlers idempotent so duplicate delivery does not send duplicate emails or charges
  - Running workers cleanly alongside web processes (BullMQ or Postgres-backed queues)
howToLearn:
  - mode: read
    guidance: Read BullMQ documentation on queues, retries, and idempotent job design.
  - mode: build
    guidance: Move an email or export job out of an HTTP handler into a worker process with 3 retries and backoff.
proofOfSkill: Enqueue a job from an API endpoint returning 202 Accepted immediately, process it in a separate worker, and demonstrate automatic retry after a simulated transient failure.
commonMistakes:
  - Passing massive payloads inside the queue message instead of storing IDs and loading fresh rows
  - Writing non-idempotent jobs that charge a card twice if a worker restarts mid-task
  - Retrying infinitely without exponential backoff or a dead-letter queue
resources:
  - title: BullMQ Official Guide
    url: https://docs.bullmq.io/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: AWS Architecture Blog — Exponential Backoff and Jitter
    url: https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
    type: read
    free: true
    checkedOn: "2026-12"
---

HTTP requests should stay fast—ideally under a couple hundred milliseconds. Tasks like sending verification emails, resizing uploaded images, generating reports, or delivering webhooks can fail intermittently and do not belong in the user's request cycle.

Instead, your API writes a small job message containing the entity ID to a **queue** (backed by Redis via BullMQ, RabbitMQ, or a PostgreSQL jobs table) and immediately returns `202 Accepted`. Separate **worker** processes pull jobs from the queue and run them asynchronously.

Because queues guarantee *at-least-once* delivery, a job might run twice if a worker crashes right after finishing. Design every job handler to be **idempotent**—check whether the receipt was already sent or update status conditionally—and pair retries with exponential backoff plus a dead-letter queue so failing jobs can be inspected later.

```ts
await emailQueue.add("welcome", { userId }, {
  attempts: 3,
  backoff: { type: "exponential", delay: 2000 },
});
```

### Recap
- Offload slow or external-API work to queues so HTTP handlers return quickly (`202 Accepted`).
- Pass small IDs in job payloads and fetch current state inside the worker.
- Make every job idempotent and configure bounded retries with exponential backoff.
