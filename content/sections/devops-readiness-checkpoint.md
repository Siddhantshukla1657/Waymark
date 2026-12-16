---
id: devops-readiness-checkpoint
title: Checkpoint — Cloud, debugging, and SRE readiness
kind: checkpoint
stage: depth
baseHours: 4
prerequisites:
  - devops-deployment-project
  - kubernetes-core
lastReviewed: "2026-12-16"
summary: Practice systematic Linux/network troubleshooting scenarios and review cloud cost, IAM, and Kubernetes tradeoffs.
whyItMatters: DevOps interviews love live "a service is returning 502 Bad Gateway—walk me through how you debug it" scenarios.
whatToLearn:
  - Layered troubleshooting (DNS -> TLS -> Reverse Proxy -> App port -> DB/Disk/OOM)
  - Explaining container networking, CI/CD security, and IaC state tradeoffs
  - Auditing your cloud accounts to ensure zero forgotten paid resources remain running
howToLearn:
  - mode: drill
    guidance: Practice walking step-by-step through debugging 502 Bad Gateway, DNS propagation delay, and CrashLoopBackOff pods.
  - mode: read
    guidance: Review your deployment repo's runbook and Terraform plan outputs.
proofOfSkill: Deliver a structured 5-minute incident walkthrough for a 502 outage and confirm all personal cloud sandbox resources have billing alerts and clean teardown.
commonMistakes:
  - Restarting servers immediately before checking logs, `ss -tulpn`, `df -h`, or `dmesg` OOM kills
  - Leaving unused NAT Gateways or load balancers running in cloud sandboxes
resources:
  - title: Julia Evans — Linux Debugging Tools (Networking & Processes)
    url: https://jvns.ca/blog/2017/04/17/list-of-linux-debugging-tools/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Google SRE Book — Effective Troubleshooting
    url: https://sre.google/sre-book/effective-troubleshooting/
    type: read
    free: true
    checkedOn: "2026-12"
---

When an interviewer asks *"Our site suddenly returns `502 Bad Gateway`—what do you check?"*, walk the request path systematically instead of guessing randomly: (1) check recent deploys or config changes; (2) check DNS and TLS termination at the reverse proxy (`nginx -t`, error logs); (3) check whether the upstream app process is alive and listening (`ps`, `ss -tulpn`, `kubectl get pods`); and (4) inspect app logs, disk space (`df -h`), and memory OOM kills (`dmesg`).

Never reboot blindly before gathering logs—rebooting destroys clues if the same memory leak or bad config triggers again ten minutes later.

Finally, audit your personal cloud sandbox to tear down idle load balancers, NAT gateways, and unattached disks so learning stays inside free-tier limits.

```text
502 debug path: Recent change? -> Proxy logs -> Upstream process/port -> App logs / DB / Disk / OOM
```

### Recap
- Debug outages layer by layer from edge proxy inward before restarting services blindly.
- Know the exact diagnostic commands (`dig`, `curl -v`, `ss -tulpn`, `df -h`, `journalctl`).
- Clean up idle sandbox cloud resources regularly and keep billing alerts active.
