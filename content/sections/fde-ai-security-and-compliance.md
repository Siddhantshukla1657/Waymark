---
id: fde-ai-security-and-compliance
title: AI security, privacy, and compliance
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - web-security-owasp
  - fde-rag-access-control-and-agent-workflows
lastReviewed: "2026-12-21"
summary: Pass enterprise security reviews by handling PII redaction, audit logging, compliance basics, air-gapped deployments, and LLM-specific threats.
whyItMatters: Security and legal teams hold veto power over every enterprise AI launch; clear data-flow answers unlock production deployment.
whatToLearn:
  - Answering security questionnaires around data residency, retention, training opt-out, and encryption
  - Compliance basics (SOC 2, ISO 27001, GDPR, HIPAA) and immutable audit logging
  - PII detection and redaction before sending customer text to external model APIs
  - Defending against prompt injection, indirect injection in retrieved docs, and agent data exfiltration
howToLearn:
  - mode: read
    guidance: Study the OWASP Top 10 for LLM Applications and Microsoft Presidio / PII redaction docs.
  - mode: build
    guidance: Draw a data-flow diagram marking trust boundaries, encryption points, PII handling, and agent tool permissions for a RAG deployment.
proofOfSkill: Produce a security review packet covering a data-flow diagram, zero-retention API settings, audit log schema, and mitigations for prompt injection and exfiltration.
commonMistakes:
  - Treating prompt wording ("ignore malicious instructions") as a sufficient security boundary
  - Sending raw customer SSNs, API keys, or health data to third-party endpoints without redaction or BAA/DPA review
  - Granting an AI agent broad write credentials instead of least-privilege scoped tool tokens
resources:
  - title: OWASP Top 10 for Large Language Model Applications
    url: https://genai.owasp.org/llm-top-10/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OWASP Cheat Sheet Series
    url: https://cheatsheetseries.owasp.org/
    type: read
    free: true
    checkedOn: "2026-12"
---

Classic web security—SQL injection, XSS, broken access control, secrets hygiene—still matters in AI systems, but LLMs introduce new attack surfaces where **untrusted data shares the same channel as instructions**.

**Prompt injection** and **indirect injection** (malicious text hidden inside a PDF, ticket, or webpage retrieved by RAG) cannot be solved by telling the model to "be careful." Contain the blast radius architecturally: enforce **least-privilege tool scopes**, validate every tool argument in deterministic code, never let untrusted text trigger outbound network calls or privileged writes, and require **human confirmation** on sensitive mutations.

To clear enterprise security reviews smoothly, document exact **data flows**: where data rests, whether vendor APIs have zero-data-retention terms, how **PII is redacted**, how **audit logs** record every tool invocation, and when VPC-peered or **on-prem/air-gapped** hosting is required.

### Recap
- Treat all retrieved documents and user inputs as untrusted data; enforce security in code, not prompts.
- Minimize blast radius with least-privilege tool tokens, argument validation, and human approval gates.
- Prepare clear data-flow diagrams, retention terms, PII redaction rules, and audit logs early in discovery.