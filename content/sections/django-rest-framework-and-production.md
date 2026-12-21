---
id: django-rest-framework-and-production
title: Django REST Framework and production ops
kind: learn
stage: core
baseHours: 12
prerequisites:
  - django-core-and-orm
  - rest-api-design
  - auth-sessions-and-jwt
lastReviewed: "2026-12-21"
summary: Build production JSON APIs for React frontends using DRF serializers, ViewSets, permissions, throttling, OpenAPI docs, CORS, Celery, and Gunicorn.
whyItMatters: Most modern Django roles pair a React/TypeScript frontend with a hardened Django REST Framework API deployed behind Gunicorn, Nginx, and background workers.
whatToLearn:
  - DRF serializers, nested validation, API views, ViewSets, and routers
  - Authentication (Session/JWT/Token), object-level permissions, and rate throttling
  - Cursor/page pagination, filtering, ordering, OpenAPI schema generation, and CORS for React
  - Celery background tasks, caching, Django security defaults, testing APIs, and Gunicorn deployment
howToLearn:
  - mode: read
    guidance: Read the Django REST Framework quickstart, serializers, and permissions documentation.
  - mode: build
    guidance: Expose a CRUD API with DRF ViewSets, JWT/session auth, object-level ownership permissions, pagination, OpenAPI docs, and a Celery email/report task.
proofOfSkill: Ship a DRF API with automated `APITestCase`/pytest tests proving unauthenticated and cross-user requests are rejected, paginated list responses work, and OpenAPI docs render cleanly.
commonMistakes:
  - Forgetting `permission_classes` or object-level ownership checks and letting users mutate other tenants' records
  - Returning unbounded `.all()` querysets without default pagination configured globally
  - Running slow emails, PDFs, or AI calls inline inside request handlers instead of offloading to Celery
resources:
  - title: Django REST Framework Official Documentation
    url: https://www.django-rest-framework.org/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Celery Official Documentation — First Steps with Django
    url: https://docs.celeryq.dev/en/stable/django/first-steps-with-django.html
    type: read
    free: true
    checkedOn: "2026-12"
---

**Django REST Framework (DRF)** turns Django models and querysets into structured, documented JSON APIs ready for a React or mobile frontend.

Core building blocks map cleanly together: **Serializers** handle input validation and output shaping, **ViewSets and routers** remove repetitive CRUD URL wiring, and **permission classes** enforce both role and object-level ownership before your view mutates data.

Always configure three production defaults globally in `REST_FRAMEWORK`: strict authentication and permission classes (defaulting to authenticated, opting *in* to public endpoints), **pagination** so list endpoints never dump 50,000 rows, and **throttling** to guard against abuse. When connecting a React app on another origin, configure `django-cors-headers` with an explicit allowlist rather than wildcards in production. Offload slow work (emails, webhooks, exports) to **Celery**, and serve Django with **Gunicorn** (or Uvicorn for ASGI) behind Nginx.

### Recap
- Default DRF permissions to locked-down and explicitly allowlist public endpoints.
- Configure pagination, throttling, and strict CORS origin allowlists before shipping to production.
- Offload slow or retryable tasks to Celery and serve Django through Gunicorn or Uvicorn.