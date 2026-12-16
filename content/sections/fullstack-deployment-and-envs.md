---
id: fullstack-deployment-and-envs
title: Full-stack deployment, domains, and environments
kind: learn
stage: core
baseHours: 6
prerequisites:
  - docker-containers
  - fullstack-auth-and-cors
lastReviewed: "2026-12-16"
summary: Deploy a coordinated frontend, backend API, managed PostgreSQL, and custom domain HTTPS setup with clean environment separation.
whyItMatters: Localhost hides TLS termination, migration ordering, reverse proxy headers, and cold-start environment leaks.
whatToLearn:
  - Separating development, preview/staging, and production environment variables
  - Reverse proxies, HTTPS termination, and trusting X-Forwarded-For / X-Forwarded-Proto
  - Running database migrations safely before new backend traffic goes live
  - Pointing DNS records (A/CNAME) for app and api subdomains
howToLearn:
  - mode: read
    guidance: Read deployment guides for reverse proxies and managed Postgres connection strings.
  - mode: build
    guidance: Deploy a full-stack app with separate frontend, backend container, and managed PostgreSQL database.
proofOfSkill: Deploy a live full-stack app over HTTPS where client requests reach the API cleanly, migrations apply automatically, and secrets stay out of client bundles.
commonMistakes:
  - Prefixing private backend API keys with NEXT_PUBLIC_ and leaking them into browser JavaScript
  - Reading req.ip or req.protocol without configuring trust proxy behind a reverse proxy
  - Deploying new API code that queries a new column before running the migration
resources:
  - title: The Twelve-Factor App — Config
    url: https://12factor.net/config
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Next.js Docs — Environment Variables
    url: https://nextjs.org/docs/app/guides/environment-variables
    type: read
    free: true
    checkedOn: "2026-12"
---

Shipping a full-stack app means coordinating three moving parts: static/SSR frontend assets, the backend API process, and a managed PostgreSQL database. Keep configuration strictly in environment variables, and double-check that private secrets (`DATABASE_URL`, `JWT_SECRET`) never carry a `NEXT_PUBLIC_` or `VITE_` prefix that bundles them into client JavaScript.

In production, a CDN or reverse proxy (Nginx, Cloudflare, or a PaaS router) terminates HTTPS and forwards plain HTTP to your backend container. Configure your backend framework to trust proxy headers (`X-Forwarded-For`, `X-Forwarded-Proto`) so rate limiters see real user IPs and secure cookie flags behave properly.

Always run forward-only database migrations *before* shifting traffic to a new backend build so new queries never hit missing columns.

```text
Browser (HTTPS) -> Reverse Proxy / CDN -> Frontend + Backend API -> Managed PostgreSQL
```

### Recap
- Keep private database and signing secrets strictly server-side—never expose them via public frontend prefixes.
- Enable reverse-proxy header trust in your backend so client IPs and HTTPS status resolve accurately.
- Apply backward-compatible database migrations prior to rolling out updated backend instances.
