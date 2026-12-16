---
id: cyber-blue-soc-detection-project
title: "Project — Home SOC lab, Sigma detections, and incident report"
kind: project
stage: depth
baseHours: 12
prerequisites:
  - cyber-blue-threat-hunting-drills
lastReviewed: "2026-12-16"
summary: Build a local container lab generating web, Linux, and DNS telemetry, fire simulated attacks, catch them with Sigma rules, and write an incident report.
whyItMatters: Demonstrating end-to-end blue-team engineering (log pipeline -> attack simulation -> verified alert -> triage report) stands out strongly for SOC and SecOps roles.
whatToLearn:
  - Deploying a lightweight local log stack (e.g., Wazuh/Elastic/Loki or Python Sigma evaluator) over Docker Compose
  - Simulating benign traffic alongside controlled attack steps (brute force, web exploit, persistence)
  - Verifying detection coverage and measuring alert false-positive noise
  - Writing a clean post-incident report with containment and hardening steps
howToLearn:
  - mode: build
    guidance: Spin up an isolated Docker lab with a vulnerable web container, log shipper, and detection engine; simulate 3 attack steps and verify alerts trigger cleanly.
  - mode: drill
    guidance: Write a short detection engineering README documenting rule logic, test logs, and hardening recommendations.
proofOfSkill: A reproducible local detection lab repo with 4 working detection rules, simulated attack log fixtures, automated rule tests, and a sample incident triage report.
commonMistakes:
  - Installing an oversized 16 GB enterprise SIEM stack that crashes your laptop instead of a lean container setup
  - Writing rules that never get tested against real simulated attack + benign log fixtures
resources:
  - title: Wazuh Open Source Security Platform Docs
    url: https://documentation.wazuh.com/current/index.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: SigmaHQ — Rule Testing and Usage Guide
    url: https://sigmahq.io/docs/
    type: read
    free: true
    checkedOn: "2026-12"
---

Nothing proves blue-team readiness like building a small, reproducible **purple-team detection lab** on your own machine. Keep hardware footprint modest: use Docker Compose to boot a target web/Linux container shipping JSON logs to a lightweight collector (Wazuh, Loki, or Elastic/OpenSearch single-node), plus a small script replaying both normal traffic and three attack scenarios.

Test each detection rule like unit-tested software: store anonymized sample attack log fixtures right inside your repository alongside benign baseline fixtures, prove your rules fire on all three attacks with zero benign alerts, and write a clean **Incident Summary + Hardening Report** closing each gap.

```text
Lab loop: Benign + Attack replay -> Centralized JSON logs -> Sigma/SIEM alerts -> Triage report
```

### Recap
- Keep your home SOC lab lightweight enough to boot reliably in Docker Compose on your laptop.
- Test detection rules against both attack log fixtures and normal traffic to verify low false positives.
- Pair every detection rule with clear triage steps and long-term hardening fixes.
