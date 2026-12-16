---
id: pandas-and-data-cleaning
title: Data cleaning and analysis with pandas
kind: learn
stage: core
baseHours: 12
prerequisites:
  - python-for-data
  - sql-fundamentals
lastReviewed: "2026-12-16"
summary: Load, filter, merge, reshape, and clean messy real-world datasets using vectorized pandas and NumPy operations.
whyItMatters: Real datasets always arrive with missing values, inconsistent timestamps, and duplicates; 70% of data work is reliable cleaning.
whatToLearn:
  - Series, DataFrames, loc/iloc indexing, and vectorized operations (no slow iterrows)
  - Handling missing data (isna, fillna, dropna) and deduplicating records cleanly
  - GroupBy aggregations, pivot_table, merge/join, and datetime parsing
  - Chaining readable cleaning pipelines and checking row-count invariants after joins
howToLearn:
  - mode: read
    guidance: Work through Kaggle Learn Pandas and the official pandas 10-minute / indexing guides.
  - mode: build
    guidance: Clean a real messy public dataset (missing prices, mixed date formats, duplicate IDs) into an analysis-ready Parquet/CSV file.
proofOfSkill: Write a vectorized pandas cleaning pipeline with zero iterrows() loops that verifies row counts before/after merges and outputs a clean monthly cohort summary.
commonMistakes:
  - Looping over DataFrame rows with iterrows() instead of vectorized column expressions
  - Ignoring SettingWithCopyWarning and silently failing to mutate a DataFrame slice
  - Merging tables without checking for many-to-many key duplication
resources:
  - title: pandas Official Documentation — Getting Started
    url: https://pandas.pydata.org/docs/getting_started/index.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Kaggle Learn — Pandas
    url: https://www.kaggle.com/learn/pandas
    type: drill
    free: true
    checkedOn: "2026-12"
---

Never trust a raw dataset. Dates arrive in three formats, revenue strings contain `"₹1,200"` or `"N/A"`, and duplicate customer rows inflate averages silently. **pandas** lets you inspect, clean, and reshape tables reliably in reproducible code.

Two habits distinguish clean pandas work from fragile notebooks. First, **avoid `iterrows()` loops**: express filtering and math as vectorized column operations (`df["net"] = df["gross"] - df["tax"]`), which are often 100× faster and far clearer. Second, always assert row counts before and after `.merge()` calls using `validate="many_to_one"` so unexpected duplicate keys blow up loudly instead of doubling revenue totals!

```python
orders = raw_orders.merge(
    customers, on="customer_id", how="left", validate="many_to_one"
)
```

### Recap
- Express transformations as vectorized column operations—never loop row-by-row with `iterrows()`.
- Use `.merge(..., validate="many_to_one")` and explicit row-count checks so joins never multiply totals silently.
- Document every missing-value and deduplication rule explicitly in code.
