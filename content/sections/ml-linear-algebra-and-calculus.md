---
id: ml-linear-algebra-and-calculus
title: Linear algebra, vectors, and gradients for ML
kind: learn
stage: foundations
baseHours: 12
prerequisites:
  - python-for-data
lastReviewed: "2026-12-16"
summary: Build geometric intuition for vectors, dot products, matrices, and partial derivatives using NumPy rather than rote proofs.
whyItMatters: Dot products power embeddings and attention; gradients power every neural network training step.
whatToLearn:
  - Vectors, norms, cosine similarity, and matrix multiplication shapes
  - NumPy arrays, broadcasting rules, and avoiding Python loops over matrices
  - Derivatives, chain rule, partial gradients, and gradient descent intuition
  - Probability distributions and Bayes' theorem basics for classification
howToLearn:
  - mode: watch
    guidance: Watch 3Blue1Brown Essence of Linear Algebra (Chapters 1–4) and Essence of Calculus for geometric intuition.
  - mode: build
    guidance: Implement cosine similarity and 2-parameter linear regression gradient descent from scratch in NumPy.
proofOfSkill: Write a NumPy script implementing vectorized cosine similarity search across 1,000 vectors and gradient descent minimizing MSE loss on synthetic data.
commonMistakes:
  - Memorizing matrix formulas without tracking tensor shapes (m x n times n x k)
  - Trying to finish an entire university textbook before writing any Python ML code
resources:
  - title: 3Blue1Brown — Essence of Linear Algebra
    url: https://www.3blue1brown.com/topics/linear-algebra
    type: watch
    free: true
    checkedOn: "2026-12"
  - title: NumPy Official Quickstart
    url: https://numpy.org/doc/stable/user/quickstart.html
    type: read
    free: true
    checkedOn: "2026-12"
---

You do not need a mathematics degree before training your first model, yet three geometric ideas unlock almost everything in modern ML and AI: **vectors**, **matrix products**, and **gradients**.

A **vector** turns text, images, or user behaviour into coordinates in space. When you compare two document embeddings, you compute a **dot product** or **cosine similarity** to measure how closely they point in the same direction. When a model transforms features layer by layer, it multiplies input matrices by learned weight matrices—keeping track of `(batch, features)` shapes prevents 90% of deep-learning runtime crashes.

Finally, **gradient descent** uses the chain rule to nudge weights slightly downhill against the loss error on every training step.

```python
import numpy as np
similarity = (a @ b) / (np.linalg.norm(a) * np.linalg.norm(b))
```

### Recap
- Think of vectors as points/directions in space and dot products as similarity measures.
- Track matrix dimensions explicitly (`(N, D) @ (D, K) -> (N, K)`) across every transformation.
- Implement gradient descent once in NumPy to demystify how neural networks learn.
