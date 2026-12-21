---
id: python-pytest-and-api-testing
title: Practice - pytest and Python API testing
kind: practice
stage: core
baseHours: 8
prerequisites:
  - testing-fundamentals
  - fastapi-async-apis
lastReviewed: "2026-12-21"
summary: Drill automated testing in Python with pytest fixtures, parametrization, mocking external calls, isolated test databases, and HTTP contract assertions.
whyItMatters: Reliable full-stack shipping depends on fast, repeatable backend tests that catch broken permissions, regressions, and edge cases before deployment.
practice:
  exercise: Build a pytest suite for one Django/DRF or FastAPI resource covering CRUD happy paths, invalid payloads (400/422), unauthenticated (401), cross-user forbidden (403), mocked outbound HTTP calls, and parametrized edge cases.
  frequency: Write at least 2–3 new tests alongside every endpoint or bug fix you implement.
  whatGoodLooksLike: Tests run offline in under 10 seconds with isolated DB fixtures, zero flaky ordering dependencies, clear assertions on both status codes and response bodies, and mocked external APIs.
howToLearn:
  - mode: read
    guidance: Read the pytest documentation on fixtures, parametrize, and monkeypatching.
  - mode: drill
    guidance: Add auth-boundary and parametrized validation tests to an existing Python API and run `pytest -v`.
proofOfSkill: Deliver a green pytest suite with reusable fixtures, parametrized validation tests, mocked third-party HTTP calls, and explicit 401/403 authorization assertions.
commonMistakes:
  - Testing only HTTP 200 happy paths while ignoring 401/403 authorization and 422 validation failures
  - Calling live third-party APIs or shared production databases inside unit/integration test runs
  - Sharing mutable database state across tests so tests pass individually but fail when run together
resources:
  - title: pytest Official Documentation
    url: https://docs.pytest.org/en/stable/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: FastAPI Documentation — Testing
    url: https://fastapi.tiangolo.com/tutorial/testing/
    type: read
    free: true
    checkedOn: "2026-12"
---

**`pytest`** makes Python testing concise and expressive through plain `assert` statements, composable **fixtures**, and **`@pytest.mark.parametrize`** for running one test function across dozens of edge cases.

Focus your API test suite on the bugs that actually hurt users in production: missing authentication (`401`), cross-tenant or cross-user authorization leaks (`403`), malformed payloads (`400`/`422`), and empty/boundary states. Isolate every test run with a fresh transaction or temporary database fixture, and mock slow external HTTP or email providers so your entire suite stays fast and deterministic in CI.

```python
@pytest.mark.parametrize("bad_email", ["", "not-an-email", "a@b"])
def test_register_rejects_invalid_email(client, bad_email):
    res = client.post("/api/auth/register", json={"email": bad_email, "password": "strongpassword1!"})
    assert res.status_code == 422
```

### Recap
- Prioritize auth boundaries (`401`/`403`) and validation failures alongside happy-path CRUD tests.
- Use fixtures and transaction rollbacks so every test runs cleanly in isolation.
- Mock external network calls so `pytest` stays fast, offline, and reliable in CI.