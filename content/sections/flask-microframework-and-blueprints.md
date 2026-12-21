---
id: flask-microframework-and-blueprints
title: Flask microframework and Blueprints
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - python-oop-and-modern-features
  - http-and-the-web
lastReviewed: "2026-12-21"
summary: Build lightweight, extensible Python web apps and APIs with Flask routing, contexts, Jinja2, Blueprints, application factories, and Flask-SQLAlchemy.
whyItMatters: Flask teaches HTTP and WSGI fundamentals with minimal magic—and remains widely used in internal tools, legacy codebases, and focused web services.
whatToLearn:
  - App object, routing, request/response objects, Jinja2 templates, sessions, cookies, and error handlers
  - Application context vs request context and request lifecycle hooks (`before_request`/`teardown_request`)
  - Scaling cleanly with Blueprints, the application factory pattern (`create_app`), and environment configs
  - "Extensions: Flask-SQLAlchemy, Flask-Migrate, Flask-Login, Flask-WTF, CLI commands, and testing/deploying"
howToLearn:
  - mode: read
    guidance: Walk through the official Flask tutorial covering the app factory, Blueprints, and SQLite/SQLAlchemy integration.
  - mode: build
    guidance: Build a small modular Flask app using `create_app()`, two Blueprints, Flask-Migrate, and pytest test client coverage.
proofOfSkill: Ship a Flask app structured with the application factory pattern, separate auth/API Blueprints, Flask-Migrate migrations, and passing pytest client tests.
commonMistakes:
  - Creating a single global `app = Flask(__name__)` instance that makes testing and multiple configs painful
  - Running Flask's built-in development server (`flask run`) in production instead of Gunicorn or Waitress
  - Storing large sensitive payloads inside Flask's signed client-side session cookie
resources:
  - title: Flask Official Tutorial
    url: https://flask.palletsprojects.com/en/stable/tutorial/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Flask Documentation — Application Factories
    url: https://flask.palletsprojects.com/en/stable/patterns/appfactories/
    type: read
    free: true
    checkedOn: "2026-12"
---

**Flask** is a minimalist WSGI microframework: it gives you routing, Jinja2 templating, signed sessions, and request/response plumbing while leaving database, auth, and project layout choices completely up to you.

That freedom is great for learning—and dangerous if left unstructured. Once an app grows past a single file, adopt two standard patterns immediately: the **application factory** (`create_app(config)`) so tests can spin up isolated app instances cleanly, and **Blueprints** to group routes by domain (`auth`, `billing`, `api`).

```python
def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_mapping(SECRET_KEY=os.environ["SECRET_KEY"])
    if test_config:
        app.config.update(test_config)
    app.register_blueprint(api_bp, url_prefix="/api")
    return app
```

Keep Flask's default session cookie small and non-sensitive (it is cryptographically **signed**, not encrypted—users can decode it!). In production, always deploy behind **Gunicorn** and a reverse proxy rather than Flask's dev server.

### Recap
- Use `create_app()` (application factory) and Blueprints so Flask apps stay testable and modular.
- Remember Flask cookies are signed, not encrypted—never store secrets inside `session`.
- Serve Flask in production with Gunicorn behind Nginx, never the built-in dev server.