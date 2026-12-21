---
id: fde-fine-tuning-lora-and-adaptation
title: Fine-tuning, LoRA, and model adaptation
kind: learn
stage: depth
baseHours: 10
prerequisites:
  - neural-networks-and-pytorch
  - model-evaluation-and-leakage
  - llm-prompting-evals-and-agents
lastReviewed: "2026-12-21"
summary: Decide when fine-tuning beats prompting or RAG, prepare clean instruction datasets, and adapt open models using SFT, LoRA, QLoRA, and DPO.
whyItMatters: FDEs must push back when customers ask to fine-tune prematurely—and execute efficiently when latency, cost, or narrow domain style genuinely justifies it.
whatToLearn:
  - "Decision framework: prompting vs RAG vs fine-tuning vs distillation"
  - Dataset curation, train/val splits, deduplication, and starting from a prompted baseline
  - Supervised fine-tuning (SFT), LoRA/QLoRA parameter-efficient tuning, and preference tuning (DPO/RLHF)
  - Quantization, catastrophic forgetting, and GPU memory trade-offs (hosted vs self-managed)
howToLearn:
  - mode: read
    guidance: Read the Hugging Face PEFT documentation on LoRA/QLoRA and fine-tuning vs RAG guides.
  - mode: build
    guidance: Fine-tune a small open model with LoRA on a clean task dataset and compare its accuracy and latency against a prompted baseline.
proofOfSkill: Produce a concise benchmark table comparing a prompted baseline against a LoRA fine-tuned model on accuracy, schema validity, latency, and cost per 1,000 requests.
commonMistakes:
  - Fine-tuning to inject rapidly changing facts when RAG is cheaper, fresher, and citable
  - Training on noisy, unreviewed outputs without first establishing a prompted baseline score
  - Ignoring catastrophic forgetting on general capabilities after aggressive domain fine-tuning
resources:
  - title: Hugging Face PEFT Documentation (LoRA & QLoRA)
    url: https://huggingface.co/docs/peft/index
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Hugging Face TRL Documentation (SFT & DPO)
    url: https://huggingface.co/docs/trl/index
    type: read
    free: true
    checkedOn: "2026-12"
---

Fine-tuning is one of the most misunderstood tools in enterprise AI. Customers often ask to "fine-tune a model on our docs," when **RAG** solves freshness, citations, and access control far more cleanly.

Reach for **fine-tuning** when you have hundreds or thousands of verified input/output pairs and need to **shape behavior, tone, or strict structured formatting**, **distill** a slow frontier model into a small fast one, or **cut per-token cost** at high volume.

Start with a strong prompted baseline and measure it on a golden set. Then adapt using **LoRA or QLoRA** (updating low-rank adapter matrices instead of all weights) to keep GPU memory and overfitting manageable. Use **DPO** when ranking preferred vs rejected completions matters more than exact target strings.

| Need | Best first tool |
| --- | --- |
| Fresh private facts & citations | RAG |
| New behavior / format / latency cut | SFT + LoRA |
| Aligning style or preference rankings | DPO / RLHF |

### Recap
- Default to prompting and RAG first; fine-tune only when a measured baseline proves the gap.
- Use LoRA/QLoRA for cost-effective adaptation and watch for catastrophic forgetting on held-out checks.
- Always compare fine-tuned models against the prompted baseline on accuracy, latency, and cost.