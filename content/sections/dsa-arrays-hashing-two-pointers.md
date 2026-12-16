---
id: dsa-arrays-hashing-two-pointers
title: Arrays, hash maps, two pointers, and sliding window
kind: learn
stage: foundations
baseHours: 12
prerequisites:
  - dsa-complexity-and-big-o
lastReviewed: "2026-12-16"
summary: Solve linear-time subarray, pair-sum, frequency, and substring problems using hash tables, prefix sums, and sliding windows.
whyItMatters: Over a third of placement and junior coding interview questions reduce directly to hashing, two pointers, or a sliding window.
whatToLearn:
  - O(1) average lookup with hash maps and hash sets (frequency counting, Two Sum)
  - Prefix sums for O(1) range-sum queries and subarray-sum counting
  - Converging and same-direction two pointers on sorted arrays or strings
  - Fixed and variable-size sliding windows with shrink conditions
howToLearn:
  - mode: read
    guidance: Study NeetCode or CP-Algorithms intros on prefix sums and two pointers.
  - mode: drill
    guidance: Solve 12 curated problems covering hash maps, prefix sums, two pointers, and variable sliding windows.
proofOfSkill: Solve Two Sum, Valid Anagram, Container With Most Water, and Longest Substring Without Repeating Characters cleanly in O(n) time without nested loops.
commonMistakes:
  - Reaching for a sliding window when negative numbers break monotonicity (use prefix sum + hash map instead)
  - Forgetting off-by-one window length formula (right - left + 1)
resources:
  - title: NeetCode — Arrays & Hashing and Two Pointers Practice Roadmap
    url: https://neetcode.io/roadmap
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: CP-Algorithms — Prefix Sums (Partial Sums)
    url: https://cp-algorithms.com/
    type: read
    free: true
    checkedOn: "2026-12"
---

Most `O(n^2)` brute-force array loops can drop to `O(n)` using one of three tools: a **hash map**, **prefix sums**, or **two pointers / sliding window**.

Use a **hash map** whenever you need fast membership or frequency lookup (`seen[target - num]`) or when counting subarrays summing to `k` on arrays that include negative numbers (`prefixSum - k`).

Use a **sliding window** when an array or string condition is **monotonic**—expanding `right` breaks or satisfies a rule, and advancing `left` restores it (such as longest substring with at most `k` distinct characters). Keep your loop invariant explicit: `while (windowInvalid) { shrinkFromLeft(); }`, then update your best answer using `right - left + 1`.

```ts
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  while (sum >= target) {
    best = Math.min(best, right - left + 1);
    sum -= nums[left++];
  }
}
```

### Recap
- Trade `O(n)` memory via hash maps or prefix sums to eliminate repeated inner scans.
- Use sliding windows only when shrinking the left pointer restores the window condition monotonically.
- For subarray sums with negative numbers, pair prefix sums with a frequency hash map.
