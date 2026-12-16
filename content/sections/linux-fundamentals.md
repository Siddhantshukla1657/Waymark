---
id: linux-fundamentals
title: Linux fundamentals
kind: learn
stage: foundations
baseHours: 8
prerequisites:
  - terminal-and-shell
lastReviewed: "2026-12-16"
summary: Understand Linux users, file permissions, processes, systemd services, and package management on server environments.
whyItMatters: Almost every production backend, container image, and cloud virtual machine runs Linux.
whatToLearn:
  - File ownership, chmod permissions (read, write, execute), and sudo
  - Process management with ps, top, kill, and background jobs
  - Package managers (apt/apk) and basic filesystem layout (/etc, /var, /home)
  - Systemd services, journalctl logs, and SSH remote login basics
howToLearn:
  - mode: read
    guidance: Study the Linux Foundation or Ubuntu server basics covering permissions and processes.
  - mode: drill
    guidance: Practice starting a background HTTP server, checking its PID and open port, and stopping it cleanly.
  - mode: build
    guidance: Run Ubuntu inside WSL2 or a local VM and configure a non-root user with SSH keys.
proofOfSkill: Create a script owned by your user, make it executable only for the owner (chmod 700), run it in the background, find its process ID, and terminate it cleanly.
commonMistakes:
  - Fixing permission errors blindly with chmod 777 instead of setting proper ownership
  - Running application servers as the root user in production or containers
  - Ignoring disk space and log growth under /var/log
resources:
  - title: Ubuntu Server Documentation — Introduction
    url: https://documentation.ubuntu.com/server/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: The Linux Command Line (Free Book)
    url: https://linuxcommand.org/tlcl.php
    type: read
    free: true
    checkedOn: "2026-12"
  - title: DigitalOcean — An Introduction to Linux Permissions
    url: https://www.digitalocean.com/community/tutorials/an-introduction-to-linux-permissions
    type: read
    free: true
    checkedOn: "2026-12"
---

Most backend code is written on Windows or macOS laptops and deployed onto Linux servers. Learning the basics of Linux stops deployment from feeling like guesswork when something fails outside your editor.

Every file and process in Linux belongs to a user and a group. File permissions control who can read (`r`), write (`w`), or execute (`x`) a file across three scopes: owner, group, and everyone else. If a script fails with "Permission denied", checking `ls -l` tells you immediately whether the execute bit or ownership is missing.

Linux also treats running programs as processes identified by a numeric PID. Tools like `ps` and `ss` show what is running and which network ports are bound. On full servers, `systemd` manages long-running services so your API restarts automatically after a crash or reboot, while `journalctl` gathers their logs.

```bash
chmod 750 deploy.sh
ps aux | grep node
```

### Recap
- Linux enforces user/group ownership and `rwx` permissions on every file and directory.
- Processes are tracked by PID and managed as background services via `systemd` on servers.
- Knowing `/etc` (config), `/var/log` (logs), and `ss`/`ps` speeds up server debugging dramatically.
