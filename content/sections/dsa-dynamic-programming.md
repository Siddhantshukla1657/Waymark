---
id: dsa-dynamic-programming
title: Dynamic programming (1D, 2D, and knapsack)
kind: learn
stage: depth
baseHours: 18
prerequisites:
  - dsa-recursion-and-backtracking
  - dsa-timed-problem-drills
lastReviewed: "2026-12-16"
summary: Turn exponential overlapping recursion into polynomial DP by defining clear state, recurrence, base cases, and memoization.
whyItMatters: DP separates strong problem solvers in Tier-1 placement rounds and tests systematic state decomposition.
whatToLearn:
  - Identifying overlapping subproblems and optimal substructure
  - Top-down memoization (recursion + cache) vs bottom-up tabulation
  - 1D DP (House Robber, Coin Change, Longest Increasing Subsequence)
  - 2D DP (Unique Paths, Longest Common Subsequence, 0/1 Knapsack) and rolling-array space optimization
howToLearn:
  - mode: read
    guidance: Always write the brute-force recursive recurrence first, then add memoization before converting to bottom-up loops.
  - mode: drill
    guidance: Solve Climbing Stairs, House Robber, Coin Change, LCS, and Partition Equal Subset Sum using the recursion -> memo -> table progression.
proofOfSkill: Derive state definition, recurrence relation, and bottom-up table for Coin Change and Longest Common Subsequence from scratch without memorizing code.
commonMistakes:
  - Trying to guess a 2D for-loop table directly without writing the recursive state relation first
  - Looping capacity forward instead of backward in space-optimized 1D 0/1 Knapsack
resources:
  - title: CP-Algorithms — Introduction to Dynamic Programming
    url: https://cp-algorithms.com/dynamic_programming/intro-to-dp.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: NeetCode — 1D and 2D DP Problem Track
    url: https://neetcode.io/roadmap
    type: drill
    free: true
    checkedOn: "2026-12"
---

Dynamic Programming (DP) is simply **recursion with a memory cache** applied when subproblems repeat. Never start by trying to conjure nested `for` loops out of thin air. Instead, follow a three-step derivation every time:

1. **Define state in plain English**: e.g. `dp(i, rem)` = minimum coins to make `rem` using coins from index `i` onward.
2. **Write the recursive choice + base cases** (top-down with a memo map).
3. **Flip to bottom-up loops** only after the top-down recurrence works and you need lower stack or space overhead.

Notice the loop direction rule in space-optimized **Knapsack**: iterate target capacity **backward** for `0/1` Knapsack (each item used at most once) and **forward** for Unbounded Knapsack (Coin Change, unlimited reuse).

```ts
// 1D Coin Change (unbounded): dp[a] = min coins to reach amount a
for (const coin of coins) {
  for (let a = coin; a <= amount; a++) dp[a] = Math.min(dp[a], dp[a - coin] + 1);
}
```

### Recap
- Always define `dp(state)` in plain English and verify top-down recursion + memoization first.
- Convert to bottom-up tabulation only once the recurrence and base cases are solid.
- Iterate capacity backward for `0/1` Knapsack and forward for unbounded item reuse.
