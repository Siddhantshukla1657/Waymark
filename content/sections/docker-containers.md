---
id: docker-containers
title: Docker and local containers
kind: learn
stage: core
baseHours: 7
prerequisites:
  - linux-fundamentals
lastReviewed: "2026-12-16"
summary: Package your backend and its dependencies (PostgreSQL, Redis) reproducibly using Dockerfiles and Docker Compose.
whyItMatters: Containers eliminate "works on my machine" surprises between your laptop, CI, and production servers.
whatToLearn:
  - Images vs containers, layers, and build caching
  - Writing clean multi-stage Dockerfiles with .dockerignore and non-root users
  - Orchestrating API + PostgreSQL + Redis locally via compose.yaml
  - Volumes for persistent database data and container networking by service name
howToLearn:
  - mode: read
    guidance: Read the official Docker Getting Started guide and Dockerfile best practices.
  - mode: build
    guidance: Write a multi-stage Dockerfile for your API and a compose.yaml booting API + Postgres with healthchecks.
proofOfSkill: Run docker compose up from a clean folder and boot your API, Postgres, and migrations automatically with zero host-installed database tools.
commonMistakes:
  - Missing .dockerignore and copying gigabytes of node_modules or .git into the build context
  - Connecting to localhost inside a container when the database runs in another compose service
  - Running containers as root instead of adding a non-root USER instruction
resources:
  - title: Docker Official Getting Started Guide
    url: https://docs.docker.com/get-started/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Docker Docs — Best Practices for Writing Dockerfiles
    url: https://docs.docker.com/build/building/best-practices/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Docker Compose Documentation
    url: https://docs.docker.com/compose/
    type: read
    free: true
    checkedOn: "2026-12"
---

A Docker **image** is a frozen blueprint containing your code and exact runtime; a **container** is a live running instance of that blueprint. By packaging dependencies inside the image, your backend runs identically on your Windows/macOS laptop and on a Linux cloud server.

Order your `Dockerfile` steps from least-frequently changed to most-frequently changed: copy `package.json` and install dependencies *before* copying `src/`, so code edits reuse cached dependency layers and rebuild in seconds. Always include `.dockerignore` to exclude `.git`, `node_modules`, and `.env`.

With **Docker Compose**, a single `compose.yaml` boots your API, PostgreSQL, and Redis together on a private virtual network where containers reach each other by service name (like `postgres:5432`, not `localhost:5432`).

```dockerfile
FROM node:22-alpine AS runner
WORKDIR /app
USER node
COPY --from=builder /app/dist ./dist
CMD ["node", "dist/server.js"]
```

### Recap
- Order `Dockerfile` layers so dependency installs cache separately from fast-changing source files.
- Always maintain `.dockerignore` and run final runtime stages as a non-root `USER`.
- Inside Docker Compose networks, services talk via service hostname (`db`, `redis`), never `localhost`.
