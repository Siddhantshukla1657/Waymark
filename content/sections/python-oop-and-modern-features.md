---
id: python-oop-and-modern-features
title: Python OOP and modern language features
kind: learn
stage: foundations
baseHours: 10
prerequisites:
  - python-for-data
lastReviewed: "2026-12-21"
summary: Master object-oriented Python, modules/packages, type hints, decorators, context managers, generators, and async/await used by Django, Flask, and FastAPI.
whyItMatters: Every Python web framework leans heavily on decorators for routing, type hints for validation, context managers for DB sessions, and async/await for concurrency.
whatToLearn:
  - Classes, inheritance, composition, dataclasses, and dunder methods
  - Modules, packages, `__init__.py`, and clean project layout with `pyproject.toml`
  - Decorators, closures, generators, and custom context managers (`with` / `async with`)
  - Static type hints (`typing`), Protocols, and `asyncio` fundamentals (`async def` / `await`)
howToLearn:
  - mode: read
    guidance: Read the Official Python Tutorial chapters on classes and modules, plus the `asyncio` and `typing` docs.
  - mode: build
    guidance: Refactor a procedural script into a typed package using dataclasses, a timing decorator, and a context manager for file/DB cleanup.
proofOfSkill: Write a typed Python package with dataclasses, a custom decorator, a resource-safe context manager, and an `asyncio.gather` script running concurrent mock I/O calls.
commonMistakes:
  - Blocking the `asyncio` event loop with synchronous `time.sleep()` or `requests.get()` inside `async def` functions
  - Building deep inheritance hierarchies when simple composition or dataclasses are clearer
  - Skipping type annotations and catching basic contract mismatches only at runtime in production
resources:
  - title: Python Official Documentation — Classes
    url: https://docs.python.org/3/tutorial/classes.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Python Official Documentation — asyncio
    url: https://docs.python.org/3/library/asyncio.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Modern Python web development looks very different from quick beginner scripts. Whether you choose **Django**, **Flask**, or **FastAPI**, the frameworks express routing, validation, dependency injection, and concurrency through a shared set of language features:

- **Decorators** register routes, auth checks, and retry wrappers cleanly around view functions.
- **Type hints** power FastAPI request validation, editor autocomplete, and static checking with `mypy` or `pyright`.
- **Context managers** (`with` / `async with`) guarantee database connections and transactions always close safely—even when exceptions fire.
- **Generators** stream large CSVs, database cursors, or LLM tokens without loading everything into memory.
- **OOP & dataclasses** model clean domain entities and reusable service classes without deep inheritance trees.

```python
from contextlib import contextmanager
from dataclasses import dataclass

@dataclass
class UserDTO:
    id: int
    email: str

@contextmanager
def managed_session(db):
    try:
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise
```

### Recap
- Learn decorators, context managers, generators, and type hints before diving into web frameworks.
- Prefer composition and `dataclasses` over fragile multi-level inheritance.
- Never call blocking synchronous I/O directly inside an `async def` coroutine.