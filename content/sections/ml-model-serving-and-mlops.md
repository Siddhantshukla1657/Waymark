---
id: ml-model-serving-and-mlops
title: Model serving, monitoring, and MLOps basics
kind: learn
stage: depth
baseHours: 10
prerequisites:
  - docker-containers
  - embeddings-and-rag-systems
lastReviewed: "2026-12-16"
summary: Package trained models behind typed FastAPI endpoints, version artifacts, and monitor latency and prediction drift in production.
whyItMatters: A model trapped inside a Jupyter notebook creates zero value; reliable serving and drift checks keep it healthy after launch.
whatToLearn:
  - Exporting and versioning model artifacts (ONNX/safetensors/joblib) + preprocessing pipelines
  - Serving inference via FastAPI + Pydantic validation inside Docker containers
  - Batching vs real-time inference, request timeouts, and p95 latency budgets
  - Logging predictions, input schema drift, and feedback loops for retraining
howToLearn:
  - mode: read
    guidance: Read FastAPI documentation and Chip Huyen / Google MLOps serving guides.
  - mode: build
    guidance: Wrap a trained scikit-learn or embedding model in a containerized FastAPI service with /predict and /readyz endpoints.
proofOfSkill: Run a Dockerized FastAPI model server accepting validated JSON payloads, returning predictions with p95 latency < 50 ms locally, and logging structured prediction metadata.
commonMistakes:
  - Loading the 500 MB model inside the request handler instead of once at server startup (lifespan)
  - Serving raw predictions without logging feature versions or catching missing/out-of-range inputs
resources:
  - title: FastAPI Official Documentation
    url: https://fastapi.tiangolo.com/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Made With ML — MLOps Course (Testing & Serving)
    url: https://madewithml.com/
    type: read
    free: true
    checkedOn: "2026-12"
---

Getting a model from a notebook to production mostly comes down to solid backend engineering. Save the **entire preprocessing + model pipeline** as a versioned artifact rather than just model weights, so feature scaling or tokenization never drifts between training and serving.

In **FastAPI**, load the model once during application startup (`lifespan` context manager) and share it across requests—never reload weights from disk per HTTP call. Validate incoming feature payloads strictly with **Pydantic** so missing values or swapped column types return clear `422` errors before crashing NumPy or PyTorch.

Package the service in a clean Docker container and log input summaries, model version tag, and latency on every prediction so silent distribution drift is visible early.

```python
@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.model = joblib.load("artifacts/model-v1.joblib")
    yield
```

### Recap
- Version preprocessing steps together with model weights as one reproducible artifact.
- Load models once at FastAPI startup (`lifespan`), never inside request handlers.
- Log prediction inputs, latency, and model version to detect drift early.
