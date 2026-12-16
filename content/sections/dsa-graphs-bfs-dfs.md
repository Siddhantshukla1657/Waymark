---
id: dsa-graphs-bfs-dfs
title: Graphs, BFS, DFS, and topological sort
kind: learn
stage: core
baseHours: 14
prerequisites:
  - dsa-trees-and-bst
lastReviewed: "2026-12-16"
summary: Represent grids and adjacency lists, run BFS for shortest unweighted paths, and detect cycles with Kahn's topological sort.
whyItMatters: Dependency graphs, social networks, and matrix grids all reduce to graph traversal; cycle detection is tested everywhere.
whatToLearn:
  - Adjacency lists vs grids and marking visited nodes BEFORE pushing to BFS queues
  - Multi-source BFS (Rotting Oranges) for minimum distance from simultaneous sources
  - "Directed cycle detection (3-state DFS: unvisited, visiting, visited)"
  - Kahn's BFS topological sort with in-degree counts (Course Schedule)
howToLearn:
  - mode: read
    guidance: Read CP-Algorithms BFS/DFS and Topological Sort guides.
  - mode: drill
    guidance: Solve Number of Islands, Rotting Oranges, Clone Graph, and Course Schedule II.
proofOfSkill: Implement both 3-state DFS cycle detection and Kahn's in-degree topological sort cleanly on directed graphs in O(V + E) time.
commonMistakes:
  - Marking BFS nodes visited only when dequeuing instead of when enqueuing, causing exponential duplicate pushes
  - Using undirected visited logic on directed graphs (where hitting a visited node from another branch is NOT a cycle)
resources:
  - title: CP-Algorithms — Breadth-First Search & Topological Sort
    url: https://cp-algorithms.com/graph/breadth-first-search.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Visualgo — Graph Traversal (DFS / BFS)
    url: https://visualgo.net/en/dfsbfs
    type: drill
    free: true
    checkedOn: "2026-12"
---

Graphs differ from trees in one crucial way: **cycles exist**, so you must track `visited` nodes to avoid infinite loops. In **BFS** (used whenever an unweighted graph or grid asks for *minimum steps*), always mark a neighbour visited **at the moment you push it onto the queue**, never after popping it—otherwise multiple parents push the same cell repeatedly.

On **directed graphs**, a single boolean `visited` set is not enough to detect cycles. A diamond graph (`A -> B -> D` and `A -> C -> D`) visits `D` twice with no cycle! Track three states (`unvisited`, `visiting` on the current recursion stack, `visited` finished) instead, or use **Kahn's algorithm** (`inDegree === 0` BFS queue) to build a topological ordering and flag a cycle whenever fewer than `V` nodes are output.

```ts
// Mark visited on enqueue to prevent duplicate queue entries
if (!visited.has(next)) {
  visited.add(next);
  queue.push(next);
}
```

### Recap
- Mark nodes visited when pushing into a BFS queue, not when popping.
- Use BFS for shortest paths on unweighted graphs and multi-source grid spread.
- Use 3-colour DFS (`visiting` vs `visited`) or Kahn's in-degree queue for directed cycle checks and topological sort.
