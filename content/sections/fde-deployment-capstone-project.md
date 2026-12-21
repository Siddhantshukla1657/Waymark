---
id: fde-deployment-capstone-project
title: Project - End-to-end AI deployment
kind: project
stage: depth
baseHours: 18
prerequisites:
  - fde-data-pipelines-and-messy-data
  - fde-rag-access-control-and-agent-workflows
  - fde-evals-tracing-and-guardrails
  - fde-ai-security-and-compliance
  - docker-containers
  - ci-cd-basics
  - fde-customer-discovery-and-product-sense
lastReviewed: "2026-12-21"
summary: Build and containerize a production-style enterprise AI deployment with messy data ingestion, ACL-aware RAG, guarded tool calling, golden evals, and handoff docs.
whyItMatters: Portfolios for FDE roles stand out when they demonstrate real integration reliability, security boundaries, measured evals, and operator readiness—not just a chatbot UI.
whatToLearn:
  - Integrating an unreliable external API connector with retries, backoff, and idempotent ingestion
  - Enforcing tenant/role ACL filters inside hybrid RAG with verifiable source citations
  - Adding a bounded tool-calling workflow with human approval for state changes
  - Packaging with Docker, CI checks, automated golden evals, trace logs, and an operator runbook
howToLearn:
  - mode: build
    guidance: Build the complete pipeline locally using FastAPI/Python, PostgreSQL + pgvector, Docker Compose, and a clean evaluation script.
  - mode: read
    guidance: Review your own data-flow diagram and runbook as if you were handing the repo to a new on-call engineer.
proofOfSkill: Ship a public GitHub repository with one-command Docker startup, passing CI tests, a golden eval report table, architecture/data-flow diagram, and a handoff runbook.
commonMistakes:
  - Spending 80% of the time styling a chat interface while skipping ACL tests, evals, and retry logic
  - Hardcoding API keys or omitting `.env.example` and reproducible startup instructions
  - Claiming the system works without publishing actual eval pass rates, latency, and known failure modes
resources:
  - title: Docker Compose Official Documentation
    url: https://docs.docker.com/compose/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: pgvector Documentation (PostgreSQL Vector Search)
    url: https://github.com/pgvector/pgvector
    type: read
    free: true
    checkedOn: "2026-12"
---

This capstone pulls together the full technical and operational scope of an AI Forward Deployed Engineer in one coherent repository.

Build a **private enterprise knowledge & workflow assistant** over a realistic messy corpus (for example: multi-format policy PDFs, CSV tickets, and a mock third-party CRM API that injects random `429`/`503` errors). Your deployed stack should include:

- **Resilient ingestion:** schema validation, quarantine log for bad records, retries with jitter, and idempotent re-runs.
- **Permission-aware RAG:** hybrid keyword + vector search (`pgvector`) enforcing `tenant_id` and role ACL filters in SQL before generation, with exact citations.
- **Guarded actions:** at least one tool call requiring explicit human confirmation and writing an immutable audit log entry.
- **Evals & handoff:** a 30+ case golden eval suite running in CI, structured trace logs, Docker Compose deployment, and a 1-page operator runbook plus security data-flow diagram.

### Recap
- Prioritize reliability, ACL security, and measured evals over flashy chat styling.
- Demonstrate end-to-end ownership: reproducible startup, CI checks, traces, and handoff docs.
- Document measured eval scores, latency, and known limits honestly in the README.