---
id: dsa-heaps-and-tries
title: Priority queues (heaps) and tries
kind: learn
stage: core
baseHours: 10
prerequisites:
  - dsa-trees-and-bst
lastReviewed: "2026-12-16"
summary: Solve top-K, streaming median, task scheduling, and prefix-autocomplete problems using heaps and prefix trees.
whyItMatters: Heaps handle dynamic min/max extraction in O(log n) without re-sorting, while tries power instant prefix matching.
whatToLearn:
  - Min-heap and max-heap operations (push, pop, peek, O(n) heapify)
  - Top-K elements pattern (maintaining a min-heap of size K) and K-way merge
  - Two-heap pattern (max-heap + min-heap) for running median
  - Trie (prefix tree) insertion, exact search, and startsWith autocomplete
howToLearn:
  - mode: read
    guidance: Review heap invariant and two-heap median balancing rules.
  - mode: build
    guidance: Implement a lightweight binary MinHeap class in TypeScript/Python and a Trie with insert/search/startsWith.
proofOfSkill: Solve Kth Largest Element, Merge K Sorted Lists, and Implement Trie cleanly, explaining why heap size K gives O(n log K) time.
commonMistakes:
  - Using a max-heap of size n when a min-heap of size K uses O(K) space and O(n log K) time
  - Confusing exact word end (`isEnd`) with prefix matching in a Trie
resources:
  - title: Visualgo — Binary Heap
    url: https://visualgo.net/en/heap
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: CP-Algorithms — Trie
    url: https://cp-algorithms.com/
    type: read
    free: true
    checkedOn: "2026-12"
---

When a problem repeatedly asks for the **smallest**, **largest**, or **top K** items while new elements keep arriving, sorting on every step costs `O(n^2 log n)`. A **priority queue (binary heap)** gives `O(1)` peek and `O(log n)` insert/remove. To find the `K` largest elements in a stream, keep a **min-heap** of size `K`: whenever size exceeds `K`, pop the smallest element, leaving the `K` largest behind in `O(n log K)` time.

A **Trie** (prefix tree) stores strings character-by-character along shared prefixes. Checking whether *any* stored word begins with `"way"` takes `O(L)` time (where `L` is the prefix length), independent of how many thousands of words are stored—provided each node marks `isWordEnd` to separate `"way"` from `"waymark"`.

```ts
class TrieNode {
  children = new Map<string, TrieNode>();
  isWordEnd = false;
}
```

### Recap
- Keep a min-heap of size `K` to find the `K` largest elements in `O(n log K)` time and `O(K)` space.
- Pair a max-heap (lower half) and min-heap (upper half) to track a streaming median in `O(log n)` per insert.
- Mark `isWordEnd` explicitly on Trie nodes so prefixes do not falsely match complete words.
