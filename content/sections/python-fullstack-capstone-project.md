---
id: python-fullstack-capstone-project
title: Project - Python full-stack web app
kind: project
stage: depth
baseHours: 18
prerequisites:
  - react-components-and-state
  - typescript-for-frontend
  - django-rest-framework-and-production
  - fastapi-async-apis
  - python-pytest-and-api-testing
  - fullstack-auth-and-cors
  - docker-containers
  - reverse-proxies-and-tls
  - ci-cd-basics
lastReviewed: "2026-12-21"
summary: Ship a complete React + TypeScript frontend connected to a Django DRF or FastAPI backend, PostgreSQL, Redis, Docker Compose, Nginx, CI/CD, and tests.
whyItMatters: Hiring managers want proof you can own a real product across UI, typed APIs, relational schema design, auth, automated tests, and cloud deployment.
whatToLearn:
  - Wiring a typed React/TypeScript UI cleanly to a Django DRF or FastAPI JSON API
  - Designing relational PostgreSQL models, migrations, indexes, and role-based access control
  - Adding Redis caching or background jobs, strict CORS/CSRF/OWASP protections, and structured logs
  - Shipping reproducible Docker Compose + Nginx deployment with CI running pytest and frontend checks
howToLearn:
  - mode: build
    guidance: Pick one focused domain (e.g., issue tracker, invoice manager, or booking portal) and ship end-to-end with auth, search/filter, and background tasks.
  - mode: read
    guidance: Review your deployed stack for exposed secrets, missing pagination, CORS wildcards, and unhandled error states.
proofOfSkill: Publish a live deployed URL (or reproducible Docker Compose repo) with passing CI checks covering pytest, frontend build/tests, database migrations, and a clear architecture README.
commonMistakes:
  - Building both Django and FastAPI half-way instead of finishing one rock-solid production backend
  - Leaving `DEBUG=True`, wildcard CORS, or committed `.env` secrets in the repository
  - Skipping loading, empty, and API error states on the React frontend
resources:
  - title: Docker Compose Official Documentation
    url: https://docs.docker.com/compose/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Playwright Official Documentation
    url: https://playwright.dev/docs/intro
    type: read
    free: true
    checkedOn: "2026-12"
---

This capstone proves you can design, build, test, and deploy a **complete Python full-stack product** from database schema to responsive browser UI.

Choose **Django + DRF** (recommended as your primary full-stack track) or **FastAPI**, and pair it with a **React + TypeScript** frontend backed by **PostgreSQL** and **Redis**:

- **Authentication & authorization:** secure password hashing, session/JWT auth, explicit role/owner checks on every mutation, and strict CORS origins.
- **Core features:** validated CRUD flows, search/filtering/pagination, one background task (Celery or `BackgroundTasks`), and graceful UI loading/error states.
- **Quality & ops:** automated `pytest` suite plus key Playwright E2E flow, Docker Compose setup, Nginx reverse proxy with HTTPS/TLS notes, structured logging, and a CI pipeline running tests on every push.

### Recap
- Finish one clean, production-grade backend stack rather than mixing half-built frameworks.
- Enforce auth, CORS allowlists, pagination, and environment-based secrets from day one.
- Ship with passing CI checks, Docker reproducibility, and a clear README architecture diagram.