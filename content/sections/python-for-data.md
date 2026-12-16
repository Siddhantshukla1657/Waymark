---
id: python-for-data
title: Python foundations for data and ML
kind: learn
stage: foundations
baseHours: 14
prerequisites:
  - terminal-and-shell
  - git-basics
lastReviewed: "2026-12-16"
summary: Build fluency in Python syntax, virtual environments, comprehensions, file I/O, and clean modular scripts for data workflows.
whyItMatters: Python is the common language connecting data analysis, machine learning, and automation scripts.
whatToLearn:
  - Virtual environments (venv/uv), pip packages, and running scripts vs Jupyter notebooks
  - Lists, dictionaries, sets, tuples, and list/dict comprehensions
  - Functions, type hints, exceptions, and reading CSV/JSON files cleanly
  - Moving reusable helper logic out of messy notebooks into .py modules
howToLearn:
  - mode: read
    guidance: Read the Official Python Tutorial chapters 3 to 8 and venv setup docs.
  - mode: build
    guidance: Write a Python script using venv that parses a messy JSON/CSV export and outputs clean summary stats.
proofOfSkill: Deliver a reproducible venv-based Python script (with requirements.txt) that ingests raw CSV files, handles malformed rows cleanly, and writes summary JSON.
commonMistakes:
  - Installing every package into the global system Python instead of per-project virtual environments
  - Keeping 800 lines of untested helper functions inside out-of-order Jupyter notebook cells
resources:
  - title: Python Official Tutorial
    url: https://docs.python.org/3/tutorial/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Kaggle Learn — Python Micro-Course
    url: https://www.kaggle.com/learn/python
    type: drill
    free: true
    checkedOn: "2026-12"
---

Python wins in data and AI because its syntax stays readable while its ecosystem (`pandas`, `numpy`, `scikit-learn`, `pytorch`) handles heavy numerical work in compiled C/C++ underneath.

Start cleanly from day one: create an isolated **virtual environment** (`python -m venv .venv`) per project so package versions never collide across assignments. While Jupyter notebooks shine for exploration and charts, promote stable data-cleaning functions into tested `.py` modules early so your work stays reproducible from cell 1 to cell N.

Master dictionaries, sets, list comprehensions, and `pathlib` file handling—almost every real dataset arrives in nested JSON or inconsistent CSVs before it ever reaches a clean DataFrame.

```python
from pathlib import Path
rows = [line.strip() for line in Path("events.csv").read_text().splitlines() if line]
```

### Recap
- Always isolate dependencies per project using virtual environments (`venv` or `uv`).
- Use notebooks for exploration, and move reusable parsing/cleaning functions into `.py` modules.
- Build strong fluency in dictionaries, sets, comprehensions, and safe file handling first.
