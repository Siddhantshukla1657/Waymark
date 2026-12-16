---
id: dsa-trees-and-bst
title: Binary trees and binary search trees
kind: learn
stage: core
baseHours: 14
prerequisites:
  - dsa-recursion-and-backtracking
lastReviewed: "2026-12-16"
summary: Solve recursive DFS (preorder, inorder, postorder), level-order BFS, LCA, and BST range/validation problems cleanly.
whyItMatters: Trees test recursive thinking without messy graph cycles and appear constantly in coding interviews.
whatToLearn:
  - Preorder, inorder (sorted order on BST), postorder DFS, and iterative BFS level order
  - Bottom-up subtree return values (height, diameter, balanced check, max path sum)
  - Passing range bounds (min, max) down for Validate BST
  - Lowest Common Ancestor (LCA) in binary trees and BSTs
howToLearn:
  - mode: read
    guidance: Study tree DFS return-value vs top-down-parameter patterns.
  - mode: drill
    guidance: Solve Invert Binary Tree, Level Order Traversal, Validate BST, and Lowest Common Ancestor from scratch.
proofOfSkill: Solve 8 core binary tree and BST problems covering both BFS queues and bottom-up DFS recursion in O(n) time.
commonMistakes:
  - Checking only node.left.val < node.val instead of enforcing global [min, max] bounds in Validate BST
  - Using global mutable variables awkwardly when clean postorder return values work
resources:
  - title: Visualgo — Binary Search Tree
    url: https://visualgo.net/en/bst
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: NeetCode — Trees Practice Track
    url: https://neetcode.io/roadmap
    type: drill
    free: true
    checkedOn: "2026-12"
---

Tree recursion becomes straightforward once you pick a direction of information flow: **top-down** (passing constraints like `min`/`max` bounds or running depth from parent to child) or **bottom-up** (computing subtree answers like `height` or `size` from children and combining them at the parent).

The classic trap is **Validate BST**: checking only immediate children misses a node deep in the right subtree that is smaller than the root. Pass strict `(min, max)` bounds downward instead: going left tightens `max = node.val`; going right tightens `min = node.val`.

For level-by-level questions (right-side view, minimum depth, zigzag order), use a **BFS queue** and snapshot `const levelSize = queue.length` at the start of each outer iteration so you process one full layer at a time.

```ts
function isValidBst(node: TreeNode | null, min: number, max: number): boolean {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isValidBst(node.left, min, node.val) && isValidBst(node.right, node.val, max);
}
```

### Recap
- Choose top-down parameters (`min`/`max`, `depth`) or bottom-up subtree return values cleanly.
- Validate BSTs using global `(min, max)` bounds, not local parent-child comparisons.
- Snapshot `queue.length` per iteration during BFS to isolate each tree level.
