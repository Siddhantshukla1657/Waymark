---
id: classical-ml-scikit-learn
title: Classical machine learning with scikit-learn
kind: learn
stage: core
baseHours: 16
prerequisites:
  - pandas-and-data-cleaning
  - ml-linear-algebra-and-calculus
lastReviewed: "2026-12-16"
summary: Train, tune, and interpret tabular ML models (linear/logistic regression, random forests, gradient boosting) using scikit-learn Pipelines.
whyItMatters: On structured tabular business data, gradient-boosted trees still routinely beat deep neural networks at a fraction of the compute cost.
whatToLearn:
  - Supervised learning (regression vs classification) and unsupervised clustering (k-means, PCA)
  - Linear/logistic regression, regularization (L1/L2), decision trees, Random Forests, and XGBoost/LightGBM
  - Preprocessing inside sklearn Pipeline and ColumnTransformer (scaling, one-hot encoding)
  - Hyperparameter tuning with cross-validation (GridSearchCV / RandomizedSearchCV)
howToLearn:
  - mode: read
    guidance: Work through Kaggle Learn Intro to Machine Learning and scikit-learn User Guide on Pipelines.
  - mode: build
    guidance: Train a baseline logistic regression and a gradient-boosted classifier on a tabular churn dataset wrapped in a single sklearn Pipeline.
proofOfSkill: Deliver a reproducible scikit-learn Pipeline predicting tabular churn/pricing with baseline dummy comparison, cross-validated ROC-AUC, and feature importance analysis.
commonMistakes:
  - Jumping straight to deep neural networks on a 10,000-row CSV table instead of LightGBM/Random Forest
  - Fitting StandardScaler on the whole dataset before splitting train/test
resources:
  - title: scikit-learn Official User Guide
    url: https://scikit-learn.org/stable/user_guide.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Kaggle Learn — Intro to Machine Learning
    url: https://www.kaggle.com/learn/intro-to-machine-learning
    type: drill
    free: true
    checkedOn: "2026-12"
---

Before training large neural networks, master **classical tabular ML**—it covers most industry business problems (fraud, churn, demand forecasting, credit scoring) and forces good experimental habits.

Always start with a trivial **dummy or linear baseline** first so you know what a simple model achieves in 5 seconds. Then move to tree ensembles (**Random Forests** and **Gradient Boosted Trees** like LightGBM/XGBoost), which handle non-linear interactions and mixed numerical/categorical tables effortlessly.

Wrap every preprocessing step (imputers, scalers, encoders) together with your estimator inside a `scikit-learn` **`Pipeline`**. That guarantees identical transformations run during cross-validation, testing, and production inference without accidentally leaking test-set statistics into training folds.

```python
pipe = Pipeline([
    ("prep", ColumnTransformer(...)),
    ("model", LogisticRegression(max_iter=1000)),
])
```

### Recap
- Always establish a fast simple baseline before tuning complex ensembles.
- On tabular data, gradient-boosted decision trees are usually the strongest default choice.
- Encapsulate preprocessing + estimator inside `Pipeline` so transformations never drift or leak.
