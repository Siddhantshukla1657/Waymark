---
id: cyber-cryptography-and-tls
title: Applied cryptography, hashing, and PKI
kind: learn
stage: foundations
baseHours: 8
prerequisites:
  - cyber-security-foundations
  - http-and-the-web
lastReviewed: "2026-12-16"
summary: Understand symmetric encryption, asymmetric keys, cryptographic hashes, digital signatures, and X.509 TLS certificates in practice.
whyItMatters: Misusing encryption vs hashing or trusting broken certificates leads to silent credential leaks and man-in-the-middle attacks.
whatToLearn:
  - "Symmetric (AES-GCM) vs Asymmetric (RSA/ECDSA) encryption and key exchange"
  - Cryptographic hashing (SHA-256) vs memory-hard password hashing (Argon2id)
  - Digital signatures, MACs/HMACs, and verifying message integrity
  - Certificate Authorities (PKI), X.509 chains, and inspecting TLS handshakes
howToLearn:
  - mode: read
    guidance: Study Cloudflare Learning Center guides on encryption, TLS, and public-key infrastructure.
  - mode: drill
    guidance: Use `openssl s_client` and `openssl x509` to inspect a real HTTPS certificate chain and cipher suite.
proofOfSkill: Inspect a live TLS certificate chain via openssl, verify a file checksum/HMAC signature, and explain why AES-CBC without authentication fails compared to AES-GCM.
commonMistakes:
  - Confusing encoding (Base64) or hashing (SHA-256) with encryption
  - Disabling TLS certificate verification (`NODE_TLS_REJECT_UNAUTHORIZED=0` or `-k`) in production scripts
resources:
  - title: Cloudflare Learning Center — Public Key Cryptography
    url: https://www.cloudflare.com/learning/ssl/how-does-public-key-encryption-work/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OWASP Cryptographic Storage Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Applied security requires choosing the right primitive—never inventing your own. Keep four primitives distinct: **encoding** (Base64, completely reversible, zero secrecy), **hashing** (SHA-256 for integrity; Argon2id/bcrypt with random salt for passwords), **symmetric authenticated encryption** (`AES-GCM` or `ChaCha20-Poly1305` for fast bulk data secrecy + tamper detection), and **asymmetric cryptography** (public/private keys for key exchange and digital signatures).

On the web, **PKI (Public Key Infrastructure)** ties those pieces together. When your browser hits an HTTPS domain, the server presents an X.509 certificate signed by a trusted Certificate Authority, proves it owns the matching private key, and negotiates an ephemeral symmetric session key via TLS 1.3.

```bash
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -issuer -dates
```

### Recap
- Never confuse encoding (`Base64`), integrity hashing (`SHA-256`), password hashing (`Argon2id`), and encryption (`AES-GCM`).
- Never disable TLS certificate validation in production code or API clients.
- Use standard audited libraries (`libsodium`, OpenSSL, Web Crypto) rather than custom cryptographic schemes.
