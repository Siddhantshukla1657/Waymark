---
id: dsa-binary-search-and-sorting
title: Binary search and sorting patterns
kind: learn
stage: foundations
baseHours: 10
prerequisites:
  - dsa-arrays-hashing-two-pointers
lastReviewed: "2026-12-16"
summary: Eliminate infinite-loop bugs in binary search and apply "binary search on the answer" to monotonic optimization problems.
whyItMatters: Binary search extends far beyond sorted arrays—it solves capacity, speed, and threshold optimization problems in O(n log M) time.
whatToLearn:
  - Merge sort, quicksort intuition, and built-in comparator sorting pitfalls
  - Standard closed-interval binary search [lo, hi] and lower_bound / upper_bound
  - Rotated sorted arrays and 2D matrix binary search
  - Binary search on answer space (Koko Eating Bananas, Ship Packages Within D Days)
howToLearn:
  - mode: read
    guidance: Read the CP-Algorithms binary search template and comparator sorting notes.
  - mode: drill
    guidance: Solve 6 binary search problems using one consistent invariant template without infinite loops.
proofOfSkill: Implement lower_bound, search in a rotated sorted array, and one binary-search-on-answer problem passing single-element and duplicate edge cases.
commonMistakes:
  - Mixing open [lo, hi) and closed [lo, hi] loop bounds, causing infinite loops on 2-element arrays
  - Computing (lo + hi) / 2 in fixed-width integer languages without avoiding overflow (use lo + Math.floor((hi - lo) / 2))
resources:
  - title: Khan Academy — Binary Search
    url: https://www.khanacademy.org/computing/computer-science/algorithms/binary-search/a/binary-search
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Visualgo — Sorting Visualizations
    url: https://visualgo.net/en/sorting
    type: drill
    free: true
    checkedOn: "2026-12"
---

Most programmers write binary search slightly differently every time and spend ten minutes chasing off-by-one infinite loops. Pick **one** invariant and stick to it everywhere: keep a closed search interval `[lo, hi]` with `while (lo <= hi)`, compute `mid = lo + Math.floor((hi - lo) / 2)`, record candidate answers in `ans`, and move `lo = mid + 1` or `hi = mid - 1` so the interval strictly shrinks on every step.

The superpower move is **binary search on the answer**. Whenever a question asks for the *minimum capacity*, *minimum speed*, or *maximum distance* such that a feasibility check `canFinish(x)` flips cleanly from `false` to `true` (monotonicity), you can binary search `x` directly across `[minPossible, maxPossible]` in `O(n log Range)` time.

```ts
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (feasible(mid)) { ans = mid; hi = mid - 1; } else { lo = mid + 1; }
}
```

### Recap
- Standardize one `[lo, hi]` binary search template with `ans` tracking so bounds never loop infinitely.
- Whenever feasibility `can(x)` is monotonic, binary search the answer space directly.
- Know sorting tradeoffs (`O(n log n)` merge/timsort stability vs custom comparators on intervals).
