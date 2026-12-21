---
id: fde-customer-discovery-and-product-sense
title: Customer discovery, demos, and product sense
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - fde-role-and-deployment-lifecycle
lastReviewed: "2026-12-21"
summary: Run structured discovery interviews, scope realistic milestones, communicate AI limits clearly, and ship demos, docs, and handoff runbooks that drive adoption.
whyItMatters: Brilliant engineering still fails if you solve the wrong problem, overpromise AI reliability, or leave no runbooks when handing off to the customer.
whatToLearn:
  - Discovery interviews, stakeholder mapping, and separating stated requests from root business problems
  - Scoping, statements of work (SOWs), saying no constructively, and managing expectations
  - Explaining probabilistic AI behavior, error rates, and ROI to non-technical executives
  - Writing clear design docs, live demos that persuade, user training, and handoff runbooks
howToLearn:
  - mode: read
    guidance: Study practical guides on technical writing, discovery interviews, and software product scoping.
  - mode: build
    guidance: Write a 1-page scope memo and a concise handoff runbook for a hypothetical enterprise AI deployment.
proofOfSkill: Deliver a discovery summary, 90-day scoped milestone plan (with explicit non-goals), and an operator runbook covering common failure modes and escalation paths.
commonMistakes:
  - Accepting every feature request as a "must-have" instead of negotiating a thin walking skeleton first
  - Demoing only cherry-picked happy paths and losing credibility the first time a real user hits an edge case
  - Writing technical jargon to executives instead of tying accuracy and latency directly to business ROI
resources:
  - title: Google Technical Writing Courses
    url: https://developers.google.com/tech-writing
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Stripe Engineering — Writing Design Docs & Operational Guides
    url: https://stripe.com/docs
    type: read
    free: true
    checkedOn: "2026-12"
---

The hardest bugs in forward-deployed work are rarely syntax errors—they are **misaligned expectations**. Stakeholders often arrive asking for "an AI agent" when the real bottleneck is manual data entry, broken handoffs, or unclear business rules.

During **discovery**, map who owns the budget, who controls data access, and who actually uses the tool daily. Translate their pain into a concrete **walking skeleton** with explicit non-goals, a target ROI metric, and clear milestones. Choose the **paved road** (existing reliable platform patterns) over custom gravel-road hacks unless the business payoff clearly justifies the maintenance debt.

When communicating with executives, explain AI probabilistically: show exact measured accuracy, describe failure modes honestly, and propose guardrails or human review where errors are costly. Before rolling off, leave behind crisp **runbooks**, rollback steps, and monitoring dashboards so the customer's team owns the system confidently.

### Recap
- Map stakeholders and uncover the real operational bottleneck before writing architecture code.
- Scope tightly with explicit non-goals and tie engineering trade-offs directly to business ROI.
- Leave clear runbooks, honest limitation notes, and escalation paths for smooth handoff.