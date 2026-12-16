---
id: cyber-security-foundations
title: Security principles, CIA triad, and threat modeling
kind: learn
stage: foundations
baseHours: 8
prerequisites:
  - linux-fundamentals
  - networking-and-dns
lastReviewed: "2026-12-16"
summary: Master confidentiality, integrity, availability, least privilege, and structured threat modeling before diving into tools.
whyItMatters: Tools change every year, yet every security defense and exploit targets trust boundaries, assumptions, and privilege paths.
whatToLearn:
  - "CIA triad (Confidentiality, Integrity, Availability) and AAA (Authentication, Authorization, Accounting)"
  - Defense in depth, least privilege, and shrinking attack surfaces
  - Basic threat modeling (STRIDE) on a web login or file-upload feature
  - Legal and ethical rules of engagement (authorized testing only)
howToLearn:
  - mode: read
    guidance: Read the OWASP Threat Modeling Cheat Sheet and CISA core cybersecurity primers.
  - mode: drill
    guidance: Threat-model a simple web app login + file upload flow listing 5 concrete risks and mitigations.
proofOfSkill: Write a 1-page STRIDE threat model for a web application identifying trust boundaries, spoofing/tampering risks, and practical mitigations.
commonMistakes:
  - Running automated vulnerability scanners against third-party websites without explicit written authorization
  - Treating security tools like Kali as magic instead of understanding underlying OS and network mechanics
resources:
  - title: OWASP Threat Modeling Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OWASP Security Principles
    url: https://owasp.org/www-community/Security_Principles
    type: read
    free: true
    checkedOn: "2026-12"
---

Before running scanners or reading log alerts, learn to see systems the way security engineers do: as **assets** protected by **trust boundaries**. Whenever data crosses a trust boundary—from an unauthenticated browser into an API, or from a web container into a database—verify identity, validate inputs, and limit privileges.

Anchor decisions on three pillars: **Confidentiality** (only authorized parties read data), **Integrity** (unauthorized changes are prevented or detected), and **Availability** (legitimate users stay online). Pair them with **least privilege** and **defense in depth** so a single cracked password or bug never compromises an entire network.

Finally, draw a hard ethical line: practice exclusively on your own local labs or explicit training platforms like PortSwigger, TryHackMe, and Hack The Box—never probe live third-party targets without written permission.

```text
STRIDE check: Spoofing | Tampering | Repudiation | Information disclosure | DoS | Elevation of privilege
```

### Recap
- Identify trust boundaries first whenever reviewing or attacking any system architecture.
- Apply least privilege and defense in depth so one control failing does not cause total compromise.
- Restrict all active security testing strictly to local labs or authorized training environments.
