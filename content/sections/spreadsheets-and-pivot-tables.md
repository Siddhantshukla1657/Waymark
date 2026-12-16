---
id: spreadsheets-and-pivot-tables
title: Spreadsheets, lookups, and pivot tables
kind: learn
stage: foundations
baseHours: 10
prerequisites: []
lastReviewed: "2026-12-16"
summary: Clean messy business sheets, join tables with XLOOKUP/INDEX-MATCH, and summarize trends rapidly using Pivot Tables.
whyItMatters: Almost every stakeholder delivers data in Excel or CSVs; fast spreadsheet fluency lets you answer 80% of urgent business questions in minutes.
whatToLearn:
  - Cleaning data (TRIM, text-to-columns, date parsing, removing duplicates)
  - Conditional aggregations (SUMIFS, COUNTIFS, IFERROR)
  - Lookups across sheets with XLOOKUP or INDEX/MATCH (beyond fragile VLOOKUP)
  - Pivot Tables, calculated fields, and clean summary charts
howToLearn:
  - mode: read
    guidance: Review Microsoft Excel or Google Sheets function references for XLOOKUP, SUMIFS, and Pivot Tables.
  - mode: drill
    guidance: Take a messy 1,000-row sales CSV, standardize dates/text, join a product category sheet, and build a Pivot Table by month and region.
proofOfSkill: Produce a clean workbook converting raw transaction rows into a regional revenue summary Pivot Table using XLOOKUP and SUMIFS with zero #REF! or #N/A errors.
commonMistakes:
  - Hardcoding manual totals instead of dynamic SUMIFS or Pivot Tables
  - Using VLOOKUP with static column numbers that break when columns shift
  - Editing raw source tabs directly instead of keeping a raw tab untouched
resources:
  - title: Microsoft Support — Pivot Tables Overview
    url: https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Google Sheets Function List (XLOOKUP, SUMIFS)
    url: https://support.google.com/docs/table/25273
    type: read
    free: true
    checkedOn: "2026-12"
---

Even senior analysts with Python and SQL at their fingertips still spend hours every week in Excel or Google Sheets—because product managers, finance teams, and clients live there. Mastering spreadsheets cleanly stops you from wasting afternoons clicking manually through rows.

Keep one golden habit: **never alter your raw import tab**. Put raw exported CSVs on a locked `raw_data` sheet, perform cleaning and lookups (`TRIM`, `XLOOKUP`, `SUMIFS`) on a staging sheet, and build **Pivot Tables** and summary charts on a clean presentation tab.

Prefer `XLOOKUP` (or `INDEX`/`MATCH`) over `VLOOKUP` so inserting a new column never silently shifts lookup offsets and corrupts reports. When combining numbers across categories or date ranges, lean on `SUMIFS` and `COUNTIFS` rather than manual cell addition so every number updates automatically when new rows arrive.

```excel
=XLOOKUP(A2, products!$A$2:$A$100, products!$C$2:$C$100, "Unknown")
```

### Recap
- Keep raw exported sheets untouched; clean and summarize on separate tabs.
- Prefer `XLOOKUP` or `INDEX/MATCH` over brittle column-index `VLOOKUP` formulas.
- Use Pivot Tables and `SUMIFS` to slice metrics cleanly by region, cohort, or month.
