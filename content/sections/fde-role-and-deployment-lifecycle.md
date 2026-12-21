---
id: fde-role-and-deployment-lifecycle
title: FDE role and deployment lifecycle
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - terminal-and-shell
  - git-basics
lastReviewed: "2026-12-21"
summary: Understand how Forward Deployed Engineers operate inside customer environments across discovery, scoping, prototyping, hardening, rollout, and handoff.
whyItMatters: An AI FDE is judged by shipped customer outcomes in messy real-world environments rather than isolated demos or internal tickets.
whatToLearn:
  - How the FDE role differs from SWE, solutions architect, and consulting (Palantir Dev/Delta/Echo model)
  - The 8-stage deployment lifecycle from discovery and scoping through rollout and handoff
  - Working with incomplete access, legacy systems, and ambiguous business goals
  - Turning repeated customer deployments into reusable platform feedback for product teams
howToLearn:
  - mode: read
    guidance: Study Palantir's engineering blog posts on Forward Deployed Engineers and public AI FDE role write-ups.
  - mode: build
    guidance: Draft a one-page deployment plan walking a hypothetical customer project through all eight lifecycle stages with clear exit criteria.
proofOfSkill: Write a concise 1-page deployment lifecycle brief defining discovery questions, access requirements, walking-skeleton milestone, hardening gates, and handoff artifacts.
commonMistakes:
  - Building a polished demo on synthetic data before securing real customer data access
  - Shipping one-off hacks forever without feeding recurring patterns back into the core product
  - Skipping explicit handoff criteria and becoming permanent tier-1 support for one customer
resources:
  - title: Palantir Blog — A Day in the Life of a Forward Deployed Engineer
    url: https://blog.palantir.com/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OpenAI — Building AI Products and Engineering Practices
    url: https://developers.openai.com/
    type: read
    free: true
    checkedOn: "2026-12"
---

A **Forward Deployed Engineer (FDE)** embeds directly with customers to turn a core product or AI capability into a working production system inside real constraints. Unlike traditional backend engineering where specs arrive pre-scoped, FDEs operate inside ambiguity: messy data, strict security reviews, legacy APIs, and sceptical stakeholders.

The classic deployment lifecycle moves through eight deliberate stages:

| Stage | Primary goal |
| --- | --- |
| Discovery & Scoping | Identify the real bottleneck, success metric, and 90-day boundary |
| Access & Prototype | Secure real data and ship a thin walking skeleton quickly |
| Hardening & Rollout | Add evals, security controls, observability, and staged launch |
| Handoff & Expansion | Deliver runbooks so customer teams can operate independently |

Think of your work as a dual loop: solve the customer's immediate outcome with production-grade pragmatism, then extract the reusable pattern so the next deployment takes half the time.

### Recap
- FDEs own end-to-end customer outcomes, not just pull requests inside a single repository.
- Progress through discovery, access, prototype, hardening, rollout, and handoff with explicit exit gates.
- Always feed recurring deployment friction back to core product and platform teams.