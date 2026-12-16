---
id: reverse-proxies-and-tls
title: Reverse proxies, Nginx, and HTTPS/TLS
kind: learn
stage: core
baseHours: 7
prerequisites:
  - networking-and-dns
  - http-and-the-web
  - linux-fundamentals
lastReviewed: "2026-12-16"
summary: Route traffic, terminate TLS certificates with Let's Encrypt, and configure load balancing and gzip/cache headers using Nginx or Caddy.
whyItMatters: Application servers rarely face the open internet directly; reverse proxies handle TLS, routing, buffering, and rate limits cleanly.
whatToLearn:
  - Forward proxy vs reverse proxy and upstream proxy_pass configuration
  - Automatic HTTPS / TLS certificates with ACME (Certbot / Caddy)
  - Routing multiple apps/subdomains on ports 80/443 and forwarding X-Forwarded-For
  - Basic static caching, compression, and graceful config reload (`nginx -t`)
howToLearn:
  - mode: read
    guidance: Read Nginx Beginners Guide and Caddy automatic HTTPS documentation.
  - mode: build
    guidance: Configure Nginx or Caddy in Docker Compose to route /api/* to one backend container and / to a static frontend over local TLS.
proofOfSkill: Write a validated nginx.conf (passing nginx -t) routing two backend services with X-Forwarded-Proto headers, gzip compression, and health-check bypass.
commonMistakes:
  - Restarting Nginx blindly before running nginx -t to check syntax, taking all sites down
  - Omitting proxy_set_header Host and X-Forwarded-For so backends think every client IP is 127.0.0.1
resources:
  - title: Nginx Official Beginner's Guide
    url: https://nginx.org/en/docs/beginners_guide.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Let's Encrypt — How It Works
    url: https://letsencrypt.org/how-it-works/
    type: read
    free: true
    checkedOn: "2026-12"
---

Never expose raw application ports like `:3000` or `:8000` straight to public traffic. Place a **reverse proxy** (Nginx or Caddy) in front on ports `80` and `443` to terminate **TLS**, compress responses, serve static files rapidly, and forward dynamic requests to internal upstream processes.

Always test any edit with `nginx -t` *before* running `nginx -s reload`. Reloading applies configuration zero-downtime to new worker connections without dropping active requests.

Remember to forward original client metadata (`Host`, `X-Real-IP`, `X-Forwarded-Proto`), otherwise your backend logs every visitor's IP as the proxy's local container address.

```nginx
location /api/ {
  proxy_pass http://api:4000;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

### Recap
- Terminate TLS and route traffic through a reverse proxy (Nginx or Caddy) rather than exposing app ports directly.
- Always run `nginx -t` before reloading so syntax mistakes never break live routing.
- Forward `Host`, `X-Forwarded-For`, and `X-Forwarded-Proto` headers to upstream services.
