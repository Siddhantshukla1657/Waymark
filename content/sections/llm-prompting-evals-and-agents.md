---
id: llm-prompting-evals-and-agents
title: LLM engineering, structured outputs, and evals
kind: learn
stage: depth
baseHours: 12
prerequisites:
  - embeddings-and-rag-systems
lastReviewed: "2026-12-16"
summary: Build reliable LLM workflows with JSON schema enforcement, tool calling, deterministic evaluation suites, and latency/cost budgets.
whyItMatters: Vibes-based prompt tweaking breaks silently on edge cases; systematic evals turn LLM prototypes into dependable software.
whatToLearn:
  - Prompt structure, few-shot examples, and strict JSON/Zod schema validation on outputs
  - Tool/function calling loops with bounded step limits and safe read/write permissions
  - Building offline evaluation datasets (exact match, code checks, LLM-as-judge rubrics)
  - Managing token latency, caching, and fallback models cleanly
howToLearn:
  - mode: read
    guidance: Read Anthropic's Building Effective Agents guide and OpenAI/Gemini structured output docs.
  - mode: build
    guidance: Create an automated 30-case eval harness measuring accuracy, schema validity, and latency across prompt revisions.
proofOfSkill: Deliver an LLM extraction or tool-use workflow validated against a 25-case automated eval script logging pass rate, invalid-JSON rate, and cost per run.
commonMistakes:
  - Tweaking prompts manually on 3 examples without regression-testing the previous 25 cases
  - Letting multi-step agent loops run unbounded without max-iteration guards or human approval on writes
resources:
  - title: Anthropic — Building Effective Agents
    url: https://www.anthropic.com/engineering/building-effective-agents
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Anthropic — Prompt Engineering Overview
    url: https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview
    type: read
    free: true
    checkedOn: "2026-12"
---

Treat LLM calls like stochastic external dependencies: never trust raw string formatting, and never ship prompt edits without running an **evaluation suite**. Use structured outputs / schema constraints paired with Zod or Pydantic validation, and retry with error feedback if a model emits malformed JSON.

For workflows needing multiple steps, prefer simple deterministic pipelines (chaining fixed extraction -> verification -> synthesis steps) over open-ended autonomous loops wherever possible. Add autonomous **tool calling** only when the input path genuinely branches dynamically, and always enforce strict `maxIterations` caps and explicit confirmation gates before mutating external state.

Finally, build a **25–50 example eval dataset** early—checking both deterministic invariants (valid JSON, cited IDs exist) and rubric quality—so every prompt or model change is measured objectively.

```python
passed = sum(eval_case(pred, expected) for pred, expected in eval_suite)
print(f"Eval pass rate: {passed}/{len(eval_suite)}")
```

### Recap
- Enforce JSON schemas with runtime validation (Pydantic/Zod) on every structured LLM output.
- Prefer simple, predictable chained workflows over complex agent loops unless dynamic branching is truly needed.
- Maintain a versioned eval dataset so prompt edits never regress old cases silently.
