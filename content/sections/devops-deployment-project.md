---
id: devops-deployment-project
title: Project — Automated IaC, CI/CD, and monitored deployment
kind: project
stage: depth
baseHours: 16
prerequisites:
  - infrastructure-as-code-terraform
  - ci-cd-basics
  - monitoring-prometheus-grafana
lastReviewed: "2026-12-16"
summary: Provision infrastructure via Terraform, automate tests and container builds in CI/CD, and deploy a monitored service behind TLS.
whyItMatters: Combining IaC, CI/CD, reverse-proxy TLS, and observability in one repo proves practical DevOps reliability end-to-end.
whatToLearn:
  - Structuring an infra + deploy repository with Terraform modules and CI workflows
  - Zero-downtime rolling updates and automated rollback triggers on failed health checks
  - Wiring Prometheus/Grafana dashboards alongside structured container logs
  - Testing disaster recovery (destroying and recreating staging cleanly from code)
howToLearn:
  - mode: build
    guidance: Wire Terraform + Docker Compose/Kubernetes + CI pipeline + Grafana monitoring for a sample API service.
  - mode: drill
    guidance: Simulate a broken deploy (failing /readyz) and verify the rollout pauses or rolls back cleanly.
proofOfSkill: A reproducible repo containing Terraform IaC, automated CI build/test pipeline, reverse-proxy TLS config, and Grafana RED dashboard JSON.
commonMistakes:
  - Leaving manual setup steps undocumented so recreating the environment fails
  - Neglecting automated backup verification for the database volume
resources:
  - title: Docker Compose Production Guides
    url: https://docs.docker.com/compose/how-tos/production/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Google SRE Book — Practical Alerting
    url: https://sre.google/sre-book/practical-alerting/
    type: read
    free: true
    checkedOn: "2026-12"
---

Tie the whole DevOps lifecycle together in one reproducible deployment repo. Provision the base network, storage bucket, and compute resources declaratively with Terraform; configure an Nginx/Caddy reverse proxy terminating HTTPS; build and test the container image automatically in CI; and ship live Prometheus/Grafana RED metrics alongside it.

The true test of infrastructure automation is **destruction**: spin up a fresh staging environment from scratch using only your Terraform + CI scripts, verify `/readyz` and metrics work, then tear it down cleanly without leftover orphaned volumes or rules.

Document an honest **runbook** in `docs/runbook.md` covering three real failures: database connection exhaustion, expired certificate/bad Nginx config, and disk full.

```text
Git commit -> CI test & build -> Terraform apply -> Rolling deploy -> /readyz + Grafana RED check
```

### Recap
- Prove reproducibility by spinning up and tearing down a complete staging stack from code alone.
- Verify health checks block bad rollouts before traffic shifts to broken containers.
- Include a practical 3-scenario operational runbook alongside your IaC and CI configs.
