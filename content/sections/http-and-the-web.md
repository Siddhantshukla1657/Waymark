---
id: http-and-the-web
title: HTTP and the request-response cycle
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - networking-and-dns
lastReviewed: "2026-12-16"
summary: Master HTTP methods, status codes, headers, request bodies, and stateless communication between clients and servers.
whyItMatters: HTTP is the contract behind web pages, REST APIs, webhooks, and browser network debugging.
whatToLearn:
  - "Request structure: method, URL/path, query parameters, headers, body"
  - Core methods (GET, POST, PUT, PATCH, DELETE) and idempotency
  - Status code families (2xx, 3xx, 4xx, 5xx) and when to return each
  - Content negotiation, JSON payloads, cookies, and CORS basics
howToLearn:
  - mode: read
    guidance: Read MDN's HTTP overview and status codes reference carefully.
  - mode: drill
    guidance: Inspect ten real requests in browser DevTools Network tab, checking headers and status codes.
  - mode: build
    guidance: Send GET, POST, and DELETE requests against a public test endpoint using curl and inspect raw responses.
proofOfSkill: Use curl to send a JSON POST request with custom headers, inspect both request and response headers, and explain the meaning of the returned status code.
commonMistakes:
  - Returning 200 OK for failed requests with an error message buried in the JSON body
  - Using GET requests to mutate database state
  - Misunderstanding CORS as a backend security lock rather than a browser enforcement rule
resources:
  - title: MDN — An Overview of HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MDN — HTTP Response Status Codes
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MDN — HTTP Request Methods
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods
    type: read
    free: true
    checkedOn: "2026-12"
---

HTTP is a stateless text-based protocol where a client sends a **request** and a server returns a **response**. "Stateless" means the server does not automatically remember the previous request; any session identity or context must travel with each request inside headers, cookies, or tokens.

Every request specifies a method (`GET` to read, `POST` to create or trigger an action, `PUT`/`PATCH` to update, `DELETE` to remove), a path with optional query parameters, headers describing metadata like `Content-Type` or `Authorization`, and an optional body.

Responses answer with a three-digit status code grouped by first digit: `2xx` means success (`200`, `201`), `3xx` redirects (`301`, `304`), `4xx` signals a client error (`400`, `401`, `404`), and `5xx` indicates a server failure (`500`, `503`). Accurate status codes let browsers, caches, and API clients react predictably.

```http
POST /api/orders HTTP/1.1
Content-Type: application/json
Authorization: Bearer <token>
```

### Recap
- HTTP is stateless: clients pass context on every request via headers, cookies, or tokens.
- Use standard methods (`GET`, `POST`, `PATCH`, `DELETE`) and honest status codes (`2xx`/`4xx`/`5xx`).
- Headers carry metadata such as `Content-Type`, caching rules, and authentication credentials.
