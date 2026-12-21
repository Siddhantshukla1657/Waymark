---
id: fde-evals-tracing-and-guardrails
title: Evals, tracing, and production guardrails
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - llm-prompting-evals-and-agents
  - logging-and-observability
lastReviewed: "2026-12-21"
summary: Prove AI systems work with customer-defined golden datasets, automated graders, regression tests, OpenTelemetry tracing, and runtime guardrails.
whyItMatters: Without objective evals and traces, every prompt update, model upgrade, or data shift becomes guesswork in front of a paying customer.
whatToLearn:
  - Turning fuzzy customer expectations into measurable success criteria and golden datasets
  - "Automated grading: deterministic checks, reference metrics, and calibrated LLM-as-judge rubrics"
  - End-to-end LLM tracing (prompts, retrieved chunks, tool calls, token cost, latency)
  - Online feedback loops, drift detection, input/output guardrails, and SLO incident playbooks
howToLearn:
  - mode: read
    guidance: Read OpenTelemetry GenAI observability guidance and Anthropic/OpenAI eval engineering guides.
  - mode: build
    guidance: Add structured trace spans and a regression eval script checking faithfulness and schema compliance across a 30-case golden dataset.
proofOfSkill: Ship an evaluation and tracing pipeline that runs automatically on prompt changes, flags faithfulness regressions, and emits per-request cost and latency spans.
commonMistakes:
  - Using an uncalibrated LLM-as-judge without checking its agreement rate against human labels
  - Logging only the final answer while omitting the retrieved chunks and tool arguments needed to debug failures
  - Defining eval metrics internally without getting customer sign-off on what "good enough to ship" means
resources:
  - title: Anthropic — Demystifying Evals for AI Agents
    url: https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OpenTelemetry Documentation — Observability Concepts
    url: https://opentelemetry.io/docs/concepts/
    type: read
    free: true
    checkedOn: "2026-12"
---

Customers do not trust AI systems because a demo looked impressive twice; they trust them because you can **measure regressions** and **explain every failure** in production.

Start every deployment by agreeing on a small **golden dataset** (30–100 real examples covering happy paths, edge cases, and "should refuse" cases). Grade outputs deterministically wherever possible—valid JSON, existing citation IDs, exact enum values—and reserve **LLM-as-judge** rubrics for open-ended faithfulness or tone checks after calibrating against human reviewers.

In production, capture **structured traces** linking every user turn to the exact prompt version, retrieved document IDs, tool arguments, latency, and token cost. Pair those traces with lightweight runtime **guardrails** (schema validation, PII checks, timeout fallbacks) and explicit **SLOs** so drift triggers alerts before users complain.

```json
{"trace_id":"tr_91","prompt_ver":"v4","citations":3,"faithfulness":0.94,"latency_ms":1420}
```

### Recap
- Define success criteria and golden datasets jointly with the customer before hardening.
- Prefer deterministic code assertions first, and calibrate LLM-as-judge graders against human labels.
- Trace prompts, retrieved chunks, tool calls, cost, and latency together for rapid debugging.