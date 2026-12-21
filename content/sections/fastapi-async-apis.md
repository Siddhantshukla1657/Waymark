---
id: fastapi-async-apis
title: FastAPI async APIs and Pydantic
kind: learn
stage: core
baseHours: 10
prerequisites:
  - python-oop-and-modern-features
  - rest-api-design
  - validation-and-error-handling
lastReviewed: "2026-12-21"
summary: Build fast, type-safe async APIs with FastAPI, Uvicorn/ASGI, Pydantic validation, dependency injection, SQLAlchemy/Alembic, JWT auth, and WebSockets.
whyItMatters: FastAPI is the go-to Python framework for high-concurrency microservices, AI/ML model serving, and typed JSON backends paired with TypeScript frontends.
whatToLearn:
  - ASGI, Uvicorn, path/query/body parameters, `async def` vs `def`, and automatic OpenAPI docs
  - Pydantic v2 request/response models, strict field validation, and settings management
  - Dependency injection with `Depends()`, modular `APIRouter` layouts, and lifespan events
  - Databases with SQLAlchemy/SQLModel + Alembic migrations, JWT auth, `BackgroundTasks`, WebSockets, and testing
howToLearn:
  - mode: read
    guidance: Follow the FastAPI official tutorial covering Pydantic models, `Depends()`, SQL databases, and security.
  - mode: build
    guidance: Build a modular FastAPI service with `APIRouter`, PostgreSQL via SQLAlchemy, Alembic migrations, JWT auth, and `TestClient`/`httpx` tests.
proofOfSkill: Deliver a FastAPI microservice with typed request/response schemas, dependency-injected DB sessions, Alembic migrations, JWT-protected routes, and passing API tests.
commonMistakes:
  - Returning ORM models with sensitive fields (like password hashes) instead of declaring explicit `response_model` schemas
  - Putting synchronous blocking DB drivers or CPU-heavy work inside `async def` route handlers
  - Skipping Alembic migrations and mutating production database schemas manually
resources:
  - title: FastAPI Official Tutorial
    url: https://fastapi.tiangolo.com/tutorial/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: SQLAlchemy Official Documentation
    url: https://docs.sqlalchemy.org/en/20/
    type: read
    free: true
    checkedOn: "2026-12"
---

**FastAPI** builds directly on Python type hints and **Pydantic** to deliver fast ASGI APIs with automatic request validation, serialization, and interactive OpenAPI (`/docs`) documentation out of the box.

Choose `async def` routes when calling **non-blocking async I/O** (async HTTP clients, `asyncpg`, streaming LLM APIs), and use plain `def` routes when using synchronous libraries—FastAPI automatically runs `def` handlers in a worker threadpool so the event loop stays responsive.

Use **`Depends()`** to inject database sessions, settings, and authenticated users cleanly, and always declare explicit **`response_model`** Pydantic schemas so internal columns like `password_hash` can never leak into JSON responses.

```python
@router.get("/me", response_model=UserPublic)
def read_me(current_user: User = Depends(get_current_user)):
    return current_user
```

### Recap
- Pair explicit `response_model` Pydantic schemas with every endpoint to prevent leaking internal fields.
- Use `async def` only with truly async I/O; use `def` for synchronous blocking code.
- Structure larger apps with `APIRouter`, `Depends()`, SQLAlchemy/SQLModel, and Alembic migrations.