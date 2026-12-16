---
id: descriptive-stats-and-ab-testing
title: Applied statistics and A/B testing
kind: learn
stage: core
baseHours: 10
prerequisites:
  - pandas-and-data-cleaning
lastReviewed: "2026-12-16"
summary: Interpret distributions, medians vs means, confidence intervals, p-values, and sample sizes so experiments do not mislead teams.
whyItMatters: Average metrics on skewed data and underpowered A/B tests routinely cause teams to ship harmful product changes.
whatToLearn:
  - Mean vs median vs percentiles (p50, p90, p99) on skewed revenue/latency data
  - Variance, standard deviation, correlation vs causation, and Simpson's paradox
  - "Hypothesis testing: null hypothesis, p-values, confidence intervals, Type I/II errors"
  - "A/B test design: sample size, minimum detectable effect, and stopping peeking bias"
howToLearn:
  - mode: read
    guidance: Study Seeing Theory or StatQuest explanations of distributions, confidence intervals, and p-values.
  - mode: build
    guidance: Analyze a simulated A/B checkout dataset in Python, computing conversion lift, 95% confidence interval, and p-value.
proofOfSkill: Compute and interpret an A/B test result in Python reporting sample sizes, 95% confidence interval for conversion lift, p-value, and a plain-English ship/no-ship recommendation.
commonMistakes:
  - Reporting only the mean on heavily skewed income or session-duration data
  - Stopping an A/B test early the moment p < 0.05 appears (peeking problem)
  - Confusing statistical significance (tiny 0.1% lift with huge N) with practical business impact
resources:
  - title: Seeing Theory — Visual Introduction to Probability and Statistics
    url: https://seeing-theory.brown.edu/
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: Evan Miller — How Not To Run an A/B Test
    url: https://www.evanmiller.org/how-not-to-run-an-ab-test.html
    type: read
    free: true
    checkedOn: "2026-12"
---

A single average can lie effortlessly. If nine users spend `₹100` and one enterprise buyer spends `₹1,00,000`, the mean jumps to `₹10,090`—a number representing nobody. Always inspect distributions alongside **median (p50)** and **p90/p95** percentiles before summarizing skewed metrics.

When evaluating product experiments (**A/B tests**), remember two discipline rules: decide your required sample size *before* launching based on the minimum lift worth shipping, and **do not peek and stop early** just because day-2 numbers look exciting. Repeated peeking inflates false positives dramatically.

Always report a **confidence interval** alongside the p-value so stakeholders see both the uncertainty range and whether the effect size is actually large enough to matter.

```text
Report: Control 4.2% vs Variant 4.9% (+0.7 pp, 95% CI [+0.2, +1.2], p = 0.008) -> Ship
```

### Recap
- Pair medians and percentiles with means whenever data is skewed by outliers.
- Fix A/B test sample size upfront and avoid peeking early to declare premature winners.
- Report confidence intervals and practical effect sizes, not bare p-values alone.
