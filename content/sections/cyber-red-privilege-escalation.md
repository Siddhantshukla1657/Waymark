---
id: cyber-red-privilege-escalation
title: "Red team: Linux privilege escalation and post-exploitation"
kind: learn
stage: depth
baseHours: 12
prerequisites:
  - cyber-red-web-exploitation
lastReviewed: "2026-12-16"
summary: Audit misconfigured sudo rules, SUID binaries, cron jobs, and leaked service credentials to move from low-privilege shell to root in labs.
whyItMatters: Initial footholds rarely grant full access; identifying OS misconfigurations reveals why least-privilege hardening matters.
whatToLearn:
  - Post-foothold Linux enumeration (id, sudo -l, SUID/SGID binaries, cron jobs, writable paths)
  - Inspecting running processes, internal listening ports (127.0.0.1), and env/config secrets
  - Abusing misconfigured sudo entries or PATH hijacking responsibly in lab machines
  - Cleaning up lab artifacts and minimizing impact during real engagements
howToLearn:
  - mode: read
    guidance: Study GTFOBins and HackTricks Linux privilege escalation checklists.
  - mode: drill
    guidance: Practice manual Linux privesc checks on local lab boxes before running enumeration scripts like LinPEAS.
proofOfSkill: Escalate from an unprivileged shell to root on two local Linux lab machines manually using `sudo -l` or cron/SUID inspection and document the hardening fixes.
commonMistakes:
  - Running LinPEAS immediately and missing an obvious `sudo -l` entry or `.env` file in the current folder
  - Failing to understand *why* a misconfiguration worked (e.g., wildcard injection or writable root cron script)
resources:
  - title: GTFOBins (Curated Unix Binary Reference)
    url: https://gtfobins.github.io/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Linux Privilege Escalation Checklist (HackTricks)
    url: https://book.hacktricks.wiki/en/linux-hardening/privilege-escalation/index.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Gaining an unprivileged shell (`www-data`) is only half of an offensive assessment—the next question is how far an attacker can pivot due to sloppy system administration. Before dropping huge enumeration scripts onto a target, run five fast manual checks: `id`, `sudo -l`, internal listening ports (`ss -tulpn`), readable config/env files, and scheduled `cron` jobs (`/etc/crontab`).

Most lab escalations trace to simple administrative shortcuts: granting `NOPASSWD` sudo on a binary that allows shell escapes (check **GTFOBins**), world-writable scripts executed by root cron, or hardcoded database credentials sitting in `/var/www/.env`.

Documenting both the escalation chain *and* the exact permissions hardening fix makes your final report genuinely useful to defenders.

```bash
id
sudo -l
find / -perm -4000 -type f 2>/dev/null
```

### Recap
- Run fast manual checks (`id`, `sudo -l`, `ss`, cron, configs) before reaching for noisy enumeration scripts.
- Understand root causes—excessive sudo rights, writable root scripts, leaked credentials—and how to harden them.
- Check GTFOBins to recognize when an ordinary utility allows unintended shell execution.
