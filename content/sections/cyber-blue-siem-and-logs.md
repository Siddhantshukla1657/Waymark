---
id: cyber-blue-siem-and-logs
title: "Blue team: Log telemetry, SIEM, and detection rules"
kind: learn
stage: core
baseHours: 12
prerequisites:
  - cyber-traffic-analysis-wireshark
  - web-security-owasp
lastReviewed: "2026-12-16"
summary: Collect Linux auth, web proxy, and DNS logs centrally, normalize fields, and write low-noise Sigma/SIEM detection rules.
whyItMatters: You cannot defend what you do not log; turning raw noise into reliable high-signal alerts is the core SOC and detection-engineering skill.
whatToLearn:
  - Essential telemetry sources (Linux auth.log/auditd, Nginx access/error, DNS queries, cloud IAM audit trails)
  - SIEM ingestion, timestamp normalization (UTC), and correlation queries
  - Writing detection rules with Sigma syntax mapped to MITRE ATT&CK tactics
  - Tuning false positives so SOC analysts trust alerts
howToLearn:
  - mode: read
    guidance: Read Sigma rule specification basics and MITRE ATT&CK matrix overview.
  - mode: build
    guidance: Spin up a lightweight local log pipeline (or parse sample auth + web logs) and write 3 Sigma/query rules for brute-force, web path fuzzing, and sudo abuse.
proofOfSkill: Author 3 Sigma or SIEM detection queries matching simulated attack logs (SSH brute force, SQLi/path probe, unexpected sudo) with zero false positives on normal traffic logs.
commonMistakes:
  - Alerting on every single failed login instead of thresholded bursts or anomalous impossible logins
  - Neglecting clock synchronization (UTC) across servers, making incident timelines impossible to correlate
resources:
  - title: SigmaHQ — Generic Signature Format for SIEM Systems
    url: https://sigmahq.io/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MITRE ATT&CK Matrix (Enterprise)
    url: https://attack.mitre.org/
    type: read
    free: true
    checkedOn: "2026-12"
---

Defenders rarely suffer from too little data—they drown in millions of noisy log lines while missing the three lines that actually signal an intrusion. Effective **detection engineering** starts by collecting the right high-value logs in UTC (`auth.log`, web reverse-proxy logs, DNS lookups, and cloud IAM audit events) and normalizing field names across sources.

Rather than writing vendor-locked queries, **Sigma** gives you a clean open YAML rule format that compiles to Splunk, Elastic, or Microsoft Sentinel. Map detections against **MITRE ATT&CK** behaviors (such as *Encoded PowerShell* or *Repeated 401 -> 200 Auth Success*) instead of brittle static IP blocklists that attackers rotate hourly.

Always test every new rule against normal baseline logs first to prune noisy false positives before enabling alerts.

```yaml
detection:
  selection:
    status: 401
  timeframe: 5m
  condition: selection | count(src_ip) > 20
```

### Recap
- Normalize timestamps to UTC and prioritize high-signal auth, proxy, DNS, and cloud audit logs.
- Write behavior-based detections (mapped to MITRE ATT&CK / Sigma) instead of fragile static IP rules.
- Tune out false positives against normal traffic so every fired alert deserves attention.
