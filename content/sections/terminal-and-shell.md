---
id: terminal-and-shell
title: Terminal and shell basics
kind: learn
stage: foundations
baseHours: 4
prerequisites: []
lastReviewed: "2026-12-16"
summary: Navigate directories, manage files, inspect processes, and chain commands using the command line without reaching for a GUI.
whyItMatters: Every server, container, build script, and database tool runs in a shell. Comfort at the prompt removes daily friction across every tech path.
whatToLearn:
  - Navigating the filesystem with pwd, ls, cd, and relative vs absolute paths
  - Creating, moving, inspecting, and deleting files safely
  - Pipes, redirection, and filtering output with grep and less
  - Environment variables, PATH, and running scripts
howToLearn:
  - mode: read
    guidance: Read the shell overview in The Missing Semester first so you understand streams and paths.
  - mode: drill
    guidance: Spend 30 minutes navigating a sample project tree and chaining grep with pipes without opening a file manager.
  - mode: build
    guidance: Write a small shell script that creates a dated backup folder and copies log files into it.
proofOfSkill: From a fresh terminal, locate all lines containing "ERROR" across a folder of log files, sort unique messages, and save them to a summary file using one piped command.
commonMistakes:
  - Running destructive commands like rm -rf without double-checking the current directory
  - Hardcoding secrets in shell history or profile files instead of local .env files
  - Ignoring exit codes when chaining commands in scripts
resources:
  - title: MIT Missing Semester — Course Overview and The Shell
    url: https://missing.csail.mit.edu/2020/course-shell/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: MIT Missing Semester — Shell Tools and Scripting
    url: https://missing.csail.mit.edu/2020/shell-tools/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: GNU Bash Reference Manual (Core Redirections)
    url: https://www.gnu.org/software/bash/manual/html_node/Redirections.html
    type: read
    free: true
    checkedOn: "2026-12"
---

The shell is a text interface to your operating system. Instead of clicking through folders, you type short commands that take inputs, run a program, and print text outputs. Because almost every command reads from standard input and writes to standard output, small tools combine cleanly into larger workflows.

Three streams matter most: standard input (`stdin`), standard output (`stdout`), and standard error (`stderr`). You connect the output of one command to the input of another with the pipe operator `|`, or save output to a file with `>`. Separating normal output from error output lets scripts keep logs clean while still surfacing failures.

```bash
grep "ERROR" app.log | sort | uniq -c > error-summary.txt
```

Your environment also carries key-value pairs called environment variables. The most important one is `PATH`, a list of folders the shell searches whenever you type a program name. When a newly installed tool says "command not found", it is almost always missing from `PATH`.

### Recap
- Commands read `stdin` and write `stdout`/`stderr`, making pipes (`|`) and redirection (`>`) composable.
- Relative paths depend on your current working directory (`pwd`), whereas absolute paths start from the root.
- `PATH` tells the shell where to find executable programs when you type their names.
