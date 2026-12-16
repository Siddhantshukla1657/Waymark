---
id: embeddings-and-rag-systems
title: Embeddings, vector search, and RAG pipelines
kind: learn
stage: core
baseHours: 12
prerequisites:
  - neural-networks-and-pytorch
  - sql-fundamentals
lastReviewed: "2026-12-16"
summary: Build retrieval-augmented generation (RAG) systems using document chunking, dense embeddings, hybrid BM25 search, and citation grounding.
whyItMatters: Most practical LLM products need private, up-to-date documents grounded with verifiable sources rather than model memory alone.
whatToLearn:
  - Text chunking strategies (recursive/section-aware splitting with overlap)
  - Dense embeddings, cosine similarity, and vector indexes (pgvector, FAISS, Qdrant)
  - Hybrid search (combining keyword BM25 with vector similarity) and reranking
  - Grounding prompts with source citations and handling "I don't know" when retrieval fails
howToLearn:
  - mode: read
    guidance: Read pgvector / Hugging Face embeddings docs and Anthropic/OpenAI retrieval best-practice guides.
  - mode: build
    guidance: Build a local Q&A pipeline over 50 Markdown docs using embeddings + hybrid search that cites exact filenames on every answer.
proofOfSkill: Implement a RAG retrieval pipeline returning top-5 relevant chunks with measured recall@5 on a 20-question golden test set.
commonMistakes:
  - Splitting documents blindly mid-sentence at 200 characters and losing all heading context
  - Using pure vector search when exact product IDs, error codes, or names need keyword/BM25 matching
  - Blaming the LLM when poor retrieval chunks were fed into the prompt
resources:
  - title: pgvector Documentation (PostgreSQL Vector Search)
    url: https://github.com/pgvector/pgvector
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Sentence-Transformers Official Documentation
    url: https://www.sbert.net/
    type: read
    free: true
    checkedOn: "2026-12"
---

Retrieval-Augmented Generation (**RAG**) succeeds or fails on **retrieval quality**, not prompt phrasing. If your retriever pulls irrelevant paragraphs, even the strongest language model will hallucinate or miss the answer.

Start with thoughtful **chunking**: split documents along natural headings or paragraphs (`300–600` tokens with slight overlap) and carry the document title and section heading inside each chunk so context never disappears. Store embeddings in a vector index such as `pgvector` inside PostgreSQL so metadata filters (`tenant_id`, `updated_at`) run in the same query.

Pair semantic **dense vectors** with classic **keyword search (BM25/tsvector)** in a **hybrid search** pipeline—vectors capture synonyms, while keywords catch exact part numbers, symbols, and names.

```sql
SELECT id, title, 1 - (embedding <=> $1) AS similarity
FROM doc_chunks
ORDER BY embedding <=> $1
LIMIT 5;
```

### Recap
- Optimize chunking and retrieval quality first; weak retrieved chunks guarantee weak generated answers.
- Combine semantic vector similarity with BM25/keyword search for hybrid precision.
- Measure retrieval (`recall@k`) separately from answer generation using a golden question set.
