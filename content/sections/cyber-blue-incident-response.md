---
id: cyber-blue-incident-response
title: "Blue team: Incident triage, containment, and forensics"
kind: learn
stage: core
baseHours: 12
prerequisites:
  - cyber-blue-siem-and-logs
lastReviewed: "2026-12-16"
summary: Execute structured NIST incident response—triage, evidence preservation, containment, eradication, and root-cause timelines.
whyItMatters: Panicked server reboots during an active intrusion wipe volatile memory evidence and leave attacker persistence intact.
whatToLearn:
  - Incident response lifecycle (Preparation, Detection & Analysis, Containment, Eradication & Recovery, Lessons Learned)
  - Preserving volatile evidence (running processes, open sockets, recent bash/cron/SSH keys) before wiping hosts
  - Isolating compromised hosts/accounts safely (revoking sessions/IAM keys, network quarantine)
  - Reconstructing an accurate timeline from filesystem MACB timestamps and logs
howToLearn:
  - mode: read
    guidance: Read NIST SP 800-61 Computer Security Incident Handling Guide summary and DFIR Linux triage checklists.
  - mode: drill
    guidance: Walk through a simulated compromised web server scenario, listing exact containment and evidence-collection commands in order.
proofOfSkill: Produce a complete incident response playbook and reconstructed attack timeline from a sample compromised Linux host dataset.
commonMistakes:
  - Deleting malicious files or rebooting a compromised VM immediately before collecting process, socket, and persistence evidence
  - Resetting a compromised user's password without revoking active refresh tokens, SSH authorized_keys, or cloud IAM keys
resources:
  - title: NIST SP 800-61 — Computer Security Incident Handling Guide
    url: https://csrc.nist.gov/pubs/sp/800/61/r2/final
    type: read
    free: true
    checkedOn: "2026-12"
  - title: SANS / DFIR Linux Live Triage Context (Cheat Sheets)
    url: https://www.sans.org/posters/hunt-evil/
    type: read
    free: true
    checkedOn: "2026-12"
---

When an alert confirms an active compromise, speed matters—but **order of operations** matters more. Rebooting or deleting suspicious binaries right away destroys volatile evidence in RAM and network sockets while leaving an attacker's hidden cron job, systemd unit, or extra SSH key untouched so they walk straight back in ten minutes later.

Follow a disciplined triage sequence: first **isolate** network access (security group quarantine rather than powering off) and revoke compromised sessions, tokens, and IAM keys; second **preserve** volatile clues (`ps aux`, `ss -tulpn`, `/etc/crontab`, `~/.ssh/authorized_keys`, recent modified files via `find / -mtime -2`); third build an **honest timeline** to find initial entry; and only then rebuild cleanly from known-good images.

```bash
find / -xdev -mtime -2 -ls 2>/dev/null
cat ~/.ssh/authorized_keys /etc/crontab
```

### Recap
- Quarantine network access and revoke keys/tokens before wiping or rebooting compromised hosts.
- Capture running processes, sockets, cron jobs, and SSH keys to uncover persistence before cleanup.
- Rebuild compromised machines cleanly from trusted images rather than trying to hand-delete malware.
