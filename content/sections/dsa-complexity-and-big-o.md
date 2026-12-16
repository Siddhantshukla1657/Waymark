---
id: dsa-complexity-and-big-o
title: Time and space complexity (Big-O)
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - terminal-and-shell
lastReviewed: "2026-12-16"
summary: Analyze algorithm scaling with Big-O notation, recursion tree depth, and memory tradeoffs before writing code.
whyItMatters: Knowing why O(n^2) times out at n = 100,000 lets you rule out brute-force approaches within the first two minutes of an interview.
whatToLearn:
  - Constant O(1), logarithmic O(log n), linear O(n), n log n, quadratic O(n^2), and exponential O(2^n)
  - Auxiliary space vs input space, including recursion call-stack depth
  - Reading problem constraints (n <= 10^5 implies O(n log n) or better)
  - Amortized complexity (dynamic array append, hash map resize)
howToLearn:
  - mode: read
    guidance: Read Big-O cheat sheet notes and practice mapping loop/recursion structures to complexity bounds.
  - mode: drill
    guidance: Given ten short functions with nested loops and halving steps, write exact time and auxiliary space complexity before running them.
proofOfSkill: Correctly derive time and space complexity for 8 loop and recursion snippets, explaining why 10^8 operations per second sets constraint limits.
commonMistakes:
  - Forgetting that slicing an array or concatenating strings inside a loop adds an extra O(n) factor
  - Ignoring recursion call stack space when computing space complexity
resources:
  - title: Big-O Cheat Sheet
    url: https://www.bigocheatsheet.com/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Khan Academy — Asymptotic Notation
    url: https://www.khanacademy.org/computing/computer-science/algorithms/asymptotic-notation/a/big-o-notation
    type: read
    free: true
    checkedOn: "2026-12"
---

Before coding any interview solution, read the input size constraint. On typical online judges executing roughly `10^7` to `10^8` simple operations per second, `n <= 10^5` immediately tells you `O(n^2)` (`10^10` operations) will time out—you need `O(n)` or `O(n log n)`.

Big-O drops constant factors and lower-order terms to focus on growth as `n` scales. Watch out for hidden loops inside standard library helpers: calling `.includes()` on an array or `+` string concatenation inside a `for` loop silently turns `O(n)` into `O(n^2)`.

Always state **both** time and **auxiliary space** complexity clearly. Remember that a recursive function visiting `h` levels deep uses `O(h)` stack memory even if you allocate zero extra arrays.

```text
n <= 10^3  -> O(n^2) passes
n <= 10^5  -> O(n log n) or O(n) required
n <= 20    -> O(2^n) / backtracking feasible
```

### Recap
- Map input constraints (`n <= 10^5`, `n <= 20`) to target Big-O before picking an algorithm.
- Spot hidden `O(n)` operations inside loops such as array scans, string copies, or sorting.
- Always count recursion call-stack depth inside auxiliary space complexity.
