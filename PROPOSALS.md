# Post proposals

Ideas for posts that come from three repos: `vnas` (my NAS), `linux-workstation` and `vagents-config`.
This file is only the index. Each post has its own PR on top of this one, with a first full draft, so any of them can be
merged, changed or dropped without touching the others.

The drafts are complete proposals: diagrams, charts, code and numbers measured on the real machines. What I couldn't
verify, or needs Villoro's opinion, is a `TODO Villoro` comment in the text.

Titles are working titles. The number is the order I would publish them in, not a dependency.

## The NAS

### 1. My NAS Is a Git Repo

- **Idea:** a home server should be rebuilt from a repo, not from memory. The NAS does `git pull` and runs what is there.
- **Content:** why I left the TerraMaster system, the layout of the repo, idempotent host steps, one deploy script,
  what CI can check on a repo that has no build, and what is still manual.
- **Draft:** #459
- **Slug / category:** `nas-as-code` / `cloud_devops`. Continues `setting-up-terramaster-nas`.

### 2. 19 Containers on a Small NAS: an Architecture Overview

- **Idea:** 19 containers use about 3 GB of memory, and stay easy to understand if every network has one reason to exist.
- **Content:** a map of all the containers, what each one does, which Docker networks join them, the shared Postgres,
  what runs on the host instead of in Docker, and memory use per container.
- **Draft:** #458
- **Slug / category:** `nas-docker-architecture` / `cloud_devops`.

### 3. How to Keep the Hard Drives of a NAS Asleep

- **Idea:** telling apps not to touch the disks is not enough. Don't give them the disk outside a time window.
- **Content:** everything 24/7 on the SSD, two daily windows, a folder that is empty until the host mounts the disk on
  it (mount propagation), and how to find out who woke a disk.
- **Draft:** #460
- **Slug / category:** `quiet-nas-hard-drives` / `hardware`.

### 4. Two Disks and No RAID

- **Idea:** with two disks at home, a daily copy protects against more real problems than a mirror.
- **Content:** mirror vs SnapRAID vs daily copy, why the single SSD is the real risk, encrypted offsite backups with
  restic, and a restore test. Real times and sizes.
- **Draft:** #461
- **Slug / category:** `nas-backups-without-raid` / `hardware`.

### 5. Passwords in Git, Encrypted

- **Idea:** for a home server or a small team, SOPS + age is enough. No need for a secrets server.
- **Content:** how it works, deploying without a plaintext `.env`, what happens if each key is lost (or removed), a CI check, and
  how AI agents use the secrets without printing them.
- **Draft:** #462
- **Slug / category:** `secrets-in-git-sops-age` / `cloud_devops`.

### 6. A Server Can't Tell You It Is Dead

- **Idea:** the alert that matters most is the one that fires when nothing arrives.
- **Content:** Healthchecks.io as a dead man's switch, a wrapper for systemd timers, one health script, and the false
  alarms I had to remove so that I keep reading the e-mails.
- **Draft:** #463
- **Slug / category:** `home-server-alerts` / `cloud_devops`.

### 7. Filing 1,800 Documents With an AI Agent

- **Idea:** an agent can do the boring filing if the rules are written down, the tool enforces the important ones, and
  it asks when in doubt.
- **Content:** Paperless-ngx, folders vs metadata, moving 18 years of documents in two days, and what went wrong.
- **Draft:** #464
- **Slug / category:** `paperless-ai-agent` / `AI`.

## The computers I work on

### 8. My Linux Setup Is a Script

- **Idea:** setting up a new machine should be one command, and the way to trust it is to test it in clean containers.
- **Content:** numbered steps, two distros (apt and dnf), dotfiles with chezmoi, tests in CI, and what the first real
  run found that the containers couldn't.
- **Draft:** #465
- **Slug / category:** `linux-workstation-as-code` / `tools`.

### 9. One Config for All My AI Agents

- **Idea:** personal rules for agents belong in one private repo, linked into every tool, and below the rules of each team.
- **Content:** one `AGENTS.md` for Claude Code and Codex, skills with a prefix, symlinks vs submodule, and how
  corrections become rules. Continues `multi-agent-setup`.
- **Draft:** #466
- **Slug / category:** `global-agent-config` / `AI`.

## Left out for now

- **Lightdash instead of Metabase** (dashboards as code, published from Prefect): a good DE post, but most of the
  material is in `vtasks`, so it deserves its own look at that repo.
- **One Postgres for every app:** too small for a post. It is a section in number 2.
- **How the media stacks work inside:** left out on purpose. The posts only name them.
