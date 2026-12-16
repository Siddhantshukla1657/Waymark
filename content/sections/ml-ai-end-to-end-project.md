---
id: ml-ai-end-to-end-project
title: Project — End-to-end ML or RAG application
kind: project
stage: depth
baseHours: 20
prerequisites:
  - llm-prompting-evals-and-agents
  - ml-model-serving-and-mlops
lastReviewed: "2026-12-16"
summary: Build, evaluate, containerize, and deploy a full ML or RAG service complete with an automated evaluation harness and error analysis.
whyItMatters: End-to-end AI projects showing honest eval metrics and deployed APIs stand far above generic Kaggle copy-paste notebooks.
whatToLearn:
  - Scoping an ML/AI problem with measurable offline evals and clear failure modes
  - Building reproducible data/indexing scripts, FastAPI serving, and Docker packaging
  - "Error analysis: inspecting the top 10 failure cases and documenting what improved metrics"
  - Deploying with rate limits, timeouts, and clean documentation
howToLearn:
  - mode: build
    guidance: Build either a hybrid-search RAG assistant over technical docs with 30 automated evals OR a tabular predictor with FastAPI serving + drift checks.
  - mode: drill
    guidance: Document baseline vs improved metrics across at least 2 iterations in your README.
proofOfSkill: A containerized ML/AI service with reproducible training/indexing script, >= 25 automated eval cases, error-analysis notes, and working HTTP API.
commonMistakes:
  - Presenting only a happy-path screenshot with zero evaluation metrics or failure analysis
  - Hardcoding personal API keys or massive model files directly into Git commits
resources:
  - title: Made With ML — End-to-End ML System Design
    url: https://madewithml.com/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: FastAPI Deployment with Docker Docs
    url: https://fastapi.tiangolo.com/deployment/docker/
    type: read
    free: true
    checkedOn: "2026-12"
---

Choose one focused problem you can measure objectively: either a **grounded RAG tool** over a real technical documentation corpus, or a **tabular prediction API** solving a practical forecasting/classification problem.

What sets standout AI portfolios apart is **iterative measurement**. Record your baseline score first (`recall@5 = 0.62`, or baseline logistic regression `ROC-AUC = 0.74`), inspect ten concrete failure cases to see *why* they broke, apply one targeted fix (hybrid BM25 + semantic chunking, or better feature engineering), and show the measured gain in your `README`.

Package inference behind a clean FastAPI + Docker service with strict input schemas and automated smoke + eval tests.

```text
Baseline -> Error analysis (10 failures) -> Targeted fix -> Re-run evals -> Containerized API
```

### Recap
- Measure a simple baseline first and log metric gains across concrete iterations.
- Include error analysis of real failure cases—it demonstrates engineering judgment.
- Ship clean Dockerized inference with reproducible setup and zero committed secrets or huge binaries.
