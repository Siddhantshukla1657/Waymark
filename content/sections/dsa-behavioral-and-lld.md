---
id: dsa-behavioral-and-lld
title: Behavioral stories (STAR) and clean object-oriented design
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - dsa-timed-problem-drills
lastReviewed: "2026-12-16"
summary: Prepare concise STAR engineering stories and structured low-level object design (Parking Lot, Rate Limiter, LRU Cache).
whyItMatters: Strong coding scores still get rejected when behavioral answers ramble or low-level design classes collapse into messy globals.
whatToLearn:
  - Structuring 5 core project stories using Situation, Task, Action, Result (with concrete metrics)
  - "Low-level design (LLD): clarifying requirements, core entities, interfaces, and edge cases"
  - "Classic machine-coding problems: LRU Cache (hash map + doubly linked list), Rate Limiter, Splitwise/Parking Lot"
  - Communicating assumptions, tradeoffs, and extensibility cleanly under 45 minutes
howToLearn:
  - mode: build
    guidance: Implement an O(1) LRU Cache from scratch using a hash map and doubly linked list.
  - mode: drill
    guidance: Write out 5 crisp STAR stories (conflict, toughest bug, ownership, failure, tight deadline) each deliverable in under 2 minutes.
proofOfSkill: Implement an O(1) LRU Cache passing capacity eviction tests and deliver two recorded 2-minute STAR stories with measurable outcomes.
commonMistakes:
  - Speaking in vague "we built" terms during behavioral rounds instead of explaining what YOU specifically did
  - Over-engineering 15 abstract factory interfaces during a 45-minute LLD round before working core logic runs
resources:
  - title: Tech Interview Handbook — Behavioral Interviews
    url: https://www.techinterviewhandbook.org/behavioral-interview/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Tech Interview Handbook — Coding and Design Prep
    url: https://www.techinterviewhandbook.org/
    type: read
    free: true
    checkedOn: "2026-12"
---

Technical rounds only get you halfway—hiring panels also ask how you handle ambiguity, debug under pressure, and design clean modular code. Prepare five short **STAR** stories (Situation, Task, Action, Result) from real coursework, internships, or side projects, keeping context under 20 seconds and focusing on *your* specific decisions and measurable outcomes.

For **Low-Level Design / machine-coding** rounds (common at Indian product companies and startups), resist creating bloated class hierarchies first. Clarify scope in 3 minutes, name 3–5 clean entities and their responsibilities, implement working in-memory logic first (such as an `O(1)` **LRU Cache** combining a `Map` with a doubly linked list), and keep extension points clean via small interfaces.

```text
LRU Cache: Map<key, Node> (O(1) lookup) + Doubly Linked List (O(1) move-to-head & evict tail)
```

### Recap
- Prepare 5 concrete 2-minute STAR stories focusing on your own actions, tradeoffs, and results.
- In low-level design rounds, clarify scope first, prioritize working clean code, and avoid premature patterns.
- Master `O(1)` LRU Cache (`Map` + doubly linked list) as the canonical data-structure design template.
