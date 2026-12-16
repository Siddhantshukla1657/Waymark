---
id: rest-api-design
title: REST API design and routing
kind: learn
stage: core
baseHours: 8
prerequisites:
  - http-and-the-web
  - backend-language-core
lastReviewed: "2026-12-16"
summary: Design predictable, resource-oriented HTTP endpoints with consistent pagination, filtering, and status codes.
whyItMatters: Clean API contracts keep frontend, mobile, and third-party consumers productive without breaking changes.
whatToLearn:
  - Resource naming conventions (nouns over verbs, nested paths)
  - Consistent JSON envelopes, pagination (cursor vs offset), and filtering
  - Idempotency for PUT, DELETE, and retry-safe POST endpoints
  - Versioning strategies and OpenAPI specification basics
howToLearn:
  - mode: read
    guidance: Read the Microsoft or Google API design guide sections on resource naming and pagination.
  - mode: build
    guidance: Build a multi-resource HTTP API (projects and tasks) with Express, Fastify, or FastAPI.
  - mode: drill
    guidance: Document three endpoints in a minimal OpenAPI YAML file and test them via curl.
proofOfSkill: Implement a REST API with list pagination, resource creation returning 201 Location, partial updates with PATCH, and consistent 404 JSON responses.
commonMistakes:
  - Returning unbounded arrays from list endpoints without default pagination limits
  - Exposing database internal auto-increment schema details or inconsistent field casing
  - Putting action verbs in URLs like /api/getUserById instead of GET /api/users/:id
resources:
  - title: Microsoft REST API Guidelines
    url: https://github.com/microsoft/api-guidelines/blob/vNext/Guidelines.md
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Fastify Official Getting Started Guide
    url: https://fastify.dev/docs/latest/Guides/Getting-Started/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OpenAPI Specification Summary
    url: https://swagger.io/specification/
    type: read
    free: true
    checkedOn: "2026-12"
---

A well-designed REST API feels boring and predictable: once a developer learns one endpoint, they can guess the rest. Treat URLs as **resources** (nouns like `/users`, `/orders`, `/orders/:id/items`) and let the HTTP method carry the verb (`GET`, `POST`, `PATCH`, `DELETE`).

Every collection endpoint should paginate from day one. Even if your table has fifty rows today, returning unbounded lists eventually crashes clients and overloads your database. Offset pagination (`?limit=20&offset=40`) is simple for admin tables, while cursor pagination (`?cursor=abc&limit=20`) stays fast and consistent on active feeds.

Use `201 Created` when creating records, `204 No Content` when deleting, and clear `4xx` codes when the caller sends invalid data. Consistency in field names (all `camelCase` or all `snake_case`) matters more than which convention you pick.

```json
{
  "data": [{ "id": "ord_12", "totalPaise": 49900 }],
  "nextCursor": "ord_12"
}
```

### Recap
- Model URLs around resource nouns and use HTTP methods for actions.
- Paginate every list endpoint from the start with sensible default and maximum limits.
- Keep field naming, error shapes, and status codes uniform across the entire API.
