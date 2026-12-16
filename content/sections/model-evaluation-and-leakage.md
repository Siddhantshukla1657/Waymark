---
id: model-evaluation-and-leakage
title: Model evaluation, validation splits, and data leakage
kind: learn
stage: core
baseHours: 8
prerequisites:
  - classical-ml-scikit-learn
  - descriptive-stats-and-ab-testing
lastReviewed: "2026-12-16"
summary: Catch data leakage, choose the right evaluation metric for imbalanced classes, and design honest time-aware validation splits.
whyItMatters: An accuracy score of 99% means nothing if your dataset is 99% negative or future timestamps leaked into training features.
whatToLearn:
  - Train/validation/test splits, stratified k-fold, and time-series forward splits
  - Common data leakage traps (scaling before split, target-encoded leaks, future features)
  - Precision, recall, F1, PR-AUC vs ROC-AUC on imbalanced datasets, and RMSE/MAE for regression
  - Overfitting vs underfitting diagnostics via learning curves
howToLearn:
  - mode: read
    guidance: Read scikit-learn cross-validation and model evaluation metric docs carefully.
  - mode: drill
    guidance: Inspect an imbalanced fraud dataset (1% positive) and tune the decision threshold for business precision/recall tradeoffs.
proofOfSkill: Identify and fix two planted leakage bugs in a sample notebook and plot precision-recall curves comparing thresholds on an imbalanced dataset.
commonMistakes:
  - Using random train_test_split on time-ordered events (predicting past from future)
  - Reporting raw accuracy on 98:2 imbalanced classes
  - Tuning hyperparameters repeatedly on the final test holdout set
resources:
  - title: scikit-learn Docs — Cross-validation and Evaluating Estimators
    url: https://scikit-learn.org/stable/modules/cross_validation.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Google Developers — Machine Learning Crash Course (Classification Metrics)
    url: https://developers.google.com/machine-learning/crash-course/classification
    type: read
    free: true
    checkedOn: "2026-12"
---

A suspiciously amazing validation score (`0.99 AUC` on real noisy human data) usually means **data leakage**, not genius feature engineering. Leakage happens whenever information that would not exist at prediction time sneaks into training—such as fitting a scaler on the full dataset, shuffling time-series rows randomly, or including a column updated *after* the event occurred (like `refund_issued_at` when predicting order fraud).

Match your **split** to reality: use `StratifiedKFold` for static imbalanced classification, `GroupKFold` when one user appears in multiple rows, and chronological cutoffs whenever predictions happen over time.

Finally, stop defaulting to raw accuracy. On 1% fraud detection, predicting "no fraud" forever hits 99% accuracy while catching zero fraud. Optimize **PR-AUC**, **F1**, or business-weighted precision/recall thresholds instead.

```python
from sklearn.model_selection import TimeSeriesSplit
tscv = TimeSeriesSplit(n_splits=5)
```

### Recap
- Treat unrealistically high validation scores as an immediate red flag for data leakage.
- Respect time order and entity grouping (`TimeSeriesSplit`, `GroupKFold`) when splitting data.
- Pick metrics aligned with class imbalance and business cost (PR-AUC, recall@precision, MAE).
