---
id: cyber-blue-threat-hunting-drills
title: "Practice — SOC alert triage and threat-hunting labs"
kind: practice
stage: depth
baseHours: 12
prerequisites:
  - cyber-blue-incident-response
lastReviewed: "2026-12-16"
summary: Investigate realistic multi-source log datasets (proxy, DNS, auth, endpoint) to distinguish benign spikes from genuine intrusions.
whyItMatters: SOC interviews test real log-investigation instincts—spotting encoded commands, anomalous User-Agents, and lateral movement fast.
practice:
  exercise: Analyze 3 open Blue-Team / SOC investigation datasets (such as BOTS or CyberDefenders / Blue Team Labs Online free scenarios), tracing initial access, persistence, and exfiltration across logs.
  frequency: Three 2-hour investigation sessions over two weeks, writing a concise timeline for each.
  whatGoodLooksLike: You correlate timestamps across web logs, auth events, and DNS/network telemetry accurately and separate true attacker activity from noisy background scanners.
howToLearn:
  - mode: drill
    guidance: Practice pivoting from one suspicious IP or timestamp across proxy, auth, and packet logs without jumping to conclusions.
  - mode: read
    guidance: Review common web-shell, reverse-shell, and credential-stuffing log signatures.
proofOfSkill: Complete 3 log-forensics investigations accurately identifying attacker IP, initial vulnerability/entry point, persistence mechanism, and affected accounts.
commonMistakes:
  - Treating every random internet port scan in public firewall logs as a successful breach
  - Failing to pivot across time windows (checking only 5 minutes around an alert instead of +/- 2 hours)
resources:
  - title: Blue Team Labs Online (Free Blue Team Investigations)
    url: https://blueteamlabs.online/
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: CyberDefenders — Blue Team Challenges
    url: https://cyberdefenders.org/blueteam-ctf-challenges/
    type: drill
    free: true
    checkedOn: "2026-12"
---

Real SOC queues mix genuine attacks inside thousands of harmless internet background scans. Every public server gets hit hourly by bots probing `/wp-login.php` and `.env`—those `404` entries are normal noise. What signals trouble is **a `200` or `500` anomaly followed by unusual outbound DNS, `curl`/`wget` execution, or sudden `sudo` activity**.

Build the habit of **pivoting**: start with one suspicious clue (say an unusual `POST /upload` returning `200`), expand the time window +/- 30 minutes, check what IP sent it, see what child processes or outbound connections fired seconds later, and confirm whether any data left the host.

Write a crisp 10-line timeline linking timestamp, source IP, evidence log line, and verdict (*True Positive* vs *Benign*).

```text
Noise: 500x 404 probes -> Signal: 1x 200 POST + outbound shell/DNS lookup 4 seconds later
```

### Recap
- Separate routine internet `404` scanner noise from anomalous `200`/`500` hits paired with host follow-on activity.
- Always pivot across multiple log sources (proxy + auth + DNS) and widen time windows around alerts.
- Document every investigation as a verifiable timestamped chain of evidence.
