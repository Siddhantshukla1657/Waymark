---
id: fde-data-pipelines-and-messy-data
title: Data pipelines for messy enterprise data
kind: learn
stage: core
baseHours: 10
prerequisites:
  - python-for-data
  - sql-fundamentals
  - data-modeling
lastReviewed: "2026-12-21"
summary: Turn inconsistent CSVs, PDFs, legacy databases, and streaming updates into validated, traceable datasets ready for analytics and AI retrieval.
whyItMatters: Most enterprise AI deployments stall on broken schemas, duplicate entities, and unreadable documents long before model quality becomes the bottleneck.
whatToLearn:
  - ETL vs ELT pipelines, incremental watermarks, and idempotent backfill design
  - Schema validation, null/duplicate handling, and automated data quality checks
  - Entity resolution across mismatched IDs, typos, and multiple source systems
  - Parsing unstructured documents (PDFs, tables, emails) while preserving layout and provenance
howToLearn:
  - mode: read
    guidance: Read Pydantic validation docs and dbt / lakehouse ETL best-practice guides.
  - mode: build
    guidance: Write an idempotent ingestion script that parses dirty CSVs and PDFs, quarantines bad rows with reasons, and outputs validated JSON/Parquet.
proofOfSkill: Build a reproducible ingestion pipeline over messy multi-source exports with schema validation, deduplication, quarantine reporting, and deterministic re-runs.
commonMistakes:
  - Dropping malformed rows silently instead of quarantining and surfacing exact error counts
  - Running full table reloads every hour instead of incremental syncs with change data capture (CDC) or watermarks
  - Losing document provenance (page number, source URL, updated timestamp) during text extraction
resources:
  - title: Pydantic Documentation — Data Validation
    url: https://docs.pydantic.dev/latest/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: dbt Documentation — Analytics Engineering Concepts
    url: https://docs.getdbt.com/docs/introduction
    type: read
    free: true
    checkedOn: "2026-12"
---

Real customer data rarely resembles a clean Kaggle CSV. Expect mismatched date formats, duplicate customer records under slightly different spellings, nested PDFs with multi-page tables, and silent upstream schema changes.

Build pipelines that are **idempotent** and **observable**: re-running yesterday's batch should produce the exact same state without duplicate rows, and every rejected record should land in a quarantine table with a clear failure reason instead of crashing the job or disappearing silently.

Track **entity resolution** explicitly when joining ERP, CRM, and support systems, and store **provenance metadata** (source file, page number, record timestamp, ingestion run ID) alongside every parsed chunk so downstream citations and audits always work.

```python
for row in raw_rows:
    try:
        valid.append(CustomerRecord.model_validate(row))
    except ValidationError as exc:
        quarantine.append({"row": row, "errors": exc.errors()})
```

### Recap
- Design ETL/ELT pipelines to be idempotent and incremental so backfills are safe.
- Quarantine invalid records with explicit reasons instead of silently dropping bad data.
- Preserve source provenance and timestamps on every parsed document and table row.