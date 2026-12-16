---
id: networking-and-dns
title: Networking and DNS basics
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - terminal-and-shell
lastReviewed: "2026-12-16"
summary: Trace how packets find servers using IP addresses, ports, DNS resolution, TCP handshakes, and TLS encryption.
whyItMatters: When an API times out, refuses connections, or fails certificate checks, networking fundamentals tell you where to look.
whatToLearn:
  - IP addresses (IPv4/IPv6), localhost (127.0.0.1), and private vs public networks
  - Ports and sockets (80, 443, 5432) and diagnosing port conflicts
  - DNS records (A, AAAA, CNAME, TXT) and domain resolution flow
  - TCP vs UDP and why TLS encrypts traffic in transit
howToLearn:
  - mode: read
    guidance: Read MDN and Cloudflare learning guides on DNS, TCP, and TLS handshakes.
  - mode: drill
    guidance: Use dig/nslookup and curl -v on a real domain to inspect DNS resolution and TLS negotiation.
  - mode: build
    guidance: Start two local servers on different ports and inspect active listening sockets with ss or netstat.
proofOfSkill: Use dig or nslookup to inspect the A and CNAME records of a public domain, and use curl -v to identify the resolved IP, port, and TLS version.
commonMistakes:
  - Confusing localhost (127.0.0.1) inside a container with the host machine network
  - Trying to run two services on the same port and misreading EADDRINUSE errors
  - Treating DNS changes as instant without accounting for TTL caching
resources:
  - title: Cloudflare Learning Center — What is DNS?
    url: https://www.cloudflare.com/learning/dns/what-is-dns/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MDN — How the Web Works
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Cloudflare Learning Center — What is TLS?
    url: https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/
    type: read
    free: true
    checkedOn: "2026-12"
---

Whenever your application calls a database or an external API, two machines exchange data over a network. To reach the right program on the right machine, traffic needs both an **IP address** (which identifies the host) and a **port number** (which identifies the listening application on that host, such as `5432` for PostgreSQL or `443` for HTTPS).

Humans prefer names like `api.example.com` over raw IP numbers. **DNS** (Domain Name System) translates hostnames into IP addresses using cached records such as `A` (IPv4), `AAAA` (IPv6), and `CNAME` (alias). Because DNS responses carry a time-to-live (TTL), domain changes propagate gradually rather than instantaneously.

Most web traffic rides on **TCP**, which establishes a reliable, ordered connection before sending bytes, wrapped in **TLS** so third parties cannot read or tamper with data in transit.

```bash
curl -vI https://example.com
```

### Recap
- IP addresses locate machines; ports route traffic to the specific service listening on that machine.
- DNS maps domain names to IPs using records (`A`, `CNAME`, `TXT`) cached according to TTL.
- TCP guarantees ordered delivery, and TLS provides encryption and server identity verification.
