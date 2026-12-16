---
id: cyber-red-recon-enumeration
title: "Red team: Recon and service enumeration"
kind: learn
stage: core
baseHours: 10
prerequisites:
  - cyber-traffic-analysis-wireshark
  - web-security-owasp
lastReviewed: "2026-12-16"
summary: Map open ports, service banners, DNS subdomains, and hidden web paths methodically in authorized lab environments.
whyItMatters: Most successful penetration tests hinge on thorough enumeration finding forgotten staging panels or misconfigured services—not exotic zero-days.
whatToLearn:
  - Active host/port scanning and version fingerprinting with Nmap
  - DNS/subdomain discovery and inspecting HTTP headers, robots.txt, and tech stacks
  - Directory and API route discovery with ffuf/gobuster without overloading targets
  - Documenting every discovered service and version cleanly in structured notes
howToLearn:
  - mode: read
    guidance: Study the Nmap Reference Guide on port states and service/version detection (-sV, -sC).
  - mode: drill
    guidance: Enumerate two local vulnerable lab VMs (e.g. OWASP Juice Shop or Metasploitable in an isolated network) and write a complete service map.
proofOfSkill: Produce a clean enumeration note for a local lab target listing open TCP/UDP ports, exact service versions, web endpoints, and prioritized attack hypotheses.
commonMistakes:
  - Firing noisy aggressive scans immediately without saving output (`-oA`) or reading banners carefully
  - Missing non-standard ports by scanning only the top 100 ports
resources:
  - title: Nmap Official Reference Guide
    url: https://nmap.org/book/man.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OWASP Web Security Testing Guide — Information Gathering
    url: https://owasp.org/www-project-web-security-testing-guide/
    type: read
    free: true
    checkedOn: "2026-12"
---

Beginners picture offensive security as launching clever exploits; seasoned penetration testers spend 70% of their time on patient **enumeration**. Every open port, HTTP response header, JavaScript bundle, or error stack trace narrows down what software is running and where trust assumptions might break.

Run scans methodically and save every output (`nmap -sC -sV -oA scan_target <ip>`). Inspect HTTP responses manually in an intercepting proxy before brute-forcing paths—often `robots.txt`, `sitemap.xml`, or client-side source maps point straight to undocumented admin or API endpoints.

Keep organized Markdown notes per target IP/host as you work; clean enumeration notes turn scattered findings into clear next steps.

```bash
nmap -sC -sV -p- --min-rate 1000 -oA target_full 10.10.10.5
```

### Recap
- Spend the majority of assessment time on thorough, methodical port and web enumeration.
- Always save scan outputs (`-oA`) and inspect HTTP responses and client JS bundles manually.
- Test exclusively within authorized, isolated lab networks or scoped client engagements.
