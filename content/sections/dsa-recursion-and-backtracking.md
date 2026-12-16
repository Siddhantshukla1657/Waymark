---
id: dsa-recursion-and-backtracking
title: Recursion and backtracking search
kind: learn
stage: core
baseHours: 12
prerequisites:
  - dsa-stacks-queues-linked-lists
  - dsa-binary-search-and-sorting
lastReviewed: "2026-12-16"
summary: Systematically explore subsets, permutations, combinations, and constraint-satisfaction grids with clean choose-explore-unchoose recursion.
whyItMatters: Backtracking is the foundation for tree traversals, graph DFS, and dynamic programming state recurrence.
whatToLearn:
  - Base cases, recursive invariants, and drawing decision trees before coding
  - Choose -> explore -> unchoose pattern with shared mutable state
  - Subsets, combinations with/without duplicates, and permutations
  - Pruning invalid branches early (N-Queens, Word Search)
howToLearn:
  - mode: read
    guidance: Draw the full decision tree on paper for Subsets([1,2,3]) and Permutations([1,2,3]) before typing.
  - mode: drill
    guidance: Solve 6 backtracking problems verifying duplicate handling with sorted inputs.
proofOfSkill: Implement Subsets II (with duplicate skipping), Combination Sum, and Word Search cleanly, explaining exact branching factor and tree depth complexity.
commonMistakes:
  - Pushing a reference to the mutable path array into results instead of a shallow copy ([...path])
  - Forgetting to sort and skip adjacent duplicates when inputs contain repeated numbers
resources:
  - title: NeetCode — Backtracking Roadmap
    url: https://neetcode.io/roadmap
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: GeeksforGeeks — Introduction to Backtracking
    url: https://www.geeksforgeeks.org/introduction-to-backtracking-2/
    type: read
    free: true
    checkedOn: "2026-12"
---

Backtracking is just depth-first search over a **decision tree** of choices. Before writing a single loop, sketch the first two levels of that tree on paper: what decision happens at each node, what branches exist, and what condition marks a leaf answer.

Follow the three-step rhythm inside every recursive frame: **choose** (push an element or mark a grid cell visited), **explore** (recurse to the next index/step), and **unchoose** (pop the element or unmark the cell so sibling branches start clean). And always copy the path (`results.push([...path])`) when recording a valid leaf—pushing `path` directly leaves every entry pointing to an empty array at the end!

When inputs contain duplicate values and unique combinations are required, sort the array first and skip `if (i > start && nums[i] === nums[i - 1]) continue` at the same recursion level.

```ts
path.push(nums[i]);
backtrack(i + 1);
path.pop();
```

### Recap
- Draw the recursion decision tree before coding to clarify branching and base cases.
- Always clone mutable `path` arrays (`[...path]`) when saving valid solutions.
- Sort inputs first and skip adjacent equal choices at the same depth to avoid duplicate combinations.
