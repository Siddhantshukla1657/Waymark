---
id: git-basics
title: Git and version control
kind: learn
stage: foundations
baseHours: 5
prerequisites:
  - terminal-and-shell
lastReviewed: "2026-12-16"
summary: Track changes safely, work on isolated branches, resolve merge conflicts, and inspect project history with Git.
whyItMatters: Version control is your safety net against broken edits and the basis of all collaborative software work.
whatToLearn:
  - Working tree, staging area, and local repository commits
  - Creating, switching, and merging branches
  - Inspecting history and diffs with git status, git log, and git diff
  - Pushing, pulling, and resolving simple merge conflicts
howToLearn:
  - mode: read
    guidance: Read chapters 1 to 3 of Pro Git to build a clear mental model of snapshots vs diffs.
  - mode: drill
    guidance: Practice branching, committing, and intentionally creating and resolving a merge conflict in a throwaway repo.
  - mode: build
    guidance: Host a small practice project locally with clean, single-purpose commit messages.
proofOfSkill: Create two branches that edit the same line of a file, merge them, resolve the conflict cleanly, and verify a clean git status and linear log.
commonMistakes:
  - Committing generated folders like node_modules or build outputs because .gitignore is missing
  - Making giant commits with dozens of unrelated changes and vague messages like "fix"
  - Running force commands without understanding what commits will become unreachable
resources:
  - title: Pro Git Book (Chapters 1–3)
    url: https://git-scm.com/book/en/v2
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Learn Git Branching (Interactive)
    url: https://learngitbranching.js.org/
    type: drill
    free: true
    checkedOn: "2026-12"
  - title: Git Official Reference Manual
    url: https://git-scm.com/docs
    type: read
    free: true
    checkedOn: "2026-12"
---

Git stores project history as a chain of snapshots rather than fragile file copies. Every time you save a milestone with `git commit`, Git records the state of your tracked files, who made the change, and a pointer to the previous commit.

Working effectively in Git comes down to three areas: the **working directory** where you edit files, the **staging area** where you select what belongs in the next commit (`git add`), and the **repository history** (`git commit`). Using the staging area lets you keep unrelated edits separate so each commit tells one clear story.

Branches are cheap labels pointing to a commit. Creating a branch for a feature or bugfix isolates unfinished work from `main`. When two branches modify the same lines, Git pauses the merge and marks both versions in the file so you can choose the right result before committing.

```bash
git checkout -b feat/health-check
git add src/health.ts
git commit -m "Add health check endpoint"
```

### Recap
- Changes move from working tree to staging area (`git add`) to permanent snapshot (`git commit`).
- Branches isolate work cheaply; merge conflicts simply ask you to choose between competing edits.
- Keep `.gitignore` configured early so secrets, dependencies, and build artifacts stay out of history.
