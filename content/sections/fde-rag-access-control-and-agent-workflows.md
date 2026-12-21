---
id: fde-rag-access-control-and-agent-workflows
title: Permission-aware RAG and production agents
kind: learn
stage: depth
baseHours: 10
prerequisites:
  - embeddings-and-rag-systems
  - llm-prompting-evals-and-agents
  - fde-reliable-integrations-and-enterprise-auth
lastReviewed: "2026-12-21"
summary: Harden RAG and agentic systems for real tenants with ACL-filtered retrieval, human-in-the-loop gates, model routing, and LLM gateways.
whyItMatters: A RAG assistant that leaks an HR document or an agent that auto-sends wrong emails fails enterprise deployment immediately regardless of demo quality.
whatToLearn:
  - Enforcing document-level access control (ACLs) before vector and keyword retrieval runs
  - Designing stateful agent workflows with memory, checkpointing, and human-in-the-loop approvals
  - Model selection, cascading/routing between small and frontier models, and prompt caching
  - Centralizing retries, quotas, fallback providers, and spend tracking behind an LLM gateway
howToLearn:
  - mode: read
    guidance: Review Anthropic agent workflow guidance and OpenAI/LiteLLM gateway architecture docs.
  - mode: build
    guidance: Extend a RAG prototype with tenant/group ACL filters and require explicit approval before executing a mock write tool call.
proofOfSkill: Demonstrate a multi-tenant RAG + tool-use workflow where restricted documents are never retrieved for unauthorized users and state-changing actions pause for approval.
commonMistakes:
  - Filtering permissions in the prompt after retrieval instead of enforcing ACL filters inside the database query
  - Calling the largest, most expensive model for trivial classification or routing steps
  - Letting agents execute irreversible external writes without human confirmation or rollback logs
resources:
  - title: Anthropic — Building Effective Agents
    url: https://www.anthropic.com/engineering/building-effective-agents
    type: read
    free: true
    checkedOn: "2026-12"
  - title: LiteLLM Documentation — Proxy and LLM Gateway
    url: https://docs.litellm.ai/
    type: read
    free: true
    checkedOn: "2026-12"
---

Moving an LLM prototype from a laptop to an enterprise tenant introduces three hard requirements: **access control**, **bounded autonomy**, and **cost/latency predictability**.

In **permission-aware RAG**, never ask the LLM to ignore confidential chunks. Attach tenant IDs and group ACLs to every indexed chunk and enforce those filters directly inside the `WHERE` clause of your hybrid vector/keyword query before a single token reaches the model.

For **production agents**, gate irreversible actions (sending emails, issuing refunds, modifying records) behind **human-in-the-loop** confirmation with clear diffs. Route simple extraction or classification tasks to fast, inexpensive models while reserving frontier models for complex synthesis, and centralize provider fallbacks and spend budgets behind an **LLM gateway**.

```sql
SELECT id, content
FROM doc_chunks
WHERE tenant_id = $1 AND allowed_roles && $2::text[]
ORDER BY embedding <=> $3
LIMIT 5;
```

### Recap
- Enforce tenant and role ACL filters inside the retrieval query, never inside prompt instructions.
- Pause state-changing agent actions for human approval and audit logging.
- Use model routing and an LLM gateway to control latency, provider failovers, and token spend.