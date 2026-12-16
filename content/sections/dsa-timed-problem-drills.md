---
id: dsa-timed-problem-drills
title: Practice — Timed pattern-recognition sprints
kind: practice
stage: core
baseHours: 16
prerequisites:
  - dsa-graphs-bfs-dfs
  - dsa-heaps-and-tries
lastReviewed: "2026-12-16"
summary: Build speed identifying patterns on unseen medium problems under realistic 35-minute placement and interview timers.
whyItMatters: Knowing a pattern when labeled "Sliding Window" is easy; spotting the pattern cold on an unlabeled problem under a clock is the actual interview skill.
practice:
  exercise: Run 45-minute blind problem sets (2 unseen medium problems per set) from randomized topic lists, spending the first 5 minutes naming constraints, pattern, and complexity aloud before coding.
  frequency: Three 60-minute timed sessions per week for three weeks.
  whatGoodLooksLike: Within 5 minutes you correctly classify the pattern (e.g. monotonic stack, BFS, heap, or binary search on answer), write bug-free code within 25 minutes, and trace 2 edge cases manually before running tests.
howToLearn:
  - mode: drill
    guidance: Pick problems without peeking at topic tags; write your brute-force and optimal complexity on paper first.
  - mode: read
    guidance: Keep a concise 1-line mistake log for any problem that took >35 minutes and revisit it 5 days later.
proofOfSkill: Complete a 2-problem 60-minute blind sprint solving at least one medium problem cleanly on the first dry run with documented edge cases.
commonMistakes:
  - Hitting Run immediately to debug via judge test output instead of dry-running with small inputs by hand
  - Grinding 300 random easy problems instead of spaced repetition on missed medium patterns
resources:
  - title: NeetCode 150 Curated Practice List
    url: https://neetcode.io/practice
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: Tech Interview Handbook — Coding Interview Cheatsheet
    url: https://www.techinterviewhandbook.org/coding-interview-cheatsheet/
    type: read
    free: true
    checkedOn: "2026-12"
---

Real online assessments and live interviews never tell you which chapter a problem comes from. The bottleneck for most candidates is not syntax—it is **pattern recognition** during the first five minutes and **calm dry-running** before hitting Submit.

Adopt a strict 4-step ritual for every timed drill: (1) read input constraints (`n`) to bound acceptable Big-O; (2) test one small normal example and one tricky edge case (empty, single item, duplicates) by hand; (3) name the data structure and invariant aloud before typing; and (4) trace your finished code line-by-line on paper before running the test suite.

Keep a lightweight error log noting *why* you got stuck (missed invariant, off-by-one, wrong pattern) and re-solve those specific problems five days later.

```text
Minute 0-5: Constraints + brute force -> Minute 5-10: Optimal plan -> Minute 10-28: Code -> Minute 28-35: Dry run
```

### Recap
- Practice unlabeled problems under a clock—tag visibility gives false confidence.
- Dry-run code manually on edge cases (`n = 0`, `n = 1`, duplicates) before pressing Run.
- Re-solve missed problems via spaced repetition rather than chasing raw problem counts.
