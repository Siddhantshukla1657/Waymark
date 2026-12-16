---
id: dsa-shortest-paths-union-find
title: Weighted shortest paths (Dijkstra) and Union-Find
kind: learn
stage: depth
baseHours: 10
prerequisites:
  - dsa-graphs-bfs-dfs
  - dsa-heaps-and-tries
lastReviewed: "2026-12-16"
summary: Solve weighted network routing with Dijkstra's algorithm and dynamic connectivity/MST problems with Disjoint Set Union.
whyItMatters: Weighted graphs and dynamic connected-component merging appear regularly in advanced graph rounds and real routing engines.
whatToLearn:
  - Disjoint Set Union (Union-Find) with path compression and union by rank/size
  - Detecting undirected cycles and building Kruskal's Minimum Spanning Tree
  - Dijkstra's algorithm with a min-heap for non-negative edge weights in O((V + E) log V)
  - Handling stale priority-queue entries cleanly (`if (dist > best[u]) continue`)
howToLearn:
  - mode: read
    guidance: Study CP-Algorithms DSU and Dijkstra on sparse graphs.
  - mode: drill
    guidance: Implement DSU from memory in < 20 lines and solve Redundant Connection plus Network Delay Time.
proofOfSkill: Implement Union-Find (with path compression + size) and Dijkstra's min-heap shortest path passing multi-path and disconnected graph test cases.
commonMistakes:
  - Using Dijkstra on graphs with negative edge weights (use Bellman-Ford instead)
  - Forgetting to skip stale popped entries in Dijkstra (`if (d > dist[u]) continue`), degrading to O(E^2)
resources:
  - title: CP-Algorithms — Disjoint Set Union (DSU)
    url: https://cp-algorithms.com/data_structures/disjoint_set_union.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: CP-Algorithms — Dijkstra on Sparse Graphs
    url: https://cp-algorithms.com/graph/dijkstra_sparse.html
    type: read
    free: true
    checkedOn: "2026-12"
---

When edges have **non-negative weights** (travel time, latency, cost), plain BFS no longer finds the cheapest path because fewer hops can cost more. **Dijkstra's algorithm** uses a min-heap to greedily settle the closest unvisited node next. Keep the loop fast by skipping outdated heap entries immediately: `if (d > dist[u]) continue;`. Remember Dijkstra fails if negative weights exist.

When a problem asks "are `u` and `v` connected while edges keep getting added?" or asks for Kruskal's Minimum Spanning Tree, use **Disjoint Set Union (Union-Find)**. With path compression inside `find()` and union-by-size inside `union()`, operations run in nearly `O(1)` amortized time—in roughly 20 lines of code.

```ts
function find(x: number): number {
  if (parent[x] !== x) parent[x] = find(parent[x]);
  return parent[x];
}
```

### Recap
- Use Dijkstra + min-heap for non-negative weighted shortest paths, skipping stale popped pairs (`d > dist[u]`).
- Use Union-Find (path compression + union by size) for fast dynamic connectivity and undirected cycle checks.
- Switch to Bellman-Ford if edges can carry negative weights.
