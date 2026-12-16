---
id: monitoring-prometheus-grafana
title: Metrics, alerting, and incident response
kind: learn
stage: depth
baseHours: 10
prerequisites:
  - docker-containers
  - reverse-proxies-and-tls
lastReviewed: "2026-12-16"
summary: Instrument RED metrics (Rate, Errors, Duration), build clean Prometheus/Grafana dashboards, and write actionable runbooks.
whyItMatters: Alerts that page engineers at 3 AM for harmless CPU spikes cause alert fatigue; symptom-based SLO alerts protect uptime calmly.
whatToLearn:
  - "Three pillars of observability: logs, metrics, and distributed traces"
  - RED method (Request Rate, Error Rate, Duration percentiles p95/p99)
  - Scraping `/metrics` with Prometheus and visualizing thresholds in Grafana
  - Writing blameless postmortems and concise incident runbooks
howToLearn:
  - mode: read
    guidance: Read Prometheus documentation on metric types (Counter, Gauge, Histogram) and Google SRE alerting philosophy.
  - mode: build
    guidance: Spin up Prometheus + Grafana in Docker Compose scraping a sample API's request latency histogram and 5xx rate.
proofOfSkill: Configure a working Prometheus + Grafana Compose stack showing live RPS, 5xx error percentage, and p95 latency panels with one threshold alert rule.
commonMistakes:
  - Averaging latency instead of tracking p95/p99 histograms (averages hide painful tail spikes)
  - Creating high-cardinality metric labels (like user_id or request_id) that blow up Prometheus memory
resources:
  - title: Prometheus Official Documentation — Metric Types
    url: https://prometheus.io/docs/concepts/metric_types/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Google SRE Book — Monitoring Distributed Systems
    url: https://sre.google/sre-book/monitoring-distributed-systems/
    type: read
    free: true
    checkedOn: "2026-12"
---

Good monitoring answers one question fast: **are users experiencing errors or slowness right now?** Instrument every service with the **RED metrics**—**Rate** (requests per second), **Errors** (5xx ratio), and **Duration** (p95/p99 latency histograms, never bare averages that hide slow tail outliers).

Watch label **cardinality** in Prometheus closely: `status="500"` or `route="/api/orders"` has a tiny fixed set of values and works great; putting `user_id` or raw URLs with IDs into a metric label creates millions of time series and crashes your metrics server.

Alert on user-facing symptoms (error budget burn, `/readyz` down, disk > 90%) paired with a short **runbook** link explaining what to check first, rather than noisy CPU alerts.

```promql
histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))
```

### Recap
- Measure Rate, Errors, and p95/p99 Duration histograms—averages mask tail latency pain.
- Keep Prometheus metric labels low-cardinality (route templates and status families, never user IDs).
- Pair symptom-based alerts with concise runbooks and blameless postmortems.
