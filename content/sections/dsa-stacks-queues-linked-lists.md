---
id: dsa-stacks-queues-linked-lists
title: Stacks, monotonic stacks, queues, and linked lists
kind: learn
stage: foundations
baseHours: 10
prerequisites:
  - dsa-arrays-hashing-two-pointers
lastReviewed: "2026-12-16"
summary: Master LIFO/FIFO structures, monotonic stacks for next-greater problems, and pointer manipulation on linked lists.
whyItMatters: Monotonic stacks turn tricky O(n^2) span/histogram problems into crisp O(n) solutions, while linked-list drills sharpen pointer discipline.
whatToLearn:
  - Balanced parentheses, expression evaluation, and min-stack design
  - Monotonic increasing/decreasing stacks (Next Greater Element, Daily Temperatures)
  - Queues, deques (sliding window maximum), and circular buffers
  - Linked list dummy head nodes, fast/slow pointers (cycle detection), and in-place reversal
howToLearn:
  - mode: read
    guidance: Review monotonic stack invariants and dummy-node linked list patterns.
  - mode: drill
    guidance: Implement iterative list reversal, Floyd cycle detection, and Daily Temperatures without peeking.
proofOfSkill: Solve Valid Parentheses, Daily Temperatures, Reverse Linked List, and Merge Two Sorted Lists with zero null-pointer crashes on empty or 1-node inputs.
commonMistakes:
  - Forgetting a dummy head node when modifying the head of a linked list
  - Pushing values instead of indices onto a monotonic stack when you need distances
resources:
  - title: Visualgo — Linked List, Stack, and Queue Visualizations
    url: https://visualgo.net/en/list
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: NeetCode — Stack and Linked List Problem Set
    url: https://neetcode.io/roadmap
    type: drill
    free: true
    checkedOn: "2026-12"
---

Stacks (LIFO) and queues (FIFO) shine whenever order of recent items governs what resolves next. A **monotonic stack** maintains elements in strictly increasing or decreasing order: whenever a new element violates the order, you pop smaller/larger elements and record the current element as their "next greater" or "next smaller" match. Because every index is pushed and popped at most once, total time stays `O(n)`.

For **linked lists**, two tricks eliminate 90% of edge-case bugs. First, create a `dummy` node pointing to `head` whenever a merge, filter, or deletion might alter the first node—then return `dummy.next`. Second, use **fast and slow pointers** (moving `2` steps vs `1` step) to find midpoints or detect cycles in `O(1)` extra space.

```ts
const dummy = { val: 0, next: head };
let prev = dummy;
```

### Recap
- Store indices in monotonic stacks so you can compute both values and index distances in `O(n)`.
- Use a `dummy` sentinel node to eliminate special-case head logic in linked list mutations.
- Use fast/slow pointers for `O(1)`-space midpoint finding and cycle detection.
