<!-- AUTO-GENERATED - DO NOT EDIT IN THIS REPO. Source of truth: private repo. Edits here will be overwritten on the next release. -->

# User Guide

## Part 1 · Start here

Install branchdiff and get oriented. The five features just below are the whole story in brief — everything later in this guide expands one of them.

---

## What branchdiff does

branchdiff is a local-first tool for viewing diffs and reviewing code — by hand, with an AI assistant, or fully automatically. Five capabilities cover the whole tool:

- **View any diff** — working tree, commits, branches, tags, or a GitHub/Bitbucket PR, in split, unified, or full-file layouts, with Git, File, and Delta comparison modes
- **Comment inline with severity tags** — `[must-fix]`, `[suggestion]`, `[nit]`, `[question]`; comments persist across new commits when you compare named branches
- **Review with any AI** — `/branchdiff-review` and `/branchdiff-resolve` skills for Claude Code, opencode, and every `SKILL.md`-reading agent, or pipe any CLI through the review pipeline
- **Automate PR review** — `branchdiff auto` watches your open PRs, reviews the ones with new commits, and runs on a cron schedule or as a self-hosted bot
- **Sync with GitHub & Bitbucket** — push and pull comments, and approve, request changes, or merge a PR without leaving the toolbar

Everything later in this guide expands one of these. Start with [Getting started](#getting-started) to install, or skim the [Quick Reference](#quick-reference) for the command you need.

---

## Getting started

### Install

Choose your preferred installation method:

#### Option 1: npm (Node.js required)

```bash
npm install -g @encryptioner/branchdiff@latest
```

Requires **Node.js 18+** and `git` on your PATH. Tab-completion installs automatically — restart your terminal after install.

#### Option 2: pnpm

```bash
pnpm add -g @encryptioner/branchdiff@latest
```

#### Option 3: yarn

```bash
yarn global add @encryptioner/branchdiff@latest
```

#### Option 4: Homebrew (macOS / Linux)

```bash
brew tap encryptioner/branchdiff https://github.com/encryptioner/branchdiff-releases
brew install branchdiff
```

No Node.js required — installs a single static binary.

#### Option 5: Standalone Binary (no Node.js required)

Download a precompiled binary for your platform from [GitHub Releases](https://github.com/encryptioner/branchdiff-releases/releases):

| Platform                  | Command                                                                                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **macOS (Apple Silicon)** | `curl -fsSL -o branchdiff https://github.com/encryptioner/branchdiff-releases/releases/latest/download/branchdiff-darwin-arm64 && chmod +x branchdiff` |
| **Linux (x64)**           | `curl -fsSL -o branchdiff https://github.com/encryptioner/branchdiff-releases/releases/latest/download/branchdiff-linux-x64 && chmod +x branchdiff`    |
| **Linux (ARM64)**         | `curl -fsSL -o branchdiff https://github.com/encryptioner/branchdiff-releases/releases/latest/download/branchdiff-linux-arm64 && chmod +x branchdiff`  |
| **Windows**               | Download [`branchdiff-win-x64.exe`](https://github.com/encryptioner/branchdiff-releases/releases/latest) from the Releases page                        |

#### Option 6: Run without installing

```bash
npx @encryptioner/branchdiff main..feature
```

Requires **Node.js 18+** and `git` on your PATH.

#### Option 7: pip / uv / pipx (universal)

```bash
pip install --upgrade branchdiff
```

Also works with `uv tool install --upgrade branchdiff` or `pipx install --upgrade branchdiff`. Auto-selects the correct binary for your OS and architecture. No Node.js required.

#### Option 8: Scoop (Windows)

```powershell
scoop bucket add branchdiff https://github.com/encryptioner/branchdiff-releases
scoop install branchdiff
```

No Node.js required — installs a single static `.exe`.

#### Option 9: apt (Debian / Ubuntu)

One-time GPG key setup:

```bash
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://encryptioner.github.io/branchdiff-releases/apt/key.gpg \
  | gpg --dearmor \
  | sudo tee /etc/apt/keyrings/branchdiff.gpg > /dev/null
echo "deb [signed-by=/etc/apt/keyrings/branchdiff.gpg arch=amd64,arm64] https://encryptioner.github.io/branchdiff-releases/apt stable main" \
  | sudo tee /etc/apt/sources.list.d/branchdiff.list
sudo apt update && sudo apt install branchdiff
```

---

### Supported platforms

|                                                                                                                            | Supported                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **OS**                                                                                                                     | Linux (any distro — including older LTS releases like Ubuntu 18.04/20.04), macOS, Windows                                                                                                                                               |
| **Node.js** (npm/pnpm/yarn/npx installs only — not needed for the standalone binary, Homebrew, Scoop, pip/uv/pipx, or apt) | 18+                                                                                                                                                                                                                                     |
| **git**                                                                                                                    | Any version. Older `git` (pre-2.31, e.g. the git 2.17/2.25 that ships by default on Ubuntu 18.04/20.04) is fully supported — repo-root resolution detects and falls back cleanly when a `git` build predates a flag branchdiff prefers. |

`branchdiff auto cron add`/`cron list`/`cron remove` are **Unix only** — not available on Windows. On macOS they're backed by launchd (user LaunchAgents); on Linux by `cron`/`crond` crontab entries. The `--start`/`--end` cron-expr vocabulary and `cronId` are the same on both. Everything else, including a plain `--watch` loop without `cron`, works identically on every OS above.

---

### Update branchdiff

```bash
branchdiff update
```

The `update` command auto-detects your installation method and runs the appropriate upgrade command. It resolves symlinks and queries package manager stores for reliable detection:

| Detected method       | Update command                                                  |
| --------------------- | --------------------------------------------------------------- |
| **npm**               | `npm install -g @encryptioner/branchdiff@latest`                |
| **pnpm**              | `pnpm add -g @encryptioner/branchdiff@latest`                   |
| **yarn**              | `yarn global add @encryptioner/branchdiff@latest`               |
| **Homebrew**          | `brew upgrade branchdiff`                                       |
| **pip / uv / pipx**   | `pip install --upgrade branchdiff`                              |
| **Scoop**             | `scoop update branchdiff`                                       |
| **apt**               | `sudo apt update && sudo apt install --only-upgrade branchdiff` |
| **Standalone binary** | Downloads the latest binary from GitHub Releases                |

Before updating, the command shows the detected package manager, binary path, and update command it will run:

```
Package manager : pnpm
Binary path     : /Users/you/.nvm/versions/node/v24/bin/branchdiff
Update command   : pnpm add -g @encryptioner/branchdiff@latest
```

A successful update ends by listing what changed since the version it replaced — every version in between, newest first, the bold title of each changelog entry on its own line:

```
Updated to 2.2.3.

What's new since 2.2.2:
  2.2.3 — 2026-09-02
   + (Added) An update ends with a what's-new list, not just a version number
Docs: https://encryptioner.github.io/branchdiff-releases/changelog.html
```

The browser's update dialog shows the same list after its run completes — see [Stay up to date](#stay-up-to-date).

If the update fails, all alternative update commands are listed along with the `--pm` override flag.

To override detection:

```bash
branchdiff update --pm npm      # Force npm
branchdiff update --pm brew     # Force Homebrew
branchdiff update --pm pip      # Force pip
branchdiff update --pm scoop    # Force Scoop
branchdiff update --pm apt      # Force apt
branchdiff update --pm binary   # Force standalone binary download
```

<details>
<summary>Technical breakdown</summary>

- **Where the what's-new list comes from:** the just-installed package's own `CHANGELOG.md`, read from disk after the update command finishes — no network fetch, no separate changelog service. That file is cumulative (every version's section back to the start), so the "before" side of the comparison is just the version string the update was run from: the list is every section above that version's heading, newest first, and an install whose version predates the changelog itself simply gets every section. Only each entry's bold title is taken; the detail prose after the em-dash stays in the full changelog.
- **No list on the standalone binary:** the standalone download ships a single executable with no changelog file beside it, so there the update ends with the version line and the hosted-changelog link, same as the rest of the output.

</details>

To see what was detected without updating, check the **Installation** section in `branchdiff info`:

```
Installation
  Package mgr : pnpm
  Binary      : /Users/you/.nvm/versions/node/v24/bin/branchdiff
  Resolved    : /Users/you/Library/pnpm/global/5/node_modules/@encryptioner/branchdiff/dist/index.js
  Update cmd  : pnpm add -g @encryptioner/branchdiff@latest
```

Detection resolves symlinks to find the actual package manager store, checks `pnpm list -g` / `npm list -g` for explicit ownership, and falls back to checking which package managers are available on the system.

### Quick Reference

| I want to…                               | Command                                                             |
| ---------------------------------------- | ------------------------------------------------------------------- |
| See my uncommitted changes               | `branchdiff`                                                        |
| Compare with main                        | `branchdiff main`                                                   |
| Compare two branches                     | `branchdiff main feat`                                              |
| View a GitHub PR                         | `branchdiff https://github.com/owner/repo/pull/123`                 |
| View a Bitbucket PR                      | `branchdiff https://bitbucket.org/workspace/repo/pull-requests/123` |
| Browse repo files                        | `branchdiff tree`                                                   |
| Review a PR without switching branches   | `branchdiff <pr-url> --worktree`                                    |
| Auto-review my open PRs                  | `branchdiff auto --tool claude`                                     |
| Auto-review PRs across all my repos      | `branchdiff auto --repo-paths ~/work --tool claude`                 |
| Browse commit history                    | `branchdiff history`                                                |
| Browse the repo at an old commit         | `branchdiff show HEAD~5`                                            |
| Browse branches & tags                   | `branchdiff branches`                                               |
| Search code across the repo              | `branchdiff search "TODO"` (`--fixed` literal text, `--ignore-case`)  |
| Export session data                      | `branchdiff export --all`                                           |
| Import session data                      | `branchdiff import backup.json`                                     |
| View last commit                         | `branchdiff HEAD~1`                                                 |
| Compare branch vs parent                 | `branchdiff -p`                                                     |
| Compare branch vs 3rd commit back        | `branchdiff -p 3`                                                   |
| Inspect a single commit                  | Click any commit in the sidebar while viewing a branch diff         |
| Show repo info & installation            | `branchdiff info`                                                   |
| Clear UI state                           | `branchdiff state reset` (`--scope <key>` wipes one scope only)      |
| Show PR status                           | `branchdiff pr info [--json]`                                       |
| Create a PR                              | `branchdiff pr create --title "Fix" --source feat --dest main`      |
| Merge a PR                               | `branchdiff pr merge`                                               |
| Approve a PR                             | `branchdiff pr approve --comment "LGTM"`                            |
| Push comments to PR                      | `branchdiff sync push`                                              |
| Pull comments from PR                    | `branchdiff sync pull`                                              |
| Show active session                      | `branchdiff session current`                                        |
| Archive session                          | `branchdiff session archive`                                        |
| Review with a clean slate                | `branchdiff review run --exec "claude -p" --fresh`                  |
| Resolve a thread on the PR too           | `branchdiff agent resolve <id> --sync`                              |
| Target one of several sessions           | `branchdiff agent list --port 5391`                                 |
| AI agent reference                       | `branchdiff agent guide`                                            |
| Test a change against its manual cases   | `branchdiff qa run <ticket> --tool claude`                          |
| Review QA findings in the browser        | `branchdiff qa`                                                     |
| QA mode reference for AI agents          | `branchdiff qa guide`                                               |
| Dark mode / unified view                 | `branchdiff main --dark --unified`                                  |
| Clean up stale PR worktrees across repos | `branchdiff prune-worktrees --repo-paths ~/work`                    |

Any ref works: branch name, commit SHA, tag, `HEAD~N`, `origin/<branch>`.

---

## Part 2 · View & explore

Look at a diff and move around a repository: themes, the diff view itself, the comparison modes, the file browser, navigation shortcuts, and code tours. These are the things you do by hand, before any review or automation.

---

## Themes & appearance

### Light and dark mode

branchdiff follows your system preference automatically — no configuration needed. Once you pick a theme with the toggle, that choice applies to every branchdiff session on your machine, whatever the repo or port, until you change it.

**Override from the CLI:**

```bash
branchdiff --dark           # force dark theme
```

**Toggle in the browser:**

- Use the **Right side toolbar in top of each page -> 3-dot menu → Dark mode / Light mode**

The theme applies to the entire UI: toolbar, diff view, comments, file browser, and this guideline page.

<details>
<summary>Technical breakdown</summary>

The toggle saves your choice to `~/.branchdiff/theme` (`light` or `dark`). Every server hands that value to the page before it first paints, so a session on a new port opens in the right theme with no flash. Browser storage is not used: it is separate for each port, so a copy kept there would differ between sessions. Until you use the toggle nothing is saved and the page follows your system setting. `--dark` and the VS Code extension's `?theme=` link apply to that one session only and never overwrite the saved choice; toggling inside VS Code does not save either, since the editor owns the theme there.

</details>

Both themes keep all text at readable contrast, and use one color per meaning on every screen: red for errors and destructive actions, amber for warnings and things needing attention, green for success, and purple for merged. Press **Tab** to move through the page; the focused button, link, or toggle shows a ring. If your system is set to reduce motion, branchdiff turns off its animations.

### Split vs. unified view

**Split view** (default) shows old and new content side-by-side — ideal for comparing changes at a glance.

**Unified view** shows a single column with `+`/`-` markers — compact and familiar for terminal users.

Switch via the toolbar toggle or keyboard: press `s` for split, `u` for unified.

### Binary files

A binary file's badge names its type — Image, PDF, Font, Archive, Video, Audio — so you can tell what changed without opening it elsewhere.

Recognized image types (PNG, JPEG, GIF, WebP, AVIF, BMP, ICO, TIFF, HEIC) render inline: the old and new versions appear side by side, right where the diff would normally show hunks. An added or deleted file shows only the side that exists. Other binary types show a placeholder — no preview, just the type label. Full file view isn't available for binary files.

A text file that git calls binary only because it contains a stray NUL byte is diffed as text instead, with each stray NUL shown as a visible `\0` — real binaries and NUL-structured encodings (like UTF-16) keep the binary treatment.

### Very long lines

A single line running to hundreds of thousands of characters — an inlined SVG path, a minified bundle, a one-line JSON blob — stays on its own row and scrolls sideways instead of wrapping. Ordinary long lines wrap as usual.

<details><summary>Technical breakdown</summary>

Past 1,000 characters a line's cell switches from wrapping (`white-space: pre-wrap` with `break-all`) to a single non-wrapping row that scrolls horizontally. Without the bound, one 555,182-character SVG path wrapped into roughly 24,000 visual rows and made its file block 579,496px tall — hundreds of screens of one file, and far more than the height the file list had budgeted for it, which left blank stretches elsewhere in the diff. Keeping such a line to one row also means both halves of a split-view row stay the same height. This is separate from the 10,000-character bound on syntax highlighting, which exists to stop the tokenizer stalling the tab rather than to control layout.

</details>

### Full file view

When comparing branches, a **Full** option appears in the view mode toggle. This renders the complete file content side-by-side — useful when you need to see the full picture, not just changed lines.

- **Inline comments** — click any line number to add, edit, or view comment threads, just like in split/unified view
- **Scroll markers** — a thin minimap strip alongside the scroll area shows old/new (red/green) status markers, so you can jump to changes instantly without scrolling in both `Split` and `Unified` view. Click any marker to jump to that line.
- **Line-by-line navigation** — in split view, scroll is automatically synchronized between left and right panes (toggle via "Sync scroll" checkbox)
- **History** — the **History** button opens the file browser to this file, on the newer side of the comparison, with its commit history already open, in a new tab
- **View mode toggle** — the Full view is modal-based; use Close (Esc) or the X button to return to the diff view
- **Markdown preview** — for `.md`, `.mdx`, `.markdown`, and other markdown files, a **Preview** checkbox appears in the view controls. When checked, both the old and new file are rendered as formatted markdown side-by-side instead of raw source code. Comments are hidden in preview mode since line numbers don't align to rendered output. Useful for documentation-heavy PRs where you want to read the final output rather than the raw diff.

---

## Viewing diffs

### Working tree changes

```bash
branchdiff              # unstaged + staged
branchdiff staged       # only staged
branchdiff unstaged     # only unstaged
```

### Recent commits

```bash
branchdiff HEAD~1       # last commit
branchdiff HEAD~5       # last 5 commits
```

### Previous commit comparison

```bash
branchdiff -p 0                     # only unstaged changes (alias for `branchdiff unstaged`)
branchdiff -p                       # current branch vs its parent (HEAD~1)
branchdiff -p 3                     # current branch vs 3 commits back (HEAD~3)
branchdiff -p 2 feature             # feature vs feature~2
branchdiff --previous 5 feature     # same, long form
```

Compares a branch against the Nth previous commit — useful for reviewing one or more commits on a branch. Defaults to N=1 (parent commit). Cannot be combined with `--base`/`--compare`.

**N=0 special case** — shows only unstaged working-tree changes: tracked files modified but not yet staged, plus new untracked files (same scope `git status` reports as unstaged). Equivalent to `branchdiff unstaged`. Useful when reviewing what an AI coding agent just changed before staging. Does not accept a source ref — `branchdiff -p 0 feature` is rejected because unstaged changes are repo-local, not branch-relative.

### Comparing branches or refs

```bash
branchdiff main                 # main vs. current branch
branchdiff main feat            # two branches
branchdiff main..feat           # range syntax (same result)
branchdiff v1.0.0 v2.0.0        # tags
branchdiff 1df74cc 3b9a54d      # commit SHAs
branchdiff origin/main feat     # remote + local
```

Anything `git rev-parse --verify` accepts works.

**Order matters: base first, reviewed branch second** (`branchdiff main feature`, not `branchdiff feature main`). Naming the reviewed branch first is corrected automatically — with a printed note — so the diff is never silently empty, but the right order avoids that hint in the first place.

<details>
<summary>Technical breakdown</summary>

A two-branch comparison shows changes unique to the second branch since it diverged from the first — so if the second-named branch is actually the older/base one, there's nothing unique to show and the diff renders empty, indistinguishable from "no changes." Naming the reviewed branch first is the natural gesture for a branch checked out in a linked worktree, since git won't let you check it out a second time where you're already standing — branchdiff detects this exact inversion (the first-named branch is strictly ahead of the second) and swaps the pair, printing a line naming the correction. The CLI, `/api/compare`, and a URL you build by hand (`?b1=…&b2=…`) all apply the same fix, so the file list and every per-file diff always agree on direction. Comparing branches that have genuinely diverged (each has commits the other doesn't) is never swapped — an empty result for identical branches is left as the truthful answer.

</details>

#### Branches are brought up to date first

Comparing `development..feature` compares your **local** copies of those branches. A destination branch you haven't checked out in weeks would otherwise be compared as it looked back then, and every review built on that diff would describe an old revision.

So before opening a comparison, branchdiff fetches and fast-forwards the branches you named:

- **Not here at all, but on a remote** → created locally from the remote and set to track it, so `git pull` on it works afterwards. This covers a branch a colleague pushed after your last fetch: branchdiff asks the remote itself rather than giving up on a branch that plainly exists.
- **Behind its remote** → fast-forwarded, and you're told which branch moved.
- **Diverged** (you have local commits the remote doesn't) → left exactly as it is, with a warning. Your commits are never discarded.
- **Currently checked out with uncommitted changes** → left alone, with a warning. Nothing touches your working files.
- **Currently checked out and clean** → fast-forwarded like `git pull --ff-only`, reported prominently since it moves files under you.
- **Checked out in a linked worktree** (not your current checkout) → skipped with a plain-dim reason, the local ref used as-is — never git's own raw "already checked out at …" error.
- **No remote, a tag, a SHA, `HEAD~3`, or a working-tree ref** → nothing to sync, skipped silently.

**"Diverged" usually means the remote was rewritten, not that you committed locally.** A `git push --force-with-lease` after a `reset --hard`, an amend, or a rebase leaves your copy holding commits the remote no longer has — which is a divergence by git's definition, so the sync step steps back and keeps warning about the same branch every run. Realigning it is one command, and it needs no checkout:

```bash
git fetch origin --prune
git branch -f <branch> origin/<branch>      # local ref now matches the remote
```

On a machine that only ever _reviews_ — an automated `branchdiff auto` host — nothing needs a local branch at all: comparisons name `origin/…` refs and review checkouts are made from the pull request's own head commit. Deleting the local copy (`git branch -D <branch>`) there is the cleaner answer than realigning it after every force-push.

Pass `--no-sync` to skip the step — useful offline, or when you deliberately want to compare the local revision:

```bash
branchdiff development feature --no-sync
```

### Individual commit detail view

When viewing a branch comparison, the **commit history** panel lists all commits on the source branch. Its section header collapses and re-opens the panel (keyboard: `Shift+C`, same for the Files section's header with `Shift+F`). Merge commits are marked with a purple **merge** badge so you can spot them at a glance without opening each one. Below the search row, a compact **First parent**/**Merges** toggle pair — same underlying behavior as the [standalone history browser's](#history-repo-at-a-commit) — switches the list between every reachable commit and just the branch's own line, and between showing and hiding merge commits; the **Merges** label shows a live count (e.g. `Merges (3)`). Unlike the standalone browser, both start **on** here (branch's own line, merges shown) since that's the common case for reviewing a single branch. The right end of that same toggle row carries a copy button that copies the currently visible (filtered/searched) commit list — `shortHash` + message, one per line — to the clipboard, with a checkmark confirming the copy, same as the [standalone browser's](#history-repo-at-a-commit) copy button. The filter row has an **expand** button (next to the search input) that grows the commit list to fill the rest of the sidebar — and auto-collapses the Files section while expanded — so long commit lists are easy to scan. Click it again to restore both sections. Click any commit to open its detail page:

- **Metadata header** — full commit SHA (click to copy), author, date, and commit message. Merge commits show both parent SHAs as clickable links so you can navigate up the ancestry chain.
- **File list sidebar** — all changed files with a git status indicator (**A** = added, **D** = deleted, **M** = modified, **R** = renamed) and per-file `+N / -N` counts. Click any file to jump directly to its diff.
- **Diff view** — unified or split diff with syntax highlighting. Use the view toggle in the header to switch modes.
- **Session comments** — if you opened the commit from a branch comparison that has active review comments, those threads appear alongside the diff as view-only. This lets you see existing feedback while inspecting individual commits.

Use the **Back** button (or browser back) to return to the originating branch comparison. The session context is preserved.

### Viewing a GitHub PR

```bash
branchdiff https://github.com/owner/repo/pull/123
```

Requires `gh` CLI installed and authenticated (`gh auth login`).

### Viewing a Bitbucket PR

```bash
branchdiff https://bitbucket.org/workspace/repo/pull-requests/123
```

Requires authentication — the CLI checks for Bitbucket credentials via environment variables (`BITBUCKET_USERNAME` and `BITBUCKET_API_TOKEN`) or `~/.branchdiff/credentials.json` — see [Bitbucket](#bitbucket) for the full setup and required scopes. Automatically detects the base and source branches, handles cross-repo PRs (forks), and displays branch info in the terminal.

---

## Diff modes

### Git mode (default)

Standard `git diff branch1..branch2` — compares commit ancestry.

```bash
branchdiff main feat            # git mode is the default
branchdiff main feat --mode git
```

### File mode

Compares actual file content (blob hashes) at each branch tip, ignoring commit history. Use when branches may have converged via rebase/cherry-pick.

```bash
branchdiff main feat --mode file
```

Example: both branches added the same line via different commits.

- **File mode** → no change (content is identical)
- **Git mode** → modified (commit paths differ)

### Delta mode (Δ) — browser only

Available via the toolbar toggle. Shows what the two modes disagree on:

- **Git-only (amber)** — appears in git diff but not file diff
- **File-only (blue)** — appears in file diff but not git diff
- **Shared** — both modes agree

Useful for detecting silent merge conflict resolutions that git diff misses.

---

## The file browser

```bash
branchdiff tree              # browse the repo file tree
```

Navigate the full repository structure in a sidebar tree. Click any file to preview it in the main area.

**Supported previews:**

- **Source code** — syntax highlighting for 50+ languages
- **Markdown** — rendered with GitHub-flavored markdown
- **SVG** — rendered as image
- **Images** — inline preview

Use the sidebar collapse button to maximize the file preview area.

### History & repo-at-a-commit

```bash
branchdiff history                     # commits up to HEAD
branchdiff history main..feature       # commits on feature but not main
branchdiff history v1.2.0 --no-merges  # up to a tag, merges hidden
branchdiff show HEAD~5                 # browse the repo as it looked 5 commits ago
branchdiff show v1.2.0 --path src      # ...opening src/ at that tag
```

`history` lists commits from the start of the repo up to any ref or range, with search and a **First parent**/**Merges**/**Graph** toggle set — all three stay highlighted while active and compose together, so turning one on never silently switches another off; click a commit for the full diff view. Both toggles start **off** — the default list is every reachable commit, merges included. **First parent** walks only the ref's own line, skipping over whatever a merge pulled in from elsewhere — useful on a range (`main..feature`) where the feature branch has synced from a shared branch and the plain log would otherwise be flooded with commits that aren't really this range's own work. The header shows how many commits match, next to a copy button that copies every currently loaded commit (hash + message, one per line) to the clipboard — a checkmark confirms the copy; it copies what's actually been paged in, not the full match count, so **Load all** first for the complete list. **Load all** fetches the rest of the list in one go, and hovering a commit reveals copy-hash and open-in-new-tab buttons.

`show <ref>` opens the file browser pinned to that ref — the whole repository as it was at that commit, tag, or branch. A banner shows which ref you're on, and one click returns you to the working tree. Without a ref the browser stays on your working tree, untracked files and all.

Inside the browser, open any file and press **History** to see that file's own commit log (it follows renames, so a moved file keeps its full history).

---

## Navigating the diff view

### The toolbar

The top toolbar adapts to your current session and shows relevant controls:

- **File / Git / Delta** mode switcher — choose how diffs are compared
- **Expand all / Collapse all** buttons — expand or collapse all file diffs at once (toggle based on current state)
- **Unified / Split / Full** view mode toggle — choose your diff layout
- **Include staged / Include unstaged** — layer your staged or unstaged changes onto a branch comparison (appear when your checked-out branch is one side of it)
- **Change map icon** — opens the same orientation diagrams the AI reviewer's general comment uses, in a modal — see [The change map](#the-change-map-how-this-change-works) below; keyboard: `m`
- **Comment actions** — navigate threads (previous/next), comment count, copy for AI review, archive session, view history
- **3-dot menu** — theme toggle, whitespace display (keyboard: `w`), keyboard shortcuts, this guideline, changelog, and links

### Sidebar filtering

Filter badges appear at the top of the file sidebar to narrow the file list by state:

- **Commented** / **Uncommented** — files with or without open review comments
- **Resolved** — files with resolved comment threads, whether resolved locally or on the remote platform (GitHub/Bitbucket) — the fastest way to find review feedback that's already been addressed
- **Viewed** / **Unviewed** — files marked as reviewed or not yet seen
- **Stale** — files that were viewed but have since changed (amber dot indicator)
- **Collapsed** / **Expanded** — minimized or expanded diffs
- **Staged** / **Unstaged** — files with staged or unstaged changes; visible on the plain working-tree view (`branchdiff`/`branchdiff work`) and, in a branch comparison, once "Include staged"/"Include unstaged" is checked

File rows also show inline status badges: **S** (staged, accent), **U** (unstaged, amber), amber dot (stale — file changed since viewed), checkmark (viewed), an accent comment-count pill (open threads), and a green check-circle pill (resolved threads, same local-or-remote scope as the **Resolved** filter).

Badges auto-hide when inapplicable (e.g., "Commented"/"Resolved" disappear if no matching comments exist, "Staged"/"Unstaged" hidden outside working tree mode). Clicking a badge activates it; clicking again clears it. Only one badge in each pair is active at a time. The **Clear** button resets all filters.

With the **Commented** or **Resolved** badge active, clicking a file in the tree does more than open it — it scrolls straight to that file's first matching thread and expands it (even a resolved thread whose line falls outside the diff's visible hunks, which otherwise sits collapsed inside a closed "outdated comments" panel). With neither badge active, clicking a file just opens it at the top, same as before.

Filters stack with the search box — narrow by text and state simultaneously.

### Sidebar file sorting

The **sort button** beside the Files search box picks the ordering — and both the sidebar tree and the main view's file list follow it, so the two always agree. The menu has two groups: **Sort by** (what to order on) and **Direction** (ascending / descending) — pick one of each, so every criterion can be flipped.

- **Path** — alphabetical. Ascending is the default and keeps folders first; descending reverses the whole tree (folders last, Z → A)
- **Change type (M → A → D → R → C)** — files grouped by git status: modified, added, deleted, renamed, copied. Descending flips the group order (C → R → D → A → M); path stays ascending inside each group either way
- **Lines changed** — total added + deleted lines per file. Descending puts the biggest changes first, ascending the smallest

The active criterion and direction are check-marked in the menu. Your choice is saved to the global config's `ui.fileSort` key — see [Config File](#config-file) — so every repo and branch pair on the machine opens the same way. It still applies to the current view if the save can't reach the server; it just won't persist to the next session.

<details>
<summary>Technical breakdown</summary>

One persisted mode — `<criterion>-<direction>`, e.g. `changes-desc` — drives two comparators that must never disagree: `sortTree` orders the sidebar's tree, `compareFiles` orders the main view's flat list. `path-asc` is byte-identical to branchdiff's original ordering, so nothing shifts for anyone who never touches the button; `path-desc` is its exact reversal. Direction reverses only the criterion's own key — ties, and the within-group order under change type, always fall back to `path-asc`, keeping the order stable and deterministic in both directions. Directories carry no diff metadata, so under change type and lines changed they keep ascending name order and stay at the top, whatever the direction.

</details>

### Right-click context menu

Right-click anywhere in the file tree for quick access to bulk operations:

- **On a folder:** View all / Unview all files in that folder; Expand all / Collapse all diffs in that folder
- **On a file:** View / Unview the file; Expand / Collapse its diff

The menu shows only relevant actions based on the current state — e.g., if all files in a folder are already expanded, only "Collapse all" is shown.

### Marking files as reviewed

Click the **eye icon** on any file header (or press `r`) to mark it as reviewed. The toolbar shows a progress indicator tracking how many files you have reviewed. If a viewed file's content changes later, it's automatically flagged as **stale** (amber dot) so you can re-review it — filter by the **Stale** badge to find them.

Use **View all** and **Unview all** buttons in the toolbar for batch operations on all files, or right-click any folder in the file tree and select **View all** / **Unview all** to bulk-update files within that folder.

### Expanding and collapsing diffs

By default, large diffs (200+ lines) are collapsed behind an "Expand large diff" placeholder to keep the UI responsive.

**Toolbar controls:**

- **Expand all** button — expand every collapsed diff in the current view
- **Collapse all** button — collapse all expanded diffs

**Right-click menu:**

- Right-click any folder to see **Expand all** / **Collapse all** for all files under that folder
- Right-click any individual file to **Expand** or **Collapse** its diff

The toolbar indicator shows the current state (all expanded, mixed, or all collapsed).

### Swapping branches

When comparing two branches, a **Swap** button appears in the toolbar. Click it (or use the ↔ arrow) to reverse which branch is base vs. compare.

### Behind-by indicator

If the right branch is behind the left branch, an amber **"↓ N behind"** badge appears in the toolbar, so you know the diff excludes those trailing commits.

---

## Code tours

A **code tour** is a guided walkthrough of your codebase — each step links to a specific file and line, with an explanation. Tours are created by AI agents or manually via the `agent` commands.

### Create a tour

```bash
branchdiff agent tour-start --topic "How does auth work?" --body "Overview of the request auth flow"
# → prints tour ID

branchdiff agent tour-step --tour <id> --file src/auth.ts --line 10 --body "Entry point — request hits this middleware first"
branchdiff agent tour-step --tour <id> --file src/auth.ts --line 42 --body "Token is validated here against the session store"
branchdiff agent tour-step --tour <id> --file src/session.ts --line 8 --body "Session schema — note the expiry field"

branchdiff agent tour-done --tour <id>   # mark as ready to view
```

Add `--json` to any `tour-start` call to receive the tour object as JSON (useful for AI agents).

### View tours

Once a tour is marked ready, open the branchdiff diff view and click the **compass icon** in the toolbar (top right). A dropdown lists all ready tours for the current session, each showing its topic and step count. Click any tour to open it in a new tab.

Inside the tour, a step-by-step panel opens on the right. Each step jumps to the relevant file and highlights the target lines. Use the numbered circles or the arrow buttons to move between steps. Click **Back** (top left) to return to the diff view.

Steps support multi-line ranges via `--end-line`. Step bodies support Markdown, Mermaid diagrams, and clickable `focus:` line references.

### AI-generated tours (Workflow 3)

Use the AI Tour workflow to have an AI create a tour automatically:

```
You are creating a guided code tour using branchdiff.
1. Start: branchdiff agent tour-start --topic "<topic>" --body "<overview>" --json
2. Add 5–12 steps: branchdiff agent tour-step --tour <id> --file <path> --line <n> --body "<explanation>"
3. Finish: branchdiff agent tour-done --tour <id>
```

---

## Part 3 · Review

Comment on a diff and drive an AI through it. This part rises in automation within itself — manual inline comments, then AI skills you invoke, then the agent commands both use — but every step is one you start. Fully unattended review is the next part.

---

## Review sessions

branchdiff tracks inline comments in a local SQLite database. How sessions work depends on what you're comparing:

### Branch comparisons — persistent

When comparing two named branches, tags, or remote branches, your review comments **persist across new commits**. Reopening the same comparison always shows previous comments — just like a GitHub PR thread.

```bash
branchdiff main..feature     # comments survive new commits to either branch
```

To start a fresh review (archive current comments and begin empty):

```bash
branchdiff main..feature --new          # archive + restart
# or: click "New review" in the browser toolbar
```

### PR-linked sessions reset automatically on a new PR

If the compared branches also match an open GitHub/Bitbucket PR, branchdiff remembers that PR's number alongside the session. If that PR closes and a **different** PR later opens for the same branch names, branchdiff notices the PR number changed — the next time it looks up the PR (opening the diff, `branchdiff auto`, or `review run --url`) — and starts a fresh session automatically, same effect as `--new` but without you having to remember it. The old PR's comments are archived, not deleted; see them with `branchdiff session history`.

### Snapshot reviews — ephemeral

Working tree, staged changes, or a specific commit get their own session per HEAD state. Making a new commit creates a new session — old comments are not shown.

### Summary

| Comparison type             | Comments survive new commits? | Start fresh                    |
| --------------------------- | ----------------------------- | ------------------------------ |
| `branchdiff main..feature`  | Yes                           | `--new` or "New review" button |
| `branchdiff HEAD~1`         | No — new commit = new session | —                              |
| `branchdiff` (working tree) | No — new commit = new session | —                              |

---

## Inline comments

### Posting comments

Click the **+** button that appears on any diff line to start a comment thread. The editor is a live WYSIWYG editor — markdown formatting applies as you type, so what you see is what gets posted. No Write/Preview toggle needed.

**Formatting shortcuts:**

| Shortcut                        | Result                             |
| ------------------------------- | ---------------------------------- |
| `**text**` or `Ctrl+B`          | **Bold**                           |
| `*text*` or `Ctrl+I`            | _Italic_                           |
| `` `code` ``                    | `inline code`                      |
| ` ``` ` then Enter              | fenced code block                  |
| `# `, `## `, `### `             | Heading levels                     |
| `- ` or `* `                    | Bullet list                        |
| `1. `                           | Numbered list                      |
| `> `                            | Blockquote                         |
| `~~text~~`                      | ~~Strikethrough~~                  |
| `[text](url)`                   | Hyperlink                          |
| `Shift+Enter`                   | Hard line break within a paragraph |
| `ArrowDown` (inside code block) | Exit code block and continue below |

Comments are stored as standard GitHub-Flavored Markdown and render correctly when synced to GitHub or Bitbucket. Every thread's first comment shows a small "reviewed at `<sha>`" line underneath (plus `file:line` for inline threads) — visible here and, once you `sync push`, on the remote PR comment too — so it's always clear which commit a finding applies to. Because that line changes with the commit, `sync push` recognizes an already-posted comment by its remote id rather than its exact text, so running it again after the PR picks up new commits never reposts what's already there.

### Severity tags

Use tags in your comment body to categorize feedback:

| Tag            | Meaning                                                     |
| -------------- | ----------------------------------------------------------- |
| `[must-fix]`   | Bug, security issue, data loss — must be fixed before merge |
| `[suggestion]` | Improvement, not required                                   |
| `[nit]`        | Style, naming, cosmetic                                     |
| `[question]`   | Unclear behavior, needs clarification                       |

Tags appear as colored badges in the UI, making it easy to scan comment threads by severity.

### Thread lifecycle

- **Open** → newly posted comment
- **Resolved** → the issue was addressed (click resolve or AI resolves)
- **Dismissed** → won't fix / by design (click dismiss or AI dismisses)

### Thread navigation

Use the **comment count button** in the toolbar to see a dropdown of all open threads. Click any thread to jump directly to it. The toolbar also shows counts for open vs. resolved threads.

### General-comments jump

When unresolved **general** PR comments exist (comments not tied to a file/line), the toolbar shows a separate `comment` chip with their count next to the per-file counter. Click it to expand the General Comments panel at the top of the diff and scroll to its first thread — symmetric to the file-level navigation. This works the same way in the branch comparison view and the file browser (`branchdiff tree`/`show`).

General comments from **one review pass** — an AI summary, any general remarks, and the deterministic verdict — consolidate into a single comment body (sections separated by `---`), so a pass reads as one block and pushes to the PR as one comment (one notification per pass). General comments **pulled from the PR** are separate threads, matching how they appear on the remote. Inline findings stay anchored to their own `file:line`.

---

## AI review

Review and fix diffs with any AI assistant — no plugin, no MCP server, no special setup.

| Way to run it | What you need first | Reviews | Fixes |
| --- | --- | --- | --- |
| [`branchdiff code review` / `code resolve`](#from-the-terminal-branchdiff-code-review-code-resolve) — one command in a terminal | An AI CLI on your PATH (Claude Code, opencode, Codex, Gemini, Antigravity, Cursor) | One session | One session |
| [`/branchdiff-review` / `/branchdiff-resolve`](#claude-code-opencode-skills) — slash commands inside your own agent session | `branchdiff skill add` (or the plugin) | One session | One session |
| [`branchdiff <refs> --review --skill --tool <name>`](#inline-start-the-session-and-review-it-in-one-command) — open the diff and review it together | An AI CLI | One session | — |
| [`branchdiff auto`](#automatic-pr-review-branchdiff-auto) — every open PR, on a schedule | An AI CLI | Many PRs | Many PRs (`--resolve`) |

In skill mode, all four use the same review and resolve instructions and post through the same `branchdiff agent` commands, so comments, verdicts and usage tracking look the same whichever you pick.

### From the terminal — `branchdiff code review` / `code resolve`

Commands that run a whole AI pass and exit. The instructions ship inside branchdiff, so there is no skill to install or keep up to date, and the AI CLI already on your machine is found for you.

```bash
branchdiff code review              # review your uncommitted changes
branchdiff code resolve             # let the AI fix the comments that review left
branchdiff code context             # gather your AI tools' memories into a portable file or review skill
```

`code context` is covered under [Carry your AI context to another device](#carry-your-ai-context-to-another-device).

`code review` posts inline comments and a verdict to the session and prints its URL. `code resolve` fixes the open comments in your checkout and marks each one resolved — **nothing is committed, pushed, or resolved on the remote PR**; you read the fixes with `git diff` and commit them yourself.

**What to review or fix** — the same forms the slash commands take:

| Target | Example | Means |
| --- | --- | --- |
| _(nothing)_ | `branchdiff code review` | Your working tree — what bare `branchdiff` opens |
| A ref | `branchdiff code review HEAD~3` | Everything since that ref |
| A range, or two refs | `branchdiff code review main..feature` | One branch against another |
| A PR URL | `branchdiff code review https://github.com/o/r/pull/12` | A GitHub or Bitbucket pull request |
| A branchdiff URL | `branchdiff code resolve 'http://localhost:5391/diff?b1=main&b2=feature'` | The session open in your browser |
| A thread id (`code resolve` only) | `branchdiff code resolve 3f9a1c2e` | One comment thread — full id or its first 8 characters |
| `--port <n>` / `--session <id>` / `-y` | `branchdiff code resolve --port 5391` | A session that is already running |

A session that is already running for the target is reused; otherwise one is started in the background, without opening a browser.

**Which AI runs it** — the first of these that is set:

1. `--exec "<command>"` — any command that reads instructions on stdin
2. `--tool <name>` — `claude`, `opencode`, `codex`, `gemini`, `cursor`, `antigravity`
3. `"review": { "tool": "claude" }` in `.branchdiff.json` or `~/.branchdiff/config.json`
4. `"auto": { "tool": … }` in `~/.branchdiff/config.json`
5. the first AI CLI found on your PATH — branchdiff says which one it picked and how to pin it

A known tool gets its unattended-approval flag and its token-tracking flag added for you, with the same [deny-list reminder](#classic-vs-skill-mode-why-both-need-auto-approve) `auto` prints.

**Flags on both commands:**

| Flag | What it does |
| --- | --- |
| `--prompt <text>` / `--prompt-file <path>` | Extra instructions for this pass, on top of the built-in ones (file text first) |
| `--additional-skill <name>` | Merge an installed `<name>-review` / `<name>-resolve` skill's guidance into the same pass (repeatable) |
| `--worktree` / `--worktree-remove` | Work inside `.worktrees/` so your branch and working tree are untouched; remove it afterwards when it holds no changes |
| `--notify` | Desktop notification on start, finish and failure |
| `--timeout <seconds>` | How long to wait for the AI (default 600) |
| [`--lean` / `--no-lean`](#lean-agents-lean) | Start the agent with only what the pass needs |
| [`--model <name>`](#choosing-the-model-model) | Run the agent on this model (the tool's own model flag) |
| [`--subagent-model <name>`](#choosing-the-model-model) | Tell the agent's own subagents to run on this model |
| `--print-prompt` | Print the exact instructions the AI would get, and exit — nothing is started |
| `--json` | One JSON object with the result on stdout; everything else on stderr |

**`code review` only:**

| Flag | What it does |
| --- | --- |
| `--focus <area>` | `security`, `performance`, `errors`, `types` or `logic` |
| `--fresh` | Archive the session's current comments and review independently |
| `--allow-stale` | Review even when your local branch is behind the PR head |
| `--push` | Push the comments and apply the verdict to the PR |
| `--approve [level]` / `--request-changes [level]` | With `--push`, set the PR's review state from the [verdict gate](#setting-a-pr-verdict-approve-level-request-changes-level) |
| `--no-verdict` | Skip the verdict comment |

```bash
branchdiff code review main..feature --focus security
branchdiff code review https://github.com/o/r/pull/12 --worktree --push --approve
branchdiff code resolve main..feature --prompt "must-fix threads only"
branchdiff code resolve main..feature --worktree     # fixes land in .worktrees/, not your checkout
```

**Before you run `code resolve`:** the AI edits files unattended. Without `--worktree` the fixes land in your current checkout next to any uncommitted work — branchdiff warns when there is some, and lists the files it changed afterwards. Commit or stash first, or use `--worktree`, to keep the two apart. Only one resolve runs per repository at a time, shared with [`qa resolve`](#fixing-findings-with-an-agent-qa-resolve).

To replace the built-in instructions with your own skill entirely, use [`auto --skill-name`](#driving-an-actual-skill-instead-of-the-json-pipe) or the [slash commands](#claude-code-opencode-skills). The same two passes are also rows in [`branchdiff view`](#interactive-terminal-picker-branchdiff-view).

<details>
<summary>Technical breakdown</summary>

`code review` runs the same review pass as `review run` and root `--review --skill`: one pass id, so the AI's summary and the verdict land in a single general comment; the verdict comes from the open threads, never from the AI's own opinion. `code resolve` runs the same resolve pass as `auto --resolve`. The agent is pinned to one session through its environment, so it cannot post to another session running at the same time.

A lone word after `code resolve` could be a thread id or a ref. Threads are looked up across every session of the repository first: exactly one match selects that thread and its session, several matches are listed and nothing runs, and no match makes the word a ref. A ref that looks like a thread id can always be written as a range (`a..b`).

Comments on a working-tree or single-commit review belong to the commit they were made on. After a new commit, bare `code resolve` reports no open threads on the working tree and lists any other running session that still has some, with the command for each.

With `--worktree`, a pull request uses `.worktrees/pr-<n>` (the checkout a review of the same PR made is reused) and a branch comparison uses a worktree named after the reviewed branch. The fixes stay there uncommitted; the summary prints the path. `--worktree-remove` deletes the worktree only when it holds no untracked or modified files, so after a resolve pass that made edits it is kept.

Interrupting either command (Ctrl-C, or a `kill` from a script) stops the AI process and everything it started, prints what was posted or resolved so far, and exits 130. With `--json`, a failure inside the command prints `{ "error", "hint" }` and exits 1; an argument the parser rejects keeps its plain message. Neither command ever prompts or opens a browser, so both run from cron, CI, or another AI agent.

</details>

### Claude Code, opencode — Skills

Slash commands for when you are already inside an agent session and want the review or the fix to happen there. Install skills once, then use them in any session:

```bash
branchdiff skill add   # creates .claude/skills/branchdiff-{review,resolve,context,qa}/SKILL.md
```

The review, resolve and qa skills are short stubs: they run `branchdiff skill show <review|resolve|qa>` and follow its output, so a `branchdiff update` refreshes their instructions without re-running `skill add`. Run that command yourself to read the steps. (`context` is installed in full, so it works on a machine without branchdiff.)

**Want branchdiff's skills through a standard plugin system instead?** [`branchdiff-releases`](https://github.com/Encryptioner/branchdiff-releases) distributes the same skills standalone — plugin version always matches this CLI's version.

```bash
# Run in a terminal — --sparse skips that repo's unrelated apt/ package pool
# (the in-chat /plugin marketplace add prompt doesn't support --sparse):
claude plugin marketplace add Encryptioner/branchdiff-releases --sparse .claude-plugin plugins
claude plugin install branchdiff-skills@branchdiff
```

```bash
# opencode, Codex CLI, Gemini CLI, or any other SKILL.md-reading agent (no Node.js needed):
curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- --agent opencode all
```

| Slash command                                                                | What it does                                                                          |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `/branchdiff-review`                                                         | AI reads the diff and posts inline comments with severity tags                        |
| `/branchdiff-review main feature`                                            | Review a specific branch comparison by ref                                            |
| `/branchdiff-review http://localhost:5391/diff?b1=main&b2=feature&mode=git`  | Paste the URL from your browser — server, branches, and mode are parsed automatically |
| `/branchdiff-resolve`                                                        | AI reads open threads, fixes the code, resolves each comment                          |
| `/branchdiff-resolve abc123`                                                 | Resolve a single thread by ID                                                         |
| `/branchdiff-resolve http://localhost:5391/diff?b1=main&b2=feature&mode=git` | Paste the URL to target a specific running session                                    |
| `/branchdiff-qa`                                                             | Run QA on a ticket's cases and fix what is allowed ([details](#qa-mode)) |
| `/branchdiff-context`                                                        | Gather this machine's AI memories into one portable file ([details](#carry-your-ai-context-to-another-device)) |

**Skill options:**

```bash
branchdiff skill add --type review           # review skill only
branchdiff skill add --type resolve          # resolve skill only (also: context, qa)
branchdiff skill add --name myproject        # custom slash command prefix
branchdiff skill add --force                 # replace files branchdiff didn't write
```

#### Carry your AI context to another device

AI tools learn about you and your projects as you work — Claude Code's auto-memory, `CLAUDE.md` and rule files, Codex and Gemini memories, uncommitted `CLAUDE.local.md` files. None of it follows you to another machine, so a review there misses what the AI knew here. `/branchdiff-context` gathers it into a portable file, an additional skill that reviews merge in, or both:

```text
/branchdiff-context                          # global + the repo you're in
/branchdiff-context api,web                  # global + these projects (name, path, or remote URL)
/branchdiff-context all --split              # one output for global + one per project
/branchdiff-context --global-only            # just your personal rules and preferences
/branchdiff-context --as skill --size detailed  # write the ai-context-review / -resolve skills, a longer budget
/branchdiff-context all --as skill --budget 8k   # a token budget for each skill file
/branchdiff-context --remove web             # drop a project from an earlier output
```

It exports only what isn't committed to your repos — AI memories and local, uncommitted rule files; each repo's own `CLAUDE.md`/`AGENTS.md`/rules already reach any agent working there. It reads every account of each tool (`~/.claude`, `~/.claude-work`, …), Codex, Gemini CLI, Antigravity, opencode, Copilot, Windsurf, Cline, Kiro and claude-mem, then **shows you what it found and asks**: which projects (every one is listed, with an *All projects* choice), which sources, which kinds of rules, file or skill, which of any conflicting rules wins, and anything you want to add or correct. Your answers shape the output; your own additions go first. It distills the rest into short rules with their reasons, redacts secrets, never changes a source file, and works on Linux, macOS and Windows. `--yes` skips the questions and takes the defaults.

**As an additional skill**, the output is a pair — `ai-context-review` and `ai-context-resolve` (`--label` renames them) — written from the reviewer's side: what keeps the code maintainable, what a reviewer must check, conventions and known pitfalls. It is merged into every pass, so its length is a token budget that fits what you have: by default (`--budget auto`) it grows with the material and is shared out between your projects by how much each one has to say — a project with two notes gets two lines, a large one gets a real section, and no project can crowd out the rest. `--size compact|standard|detailed` scales that budget (×0.6, ×1, ×1.5); `--budget 6k` sets it outright. Each project sits in its own block, so one can be removed by deleting that block or with `--remove`. Use it anywhere branchdiff reviews:

```bash
branchdiff code review --additional-skill ai-context
branchdiff code resolve --additional-skill ai-context
branchdiff main feature --review --tool claude --additional-skill ai-context
branchdiff review run --exec "claude -p" --additional-skill ai-context
branchdiff auto --tool claude --additional-skill ai-context --resolve --additional-resolve-skill ai-context
/branchdiff-review additional-skill: ai-context      # in a chat
```

Or for every `auto` run of a repo, in its `.branchdiff.json`: `"auto": { "additionalSkill": ["ai-context"], "additionalResolveSkill": ["ai-context"] }`.

**From the terminal — `branchdiff code context`.** The same skill, run unattended with the AI CLI you already have; every question it would ask is a flag, and what you leave out takes the default (every source found, every kind of content, a portable file, update an earlier output):

```bash
branchdiff code context                               # the repo you're in (outside a repo: every project), as a portable file
branchdiff code context all --as both --split         # every project: a file plus a review skill per project
branchdiff code context api web --as skill --size compact
branchdiff code context all --budget 8k --since 2026-01-01 --sources claude,codex --include pitfalls,review-focus
branchdiff code context --mode replace --history 3 --add "I own the billing module"
branchdiff code context --remove old-project          # take a project out of an existing output
branchdiff code context --print-prompt                # show exactly what the AI would receive
```

| Flag | What it sets |
| --- | --- |
| `[projects...]`, `--global-only`, `--no-global` | which projects, and whether your user-level rules come along |
| `--as file\|skill\|both`, `--label`, `--split`, `--out` | what is written, the skill name, one output per project, where |
| `--budget`, `--size` | skill length: a token count or `auto`, and the compact/standard/detailed scale |
| `--sources`, `--include`, `--since` | which tools or accounts, which kinds of content, how recent |
| `--mode update\|replace`, `--conflicts newest\|keep-both`, `--history <n>`, `--add "<text>"` | re-runs, disagreeing sources, snapshots kept, your own notes |
| `--tool`, `--exec`, `--usage-tool`, `--prompt`, `--prompt-file`, `--notify`, `--timeout`, `--json` | the AI CLI and the run, as on `code review` |

<details><summary>Technical breakdown</summary>

The pass sends the skill body that ships in this package plus a "This run" block listing the flags as skill arguments and `--yes`, so the skill never asks. `--print-prompt` prints that text; nothing is spawned. The skill reads your tools' files read-only and writes only the output, under `--out` (default `~/ai-context/`). The per-project share of the budget is computed from the items kept for each project, with the global part capped at a quarter and no project above 40% of the rest.

</details>



**As a file**, hand it to whatever runs on the other device:

| Consumer           | How                                                                               |
| ------------------ | --------------------------------------------------------------------------------- |
| branchdiff review  | `branchdiff code review --prompt-file ai-context.md` (also `code resolve`, `review run`, `auto`) — or copy the skill folders and use `--additional-skill` |
| Claude Code / Gemini CLI | an `@<file>` import line in `~/.claude/CLAUDE.md` / `~/.gemini/GEMINI.md`    |
| opencode           | the file's path in `instructions` in `opencode.json`                              |
| Codex CLI          | a pointer line in `~/.codex/AGENTS.md`: `Also follow the rules in <file>.`        |
| Anything else      | attach it, or tell it to read the file                                            |

**Run it again whenever your memories grow.** The outputs keep the same paths, so every `--additional-skill ai-context`, `--prompt-file` and `@` import keeps working. A re-run **updates** them by default — selected projects are rebuilt, the rest stay as they are, your own edits are kept — and shows what it will add, change or remove before writing. Each run saves what it wrote to `~/ai-context/history/<date-time>/` (newest 10 kept); copy one back to undo.

**It never edits your other tools' files on its own.** At the end it offers to add those lines — default none — and adds only the ones you pick, each a reference to the file rather than a copy of it, so the context lives in one place and is unhooked by deleting that line.

The skill drives no branchdiff command, so it works on a machine without branchdiff too — install it there with the curl installer above, or copy its `SKILL.md`. The file is personal: read it before sharing it, and keep it out of shared repos.

<details><summary>Technical breakdown</summary>

- **Projects are matched across devices by folder name and git remote URL**, never by absolute path — the other machine clones elsewhere. Claude Code's per-project memory folder name is the path with every non-alphanumeric character turned into `-`, which can't be decoded reliably, so the skill reads the real path from a session log's `cwd` field (the only thing it reads from a transcript).
- **Only what isn't committed is exported** — a tracked `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` or rules folder comes with every clone, and any agent working in that repo (branchdiff's review and resolve included) already reads it, so the export neither copies nor lists them; it only drops memory items that repeat them, and adds one line telling the reader to follow each repo's own files first. Untracked and ignored ones (`CLAUDE.local.md`, rule files an AI tool created and kept locally) plus the tools' memories are what the other device is missing, so those are included.
- **Distilled, not dumped** — duplicates across tools and accounts collapse to one line, the newest entry wins a conflict, finished task notes are dropped, and machine-specific details (paths, mounts, local versions) move to an "Origin-device notes" section. Transcripts, caches and credential files are never read.
- **Small skill, full file** — the additional skill rides along on every review and fix pass, so it keeps only review focus, maintainability rules, pitfalls, coding standards and project conventions, within the chosen size; working style, workflow, references and device notes stay in the file. A project's block is fenced by `<!-- project:<name> start -->` / `end -->` comments and nothing outside it mentions that project, which is what makes `--remove` (or a manual delete) clean.
- **Re-runs** — live paths never change and history lives beside the output file, never in a skills folder (a copy there would load as a second skill). The newest snapshot doubles as the edit detector: a live file that no longer matches it (line endings and trailing spaces ignored) was edited by you, so *update* keeps your lines and *replace* asks first. Snapshot folders are UTC `YYYY-MM-DD-HHMMSS` — digits and hyphens only, so they sort by date — and every name the skill creates (history folders, `--split` files, skill folders) is lowercase `a-z0-9-.` with Windows-reserved names (`con`, `nul`, `com1`…) suffixed and case-only clashes numbered, so the outputs copy between Linux, macOS and Windows unchanged; outputs are written to a temp file and renamed into place, and a snapshot is taken only once every output is written.
- **Single file by design** — it ships as one `SKILL.md` with no helper script, so `skill add`, the plugin and the curl installer all deliver it whole, and it needs no Python or Node on the machine it runs on.

</details>

#### Where skills get installed

`--target` picks the directory. The default installs into the current repo; pass a
comma-separated list to install in several places at once.

| Target                       | Directory                          | Reach                      |
| ---------------------------- | ---------------------------------- | -------------------------- |
| `claude-project` _(default)_ | `.claude/skills`                   | This repo                  |
| `claude-user`                | `~/.claude/skills`                 | Every repo on this machine |
| `opencode-project`           | `.opencode/skills`                 | This repo                  |
| `opencode-user`              | `$XDG_CONFIG_HOME` (default `~/.config`)`/opencode/skills` | Every repo on this machine |
| `agents-project`             | `.agents/skills`                   | This repo, tool-neutral    |
| `agents-user`                | `~/.agents/skills`                 | Every repo, tool-neutral   |

Short aliases: `claude`/`project`/`local`, `user`/`global`/`home`, `opencode`, `agents`.

```bash
branchdiff skill add --target user                     # every repo on this machine
branchdiff skill add --target claude-user,opencode-user
branchdiff skill add --dir ~/my-skills                 # an exact directory, taken literally
```

> **opencode needs no separate install.** It reads `.claude/skills` and
> `~/.claude/skills` alongside its own directories, so the default target already
> covers both runtimes. The `opencode-*` targets exist for setups that keep no
> `.claude` directory at all.

Every target uses the same layout — `<dir>/<skill-name>/SKILL.md` — which is what
Claude Code, opencode, and the tool-neutral `.agents` convention all read.

#### Updating installed skills

The review, resolve and qa skills read their steps from `branchdiff skill show`, so
`branchdiff update` refreshes the steps by itself. Re-run `branchdiff skill add` only
when `branchdiff update` says the skills changed (their trigger text or arguments).
It rewrites what it wrote before and leaves your own work alone:

| Existing file                         | What happens                                                     |
| ------------------------------------- | ---------------------------------------------------------------- |
| None                                  | Created                                                          |
| Unchanged from a previous `skill add` | Reported _up to date_, not rewritten                             |
| An older generated skill              | **Updated** — pre-2.0.0 files are copied to `SKILL.md.bak` first |
| Something you wrote yourself          | Kept, with a warning. `--force` replaces it                      |

**Generated skills are not meant to be edited** — the next `skill add` replaces them, and the steps come from `skill show` anyway. To add your own guidance, write a separate skill and merge it into a pass with `--additional-skill`; for a full replacement, use `auto --skill-name`.

`branchdiff update` tells you when a release changed the skills, so you know when a
re-run is worth doing.

### Review skill workflow

The simplest way to start a review is to pass a URL as the skill argument. Three forms are accepted:

**1. Branchdiff URL** (server already running — copy from your browser):

```
/branchdiff-review http://localhost:5391/diff?b1=origin%2Fmain&b2=origin%2Ffeature&mode=git
```

The skill parses out the server address, base branch (`b1`), source branch (`b2`), and diff mode — no manual refs needed.

**2. GitHub PR URL** (no session needed — the skill creates one):

```
/branchdiff-review https://github.com/owner/repo/pull/123
```

**3. Bitbucket PR URL** (same — auto-creates a session):

```
/branchdiff-review https://bitbucket.org/workspace/repo/pull-requests/123
```

For PR URLs, the skill runs `branchdiff <pr-url> --no-open` under the hood — that command checks out the PR locally, derives base/compare refs, and starts the session.

**Multiple sessions per repo can run in parallel** — one per ref pair. `branchdiff <pr-url>` reuses an existing session only when the repo _and_ the derived ref pair both match. If your workspace already has sessions running for unrelated refs, the PR URL starts a new one alongside them.

**Extra guidance for one pass — `instructions`.** Both `/branchdiff-review` and `/branchdiff-resolve` accept an optional free-form `instructions` argument after the URL/ref, e.g. `/branchdiff-review <url> skip files under ai/`. Applied alongside the normal workflow, not instead of it — the same knob `branchdiff auto --prompt` uses for unattended runs.

**Another skill in the same pass — `additional-skill`.** Both also accept `additional-skill: <name>[,<name>…]`, e.g. `/branchdiff-review additional-skill: ai-context`. The agent reads the installed `<name>-review` (or `<name>-resolve`) skill and applies it in the same pass — the in-chat form of `--additional-skill`, searching the same skill directories in the same order. A name that isn't installed is reported and skipped.

**Desktop notifications — `--notify`.** Add `--notify` to `/branchdiff-review` or `/branchdiff-resolve` (e.g. `/branchdiff-review <url> --notify`) to get a desktop toast when the pass starts and when it completes — useful if you step away from the chat during a long review. It fires via `branchdiff agent notify` and is off by default. It only applies when you run the skill yourself; when `branchdiff auto` drives a skill, `auto` fires its own toasts and the skill stays silent.

> **Session lifecycle** — a skill-created session keeps running in the background until you stop it explicitly (`branchdiff killall` or `branchdiff kill --port N`). It does **not** auto-end when the review/resolve pass completes. The skill prints the session URL at the end of each run so you can jump back to the browser. If the session was started with `--worktree`, its `.worktrees/pr-<n>` checkout is _not_ removed when you stop it — add `--worktree-remove` to `kill`/`killall` to clean it up too (kept and reported instead if it holds untracked or modified files).

`/branchdiff-review` reads the full diff, analyzes each changed file, and posts inline comments tagged by severity:

- `[must-fix]` — bugs, security issues, data loss risks
- `[suggestion]` — concrete improvements, missing tests
- `[question]` — unclear behavior needing clarification

After the review, it summarizes findings, prints the active session URL, and prompts you to run `/branchdiff-resolve`.

### Review tone

The review skill uses a constructive, collaborative tone:

- **Lead with the problem, not a judgment** — "this returns undefined when X is empty" instead of "this is wrong"
- **Collaborative language** — "Consider using X" and "We might want to handle Y" instead of "You should"
- **Acknowledge good code** — brief praise for well-written sections
- **Explain the why** — suggestions include reasoning, not just prescriptions

### Follow-up (nth-time) reviews

Reviews are **additive**, not repetitive. Before analyzing code, the review skill fetches resolved and dismissed threads:

- **Resolved threads** are not re-raised — the author already addressed them
- **Dismissed threads** are only re-flagged if new evidence contradicts the dismissal reason
- **Improvements are acknowledged** in the general summary when the author clearly addressed prior feedback

This makes follow-up reviews (2nd, 3rd, nth pass) practical without repeating the same feedback loop.

When you ask for a verdict, the skill also reconciles threads still **open** from earlier passes: it re-checks each against the current diff (by what the comment describes, not by its old line number — a fix can land at a different spot than originally flagged) and, if genuinely fixed, resolves its own prior findings — but only ever _replies_ to a human's ("Looks fixed — OK to close?"), since closing someone else's thread is always their call, unless the human already made that call themselves: a thread whose latest reply is a closing remark ("fixed", "done", "lgtm", "wontfix") is resolved directly, quoting them. A fixed thread no longer blocks the verdict; an uncertain one is left untouched.

### Starting over — `--fresh`

Sometimes you want the opposite of a follow-up: a clean, independent opinion, unbiased by the drafts already sitting in the session.

```bash
branchdiff review run --exec "claude -p" --fresh
```

`--fresh` archives the current comments before the review, so the AI never sees them — the same thing the **New review** button in the toolbar does. Archived comments are preserved and still viewable; nothing is deleted.

### Reviews read from git, not your checkout

The branch you have checked out is often _not_ the code under review — you may be on another task, in a worktree, or comparing two remote refs for a PR. So the AI reads file content at the compared refs:

```bash
branchdiff agent file src/app.ts --ref feature   # content at that ref
branchdiff agent file src/app.ts                 # working-tree content
```

The generated skills use `agent file --ref` instead of reading files off disk, so a review can't be skewed by whatever happens to be checked out.

### Reviewing your own uncommitted work too

A branch-pair comparison is committed-only by default — exactly `git diff b1..b2`, nothing more. When you want to also see your currently staged or unstaged changes layered onto it (only meaningful once your checked-out branch is one side of the comparison), two independent toggles cover it. Both are off unless you turn them on, and the page URL is the single source of truth — there's no separate saved preference, so whoever opens a link (you, a teammate, or an AI) sees exactly the layers the sender had on.

- **In the browser** — "Include staged"/"Include unstaged" checkboxes appear in the toolbar once your checked-out branch matches `b1` or `b2`. Checking them updates the diff, file tree, and commit list live, and writes the current state into the page URL (`includeStaged=1`/`includeUnstaged=1`); reloading or sharing the link reopens with the same layers on.
- **From the CLI** — `branchdiff <b1> [b2] --include-staged --include-unstaged` seeds a freshly started session's URL the same way, so the browser opens with those layers on.
- **For an AI** — the review and resolve skills read `includeStaged`/`includeUnstaged` straight off a branchdiff URL you hand them (same as `b1`/`b2`/`mode`) and pass matching flags through: `branchdiff agent diff --include-staged --include-unstaged` layers the extra content onto the unified diff, and `branchdiff agent file <path> --staged` or `--ref`-less reads full context for a file that isn't committed yet.

This is deliberately **not** available to `branchdiff auto` or `review run` — automated PR review always stays committed-only, so comments stay anchored to stable content instead of a resolve pass's own in-progress edits.

<details>
<summary>Technical breakdown — exactly which git diff each layer reads</summary>

The staged layer is the index against `HEAD` (`git diff --cached`) everywhere — the file list, the per-file diff, and `agent diff`. The unstaged layer is the index against the working tree (`git diff`) everywhere. Both hold for every consumer (browser, CLI, AI agent), so clicking a staged or unstaged file always shows exactly the hunks the list implied, never a wider change set.

</details>

### Remote comments are pulled first

A **PR-linked** session pulls the latest comments from the PR as soon as it's created — whether you opened it yourself (`branchdiff <pr-url>`), it was created for you by `branchdiff auto`, or an AI agent started it while following the review skill — so the discussion is already there the first time anyone (you or the AI) looks at the session. `review context`, `review run` and `review import` pull again before doing anything, so a session left open for a while still sees anything posted since. The review and resolve skills do the same before they start — `branchdiff agent refresh` pulls the latest comments and refuses to go on if your local branch has fallen behind the PR head, so a standalone skill run reviews (or fixes) fresh code just like a `review run`. Comments are matched to what you already have by the platform's own comment id, so a general (non-inline) comment posted on the PR always arrives even when general comments are already there, and an inline comment the platform re-anchored after a force-push updates the thread you have — including its resolved state — instead of arriving as a duplicate. It's best-effort — no network, no auth, or no PR just means the review proceeds on local state. Branch-pair sessions (not tied to a PR) stay local by design.

### One AI, one session

Reviewing two PRs at once is normal — PR #2124 on port 5391, PR #2125 on port 5392. The rule is simple: **every review is tied to exactly one session, and branchdiff never guesses which.**

**For AI reviews, this is automatic.** A review started for one PR is pinned to it for its whole run and cannot drift onto the other, even with a browser tab open on a different session in the background.

**For commands you type, name the session.** Every `agent` and `review` subcommand takes `--session <id>` or `--port <n>`. With two or more sessions live, a command that names neither stops and shows you the choices:

```
$ branchdiff agent list
Error: 2 branchdiff sessions are live for this repo.
  port 5392  origin/development..origin/feat/batch-time
  port 5391  origin/stage/prod
Pick one:  --port <n>   or  --session <id>
(or set BRANCHDIFF_SESSION_ID; --yes uses the last-active session)
```

Three ways to answer it:

|                                     | When to use                                                                  |
| ----------------------------------- | ---------------------------------------------------------------------------- |
| `--port 5391`                       | One-off. The port is right there in the error and in `branchdiff list`.      |
| `export BRANCHDIFF_SESSION_ID=<id>` | You'll be on this session for a while — set it once, drop the flag entirely. |
| `--yes`                             | You genuinely mean "whichever was last active".                              |

Resolution order is `BRANCHDIFF_SESSION_ID` → `--session` → `--port` → the shared pointer, and that last one is only consulted when a single session is live.

With one session open — the common case — nothing changes and no flag is needed.

The generated review and resolve skills follow the same rule automatically: they resolve a selector once at the start and attach it to every command, rather than trusting the environment to survive into a sub-shell. That is what lets several automated reviews run at once without reading each other's sessions.

### Resolve skill workflow

`/branchdiff-resolve` reads all open review threads and resolves them:

1. Pulls the PR's latest comments first, and stops if the local branch is behind the PR head — a fix belongs on current code
2. Reads each thread's comment body to understand the requested change
3. Confirms the reviewed code is actually present in the tree it's about to edit
4. Finds the construct the comment describes and makes the edit
5. Runs the project's own checks before claiming a thread is fixed
6. Marks the thread resolved with a summary, or dismisses it with a reason if the fix shouldn't apply
7. Skips general comments and threads waiting for user clarification

The review and resolve skills form a complete loop — review, inspect in browser, resolve — without leaving your editor.

#### Fixing on a branch other than the reviewed one

A review names a `b1 → b2` comparison, but fixes don't always land on `b2`. They may
go to a branch that later merges into it, to a rebased successor, or to a shared base
several review branches feed from — and `b2` may already have been merged into where
you are standing. All of these are ordinary.

So the resolve skill does **not** check the branch name. It checks whether the
reviewed code is in the tree it is about to edit: first `git merge-base --is-ancestor`,
then, failing that, a per-file comparison against `branchdiff agent file --ref <b2>`.
If the code the comment describes is there, the fix applies; the skill locates it by
content rather than by the thread's line number, which is only valid on `b2` at review
time. When a finding can't be placed, that one thread is reported instead of guessed —
the rest of the run continues. Fixes made outside `b2` are named in the resolve
summary, since the session itself only records the comparison.

Two things it will not do: edit inside a `--worktree` review checkout (detached, so
commits there are lost), or check out a branch on your behalf.

**Resolving is local by default.** Marking a thread resolved in branchdiff never touches the pull request. To mirror it onto the remote as well:

```bash
branchdiff agent resolve <thread-id> --summary "Fixed" --sync
branchdiff agent dismiss <thread-id> --reason "By design" --sync
```

`--sync` resolves the matching thread on GitHub (collapsed as resolved) or Bitbucket. It only works for threads that were pushed to the PR first, and it's best-effort — if the remote is unreachable you get a warning and the local resolve still stands.

### Any other AI

Copy-paste one of these prompts:

#### To review

```
You are reviewing code using branchdiff agent commands (not any other tool).
Run `branchdiff review guide` first to load the full reference, then:

1. Check for prior review context (nth-time review):
   branchdiff agent list --status resolved --json
   branchdiff agent list --status dismissed --json
   - Do NOT re-raise resolved issues — the author already addressed them.
   - Only re-flag dismissed issues if new evidence contradicts the dismissal reason.
   - Acknowledge improvements when the author addressed prior feedback.

2. Refresh remote state, then read the full diff:
   branchdiff agent refresh          # pull latest PR comments; refuses if the local branch is behind the PR head (--allow-stale to override)
   branchdiff agent diff             # large diffs append a BRANCHDIFF CHANGE MAP block — see "The change map"

3. Read root CLAUDE.md/AGENTS.md/GEMINI.md (+ any in touched directories) — violations are findings, quote the exact rule. Then for each changed file, read the ENTIRE file at the reviewed ref, not the working tree (which may be on a different branch):
   branchdiff agent file <path> --ref <ref>
   Analyze: data flow (null/undefined?), state/lifecycle (resource cleanup?), contracts (callers updated?), boundaries (input validation?), edge cases.

4. Validate each finding before commenting — re-read surrounding code, grep for imports, read actual call sites.
   Flag: logic errors, security issues, race conditions, broken contracts, missing tests.
   Skip: style, linter-catchable issues, pre-existing problems in unchanged code.

5. Post comments (order: [must-fix] first, then [suggestion], then [nit], then [question]):
   branchdiff agent comment --file <path> --line <n> --body "[tag] message"
   Tags: [must-fix] bugs/security/data-loss · [suggestion] improvements/missing tests · [nit] style/naming · [question] unclear
   For multi-line: add --end-line <n>

   Tone: lead with the problem, not a judgment. "This returns undefined when X is empty" not "this is wrong".
   Use collaborative language ("Consider using X" not "You should"). Acknowledge good code.

6. General comment (optional): 3+ findings → summarize themes; when a change map was present, open with the "How this change works" diagram authored from it (see "The change map").
   branchdiff agent general-comment --body "<overall summary>"

7. Confirm: branchdiff agent list --status open
Start: branchdiff review guide
```

#### To resolve

```
You are resolving open review comments using branchdiff agent commands.
Run `branchdiff review guide` first to load the full reference, then:

1. Run `branchdiff agent list --status open --json` to get open threads.

2. For each thread:
   - Skip general comments (filePath "__general__") — these are summaries, not actionable.
   - Skip threads where the last comment is an agent asking a question and the user hasn't responded.
   - Read the comment body to understand the requested change. Interpret intent:
     code suggestion → make the change; documentation suggestion → update docs; unclear → ask for clarification.
   - Locate the code by what the comment describes, not by its line number (only accurate on b2 at review time) — read the ENTIRE source file for full context, then make the fix.
   - Resolve: branchdiff agent resolve <id> --summary "Fixed: <what you did>"
   - Or dismiss if the fix shouldn't apply: branchdiff agent dismiss <id> --reason "<why>"

3. Confirm: branchdiff agent list
Start: branchdiff review guide
```

### The change map — how this change works

Diffs big enough to need orientation — **3+ files or 80+ changed lines** — come with a **change map**: a machine-computed block appended to `branchdiff agent diff` output and inserted after the summary table in `review context` and `review run`.

It opens with **what this change does** — a handful of lines naming the endpoints it registers, the CLI commands and flags it adds, the tables and columns it touches, the dependencies it pulls in or drops, the public exports it removes (which is where something outside the diff may break), the exports it merely relocated (which is where nothing breaks), the behaviour its new tests assert in the author's own words, files and directories it moves, and which of the touched files the rest of the codebase depends on most heavily. Each of those is read straight out of the diff — a route counts as a route because a line registers one — so the summary names only what the change actually contains, and says nothing at all when a change declares none of them. That is the part a reader needs before deciding where to look, and the part an import graph structurally cannot answer: routes, columns and dependencies are declarations, not edges.

**A refactor reads as a refactor.** Pulling a helper into a new module and re-exporting it from its old home is the most ordinary change there is, and calling that "public API removed, callers may break" cries wolf on precisely the change that broke nothing. Three cases are told apart: a symbol still exported from its original file never left and isn't mentioned; a symbol whose declaration reappears in a different file in the same diff is reported as a move naming both ends; only a symbol that is nowhere to be found afterwards is a removal, and only that one carries the warning. The same holds a level up — a deleted file and an added file sharing a name are reported as one file moved, which is what a move combined with a rewrite looks like once git scores the contents too far apart to call it a rename.

Under it sits the structural picture: which areas moved and by how much, which are wired together by imports, whether the PR is one coherent change or several unrelated ones (**sections**), which areas are entirely new, and — once there has been one — how many review passes the session has already had. Both diagram levels share a single legend, and the notes beside them (areas elided for space, test files left out of a diagram, how much of the tree the import scan managed to read) sit in italics: there for anyone who needs them, out of the way of anyone who doesn't. For every section with real import wiring, the map already includes a ready-made diagram — a section with no wiring (an isolated doc, a lone config file) gets none, since a diagram with no edges would say nothing a one-line description doesn't already say. The whole-change overview is skipped on the same reasoning when it would draw a single cluster whose every arrow points at existing code the change consumes: that is one box and a fan of dependencies, which the area table above already lists and the per-file drill-down below already shows in more detail. A one-line summary names the sections instead, including the one thing a table cannot say — whether this is one change or several with no import path between them. When an edge crosses into code the diff itself added (a new function, class, or export the other side actually imports), the edge is labeled with those names — the diagram reads as "this PR added X, which Y now calls", not just "these two areas happen to be connected". An import count rides along only when a file is imported more than once (`×3`); a single import is what an arrow already means. When that new symbol carries its own doc comment, its node goes further still: the box itself folds in a short line of what the symbol actually does, drawn from the comment's first sentence — the diagram shows behavior, not just structure, wherever the diff already wrote it down. A symbol with no comment (common — not everything gets documented) just keeps its plain name; nothing is invented to fill the gap — instead the map names that gap explicitly, so the AI reviewer can fill it cheaply from a file it's already reading for the review, rather than never at all or at the cost of an extra read.

The AI reviewer opens its **"How this change works" general comment** with a short intent summary — taken from that first section rather than worked out again from the diff — followed by those diagrams, copied as-is by default. It receives exactly one diagram format: mermaid, which renders on GitHub and in branchdiff's comment view, except on a session whose remote is Bitbucket, where mermaid doesn't render at all and the pre-rendered ASCII tree is the diagram. The browser modal is the one place both formats ship, because a reader there can toggle between them. Copying verbatim is always safe, but the AI has real latitude beyond that floor — sharpening a label, pruning a genuinely redundant edge, or filling in a short description for a node the map flagged as undocumented (see below) but which the AI already read this pass. The one line it won't cross: every node and edge that appears must trace back to a real one from the map — nothing invented. Small diffs get no map and owe no diagram, and a repeat pass with no new areas skips re-posting one.

The map respects the review's scoping: `--files` filters it exactly like the diff, and an instruction like `don't check ai/plans/**` drops those paths from the map — and therefore from the diagram — too. When a request clearly calls for skipping or narrowing the map itself — not just the diff — `branchdiff agent diff --no-change-map` suppresses it entirely, and `--change-map-exclude <glob>` narrows it to exclude matching files; the AI decides from the requester's wording, never speculatively.

**In the browser**, click the change-map icon in the [toolbar](#the-toolbar) to see the same diagrams without starting a review — nothing is computed until you open the modal, and closing it (or a "view full diagram" popup opened from inside it) never leaves the diff page. A Mermaid/Ascii toggle switches format from that one fetch, and Copy markdown copies whichever format is showing.

The map can also be dropped straight into a PR description: the [create-PR](#creating-pull-requests-from-the-ui) and [edit-PR](#managing-prs-lifecycle-actions) dialogs' description field has an **Insert** row with a **Change map** button that appends the current map to the end of the description as ordinary editable mermaid markdown — the end, never the caret: an inserted block is a self-contained section (its own heading and closing rule) and must not land mid-sentence inside your own prose. The markdown is the same on both platforms, so the Write/Preview toggle renders the real diagram either way while you're still drafting. Bitbucket can't render mermaid on its own page, so on Bitbucket every diagram (the whole-change overview and each section's file drill-down) is converted to an uploaded image automatically at save time — never on insert or while just previewing, so nothing is written to the repo until you actually create or save the PR. Re-clicking after the diff has moved on doesn't duplicate the block — it finds the one already in the description and replaces it, so refreshing a stale map (or the **Commit history** button next to it, same row) is one click, not a manual delete-and-reinsert. The button reads **Update change map** once a block is already present, and a small **×** button next to it removes the block outright. Each inserted block opens with its own `### Change map` / `### Commit history` heading and closes with a `---` rule, so a description carrying both (or either alongside your own prose) reads as clearly bounded sections, not one undifferentiated wall of markdown. A **Clear** button next to the Write/Preview toggle, above the description field, empties the whole field in one click — useful for starting a description over from scratch rather than deleting each inserted block one at a time. Any image in a rendered description preview — an uploaded Bitbucket map included — opens fullscreen on click, with the same zoom in/out/reset controls the change-map diagram dialog has. In either fullscreen viewer — image or diagram — once the content is wider than the dialog the cursor turns into a hand: grab it and drag to pan, which is the quickest way around a zoomed-in diagram or a wide change map. Ctrl/⌘+scroll, or a trackpad pinch, zooms in and out centered on the cursor; plain scroll still scrolls.

<details><summary>Technical breakdown</summary>

- The block's marker is its own visible `### Change map` / `### Commit history` heading down to its closing `---` rule — no separate wrapper. Bitbucket renders HTML comments as literal text rather than hiding them the way GitHub does, so the heading+rule shape doubles as both the reader-visible section boundary and the greppable span `findInsertBlock` scans for.
- The opening "what this change does" section is scanned out of the diff's own hunk lines — no file reads, no git calls, no network — so it costs a single pass over text already in memory and survives even when the import scan can't run. Coverage is two-tiered by design: dependencies (any manifest file), schema (SQL keywords plus the ORM and migration DSLs — Prisma, Django, Rails, Ecto, Knex, SQLAlchemy, Mongoose), moves (git's own rename status, plus a deleted/added pair sharing a basename) and test titles are decided from paths and syntax no language owns, so they work in a repo written in anything; endpoints and CLI surface are per-framework patterns layered on top, and a stack with no matching pattern simply contributes nothing to those lines rather than guessing. Every list is capped, and nothing is ever invented: each name printed is a substring of a line the diff actually contains. Lines that are only comments are skipped throughout — a doc comment naming an example route is documentation, not something the program serves.
- Three rules keep the endpoint list honest. A route is only reported when a line carries **both** a route-declaring token and a path-shaped literal, which keeps an outbound `axios.get('/users')` and a `/static/logo.svg` handler out of a list of API routes. A method-level annotation is joined to the base path its class declares (`@Get(':id')` under `@Controller('users')`, `@GetMapping("/summary")` under a class `@RequestMapping`, `[HttpGet("{id}")]` under `[Route(...)]`) — alone those read as paths no application serves, and the mount line itself is not listed because the methods beneath it already carry it. And a newly added file under a file-per-route convention has its URL read from its path (Next.js `app/**/route.ts` and `pages/api/**`, SvelteKit `+server.ts`, Nuxt/Nitro `server/api/**`), with route groups dropped, dynamic segments normalized (`[id]` → `:id`, `[...rest]` → `*`) and a method suffix (`orders.post.ts`) taken as the verb — no line in those files ever names the URL, so a line scan structurally cannot see them. A hand-rolled router matching a prefix or a regex reports the literal part with an ellipsis, rather than pretending the prefix is the whole route.
- Removed exports are reconciled against every export the same diff adds before anything is called a removal. A name still exported from its own file — through a re-export (`export { x } from './y'`, `export *`), python's `__all__` or rust's `pub use a::{x}` — never left. A name whose declaration reappears as an export of another file moved, and is reported as a relocation naming both ends. Only what is nowhere to be found is a removal, and only that line warns that callers outside the diff may break.
- Blast radius reuses the consumer scan the wiring already runs: for each changed file, how many unchanged files import it, ranked, with a note when the file changed and its test file did not. It's a lower bound — the consumer read is capped — and it's simply absent when the wiring scan didn't run.
- The hot-file symbol table drops any row that would carry neither a description nor a consumer outside its own tests: a bare name with two em dashes says nothing the export list above it hasn't already said. A file whose every new symbol is that shape gets no table.
- The map opens on a bold **Level 0 — Summary** heading — the tier line, area table and "what this change does" brief above, present on every map regardless of diff shape. The diagram levels that can follow (whole-change overview, per-section file drill-down, hot-file symbol tables) are numbered by what a given diff actually renders, not a fixed scheme — the whole-change overview is routinely skipped (a single section with no cross-area wiring), so the file drill-down that follows opens on "Level 1" rather than jumping straight to "Level 2" with no "Level 1" ever shown. Every Level heading is bold, so it stands out from the prose and diagrams around it.
- Computation is deterministic and local — zero AI tokens, diagrams included. An area is the first two path segments of a file; a section is a connected component of changed areas joined by cross-area import edges; wiring comes from import statements in changed files plus unchanged files that import changed ones. The mermaid and ASCII diagrams are rendered straight from that same wiring data — a solid edge for changed-to-changed, a dashed one for changed-to-existing — deliberately leaving out integration edges (unchanged consumers of the changed code): that `from` area is often the same one already drawn for a changed edge, so a second arrow between two nodes already connected would only confuse the picture rather than add information. Each mermaid block carries its section's area list as a `title:` frontmatter, so the "view full diagram" popup (below) already has a real header instead of the generic fallback. The AI's job is to pick the block matching its target platform when the map ships both, not to author one. File content is read at the compared ref (`b2`), or the working tree for uncommitted-work reviews — the same source split the diff itself uses.
- Edge labels carry symbol names, not just counts, when the map can tell what actually flows: the diff's added lines are scanned for top-level `export function`/`class`/`const`/`type`/etc declarations in code files (a markdown/plan file's fenced example is never counted, only real source), and a changed-to-changed edge is labeled with whichever of those names the importing side's named-import clause actually names — capped at 3 names plus a "+N more" tail, count kept alongside (`×9: computeChangeMapBlock, sectionEdges`). An edge with no matched new export falls back to the bare count. This is regex-level, not a type checker — a name match is a real named-import naming a real new export, nothing inferred beyond that.
- A matched symbol's own leading comment becomes the node's second line, when one exists: the diff's added lines immediately above the export declaration — a contiguous run of `/** */` or `//` lines, no gap — are read back and the first sentence kept (capped tighter than the edge label, ~70 characters, since it lives inside a node box). Quotes and newlines in that text are sanitized so they can't break the mermaid label they're embedded in. This is real author-written prose already in the diff, not model-generated — the one deterministic source that can say _what_ new code does instead of only _where_ it lives. Coverage varies by codebase and author habit — not every new export gets a doc comment — so this is a bonus when present, never a requirement: a symbol with none simply keeps its plain node label, exactly as if this didn't exist.
- Every section's diagram block is followed by one explicit line — `No doc comment on: <node> (<symbol>), …` — naming every node the wiring matched a symbol for but found no leading comment to describe (omitted entirely when there's nothing to name). This turns "the map has a gap here" from something the AI would have to notice by comparing mermaid syntax into a fact stated outright: the review skill fills an undocumented-symbol gap only from a file it's _already reading_ for Step 4, never an extra read spent solely on the diagram. A separate hybrid-assist step covers the other kind of gap — one unclear wiring detail, such as what an edge actually carries — and is allowed exactly one extra read via `branchdiff agent file` to resolve it, informing a label edit but never adding a node or edge of its own.
- The AI's intent-summary sentence is genuinely the model's own — the one thing in this section that isn't deterministic. It comes from context already in hand (diff content, PR description), never an extra read, and it's why the review skill still adds value on top of the map: the map computes _where_ and _what's wired_, never _why_.
- The browser modal's diagrams are the identical data the AI reviewer's general comment uses — same areas, edges, labels, doc snippets — with the agent-addressed prose stripped out: the HTML-comment wrapper, the "author ONE general comment" header, and the "No doc comment on: …" gap note all exist to steer an AI writing a comment, not a person looking at a picture.
- The **Insert change map** button itself is platform-agnostic: it always appends the prose plus the mermaid fences verbatim, ASCII duplicates dropped — the same markdown on GitHub and Bitbucket, so editing and the live Preview toggle behave identically either way and nothing gets written to either forge just from inserting or previewing. GitHub needs nothing further; it renders mermaid natively.
- Bitbucket has no mermaid support, so its description needs every diagram rasterized to an image — but that conversion happens only at **save** time (create or edit), never while the dialog is still open being drafted. On save, if the description's change-map block still holds mermaid fences, each one (the whole-change overview, then one per section drill-down) is rendered to its own PNG in the browser (light theme, white background — the image ends up on Bitbucket's white page), one at a time — mermaid keeps internal state that isn't safe for rendering several diagrams at once — and uploaded to the repo's Downloads area through the Bitbucket API under its own filename (`change-map-<key>-<index>.png`), and the block is rewritten to reference each image in place of its fence, captioned from that diagram's own title. The filenames are keyed to the context (PR id when editing, source branch when creating) plus the diagram's position, so a later save overwrites the same files instead of accumulating versions. Rendering or uploading is all-or-nothing: if any one diagram fails, every diagram in the map (not just the failed one) falls back to its ASCII fence instead — a map that's part pictures, part raw syntax would read worse than one that's consistently text — with an inline note; the save itself still goes through. Whatever the previous save actually left in the repo (however many images that was) is checked against what the outgoing description still references after this save, and anything no longer linked — the whole change-map set, if the block was removed or fell back to ASCII, or just the extras if this save produced fewer diagrams than last time — is deleted instead of left orphaned on bitbucket.org. Images the final description still links elsewhere always survive, whether branchdiff or the PR author uploaded them: the delete decision scans the text actually being saved, not branchdiff's own filenames.
- Every insert drops the session-bookkeeping `Tier:` line (which also carries the session's pass count); it informs a review pass, not a PR reader. The spliced-in block (on either platform) opens with a `### Change map` heading and closes with a `---` rule — both already meant to be visible to a PR reader, and together they're also the marker a re-click of **Insert change map**/**Update change map** scans for to find and replace exactly that span instead of appending a second copy (`findInsertBlock`/`upsertBlock`, `change-map.ts`). No separate invisible wrapper: an HTML comment renders as literal text on Bitbucket, so it isn't invisible everywhere, and the visible heading is a marker Bitbucket can't mangle. The button's own label is just a live lookup for that heading in the current description text, not separately tracked state — and the same lookup drives the **×** remove button's visibility.
- When the session already has a linked PR, the map is computed with that platform in hand and includes only the matching diagram format — mermaid alone for a GitHub session, ASCII alone for a Bitbucket one — rather than shipping the format that will never render there. A session with no linked PR yet (a bare `--refs` comparison, or before the first push) gets both, since the map can't know ahead of time where the comment is headed.
- **Commit history** is the row's other button, identical marker/heading/update-in-place mechanics but a different source: it's a fresh `git log --first-parent b1..b2` (the local session's compared branches, whichever the dialog is scoped to), not the change map — under its own `### Commit history` heading, a plain `shortHash` + message list. `--first-parent` walks only the branch's own line rather than a plain two-dot log, so a branch that periodically merges a shared integration branch in doesn't drag that branch's commits into the description — this insert is always first-parent, with no toggle (unlike the standalone history view, which defaults to the full walk and lets the reader switch). Merge commits stay in the list, tagged `_(merge)_`. The list is capped at 100 rows — a capped list gets `(N of total commits)` appended right onto the `### Commit history` heading, so it never silently reads as the whole story — and any single subject line past 120 characters is truncated with `…` so one runaway line can't blow up the list. It fetches on every click, so a stale insert (new commits landed since the last click) is fixed the same way a stale change map is — click the button again. No mermaid/image handling needed here; the list renders identically on both forges.
- Everything is bounded so a huge PR still gets a readable map: the area table tops out at 20 rows, wiring edges and file reads at fixed caps. Any wiring failure degrades to the churn table alone — map computation can never block or fail a review.
- The two thresholds are constants exported from the module (`MAP_MIN_FILES = 3`, `MAP_MIN_LINES = 80`) — single knobs, changeable without touching logic.
- Mermaid diagrams in comment threads follow the branchdiff theme live — toggle light/dark and an existing diagram re-renders in place.
- In branchdiff's own comment view, a mermaid fence can open with a `title:` YAML frontmatter block; the "view full diagram" popup uses it as its sticky header (falling back to a generic "Diagram" label when absent), staying pinned as you scroll a diagram taller than the popup. Mermaid always renders from the frontmatter-**stripped** source — the popup's own header already shows the title, so mermaid never also renders its own internal one — which means title extraction never depends on the frontmatter being valid YAML either: a malformed title (e.g. unbalanced quotes) degrades to "diagram with no title", never to no diagram at all. If the diagram body itself is genuinely invalid, the raw chart source is shown with a visible "Failed to render diagram" note instead of failing silently. GitHub and Bitbucket render mermaid (or the ASCII fallback) through their own pipelines, so this local title/fallback handling is specific to branchdiff's own comment view.
- The popup opens sized to fit — scaled up if the diagram is naturally small, down if it's larger than the popup allows, fitting both width and height so nothing is cut off or left in a sea of blank space. Zoom in/out/reset controls sit next to a download button (then close) that saves the rendered diagram as a standalone `.svg` file, named from its title when one is set.

</details>

### Stacked PRs — ancestor context (`--stack`)

When a PR's base branch is itself another open PR's head branch — a stacked review — reviewing it alone hides the reasoning and diff of the PR it builds on. `--stack` on `review context`, `review run`, and `auto` detects that immediate ancestor and injects its description and file-level diff summary as a clearly labeled, read-only `## Ancestor Stack Context` section ahead of the diff under review, on both GitHub and Bitbucket.

It's opt-in and additive: without `--stack`, output is unchanged. With it, ancestor detection reuses the same PR-list data branchdiff already fetches for other PR-linked features — no new API surface. If no ancestor is found, or the session isn't PR-linked, `--stack` prints an informational line to stderr and the review proceeds normally. On `review run`, `--stack` only applies to the diff/context modes (`--mode review`/`full`, the default) — `--mode resolve` builds its context from open threads, not the diff, so `--stack` has no effect there and prints a note to stderr rather than injecting anything. `auto --stack` carries the same review-pass-only scope — it never applies to `auto`'s separate `--resolve` pass.

```bash
branchdiff review context --stack
branchdiff review run --exec "claude -p" --stack
branchdiff auto --tool claude --stack
branchdiff auto --tool claude --skill --stack
```

<details><summary>Technical breakdown</summary>

- Detection is a base-branch chain walk: another currently-open PR whose head/source branch equals this PR's base/dest branch is the immediate ancestor — one API call, since the session's own PR (to read its dest) and the ancestor candidate both come from the same open-PR list response. Only the immediate parent is covered in v1, not the full chain.
- The ancestor's description rides that same list call (no separate per-PR fetch); its diff summary is computed by explicitly fetching its branches under the correctly-resolved remote (`upstream` > `origin` > first — never hardcoded `origin`, so forked-repo stacks work) before diffing, since neither branch is guaranteed to be checked out or already fetched locally.
- The diff summary is file-level only (path, status, +/-) — no hunk content — matching `review context`'s token-efficient design.
- Any failure in the fetch or description lookup degrades to a stderr warning; the review continues without the ancestor section rather than failing.
- All `--stack` diagnostics go to stderr, never stdout — `review context`'s stdout is piped verbatim into `claude -p`/`review import`, so a diagnostic on stdout would corrupt that stream.
- `auto --stack` matches ancestors against the open-PR list its own scan phase already fetched for the repo, rather than making a fresh lookup for every PR it reviews that cycle — a 20-PR cycle still costs one list call total, the same as a 1-PR cycle. Classic mode passes the resolved ancestor to the spawned `review run` child via an environment variable so the child skips its own lookup too; `--skill` mode (no child process) resolves and renders it directly into the prompt, and the skill body itself uses that section when present.

</details>

### One-shot pipe

```bash
branchdiff review context | claude -p "review for security"
branchdiff review context --refs "main feature" | your-ai-tool  # no session needed
branchdiff review run --exec "claude" --mode review
branchdiff review run --exec "llm -m gpt-4o" --mode resolve

# Keep a long or shared prompt in a file: its text comes first, then any --prompt
branchdiff review run --exec "claude" --prompt-file review-prompt.md --prompt "also check auth"

# Merge an installed skill's guidance into the context (repeatable or comma-separated;
# <name>-review, or <name>-resolve with --mode resolve). Missing names are skipped with a warning.
branchdiff review run --exec "claude" --additional-skill ai-context,security

# --url bootstraps and then binds to that exact session, so the run can't drift
# onto another PR even with several sessions open. PR URLs auto-create a session
# if no matching one exists; branchdiff URLs target the instance on that port.
branchdiff review run --exec "claude" --url https://github.com/owner/repo/pull/123
branchdiff review run --exec "claude" --url https://bitbucket.org/ws/repo/pull-requests/45
branchdiff review run --exec "claude" --url http://localhost:5391/diff?b1=main&b2=feature
```

Before doing anything, `review run` prints a **run summary** — every flag you passed, and which default applies to everything you didn't — split into "Using:" and "Defaults in effect:", so you can see what's about to happen before the AI runs. It ends with a pointer back to this guide for the full flag reference.

The prompt handed to the AI on stdin is also written to a private temp file, with its path exported as `BRANCHDIFF_CONTEXT_FILE` and named in lines at the very top and the very bottom of the prompt itself. A long review can push the AI's own context into compaction, which evicts the piped prompt from its window; with the file, recovering the full context (diff, change map, instructions — verbatim) is one read — re-read that file FIRST, before anything else — instead of reconstructing it from the AI tool's transcript, which is slow enough to time out a pass outright. The recovery must not rebuild the context by curling the branchdiff server, driving a browser or MCP tool, or re-running the session commands: those detours burn the pass budget and time out the review while producing less than the file already holds. The temp dir is named after the run's label — the PR number under `auto`, or the reviewed branch/ref for a local session (`working tree` when there is no ref) — plus the process id, so several reviews running in parallel (an `auto` cycle over multiple PRs, or several local branch reviews at once) each get a dir you can tell apart at a glance — and the dir is deleted as soon as the pass finishes, so a watch-mode `auto` re-reviewing the same PR every cycle always reads its own pass's file, never an earlier pass's leftover.

**`--notify`** — desktop notification on each review state: started, finished, comments pushed, verdict set, or failed (default off; same behavior as `auto`).

After every `review run` or `review import`, branchdiff prints the active session URL/port/pid so you can jump back to the browser. Sessions stay alive — stop them with `branchdiff killall` or `branchdiff kill --port N`.

### Inline — start the session and review it in one command

`--review` on the root command runs one review pass as soon as the session is ready — same as `review run`, one command earlier. (To review without opening the diff in a browser, or to have the AI fix the comments afterwards, see [`branchdiff code review` / `code resolve`](#from-the-terminal-branchdiff-code-review-code-resolve).) It works whether the session is freshly started or you're reusing one already running for that ref, and needs `--tool <name>` or `--exec "<cmd>"` to say what to review with:

```bash
branchdiff main feature --review --tool claude
branchdiff https://github.com/owner/repo/pull/123 --review --exec "claude -p" --push
```

**Picking what to review with — exactly one of:**

- `--tool <name>` — shorthand for a known AI CLI: `claude`, `codex`, `opencode`, `gemini`, `cursor`, `llm`, `antigravity`. Same presets `auto` uses.
- `--exec "<cmd>"` — spell out any other AI CLI directly.

The AI is instructed to run `branchdiff agent ...` commands itself here in **both** classic and skill mode (see [Classic vs skill mode](#classic-vs-skill-mode-why-both-need-auto-approve) below), so whichever tool gets detected — via `--tool <name>` or sniffed from `--exec`'s own first word (env-prefixes skipped, same rule [usage-tracking detection](#tokencost-tracking-when-it-turns-on-and-with-exec-specifically) uses) — has its unattended/auto-approve flag appended automatically, with a line logging what was added and a reminder to set up a deny-list for that tool. An unrecognized `--exec` (a wrapper script, an unsupported CLI) is left exactly as written — branchdiff warns instead of guessing.

**`--skill`** drives the built-in branchdiff-review skill instead of the classic diff+JSON pipe — the AI runs `branchdiff agent ...` itself and posts as it goes, same mechanism `auto --skill` uses. Only the default skill drives the pass here — no `--skill-name` (that's `auto --skill`-only) — and `--stack` has no effect yet in this mode. `--additional-skill <name>` merges an installed `<name>-review` skill into the pass in both modes: into the skill prompt with `--skill`, into the composed context without it.

```bash
branchdiff main feature --review --skill --tool claude
branchdiff main feature --review --skill --tool claude --approve --push
```

**Every other `review run` flag works here too**, combined freely with `--tool`/`--exec`:

```bash
branchdiff main feature --review --tool claude --prompt "focus on the auth changes"
branchdiff main feature --review --tool claude --push --notify --approve
```

An `--exec` whose first word isn't a known tool needs its own auto-approve flag added by hand (see [Choosing the AI](#choosing-the-ai)), and the same [env-prefix](#using-your-own-account-a-wrapper-or-any-custom-tool) trick that isolates `auto` to one account/config dir works here — set it inline inside the `--exec` string:

```bash
branchdiff main feature --review \
  --exec "CLAUDE_CONFIG_DIR=~/.claude-account1 claude -p" \
  --prompt "don't check ai/**/plans"
# claude is detected from --exec's first word — --dangerously-skip-permissions is appended for you
```

`--prompt`, `--prompt-file`, `--additional-skill`, `--usage-tool`, `--push`, `--notify`, `--approve`/`--request-changes`, `--no-verdict`, `--stack`, `--allow-stale`, `--fresh`, `--files`, `--full-files`, `--timeout` all mean exactly what they mean on `review run` — see that section above for what each one does.

**Not available here** — root already uses these flags for something else, or they don't apply to a command that's starting its own session: `--mode`/`--worktree` keep their existing root meanings (diff mode / PR-checkout location, not `review run`'s worktree-isolation or session-targeting); `--url`/`--session`/`--port`/`-y` don't apply since the session is whatever this invocation just started or attached to.

Combined with `--detach`, the review runs in the backgrounded child — its output lands in that child's log file like the rest of a detached run's output, not the terminal you typed in.

### Reviewing without touching your working tree

`branchdiff <pr-url> --worktree` checks a GitHub or Bitbucket PR out into `.worktrees/pr-<n>` instead of switching your branch, so whatever you had open stays open. `branchdiff review run --worktree` does the same for the AI reviewer, and `--worktree-remove` cleans up afterwards (a worktree holding untracked or modified files is kept and reported, never force-deleted). Since a `<pr-url> --worktree` session stays running until you stop it, its worktree instead cleans up via `branchdiff kill --port N --worktree-remove` (or `killall --worktree-remove`) — same dirty-worktree guard. `branchdiff auto --worktree` also accepts `--worktree-remove` and forwards it to the `review run` it spawns for each PR.

**A force-pushed branch is reviewed at its new head** — a review checkout is always parked on the exact commit the pull request points at, so a branch rewritten with `git reset --hard` and a force-push is read as it stands now. A same-named local branch left behind on the old commit by an earlier checkout never stands in for it.

**A dirty review checkout is left exactly as it is** — a `.worktrees/pr-<n>` holding untracked or modified files is never re-pointed at a newer commit, for the same reason `--worktree-remove` never deletes one: the files in it are worth more than an automatic refresh. A resolve pass writes its fixes there, so a checkout that has been through `--resolve` stays dirty and stays on the commit it was reviewed at. Clear it when you want the next review to start from the PR's current head:

```bash
branchdiff prune-worktrees     # drops stale worktrees, plus any lingering pr-<n>
git worktree remove --force .worktrees/pr-<n>   # or remove one by hand
```

**A worktree whose directory vanished gets recreated automatically** — if the `.worktrees/pr-<n>` checkout disappears between review cycles (an ephemeral disk reset, a container restart, manual cleanup) while git still has it registered, the next `--worktree` review prunes that stale registration and recreates the checkout rather than failing on a missing directory.

**Seeing where a worktree session landed** — `branchdiff list` prints a `worktree:` line with the checkout path for any session started with `--worktree` (also in `--json` output), and the browser toolbar shows the same as a small badge next to the branch name — hover it for the full path.

**Seeing which PR a session is linked to** — once a branch-pair session is reconciled against a GitHub or Bitbucket PR, `branchdiff list` and every startup banner (`branchdiff <pr-url>`, reattaching to an already-running instance, `--detach`) show a `<platform> #<number>` tag next to `PORT`/`pid` — nothing is shown until the link is known (e.g. a plain `branchdiff main..feature` with no PR yet).

---

## AI workflows

### Workflow 1 — AI Review

```
You are reviewing a code diff using branchdiff.
1. Run `branchdiff agent diff` to read the full diff.
2. For each genuine issue, post a comment:
   branchdiff agent comment --file <path> --line <n> --body "[<tag>] <message>"
   Use [must-fix] for bugs/security, [suggestion] for improvements,
   [nit] for style, [question] for unclear behavior.
3. Be concrete: quote the problematic code or reference the exact line.
4. For multi-line issues add --end-line <n>.
5. After posting, run `branchdiff agent list --status open` to confirm.
Start: branchdiff agent diff
```

### Workflow 2 — AI Resolve

```
You are resolving open review comments using branchdiff.
1. Run `branchdiff agent list --status open --json` to get open threads.
2. For each thread:
   - [must-fix] or [suggestion]: apply the fix, then resolve.
   - [question]: answer with a reply instead.
   - Disagree: dismiss with a reason.
Start: branchdiff agent list --status open --json
```

### Workflow 3 — AI Tour

```
You are creating a guided code tour using branchdiff.
1. Start the tour: branchdiff agent tour-start --topic "<topic>" --body "<overview>" --json
2. Add 5–12 steps: branchdiff agent tour-step --tour <id> --file <path> --line <n> --body "<explanation>"
3. Finish: branchdiff agent tour-done --tour <id>
Start: branchdiff agent tour-start
```

### Workflow 4 — AI Summary

```
Summarize the current branchdiff review session.
1. Run `branchdiff agent list --json` to get all threads.
2. Output an informal status read (not approve/request-changes — that's `branchdiff review verdict`'s call), top must-fix items, recurring themes, thread counts.
Start: branchdiff agent list --json
```

### Workflow 5 — Security Audit

```
You are doing a SECURITY-FOCUSED review using branchdiff.
1. Run `branchdiff agent diff` to see every changed line.
2. Look ONLY for security issues: injection, auth, secrets, crypto, deserialization, path traversal, SSRF.
3. For each finding: post [must-fix] with CWE reference.
Start: branchdiff agent diff
```

### Workflow 6 — Test Coverage Gaps

```
You are finding TEST COVERAGE gaps using branchdiff.
1. Run `branchdiff agent diff` to see additions.
2. For every new function or error path, check test directories for coverage.
3. For each gap: post [suggestion] with suggested test code.
Start: branchdiff agent diff
```

### Workflow 7 — Breaking-Change Review

```
You are reviewing a BREAKING CHANGE using branchdiff.
1. Run `branchdiff agent diff`.
2. Classify every change as BREAKING or NON-BREAKING.
3. For each BREAKING item: post [must-fix] with migration steps.
Start: branchdiff agent diff
```

### Workflow 8 — Dependency Review

```
You are reviewing DEPENDENCY CHANGES using branchdiff.
1. Run `branchdiff agent diff` and focus on package.json and lock files.
2. Check: maintained? license? bundle size? CVEs?
3. For each finding: post [severity] with alternative.
Start: branchdiff agent diff
```

---

## Agent command reference

> **Full AI agent reference:** `branchdiff agent guide` outputs the complete CLI reference for AI agents — all commands grouped by workflow (comments, PR, sync, sessions, review pipeline). QA mode has its own, `branchdiff qa guide` (see [QA mode](#qa-mode)).


Every command below also takes `--session <id>` / `--port <n>`. With one session open you can leave them off; with several, add one or branchdiff will ask which you meant (see [One AI, one session](#one-ai-one-session)).

```bash
branchdiff agent refresh [--allow-stale]                      # pull latest PR comments; refuses if local branch is behind PR head
branchdiff agent diff                                         # read the full diff (large diffs append a change map — see "The change map")
branchdiff agent file <path> --ref <ref>                      # read a file's full content AT a ref, not the working tree
branchdiff agent list --json                                  # all threads
branchdiff agent list --status open --json                    # only open threads
branchdiff agent comment \
  --file src/app.ts --line 42 \
  --body "[must-fix] Missing null check"                     # post inline comment
branchdiff agent comment \
  --file src/app.ts --line 42 --end-line 48 \
  --body "[suggestion] Extract this into a helper"           # multi-line range
branchdiff agent general-comment \
  --body "[suggestion] Overall: auth module needs attention" # diff-wide comment
branchdiff agent resolve <thread-id> --summary "Fixed"       # mark resolved
branchdiff agent dismiss <thread-id> --reason "By design"    # mark won't fix
branchdiff agent reply <thread-id> --body "Can you clarify?" # reply to thread
branchdiff agent delete-thread <thread-id>                   # delete thread + comments
branchdiff agent clear-threads                                # delete all threads (prompts to confirm)
branchdiff agent clear-threads --yes                          # skip confirmation
branchdiff agent edit-comment <id> --body "updated text"     # edit a comment
branchdiff agent delete-comment <id>                          # delete a single comment
```

> The comment, thread, diff, file, and `review context`/`threads`/`run`/`import` commands write the local database directly — they need **no running server**, only an active session, and must run from the same repo directory as the session. Only `branchdiff pr`, `sync`, and `session` go through the HTTP server, so those are the ones that need branchdiff running.

> The delete and edit commands (`delete-thread`, `clear-threads`, `edit-comment`, `delete-comment`) write to the database directly — they only work from the same repo directory where branchdiff is running.

## Lean agents — `--lean`

Every turn of a spawned AI agent re-reads its start-up context: your global instructions, every installed skill and agent, hooks, MCP servers. Lean start-up gives the agent only what its job needs, so each turn costs fewer tokens — **without removing anything branchdiff relies on**.

- **QA agents** (`qa run`, `qa plan`, `qa resolve`) start lean by default. Opt out: `"qa": { "leanAgents": false }`.
- **Review agents** (`review run`, `code review`, `code resolve`, `auto` in classic, `--skill` and `--resolve` mode, and root `--review`) start lean only when asked: `--lean`, or `"review": { "leanAgents": true }` (for `review run` / `--review` / `code review` / `code resolve`) / `"auto": { "leanAgents": true }` (per repo, for `auto`). Without it, the command runs exactly as before. `--no-lean` turns it off for one run when config turns it on. `auto --lean` passes `--lean` on to the `review run` it spawns, so all three review paths get the same profile.

The flags added are printed once (`Lean agent context: …`). Anything your `--exec` already sets is left alone, and a shell pipeline is never changed. If the tool rejects a lean option (an older version), the pass re-runs once with the full start-up and prints `lean-fallback` — a lean start-up can cost a retry, never a result.

| Tool | What lean does | Start-up tokens per turn (measured) |
| --- | --- | --- |
| Claude Code | Only the built-in tools the job needs (subagents kept, with every installed agent except Claude's own general ones left out of the agent list), no saved session; hooks off except when fixing code; no MCP servers where none are needed; a turn cap for `qa run` | full personal setup ~40.6k → classic review ~15.0k, `qa plan` ~17.8k, `qa run` ~18.5k, review `--skill` ~23.3k, `qa resolve` / `--resolve` ~24.6k |
| opencode | Skill tool off, except for `--skill` | ~20.0k → ~9.9k |
| Codex CLI | `--ephemeral` (no saved session) | unmeasured (not installed here) — no token effect expected |
| Gemini CLI | `--extensions none` for `qa plan` and classic review | unmeasured (the installed 0.2.2 reports no usage) |
| Cursor, Antigravity | nothing — no documented option trims start-up without cutting a capability | — |
| llm | nothing to trim (runs no tools) | — |

Real passes on a small branch, haiku, same findings each way: classic `review run` 169,509 → 33,170 tokens; root `--review --skill` 464,603 → 419,513 (the skill body dominates); a lean `qa run` CLI case passed with `qa try` as before.

<details>
<summary>Technical breakdown</summary>

Each job has a declared set of capabilities it must keep, and each tool's profile is derived from it — never the other way round. Every job keeps the shell (so `branchdiff agent …`, `review …`, `qa try`, `qa agent …`, git and gh all work), file reading, the autonomy and usage-output flags, every prompt layer, and the child's environment (`PATH` with branchdiff's own bin directories, every `BRANCHDIFF_*` variable). On top of that: `qa run` keeps file writing, subagents and branchdiff's own browser MCP; `qa plan` keeps subagents; `qa resolve` and `auto --resolve` keep file editing, subagents, your hooks and your MCP servers; review `--skill` keeps the skill mechanism (default, `--skill-name` and `--additional-skill` skills), file editing, subagents and your MCP servers; classic review keeps only the shell and file reading. Sandbox flags are never used — they cut network, binaries or environment.

Claude Code: `--tools` lists exactly the built-in tools the job's capabilities map to (`Bash`, `Read`/`Glob`/`Grep`, `Write`, `Edit`, `Agent`, `Skill`, `ToolSearch` for MCP tools), plus `--no-session-persistence`. Where subagents are kept, a `--settings` permission deny-list names every agent found in your Claude config's `agents/`, the project's `.claude/agents/` and your installed plugins, leaving `general-purpose` and `Explore` — the agent list was the single biggest start-up item (~13.5k of a lean ~29k). The same `--settings` turns hooks off except for fixing jobs (a SessionStart hook's text can pull an agent off its task). `--strict-mcp-config` loads no MCP servers for `qa plan` and classic review; `qa run` gets branchdiff's own isolated MCP config instead. `qa run` adds `--max-turns` of 20 plus 20 per case in the group, so a lost agent stops early and its cases come back _blocked_. Your project's CLAUDE.md and your user settings always load (`--bare`, `--safe-mode`, `--setting-sources` and `--disable-slash-commands` are never used). opencode: `OPENCODE_CONFIG_CONTENT='{"permission":{"skill":"deny"}}'` in front of the command (skipped when you set that variable yourself); `--pure` was measured and saves nothing. Codex: only `--ephemeral`, because `--ignore-user-config` would also drop your model/provider settings and a read-only sandbox blocks the shell. Gemini: `--extensions none` only where no extension-provided MCP server or command could be needed. Measured on this machine's full personal setup (~18 plugins, 46 agents, 127 skills, several hooks) with a one-turn "reply OK" call.

</details>

---

## Choosing the model — `--model`

By default every AI agent branchdiff starts runs on its tool's own default model. `--model <name>` (or a `model` in config) adds that tool's model flag to the command it starts, so you can run Sonnet most places and Opus where a repo is riskier — per command, per repo, or per cron schedule. Nothing set means nothing changes: the command is byte-for-byte what it was.

```bash
branchdiff auto --tool claude --skill --model claude-opus-5-5   # this run: every agent on Opus
branchdiff review run --exec "claude -p" --model sonnet         # one review pass
branchdiff qa run ABC-123 --tool claude --model opus            # QA agents (plan, run, resolve, test take it too)
```

```json
// ~/.branchdiff/config.json — the default for every repo
{ "auto": { "model": "claude-sonnet-5-5" }, "review": { "model": "claude-sonnet-5-5" }, "qa": { "model": "claude-sonnet-5-5" } }
// <risky-repo>/.branchdiff.json — only this repo's passes use Opus
{ "auto": { "model": "claude-opus-5-5" } }
```

**Which one wins** (first match): a model already in your `--exec` text → `--model` → the repo's `.branchdiff.json` → the launch directory's → `~/.branchdiff/config.json` → the tool's own default. `auto` reads `auto.model` **per repo**, so one cron schedule gives each repo its own model. `qa` also reads `qa.<plan|run|resolve>.model`, which beats `qa.model` (`qa test` reads `qa.run.model`, like its tool).

**In a cron schedule, leave `--model` out** if repos should choose for themselves: a `--model` typed on `auto cron add` is part of every fire's command and beats every repo's own `model`. `auto cron add` prints a note when you combine them across several repos.

| Tool | Flag branchdiff adds | Status |
| --- | --- | --- |
| Claude Code | `--model <name>` | verified |
| opencode | `-m <name>` | verified |
| Codex CLI, Gemini CLI, Cursor | `--model <name>` | from each tool's documentation, unmeasured (not installed here) |
| llm | `-m <name>` | from its documentation, unmeasured |
| Antigravity, any other command | none — a warning names the tool and the run uses its own default; put the flag in `--exec` yourself | — |

**Where you see it.** The run's start lines show `model <name> (flag|config)`; `auto` prints `#412 model <name> (config)` before each PR's agent starts, so `auto --log` records it; each QA `agent-call` event in `log.jsonl` carries `model`. The Stats page's Sessions table shows a **Model** for each session — the model of its most recent pass, `—` when that pass ran on the tool's default.

**Subagent model — `--subagent-model`.** Agents that delegate (Claude Code's subagents, for one) pick a model per delegated task. `--subagent-model <name>` (or `subagentModel` in config) tells the agent which model to use for that work, without touching the model the agent itself runs on — `--model opus --subagent-model haiku` plans on Opus and fans out on Haiku. It takes the same commands as `--model` except `code context` (that pass collects context and never delegates, so it has no `--subagent-model`), the same config places (`auto.subagentModel` per repo, `review.subagentModel`, `qa.subagentModel`, `qa.<plan|run|resolve>.subagentModel`) and precedence as `--model`, minus the `--exec` step: no tool has a subagent flag, so the name travels as one line in the pass prompt. A runtime that cannot choose a model per delegated task uses it wherever it can, and one that never delegates ignores it. The run's start lines show `subagents on <name> (flag|config)`; `auto` prints it per PR beside the model line.

```bash
branchdiff review run --tool claude --skill --model opus --subagent-model haiku
branchdiff auto --tool claude --skill --subagent-model haiku   # config "auto": { "subagentModel": "…" } is read per repo
```

The tokens and cost branchdiff reports for a pass come from the agent process's own closing totals, so they include what its subagents spent.

<details>
<summary>Technical breakdown</summary>

One helper (`model-flag.ts`) decides and adds the flag; every spawn site calls it, so the commands cannot drift. The flag is added at the end of the command, after the usage and autonomy flags and before the lean start-up, so a lean fallback re-run (`lean-fallback`) keeps the model. The name may use letters, digits and `. _ : / @ [ ] -` (so `opus[1m]` and `anthropic/claude-sonnet-5-5` work) and is always single-quoted, because the command runs under `sh -c` where `[1m]` is a glob. An `--exec` that already names a model (`--model x`, `--model=x`, `-m x`, `-m=x`) is left alone with a note, and a compound command (`&&`, `||`, `;`, `|`) gets no flag and a warning, since an appended flag would land on its last segment.

`auto` applies the model per PR from that repo's merged options, never into the command resolved once at start-up (which is global-only), so two repos with two models in one run each get their own. It hands the already-modelled command to the `review run` it spawns in classic mode; that child never reads `review.model` itself while `auto` drives it, so parent and child cannot disagree. A model the tool rejects shows the tool's own message; it is not treated as a lean-option failure, so there is no pointless full-start-up re-run.

Unlike `exec` and `tool`, `model` may come from a repo's `.branchdiff.json`: it is a name, not a command, and per-repo `prompt`, `skill` and `resolve` already shape cost the same way. A model name that is not valid is reported once and ignored.

</details>


---

## QA mode

QA mode checks a change against its manual test cases in the running app, files what fails as findings for you to confirm, and hands the confirmed ones to an AI agent to fix. Everything is kept as plain files (`findings.md`, `run.json`, videos, transcripts) in a **QA root** — a ticket's `ai/<ticket>/qa/`, a `qa/` folder next to a cases file, or branchdiff's data folder for a free-form name.

**What it tests:** web apps (in a real Chromium browser), plus command-line and HTTP API cases (recorded as a transcript instead of a video). QA is built and tested on macOS and Linux first; Windows is untested, and the recorded shell doesn't run there yet.

**The loop:**

```bash
branchdiff qa plan ABC-123 --tool claude      # 1. write the test cases from the ticket's docs and the diff
branchdiff qa run ABC-123 --tool claude       # 2. run them — each failure becomes a suspected finding
branchdiff qa                                 # 3. confirm or dismiss each finding on the /qa page
branchdiff qa resolve ABC-123 --tool claude   # 4. an agent fixes the confirmed findings and commits
branchdiff qa run ABC-123 --tool claude       # 5. verify — unchanged cases replay at 0 AI tokens
```

Or steps 2–5 in one go, deciding up front which findings may be fixed without you: `branchdiff qa run ABC-123 --tool claude --auto-decide 4 --resolve` — see [Hands-off: from QA to fix in one command](#hands-off-from-qa-to-fix-in-one-command).

**Account:** steps 1, 2 and 4 start AI agents, so each counts as one QA run on your free branchdiff account, however many agents it starts; a round that only replays saved scripts counts nothing. See [Account and usage](#account-and-usage) for the free trial, limits and what to do when one is reached.

**Already have cases and saved scripts from an earlier round?** Start at step 2 — `qa run` re-enters the loop there, spends nothing on unchanged cases (every one replays its saved script), and only a failure moves things forward as a new _suspected_ finding. [`qa replay`](#replaying-a-round-qa-replay) makes the same 0-token re-run without filing findings.

`ABC-123` is the **target** every `qa` command takes: a ticket folder name under `ai/`, or any name you choose (`checkout-smoke`) — rounds for a free name are kept in branchdiff's data folder. Leave it out and branchdiff uses the ticket named in your branch, else the last target you used; `--file <cases.md>` points at a cases file directly. Rather test it yourself? [`qa record`](#recording-by-hand-qa-record) opens a browser (or, with `--platform cli`, a recorded shell) — every mark you make is a finding step 4 picks up, no AI involved. New words (round, finding, severity, label…) are defined in the [QA glossary](#qa-glossary).

**Step 3 is a person's call.** Confirming or dismissing happens on the `/qa` page, in any browser that can reach the machine (on a remote box, forward the port over SSH). An agent may confirm the lower severities within an [`--auto-decide`](#agent-decisions-qa-agent-and-auto-decide) level, but a `must-fix` finding — the default for a failing case — always waits for a person.

**Before you start:**

- **A test account only.** Credentials come only from a file (`--creds-file`) and are masked everywhere they could appear, but always use a dedicated test/sandbox account — never a real one. See [test credentials](#replaying-a-round-qa-replay) for the file format.
- **Scripts are code.** The replay scripts in `scripts/` are written by your AI agent and run with your permissions. Review them before any unattended or CI replay.
- **The app must be running** at its address — `--base-url`, or a `base_url:` line in the QA root's `guideline.md`.
- **Browser cases** need `playwright-core` in the project (`npm install -D playwright-core`) and a Chromium-family browser; `branchdiff doctor` shows what QA will use. Command-line and API cases need neither.

**Nothing asks.** No QA command stops for a yes/no — each choice below has a best-practice default that is printed when it applies, with a flag to change it — so an AI agent, a script or CI can run every command. Exit codes match `auto`: 0 clean, 1 nothing to do, 2 something failed or needs a person.

| Situation | What QA does (and says) | Change it with |
| --- | --- | --- |
| First recording or log inside the repo, or a creds file inside it | Adds the media, log and creds paths to `.gitignore` (append-only: only the patterns still missing) | `--no-gitignore`, or `"qa": { "gitignore": false }` |
| A QA root inside the repo with more than one planned round | Ignores every round before the latest planned one in a branchdiff block of `<QA root>/.gitignore`, kept current after each round: a few range lines (`/round-[1-9]/`, `/round-1[0-9]/`, …) however many rounds there are, and a commented `!/round-<n>/` for each older round that still has a finding to decide, naming it. That round holds every case's script, so commits carry only the newest rounds; older ones stay on disk. The run prints one line per round kept in git, with the finding it waits on. Your own lines in that file are untouched; rounds already committed get the `git rm -r --cached` fix | `--no-gitignore`, `"qa": { "gitignore": false }`, or delete the block (never re-added) |
| `qa resolve` with uncommitted changes | Proceeds; commits only files that were clean before, lists any of yours the agent touched | — |
| App not answering at its address | Browser cases are _blocked_ and no browser agent is started (no tokens spent) | `--base-url` |
| `qa plan` | Writes the merged cases file and lists what's new or changed | `--dry-run` previews only |
| `qa demos` output folder holds files branchdiff didn't write | Leaves them untouched, with a warning | `--force` replaces them |
| `qa record` with nobody at the keyboard | Stops with an error — recording needs a person | use `qa replay` |
| `qa agent decide` beyond its [`--auto-decide`](#agent-decisions-qa-agent-and-auto-decide) level | Refused with the reason (exit 2) | raise the level, or decide on the `/qa` page |

**Open the QA page from anywhere** — the same `/qa` page, served by one shared per-repo instance:

| Where | How |
| --- | --- |
| Terminal | `branchdiff qa` (`--no-open` just prints the URL). When no branchdiff page for this repo is running yet, it starts one and keeps serving it until Ctrl+C; otherwise it reuses the running one and returns at once |
| [`branchdiff view`](#interactive-terminal-picker-branchdiff-view) | The **QA** row (inside a repo) |
| [VS Code](#vs-code-extension) | The **QA** row in the activity bar or the status-bar menu, or `branchdiff: Open QA` from the Command Palette |
| Browser | The **QA** button in the top bar of the History, Branches, Search and file-tree pages; the QA page's book icon leads back to this section |

**For AI agents:** `branchdiff qa guide` prints the QA playbook an agent needs to run the loop unattended — every `qa` command, its JSON output and what each exit code means. It is separate from `branchdiff agent guide` (review and comments), so an agent only reads what its task needs. `branchdiff skill add` installs a short `branchdiff-qa` skill beside the review and resolve ones; it tells a chat agent to run `branchdiff skill show qa` and follow it (so a `branchdiff update` refreshes the steps with no `skill add` re-run) — everything it describes works without it.

**Lean agents.** The agents `qa run`, `qa plan` and `qa resolve` start lean by default — only what QA needs, so each turn costs far fewer tokens, with every capability QA relies on kept (subagents, the browser, your project instructions, and for `qa resolve` your hooks and MCP servers). To give them your full setup instead, set `"qa": { "leanAgents": false }` in `.branchdiff.json` or `~/.branchdiff/config.json`. What lean means per tool, and what it saved: [Lean agents](#lean-agents-lean).

### Which way should I run QA?

| I want… | Run this | What it costs | Read |
| --- | --- | --- | --- |
| Repeatable checks that get cheaper every round | `qa run ABC-123 --tool claude` | Tokens the first round, then 0 for every unchanged case | [Running a round](#running-a-round-qa-run) |
| An AI to just look at a few cases, no scripts | `- **Runner:** tester` on those cases, then `qa run` — or `qa test` to walk every case now | Tokens every round | [Cases an AI tester walks](#cases-an-ai-tester-walks-runner-tester) · [AI tester](#ai-tester-qa-test) |
| To test it myself, recorded — or walk it with my own AI chat | `qa record ABC-123` · `qa test ABC-123 --attach` | 0 tokens · your chat's own tokens | [Recording by hand](#recording-by-hand-qa-record) · [AI tester](#ai-tester-qa-test) |
| Everything, then fix what is safe to fix without me | `qa run ABC-123 --tool claude --auto-decide 4 --resolve` | Tokens for the round, the fixes and the re-checks | [Hands-off](#hands-off-from-qa-to-fix-in-one-command) |

Every way lands in the same place: rounds, findings and evidence on the `/qa` page (`branchdiff qa`), and `qa findings ABC-123` for the same list in a terminal.

### QA glossary

| Word | Meaning |
| --- | --- |
| **Target** | The `[target]` every `qa` command takes: a ticket folder name under `ai/`, or any free-form name. Picks the QA root. |
| **QA root** | The folder a target's rounds live in, with its `guideline.md` (app address, tester rules), `instructions.md`, `learnings.md` and `log.jsonl`. |
| **Round** | One run, replay or recording: a `round-<n>/` folder with `run.json`, `findings.md` and the evidence. |
| **Case** | One manual test case in the cases file (`A01`, …), with steps, expected result, priority, `Platform:` and optional `Demo: yes`. |
| **Finding** | One thing wrong, found on a case (`F3`); kept in the round's `findings.md`. |
| **Severity** vs **label** | Severity is _how bad_ (`must-fix`, `suggestion`, `nit`, `question`, `comment`); a label is _what kind_ (`bug`, `ui`, `copy`, …). `--auto-decide` levels look only at severity. |
| **Status** | _suspected_ (the AI thinks so — waits for you) → _open_ (you confirmed or marked it — `qa resolve` takes it) → _resolved_ (fixed, with the commit) or _dismissed_ (not a problem). A re-check that still fails puts a resolved finding back to _open_. |
| **Decided by** | Who set the status: _by you_, or _by agent L3_ for an agent working within level 3. Your decision always wins. |
| **Platform** vs **runner** | `Platform:` is _what kind of app_ a case tests (`web`, `api`, `cli`); `Runner:` is _who_ runs it: `ai` (the default — an agent writes a script once, replays cost nothing), `tester` (an AI tester walks it every round, no script) or `human`. |
| **AI tester** · `Runner: tester` | An AI agent that walks a case the way a person would, with branchdiff recording it — no script is written, so it walks again (and costs tokens) every round. |
| **AI checked** (`ai-checked` in `--json` and `qa findings`) | An AI tester walked the case and saw nothing wrong. It is not a pass: it waits under "Test it yourself" on the QA page until you watch it and mark it **Works** (or **Broken**). |
| **Reproduce walk** | A second, fresh AI tester walk that must see a tester's note again before an agent may confirm it under `--auto-decide`. |
| **Re-check** | Running a fixed finding's case again after `qa resolve` (`--recheck`, or `qa run --resolve`): _verified_, _not verified_ (AI tester only), _reopened_ (still fails) or _not re-checked_. |
| **Evidence** | What proves a verdict: a video (with trace and event log) for web cases, a transcript of commands or requests for CLI and API cases. |
| **Tester rule** · **learnings** | A rule in `guideline.md` that every case explored from then on must follow (`rule: …` when marking; saved scripts keep running as they are); `learnings.md` is rebuilt from your decisions only, never an agent's. |
| `--auto-decide` vs `--approve` | Opposite directions: a higher `--auto-decide` level lets an agent confirm _more_ findings; a higher `--approve` / `--request-changes` level blocks on _more_ review threads. [Side by side](#agent-decisions-qa-agent-and-auto-decide). |
| `qa resolve` vs `agent resolve` | `qa resolve` fixes QA findings with an agent; `agent resolve` marks a review comment thread resolved. |
| `qa` vs `review` | `branchdiff qa` is the QA review page for findings; `branchdiff review` is AI code review of a diff. |
| `--yes` | QA commands have none — they never ask. Elsewhere: `auto --yes` skips the discovery/fresh confirmations, `update -y` skips the update confirmation, `agent clear-threads --yes` skips its confirmation, and `-y` on other `review` / `agent` commands means "use the last-active session when several are running". |

### Platforms and runners — `--platform`

Every case runs on one platform: **`web`** (a browser — video evidence), **`api`** (HTTP requests) or **`cli`** (shell commands) — the last two recorded as a transcript. A case names it with a `- **Platform:** web|api|cli` line (`qa plan` writes one on every case); a case without one takes the first listed platform.

- `--platform <list>` on `qa plan`, `run`, `replay`, `record` and `demos` limits a command to some platforms, comma-separated: `--platform api,cli` runs just the command-line and API cases, with no browser or `playwright-core` needed. Default: all of them — or a `platform: api,cli` line in the QA root's `guideline.md`, then `"qa": { "platform": "api,cli" }` in `.branchdiff.json` (the flag wins).
- Cases for other platforms are **skipped** — counted and listed as skipped, never failed or blocked, and a skip never changes the exit code.
- Aliases are read, never written: `browser` → `web`, `terminal` / `shell` → `cli`, `http` / `rest` → `api`. Older files' `Runner: browser|terminal|api` lines still work and mean that platform with an AI runner.
- An unknown value stops with the list of known platforms. `branchdiff doctor` checks each platform on its own `qa web` / `qa api` / `qa cli` row. Its `qa video` row checks for the ffmpeg that [`qa video`](#one-shareable-video-qa-video) needs. Its `qa mcp` row names the browser tools an AI agent drives a browser with and where each comes from (your project's copy, or fetched on first use); nothing is downloaded or started to show it.

### Deciding and marking on the QA page

Each case shows its recording, what the app did, and its findings:

- **Confirm** a finding that is a real problem (it goes to the fixer), **Dismiss** one that isn't. Add a note either way. Press the same button again to re-open it.
- **Works / Broken** on a case the AI couldn't run, **Agree / Disagree** on a pass, with a comment.
- **Mark on video** (or `P`): pause, click a point or drag a box, then choose _Something's wrong_ (a new finding, with the time range, what the app did then and the likely code lines), _Always check_ (a tester rule every future run checks) or _New test_ (a draft case in the cases file). **Mark moment** (`M`) marks the whole frame.
- **Labels** say what kind of problem it is — `bug`, `ui`, `ux`, `a11y`, `performance`, `copy`, `data`, `security` — separate from severity (how bad). Add your own with a `labels: [payments, auth]` line in the QA root's `guideline.md`. The queue filters by label.
- Every decision shows **who made it**: _by you_, or _by agent L3_ (dashed outline) for an agent working within its level. Your decision always replaces an agent's.
- **Next that needs you** (`N`) jumps to the next undecided case.
- **Jump to the code**: each _Likely code_ location opens the diff view for the round's branch, scrolled to that line and outlined — the repo's diff session for that comparison starts if it isn't running. A file the branch didn't change opens in the file browser at that line, labelled _Not changed in the QA round's diff_. _Fixed by_ opens the fixing commit. The copy buttons beside them copy the plain text.
- **Branch badge**: the Branches page and the diff view's sidebar header show **QA 2** next to a branch whose latest QA round has two confirmed findings still waiting for a fix. Fixed, dismissed and not-yet-confirmed findings don't count; no open findings means no badge.

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| `n` | Next case that needs you | `p` | Mark on the video |
| `j` / `k` | Next / previous case | `m` | Mark this moment |
| `c` / `d` | Confirm / dismiss the first open finding | `Space` | Play / pause |
| `a` / `x` | Works (agree) / broken (disagree) | `←` / `→` | Back / forward one second |
| `/` | Filter cases | `[` / `]` | Slower / faster |
| `?` | Show shortcuts | `Esc` | Cancel the mark |

Shortcuts are off while you type in a note. A save that fails shows an error and keeps what you typed; leaving a case or closing the tab with an unsaved mark asks first.

<details>
<summary>Technical breakdown</summary>

Every write — from the page, `qa agent`, or a run filing findings — is one read-modify-write of the round's files under a per-root lock file (`.qa.lock`, taken over after 30 s if its owner crashed) and lands by write-then-rename, so two writers never lose each other's edits and a reader never sees a half-written file. The decision is recorded on the finding's `- human:` line as `by: human` or `by: agent L<n>`; labels are a `- labels:` line. A finding's `###` heading keeps the status it was filed with (`suspected`, or `open` for a person's mark); its current status comes from the `- human:` and `- resolved-by:` lines — which is what `qa findings`, the page and `qa resolve` read. Each decision, case comment, mark and label change also appends one line to the root's `log.jsonl` (ISO timestamps; no note text, prompts or credentials), which later runs learn from. The log moves to `log.1.jsonl` once it reaches 10 MB. The page's write routes answer only this server's own page (Host and Origin checked, JSON bodies only).

Code links are resolved by `POST /api/qa/link` with a JSON body `{ root, round, finding, to: "code"|"fix", hint }` — a POST behind the same Host/Origin and JSON-only checks as the QA write routes, because it can start a server. It compares the round's `run.json` `branch` against the repo's default branch (`origin/HEAD`, else `main`/`master`/`develop`) the way the diff view does (`git diff <base>..<branch>`). When the file changed there, it finds the diff session registered for that pair, or starts one exactly as `branchdiff <base> <branch> --detach --no-open` would, and returns `/diff?…&file=<path>&line=<n>` on that session's port — never on the QA page's own common instance, which has no comparison. Otherwise (no branch recorded, no default branch, the round ran on the base branch, the branch is gone, or the file is unchanged) it returns `/tree?path=…&ref=<round commit>&line=<n>&note=not-in-diff`, falling back to the branch and then the working tree; a file missing everywhere, or a `resolved-by` commit this clone lacks, is a readable error instead of a link. Only locations parsed from the finding's own `- code:` line can be opened (repo-relative paths; absolute, `..` and URLs are dropped). When starting the diff session takes longer than a browser allows a click to open a tab, the page offers the link from a notification instead.

The branch badge comes from one `GET /api/qa/branch-counts` call per page (`{ counts: { <branch>: <n> } }`), never one per branch or file. A round belongs to the branch its `run.json` recorded when it ran; each QA root counts once per branch, from its newest round on that branch, and counts from different roots on the same branch add up. Rounds that recorded no branch (older rounds) are skipped, so they never show a badge. Parsed `run.json` and `findings.md` files are cached by modification time, so a refresh re-reads only rounds that changed. The badge matches local branch names only, refetches when the tab regains focus, and shows in the diff sidebar for the compared branch (`b2`) or, on the working-tree view, the checked-out branch.

</details>

### Agent decisions — `qa agent` and `--auto-decide`

An AI agent can do the same headlessly:

```bash
branchdiff qa agent findings ABC-123 --json                        # what's waiting, with labels and who decided
branchdiff qa agent decide 2 F3 --verdict confirm --auto-decide 3  # confirm within level 3
branchdiff qa agent mark latest A01 --kind fix --at 1200-3400 --text "total is wrong" --label ui
branchdiff qa agent step "Open Subscription and choose 3 months"   # inside a tester run: a subtitle + spoken line
```

`--auto-decide [level]` sets how much the agent may decide on its own. **Higher = more autonomy — the opposite of `--approve [level]`, where higher = stricter:**

| Level | `--auto-decide` — the agent may confirm | `--approve` / `--request-changes` — blocks on open |
| --- | --- | --- |
| absent / 1 | nothing | `must-fix` |
| 2 | `comment` | + `suggestion` |
| 3 | + `question` | + `nit` |
| 4 | + `nit` | + `question` |
| 5 | + `suggestion` | any open thread |

- `must-fix` always needs a person, at every level.
- The agent only ever **confirms** — it never dismisses. It never decides a finding a person marked or already decided, and a refused decision exits non-zero with the reason; nothing is written.
- Labels never change what a level allows — only severity does.
- An agent's own mark is filed as _suspected_ and waits for a person, like any AI finding.

**Findings from an AI tester.** A [tester case](#cases-an-ai-tester-walks-runner-tester)'s notes come from one agent's walk, so an agent may not confirm them on that word alone. With `qa run --auto-decide <level>`, a failing tester case whose notes include one the level reaches is walked once more by a fresh agent, told only which notes to look for. A note it sees again is confirmed (decided by `agent L<level>`, ready for `qa resolve`); one it doesn't stays suspected, and the round says `not reproduced — waits for you`. When no note is in reach (only `must-fix`, or no `--auto-decide`), no second walk starts. The second walk's recording sits beside the first (`A01.repro.webm`, or `transcripts/A01.repro.txt`) and never replaces it.

<details>
<summary>Technical breakdown</summary>

`<round>` is a round number or `latest` of the resolved QA root (`--file`, else the ticket named in the branch, else the last root used), or the path of a round folder (`<root>/round-<n>`, as printed by `qa agent findings --json`). `--verdict works|broken|agree|disagree` gives case feedback on a case key instead of a finding and needs level 2 or higher. `--label` (repeatable or comma-separated) replaces the finding's labels; an unknown label is rejected with the allowed list. `--kind test` needs `--steps` and `--expected`. The JSON shapes are in `branchdiff qa guide`.

</details>

### Project defaults — `qa config`

Flags you pass on every call can live in the `qa` section of `.branchdiff.json` (this repo) or `~/.branchdiff/config.json` (every repo). A flag you type always wins; the repo file wins over the global one.

| Key | Same as | Note |
| --- | --- | --- |
| `baseUrl` | `--base-url` | A `base_url:` line in the QA root's `guideline.md` or the cases file wins over it |
| `casesFile` | `--file` | Used last, when no `--file`, earlier round or default cases file exists; `{ticket}` stands for the target; must be inside the repo |
| `role` | `--role` | |
| `credsFile` | `--creds-file` | `~/.branchdiff/config.json` only — a committed path could point at someone else's file |
| `provides` | `--provides` | Capabilities the app has, for cases with a [`Requires:`](#running-part-of-a-file) line |
| `privilegedRoles` | — | Role names that earn the warning below (default `root*`, `admin*`, `super*`, `owner*`) |
| `run.caseConcurrency` · `run.maxCaseSeconds` | the `qa run` flags of the same name | |
| `run.groupBy` | — | `"section"` packs explore agents by `##` section rather than by `Module/Section` |
| `run.autoDecide` | `qa run --auto-decide` | A level 1–5 for every round of this repo; the flag wins |
| `sandbox` | `--no-sandbox` | Run rounds on a copy of the database: [QA on a copy of your database](#qa-on-a-copy-of-your-database-qa-sandbox). `false` in `~/.branchdiff/config.json` turns every repo's block off |

`branchdiff qa config` lists every value that applies and the file each comes from (`--json` for scripts); `branchdiff config` and the Stats page's Configs panel show the same keys. The credentials file is shown as a path only.

**A privileged role can hide bugs.** With no `--role` and no `role` setting, QA uses the first role in the credentials file. When that role looks like an administrator, QA prints a one-line warning and still runs as that role — choose another with `--role` or `"qa": { "role": "student" }`.

<details>
<summary>Technical breakdown</summary>

A flag counts as typed even when it equals its default, so `--max-case-seconds 300` beats a configured `600`. `--base-url` takes the flag, then the guideline or cases file, then `qa.baseUrl`. A `casesFile` that still holds `{ticket}` with no ticket to fill in, or that points outside the repo, is ignored. Invalid values (a `groupBy` other than `module`/`section`, a non-integer `maxCaseSeconds`, an empty role) are dropped with a warning naming the key.

</details>

### QA on a copy of your database — `qa sandbox`

A QA round writes data: it signs up users, submits forms, runs scripts. Run against your own database, that data lands in your real one. With a `qa.sandbox` block in `.branchdiff.json`, every QA command tests a **per-ticket copy** of the database through its **own copy of your app**, on a free port, while your own server keeps running untouched. branchdiff only ever *reads* your database: it copies it, tests the copy, and then tells you how to keep or delete it. Nothing is ever applied to the original.

```json
{ "qa": { "sandbox": {
  "db": "postgres",
  "source": "my_app_dev",
  "env": { "DB_NAME": "{copy}" },
  "migrate": "npm run db:migrate",
  "apps": [ { "name": "web", "run": "npm run dev -- --port {port:web}" } ],
  "baseUrl": "http://localhost:{port:web}"
} } }
```

Not sure what to write? `branchdiff qa sandbox detect` reads your `.env` files, `docker-compose`, Prisma / Rails / Django / Knex settings and `package.json` scripts, and prints a draft with a note for every guess (and what is left to fill in). It writes nothing and never copies a password. An AI agent should run it, show you the block and its check, and write the block only after you agree.

| Key | Meaning |
| --- | --- |
| `db` | `postgres`, `sqlite`, `mongo`, or `custom` (your own `clone` and `drop` commands, as lists such as `["./scripts/clone-db.sh", "{copy}"]`) |
| `source` | The database to copy: a name (Postgres reads `PGHOST` / `PGUSER` / `~/.pgpass`), a `postgres://` or `mongodb://` URL (a MongoDB URL must name the database: `mongodb://localhost:27017/mydb`), or a SQLite file. It must be on this machine unless `"remote": "allow"` |
| `copy` | Name of the copy (default `{ticket}_qa`); it is never the source. A SQLite copy is a file in branchdiff's data folder, never inside your repo |
| `env` | What the app, `migrate` and every script of a round read to find the database. **For SQLite `{copy}` is the file path** |
| `migrate` | Optional shell line that brings the copy up to this branch's schema; it runs on the copy only |
| `apps` · `baseUrl` | The app(s) branchdiff starts on free ports, and the address a round tests. Leave both out for a project tested through its CLI or API only |
| `verifyUrl` | A path (or URL) through `baseUrl` that reads the database, so a request to it proves the copy is in use (default `baseUrl`) |
| `startSeconds` · `maxSizeMb` | How long to wait for the app (default 120) · largest source to copy (default 1536; `check` prints the copy's rough time and checks free disk before anything starts) |
| `excludeData` | Postgres tables or MongoDB collections copied **without their rows** (`["audit_log", "events_*"]`; Postgres keeps the table's structure, MongoDB leaves the collection out) — for log or audit tables that dwarf the rest |
| `includeData` | The reverse of `excludeData`: only the named Postgres tables or MongoDB collections keep their rows (`["users", "orders", "event*"]`), every other one is copied empty — the smallest copy, best when a round touches a few tables. Names match bare or `schema.table`, with `*` wildcards. Set `includeData` or `excludeData`, never both |
| `cleanupDays` | Copies of this repo nobody used for this many days are dropped the next time a copy is made (same ownership check as `drop`; a copy whose apps still run is never touched) |

Placeholders: `{ticket}`, `{copy}`, `{source}`, `{port:<app>}`. `{source}` is your real database, so it is accepted only in a `custom` engine's `clone` / `drop` — never in `migrate`, an app's `run` or `env`, `baseUrl` or `verifyUrl`. Give each app its port (`--port {port:web}` or `"PORT": "{port:web}"`) so it can never take the port your own server uses.

**How to use it**

```bash
branchdiff qa sandbox check ABC-123    # what a round would do, and everything that would stop it — writes nothing
branchdiff qa sandbox up ABC-123       # make the copy, migrate it, start the apps, prove they use it
branchdiff qa run ABC-123 --tool claude   # rounds use the sandbox by default (replay, test, demos and re-checks too)
branchdiff qa sandbox status           # the copies, and how to keep or delete each
branchdiff qa sandbox down ABC-123     # stop the apps up started
branchdiff qa sandbox drop ABC-123     # delete the copy (only one this repo made)
```

`qa run`, `qa replay`, `qa test`, `qa demos` and `qa resolve --recheck` start the sandbox themselves and stop it when they end; `qa try` and `qa record` use a sandbox that is already up and never start one. Two rounds on one ticket share it, and the first to end never stops the other's. The copy is reused between rounds with the work already in it; `qa sandbox up --fresh-copy` starts over from the current database, and is refused while that ticket's apps are running (run `qa sandbox down` first). `--no-sandbox` skips it for one command, and `"qa": { "sandbox": false }` in `~/.branchdiff/config.json` turns every repo's block off on this machine. Passing a `--base-url` that is not the sandbox's is refused.

A round that ends clean prints two things, and never runs them: the commands that would make the tested copy your real database (first run your own `migrate` on it, then swap the copy into place, keeping the old one), and the command that deletes the copy. `qa sandbox status` and `qa prune` (copies unused for 14 days) list them again. With `cleanupDays`, that list takes care of itself: old copies are dropped when the next one is made, and the line says which.

**What a round is told.** Hooks, scripts, `qa agent exec` and spawned agents get the copy's settings in their environment (`PGDATABASE` for Postgres, plus your `env`), and every agent is told the database is a disposable copy. The browser a round drives may reach only the sandbox's own ports: a page that calls your own server (a proxy, a hard-coded `localhost:3000`, `localhost.` or an IPv6 form of the same address) is stopped, and the case ends **blocked**, not failed. Pages cannot use service workers while the guard is on, since those would reach your server unseen. If you stop a round with Ctrl-C or `kill`, the apps it started are stopped too. `run.json` records the copy and the proof level.

**Proof levels.** "The app was told to use the copy" proves nothing, so `up` watches what happens: a request through the testing address must make the copy work, the app must not hold a connection to your real database, and it must not call your own server. Anything less is refused and everything started is stopped. What could not be proved is printed:

| Level | Meaning |
| --- | --- |
| `verified` | The copy worked after a request, and the connection to it belongs to the sandbox's own app (Postgres over TCP, SQLite with `lsof`) |
| `verified (copy only)` | The copy worked, but which process holds the connection could not be told (a Unix socket — set `PGHOST=localhost` in `env` — a pooler, no `ss` / `lsof` / `netstat`; MongoDB is always here) |
| `env-checked` | Only the settings branchdiff passes were checked (`custom`, MongoDB without `top`, SQLite without `lsof`) |

**What it cannot make safe** — `check` reports each as a warning or an error before anything starts:

| Risk | What `check` / `up` does |
| --- | --- |
| A fixed port, or a proxy to your own server, in `vite.config`, `next.config`, `package.json` `proxy` or a `.env` URL | Warns by file; `up` refuses when the sandbox app calls your server |
| `env` that names your real database where `{copy}` belongs | Fails |
| Other services your `.env` points at (cache, queue, search, mail, storage) | Warns by variable name; only the database is copied |
| Build-time API URLs baked into a front-end bundle | Caught by the browser guard and the proof, not by `check` |
| A connection pooler (PgBouncer) that does not list the copy | The app cannot start or the level drops; `check` says which |
| `qa test --attach` and explore agents' own browsers | Not guarded (they are not branchdiff's browsers); explore agents drive pages through `qa try`, which is |
| Recordings of the copy | A copy holds real personal data: videos and screenshots can show it |

**Trust.** A repo's block runs the commands it names (`migrate`, `apps[].run`, `clone`, `drop`), like `setup:` and `reset:` lines do, and QA already runs the repo's code. `check` prints every command first. Review a block you did not write, and use the global `"sandbox": false` on a machine that should never run one.

<details>
<summary>Technical breakdown</summary>

- **Ownership.** A copy carries a mark inside it (Postgres `COMMENT ON DATABASE`, a `_branchdiff_sandbox` document in MongoDB or table in SQLite) holding the repo fingerprint. Reuse and drop require a matching mark, checked inside each engine, so a database that merely has the copy's name is never touched, and deleting branchdiff's data folder never makes a copy look foreign. `<data folder>/qa/sandbox.json` only lists copies for `status` and `prune`.
- **Cloning.** Postgres: `CREATE DATABASE`, then `pg_dump -Fc | pg_restore --no-owner` (the dump runs at low priority; a URL's password goes to the tools in `PGPASSWORD`, never on a command line; `excludeData` and `includeData` patterns are matched against the source's real tables, so each table not kept is passed quoted to `--exclude-table-data` and its structure is restored empty), then the mark; the administrative steps go through the `postgres` maintenance database so the source never gets a write connection. A restore that only ignored owner or extension errors is accepted and says so. MongoDB: the copy's database must be confirmed absent first (one that exists, or whose existence cannot be told, stops the clone and names the "copy" setting to change), then `mongodump --archive | mongorestore --nsFrom/--nsTo`, each collection `excludeData` matches (wildcards included) passed as `--excludeCollection`; the source URL must name its database. SQLite: the online backup, built beside its final name and renamed last. Any failed step removes what the call created. The two halves of a pipe are separate processes joined by branchdiff, and names reach SQL only as `psql` variables and `mongosh` only as string literals — never through a shell.
- **Apps.** Ports come from the operating system. Each app is its own process group logging to `<QA root>/.run/sandbox-<app>.log`, ready at the first answer below 500 (a dev server whose API is still starting answers 502). A port taken in the meantime is retried once. Only processes recorded in `.run/sandbox.json` are ever signalled, and only while their start time still matches, so a recycled process id is never touched.
- **Who uses it.** `.run/sandbox.json` lists the commands using the sandbox. Apps a round started stop when the last of them ends; apps `up` started stop only with `down`. A round stopped by SIGINT or SIGTERM stops its apps first; one that was killed outright (SIGKILL) leaves apps behind, and the next `qa` command on that root stops them. `cleanupDays` drops a repo's other copies of the same engine whose last use is older than that, each through `drop`'s ownership check; a copy with running apps, with no recorded QA root or with no readable last-use date is kept, and the copy being made is never a candidate. A dev server's worker that outlives its wrapper is stopped with the app's process group.
- **Proof.** Postgres: the copy's transaction counters must rise after the request, or a session on the copy must have done anything since the server's clock was read just before it (the counters lag a few seconds; the session signal does not), then the app's process tree is matched against `ss`, `lsof` or `netstat` and the client ports of the copy's and the source's connections. MongoDB: the `top` counters of the copy's collections. SQLite: the files the app holds open. A connection from the app to a local port owned by a process outside the sandbox, that answers HTTP, is "calling your own server"; a local cache or queue only warns.
- **Browser guard.** Every browser context branchdiff creates under a sandbox (`qa record` included) routes requests and refuses local ports other than the sandbox's. A trailing-dot host (`localhost.`) and an IPv4-mapped IPv6 loopback (`[::ffff:127.0.0.1]`) count as local; service workers are blocked because their own requests bypass the routing. `qa record` ends with a warning naming how many requests were refused and the first one. WebSocket upgrades are not covered by the routing; the proof checks them.

</details>

### Writing cases — `qa plan`

```bash
branchdiff qa plan ABC-123 --tool claude
```

`qa plan` writes the ticket's manual test cases — or updates them after the code changed — with a headless AI agent (the same `--tool` / `--exec` presets as [`qa run`](#running-a-round-qa-run)). The agent follows the `/test-manual` method: cases in sections, coverage of happy paths, validation, errors, roles and loading/empty states, a priority each, about 30–60 cases in all, a `Where to Find It:` line (the login role and menu path with the exact on-screen labels, or the endpoint or command) so a newcomer can reach the screen, and a `Platform:` line on every case (`web`, `api` or `cli`) so `qa run` knows how to test it. The one or two golden paths per section that tell the feature's story end to end get `Demo: yes` — never a refusal, an API case or a terminal case.

**Your unchanged cases stay exactly as they are.** The agent returns only the cases it adds or rewrites; branchdiff merges them into the file, so every other case keeps its text — and keeps replaying at 0 tokens in the next `qa run`. Nothing asks: the file is written and the new and changed cases are listed. Then run `qa run`. A `Reset:` line runs as a shell command before the case, so only a person writes one: a case keeps the `Reset:` you added, and one an agent returns is left out and reported (`resetDropped` with `--json`).

| Flag | What it does |
| --- | --- |
| `--base <ref>` · `--head <ref>` | What the change is compared with: `--base` is a branch, tag or commit to measure from (default: your repo's default branch), `--head` where it ends (default: `HEAD` plus uncommitted changes) |
| `--platform <list>` | Only write cases for these platforms (default: all — the agent picks what fits each requirement) |
| `--dry-run` | Run the agent and print the new and changed cases, but write nothing |
| `--print-prompt` | Show exactly what the agent would be told, and stop |
| `--tool` · `--exec` · `--usage-tool` · `--max-case-seconds` | Which AI CLI writes the cases, and how long it may take (default 300 s) |
| `--prompt` · `--prompt-file` · `--skill-name` · `--no-learnings` | Tell the agent more — same layers as `qa run` (config key `"qa": { "plan": { … } }`) |
| `--file` · `--json` | Which cases file (default below), machine-readable output |

- **Where it reads from:** the ticket's newest `spec-v<N>.md` and `original-requirement.md` in `ai/<ticket>/requirements/`, its plans in `ai/<ticket>/plans/`, and the commits and changed files of the comparison (uncommitted changes included). For a project without `ai/` folders, pass the requirements with `--prompt-file`. Plans are optional: tell the agent `--prompt "don't use ai/**/plans"` and they — and any other path the sentence names — are left out of what it reads.
- **What it compares:** every run prints the comparison it used first, e.g. `Comparing main → HEAD + working tree`. With no `--base` that is your repo's default branch, and the line says so. QA is often done against something earlier — the previous release, or the commit you last tested: `qa plan ABC-123 --base release/1.2` plans for what changed since it, and `--base main --head feature/x` plans for another branch's committed work without checking it out. The agent writes cases for what the change adds or alters, not for behavior it leaves untouched. A ref that doesn't exist stops the command before any agent starts.
- **Where it writes:** `--file`, else the cases file the last round used, else `ai/<ticket>/tests/<ticket>-manual-test-cases.md`, else `cases.md` in the QA root.
- Exit code: 0 planned (also when nothing needed to change), 2 an agent failed or returned no cases.

<details>
<summary>Technical breakdown</summary>

Code trims the agent's input before it starts: `spec-v<N>.md` (the highest N, else `spec.md`) and `original-requirement.md` from `requirements/`, every `plans/*.md` except grill reviews (unless a prompt sentence excludes them — the same detection `review` uses for "don't check …", read from `--prompt`, `--prompt-file` and config `qa.plan`, and applied to the changed-file list too), the merge base of `--base` (default: `origin/HEAD`, else `main`, else `master`) and `--head` (default `HEAD`), `git log` subjects since it, `git diff --name-status` and one `--shortstat` line from it to the head (the working tree when no `--head` is given; committed content only when one is), and the existing cases as ID, title, platform and hash only — no case bodies (an agent that rewrites a case reads it from the file itself). Requirement text over 48 KB is split at `##`/`###` headings into parts, one agent per part, and the answers are merged by code. The agent ends with the cases between a `BEGIN CASES` and an `END CASES` line. Merging: a returned case identical to the existing one changes nothing; a known ID replaces that case in place; a new ID goes to the end of the section with the same heading (else the same `SECTION <letter>`, else a new section at the end of the file), and an ID already taken gets the next free number of its letter. A case without a `Platform:` line gets the first listed platform, aliases are written as the canonical id, and a case for a platform outside `--platform` is skipped and listed. Each agent call is an `agent-call` line in the QA root's `log.jsonl` (`command: "plan"`), counted in the latest round's usage when there is one.

</details>

### Running a round — `qa run`

```bash
branchdiff qa run ABC-123 --tool claude
```

Not sure this is the command you want? See [Which way should I run QA?](#which-way-should-i-run-qa).

A round writes data. If your app uses a database, run it on a copy: see [QA on a copy of your database](#qa-on-a-copy-of-your-database-qa-sandbox).

`qa run` is the one command for a QA round. Cases that haven't changed since the last round replay their saved script — **0 AI tokens**. New and changed cases go to a headless AI agent (the same `--tool` / `--exec` presets as [`qa resolve`](#fixing-findings-with-an-agent-qa-resolve) and `auto`), which walks each case and writes a replay script; branchdiff then replays that script to record the video or transcript and decide pass or fail. Every failing case becomes a _suspected_ finding for you to confirm or dismiss on the QA page (`branchdiff qa`). Run it again with nothing changed and it spends nothing.

| Flag | What it does |
| --- | --- |
| `--tool <name>` · `--exec "<cmd>"` · `--usage-tool <tool>` | Which AI CLI explores — only needed when something is new or changed |
| `--case-concurrency <n>` | Explore agents at once (default 1, at most 4 — each agent with its browser is heavy; a round where any case has a `Reset:` runs them one at a time and says so) |
| `--max-case-seconds <n>` | Time for one case (default 300 s); each more case the same agent explores adds half (1 case 300 s, 3 cases 600 s, 5 cases 900 s), plus each case's `Timeout:`. Cases in one group share the agent's start-up and sign-in, so each extra case needs far less. Past it the agent is stopped and its cases are _blocked_, their scripts kept as drafts |
| `--auto-decide [level]` | Let branchdiff confirm the findings within a level — same table as [`qa agent`](#agent-decisions-qa-agent-and-auto-decide) |
| `--prompt` · `--prompt-file` · `--skill-name` · `--no-learnings` | Tell the agent more — same layers as `qa resolve` (config key `"qa": { "run": { … } }`) |
| `--print-prompt` | Show exactly what each agent would be told, and stop |
| `--estimate` | Show the plan and an expected token range from earlier rounds, and stop — nothing is run |
| `--no-preflight` | Skip the check that the agents' browser tool starts (see below) |
| `--browser-tool playwright\|devtools` | The browser tool a [`Runner: tester`](#cases-an-ai-tester-walks-runner-tester) case's tester drives with (default `playwright`) — see [Which browser tool](#ai-tester-qa-test) |
| `--only <keys>` · `--skip-section <names>` · `--provides <list>` | Run part of the file — see [Running part of a file](#running-part-of-a-file) |
| `--reexplore <keys>` | Explore these cases again with an agent even though their saved script is current (`*` matches any characters). A replay already makes fresh videos and transcripts at 0 tokens, so use this only to rewrite a script |
| `--platform` · `--base-url` · `--no-sandbox` · `--creds-file` · `--role` · `--headed` · `--no-gitignore` · `--json` | As for `qa replay` |

**Tokens before you run.** `qa run ABC-123 --estimate` prints how many cases replay (0 tokens), how many go to explore agents and in how many groups, and a rough token range taken from what earlier explore agents of the same tool used in this QA root. With no such history it says so and shows the counts only. It starts nothing and writes nothing.

**A browser tool that can't start stops the run early.** Before any explore agent is spawned, `qa run` starts the headless browser tool the agents would use, once, and waits for its answer (about a second when it is installed; the first fetch can take longer). If it can't start, the run stops with exit 2 and the reason, before any agent is paid to work without a browser. `--no-preflight` skips the check.

<details>
<summary>Technical breakdown</summary>

The estimate is the 25th–75th percentile of what earlier explore agents of the same tool used (a case's share times its group size), multiplied by the number of groups this round needs. Explore agents group by `Module/Section` unless `"qa": { "run": { "groupBy": "section" } }` is set; either way a group holds at most 5 cases of one platform. The browser check sends the tool an MCP `initialize` request and stops its whole process group afterwards; it opens no browser, runs only when web cases are going to explore agents that take a per-run browser tool, and is skipped by replay-only rounds, `--platform api,cli` and `--print-prompt`.

</details>

#### Running part of a file

`--only A01,C*` runs the cases whose keys match (`*` matches any characters) and `--skip-section B` leaves out every case under a `##` section, by its letter or name (both comma-separated, case-insensitive). The cases left out are _skipped_ in the new round — nothing is replayed or explored for them and the exit code ignores them — and their earlier results, scripts and evidence stay in the earlier rounds, so the next full run replays them at 0 tokens. A selection that matches nothing stops with the keys and sections that exist. The same two flags work on `qa replay` and `qa demos`. To explore an unchanged case again, name it with `qa run --reexplore A01,C*`: it goes to an explore agent instead of replaying. You don't need `--reexplore` for fresh evidence — an unchanged case replays at 0 tokens and still gets a new video and transcript.

A case can say what the app must have with a line such as `- **Requires:** email, oauth`. Unless `--provides email,oauth` (or `"qa": { "provides": … }`) lists them all, the case is _blocked_ with `needs: email, oauth` and is never explored. The line isn't part of what a case checks, so adding it never makes a saved script stale.

**Cases that need the app in a state.** Cases often need data the app doesn't have yet (an active plan) or leave some behind (a payment still in progress that blocks the next one). Declare shell commands in `guideline.md`: `setup: ./scripts/seed.sh` runs once before a round's first case, and `reset: ./scripts/clear-pending.sh` runs before every case's replay (again before a retry) and before each explore group. A case can carry its own `- **Reset:** ./scripts/clear-pending.sh --payments`, which replaces the default for that case; like `Serial:` it never changes the case's saved script. The commands run in the repository with credential values removed from their environment and stop after 120 seconds. Use `psql`, `mongosh` or your own script when the state lives in a database. When one fails, the case is _blocked_ — `precondition not met: reset … failed (exit 1): <last line>` — never failed, explored or filed, and the summary counts these cases apart from other blocks, because nothing about the app was tested. The commands come from files in the repository, so read them before an unattended run, as you would the scripts.

**Slow cases.** A case that goes through a slow third-party page (a payment sandbox) can carry `- **Timeout:** 90`: a replay lets that case wait up to 90 seconds for a page or an element (otherwise Playwright's 30), and its explore agent's `--max-case-seconds` cap grows by the same 90. Like `Serial:` it is a label: adding or changing it keeps the saved script.

**Cases that spend something real.** A case that makes a real payment or sends a message can carry `- **Serial:** yes`. A replay waits before each such case (and before its retry) until `serial_gap:` seconds have passed since the last one ended, so the app's own guard against a second payment has cleared. Put `serial_gap: 90` in the QA guideline to change the 30-second default. The line is not part of the case's hash.

- **Small agents, not one big one:** one agent per group of at most 5 cases from the same section and platform, each told only about its own cases.
- **No script, no pass:** a case the agent couldn't script is _blocked_ with the reason — never passed.
- **Agents test their own scripts:** each agent runs [`qa try`](#trying-one-script-qa-try) on every script it writes until it passes or fails only on an assertion about the app. A script that still breaks on its own (a typo, a wrong API, a selector that never existed) is _blocked_ as a `script error` — never filed as a bug.
- **App not running?** No browser agent is started (it would only spend tokens); those cases are _blocked_ and the summary says so.
- **`Runner: human` cases** (or a `- **Requires:** person` line, for a case that needs a config change and a restart) are never replayed or explored — they're counted on their own in the summary and land in the Human group on the `/qa` page, waiting for your works/broken/agree/disagree.
- **Progress and tokens:** a line per case and per agent, a heartbeat every 15 s (with tokens so far for Claude Code), and a summary with tokens and how many cases ran at 0 tokens. The QA page shows each explored case's tokens on its row; the dollar figure, where the tool reported one, is in the row's hover text and in `--json`.
- Exit code: 0 everything passed, 1 nothing ran, 2 something failed, was blocked or filed a finding.
- **A big round takes a while.** Each agent group runs for minutes, so a round of many new cases can take an hour. Add `--detach` (to `qa run` or `qa resolve`) and it starts in the background and tells you how to follow it: `branchdiff qa logs --follow` shows the output live and exits with the run's exit code when it ends, `branchdiff qa logs` shows the last lines (`--last <n>`, default 40) and whether it is still running, `branchdiff qa stop` ends it and its agents (it waits until the run is gone, and kills it and its agents when it hasn't ended 10 seconds after being asked; an `--attach` session is given time to write its recording instead), `branchdiff qa runs` lists every detached run of the repo (running or finished, with its exit code), and `qa stop --all` ends all of them. Add `--notify` (or set `qa.notify` in config) to get a desktop notification when the round needs you or ends — it works with `--detach`. Output is kept in `<qa-root>/.run/` (QA git-ignores that folder). While a run is going, the [Stats](#stats-dashboard) page shows it live in a **QA runs** section — elapsed time, the latest output lines, and a Stop button. Always use `--detach` from a tool or script that limits how long a command may run: a timed foreground run that gets cut off stops mid-round and can leave agent processes behind (`pgrep -fl <tool>` — `claude`, `codex`, `opencode`, `gemini`, `agy` — shows any). It works for every `--tool` and for `--exec`.
- **Your own browser stays closed.** Replayed scripts and agents run with `BRANCHDIFF_NO_OPEN=1`, so a case that starts `branchdiff qa` or the `view` menu opens no tab in your browser. Set the variable yourself (any value except `0`, `false` or empty) to keep any branchdiff command from opening one.
- **Just run it again.** After an interruption the same command replays every scripted case in seconds at 0 tokens and explores only what has no working script.
- **_Blocked_ with "ran out of time"?** The agent ran out of time, not the case. Before blocking, branchdiff replays any script the agent had already written and keeps the result when it passes. Otherwise the script so far is kept as a draft, and the round summary prints the exact re-run: `qa run <ticket> --only <keys> --max-case-seconds <double> --update-round`. That agent starts from the draft and no new round is made. A case that is always slow (seed data, a payment sandbox) gets a `- **Timeout:** <seconds>` line instead, so every run gives it the extra time.
- **Don't rebuild or re-link `branchdiff` while a round runs** — every agent calls `qa try` through the installed command.

**Your own browser is never touched.** Explore agents only ever drive a headless, isolated Playwright browser — never a Chrome you have open, never your tabs or profile.

**The agent's browser.** Browser cases go best with a Playwright MCP browser; without one the agent writes scripts from the page's source and checks them with `qa try`, and the summary flags those cases.

| Agent | Setup |
| --- | --- |
| Claude Code (`--tool claude`) | Nothing — branchdiff starts its own headless, isolated Playwright MCP for each run and loads **no other MCP server** into explore agents (fewer tokens). Needs Node 20+. |
| opencode (`--tool opencode`) | an `mcp` entry in `opencode.json`: `"playwright": { "type": "local", "command": ["npx", "@playwright/mcp@latest", "--headless", "--isolated"] }` |
| Codex (`--tool codex`) | in `~/.codex/config.toml`: `[mcp_servers.playwright]` with `command = "npx"` and `args = ["@playwright/mcp@latest", "--headless", "--isolated"]` |

For other agents the prompt allows only a headless, isolated Playwright MCP and forbids any tool attached to an open browser (such as a chrome-devtools MCP).

Command-line and API cases need no MCP — the agent tries the steps with its own shell first. Replay scripts are code your agent wrote and run with your permissions: **review `scripts/` before any unattended or CI replay.**

**Is the app up?** Before the first explore agent, and again before each later group, `qa run` checks that something answers at the base URL. The first check waits up to 30 seconds for an app that is still starting, so a dev server launched together with the run is not reported down. A web dev server keeps answering after the API behind it dies, so add `health_url: /api/health` (a path on the base URL, or a full URL) to `guideline.md` when the app has one: it must return 2xx. When either check fails, no agent is spawned for the cases left — they're _blocked_ with "app not reachable … went down during the run", and the round ends telling you to start the app and run again, instead of paying for agents that can only report 502s. A plain `qa replay` (and the replays inside `qa run`) runs the same check before every case whose script opens a page or makes a request: a case that finds it down is _blocked_ with "app went down", and the next case checks again, so a restart mid-round recovers. A failed or blocked case also prints the page's first console error under its line (`page error: …`) — often the real cause, such as a missing config value, long before a selector error names it.

**No browser tool for the agent?** A case explored from the source files only (no Playwright MCP server) is listed by key in a `WARNING:` line after the round, and a blocked one says "explored without a browser tool — script written from source" in its reason: such scripts are guesses, so treat their blocks with care. **Tokens.** Each explore group's line shows its tokens in all and per case, with a "heavy" warning past 1,000,000; the same per-case figure is kept in `run.json`'s `explore` entry.

**Too many rounds?** Every `qa replay` or `qa run` makes a new round holding a copy of every script, so a one-line script fix could pile up rounds. `qa replay <ticket> --only D02 --update-round` (also accepted by `qa run`) reruns the chosen cases inside the latest planned round, so a one-line script fix needs no new round: only their results are replaced, the other cases and their videos stay, and the script you edited in that round is the one that runs. It needs an earlier round to exist. `qa prune <ticket> --keep 1` removes older rounds (`--dry-run` lists them first); it always keeps the round the next replay takes scripts from and any round that still has a suspected or open finding. A round kept only for its findings is slimmed: its findings, scripts and those cases' media stay, the other cases' videos, traces, shots and transcripts go (`--dry-run` shows the MB it would free). Learnings are rebuilt from the log, so they are unaffected.

**Findings that settle themselves.** When a case passes in a later `qa run` or `qa replay`, its older _suspected_ findings that no one decided are closed with `resolved-by: passes in round N`, and the run lists them. Only agent-filed findings close this way: one you filed, confirmed or dismissed is never touched, and the close teaches learnings nothing. If the case fails again, the new round files a fresh finding with fresh evidence.

**Many cases blocked the same way?** When three or more blocked cases share one reason (for example a changed sign-in page that no script can find the email field on), the summary says so once — "12 cases blocked the same way: … (A01, A02, …)" — because it is usually one cause, not twelve problems. Fix the shared step (a sign-in helper in `fixtures/lib.mjs`, or `fixtures/login.mjs`) and run again.

**Why did a case block?** `branchdiff qa findings <ticket> --blocked` lists the round's blocked cases with one reason each (the case's own error, else the explore agent's last try); `--json` gives the same as data. A case the app deliberately can't do (the screen it expects is hidden or gated in the code) is reported by the explore agent as `feature missing: <why> (file:line)`; `--blocked` lists those first, in their own colour, so a person decides whether the case or the app is wrong.

<details>
<summary>Technical breakdown</summary>

Planning is code: a case replays when its text hashes the same as in the last planned round and that round kept its `scripts/<KEY>.mjs`. Lines that only label a case — `Requires:`, `Demo:`, `Priority:`, `Test Type:`, `Serial:`, `Timeout:`, `Reset:` — are left out of that hash, so marking a passing case `Demo: yes` or changing its priority keeps its script. The tester rules are left out too: adding or editing a rule never sends saved scripts back to an agent, and a rule applies to the cases that are explored from then on. Saved scripts that fail on a selector are re-explored instead of filed. A case that ends _blocked_ keeps whatever script its agent wrote as `scripts/<KEY>.draft.mjs`; the draft moves into each new round until the case is scripted, and the next explore agent is told to start from it — or finish it yourself, `qa try` it, and save it as `<KEY>.mjs`. Explore groups are keyed by platform, then the case's `Module/Section:` field (else the `## ` heading above it), at most 5 cases each. Each agent's prompt is the built-in instructions plus the platform's own "how to explore" part, your layers, the task (its cases, tester rules, script paths, app address, scratch folder) and the output contract. The agent must end with one JSON line, `{"cases": [{"key": "A01", "status": "scripted", "via": "mcp", "tried": true, "lastTry": {"verdict": "pass", "error": null}}, {"key": "A02", "status": "blocked", "reason": "…"}]}`; a case missing from it, a missing script, one that doesn't parse (`node --check`), or one whose replay throws something other than a node:assert failure (or waits for a selector that never matches) is _blocked_, and that script is deleted so the next run explores the case again. With Claude Code, each agent is started with `--strict-mcp-config --mcp-config <scratch>/mcp-<platform>.json`: web agents get one Playwright MCP (`--headless --isolated --output-dir <scratch> --image-responses omit`, on the same browser replay uses — the project's own `@playwright/mcp`, else `npx @playwright/mcp@0.0.82`), command-line and API agents none. branchdiff itself never attaches to an existing browser. Scripts are replayed one at a time in the round's one browser while agents run in parallel. A failing case is filed with the agent's own `expected` / `observed` / root-cause hint when it saw the bug too, at least one label (`bug` when none was given) and severity `must-fix` unless the agent said otherwise. `--auto-decide` then confirms findings within the level; a finding from this run's own exploration only when the replay reproduced it (a `fail`, not a `flaky`). Agents run in their own process group, so a timed-out or interrupted agent is stopped with everything it started. Each run gives its agents their own scratch folder, `.playwright-mcp/<root>-r<round>-<id>/`, deleted at the end (and `.playwright-mcp/` too once empty), so several QA sessions in one repository never delete each other's files. Every agent call is an `agent-call` line in `log.jsonl`; `run.json` records `usage.zeroTokenCases`, `byPlatform` and each explored case's share of its agent's cost. A few tips are shown once per repository: a round that ran entirely at 0 tokens, many cases blocked (is the app running?), must-fix findings waiting.

</details>

#### Cases an AI tester walks — `Runner: tester`

Use it for a case where a script isn't worth writing: a judgment call ("the layout reads well on a phone"), a one-off check, or a flow that changes too often for a saved script to last. Mark the case:

```markdown
### B04 — Checkout summary reads clearly
- **Platform:** web
- **Runner:** tester
```

`qa run` then walks it with an AI tester instead of writing a script — like an explore agent, the tester needs `--tool` or `--exec`, and `--only B04` runs just that case: after the replays and explore agents, each tester case gets its own recorded browser and one agent, one case at a time. You get the same evidence as [`qa test`](#ai-tester-qa-test) — a video with the agent's steps as subtitles, its screenshots, and its notes pinned to the moment it saw a problem (suspected findings for you to decide). The case ends **AI checked**, **fail** or **blocked**; AI checked waits under "Test it yourself" on the QA page until you confirm it.

**Command-line and API cases.** A `Platform: cli` or `Platform: api` case can be a tester case too. There is no browser: the tester runs every check through branchdiff, which records it.

```markdown
### C02 — init refuses an existing project
- **Platform:** cli
- **Runner:** tester
- **Test Steps:**
  1. In an empty folder, run `mytool init --name demo` twice.
- **New/Expected Behaviour:** The second run exits 1 with "demo already exists".
```

The proof is the case's transcript (`transcripts/C02.txt` in the round folder, shown on the QA page). The tester runs `branchdiff qa agent exec -- mytool init --name demo` (an API case: `branchdiff qa agent exec -- curl -sS -i http://localhost:3000/api/items/1`). It sees the real output and exit code; branchdiff keeps a copy of each command — folder, exit code, time and output — as a step of the case's transcript, the same view the QA page shows for a replayed terminal case. Values from the creds file and password-like variables are masked in the copy and never passed to the command. A note the tester files lands on the last command it ran (`transcript step 2`), and a walk that ran no command at all is **blocked** "no recorded check". `qa agent exec` works only inside such a walk; anywhere else it refuses. The tester is never handed credentials, so an API case whose requests need a sign-in token ends **blocked** — keep that one scripted (`Runner: ai`), where the script reads the token from the creds file.

The trade: a scripted case costs tokens once and replays free; a tester case costs tokens every round. See the cost first with `qa run ABC-123 --estimate` — tester cases get their own line, priced from earlier tester walks in this QA root.

| `Runner:` | Who runs the case | Cost per round |
| --- | --- | --- |
| `ai` (default) | An agent writes a script once; replays decide pass or fail | 0 tokens once scripted |
| `tester` | An AI tester walks it with no script | Tokens every round |
| `human` | Only a person — shown on the QA page | 0 tokens |

<details>
<summary>Technical breakdown</summary>

Tester cases run last in a round and never in parallel, so a dead app is caught by the cheap replays first and no two recorded browsers compete. Before each walk the round runs that case's `Reset:` (or the guideline `reset:`) and checks the app answers, exactly as before a replay: a failing command blocks the case as `precondition not met: …`, an app that stopped answering as `app went down — …`, and no agent is started for it. `setup:` runs once before the round's first case, tester cases included. `Serial:` needs nothing extra: walks are already one at a time and after every replay. `Timeout:` adds to the tester's time, as it does for an explore agent. The tester files its own notes, so a failing tester case gets no second finding from the round. `qa replay` never starts an agent, so it lists tester cases as skipped and counts them in its `--json` (`testerSkipped`). `Runner:` is part of the case's text: switching a case between `ai` and `tester` makes it a changed case, so switching back to `ai` explores it afresh instead of reusing an old script. Each walk is one agent call of `command: "test"` in the round's usage, counted in the same `qa run` as the explore agents.

</details>

### Letting an agent run QA with no one to approve

A developer should only have to review the result. One command runs the round, records the demos and ends with the video:

```bash
branchdiff qa run ABC-123 --tool claude --detach --video
branchdiff qa logs ABC-123 --follow
```

The agents `qa run`, `qa plan` and `qa resolve` start get their tool's own unattended flag (claude `--dangerously-skip-permissions`, gemini `--yolo`, codex and opencode have theirs), so nothing inside the round waits for an approval. The one thing left is the AI that drives branchdiff from your editor or terminal: it asks to run each shell command. One command lifts that for every branchdiff command, not only `qa`:

```bash
branchdiff allow                            # the AI tools found on PATH, for this repo
branchdiff allow --tool claude,opencode --global
```

It writes each tool's own permission setting: Claude Code `.claude/settings.local.json` (kept out of git), Gemini CLI `.gemini/settings.json`, opencode `opencode.json`, Codex `~/.codex/rules/branchdiff.rules`. Existing settings stay, a second run changes nothing, and `--dry-run` shows the change first. `clear`, `prune`, `prune-worktrees`, `state reset`, `kill`, `killall`, `qa prune`, `qa agent exec`, `auto cron add`, `update`, `import`, `review import`, `review run`, `skill add` and `config` keep asking (they delete data, stop servers, overwrite files, install a scheduled job or run a command you supply — `qa agent exec` runs whatever command it is given). The testers `qa run` and `qa test` start never ask: they run unattended, and `qa agent exec` refuses outside their walks anyway. A prefix rule cannot see a flag, so `--exec` on `auto`, `code` and `qa run` is covered by the allow rule. Gemini CLI documents only an allow list, so it has no ask list and allows these too. `--global` for Claude Code honors `CLAUDE_CONFIG_DIR`. Restart the AI tool once, since they read these files at start-up. For another tool, allow shell commands that start with `branchdiff` in its settings.

A joined command still asks: `cd dir && branchdiff qa run`, `a; b`, a pipe, `$(…)`, a redirect or a leading `VAR=1` is checked piece by piece, and one unknown piece brings the prompt back. Have the AI run `branchdiff …` alone, one command per call, with the target or `--file` instead of `cd` and `--json` instead of `| jq`. `qa guide` tells agents this.

`--detach` returns at once, so the driving agent needs no long-running command; it reads `qa logs` and hands you the video path and the contents file beside it. What only a person can do (a payment, a config change plus a restart, a `Runner: human` case) stays listed in the round summary.

### Trying one script — `qa try`

```bash
branchdiff qa try ABC-123 --case A01                 # the latest round's scripts/A01.mjs
branchdiff qa try ABC-123 --case A01 --script ./A01.mjs --json
```

`qa try` runs one case script once, exactly the way a replay will — same script API, platform, sign-in and test credentials — at 0 AI tokens, and saves nothing: no round, finding or log changes. Explore agents use it to test their scripts before handing them in; it's just as handy when you edit a script by hand.

- **Verdicts:** _pass_; _fail_ — an assertion about the app failed (a real bug); _script-error_ — the script broke on its own (fix the script); _blocked_ — the app didn't answer or a selector never matched.
- A failure prints the error, the last step the script reached and, for browser cases, a text snapshot of the page at that moment.
- `--round <n>` picks the round whose script to run (default latest); `--file`, `--base-url`, `--creds-file`, `--role`, `--headed`, `--json` as for `qa replay`. Exit code: 0 pass, 2 anything else.

<details>
<summary>Technical breakdown</summary>

The video, trace or transcript goes to a scratch folder that is deleted when the try ends — inside `qa run`, under that run's own scratch folder. The platform comes from the case's `Platform:` field in the cases file, else from what the script drives. `--json` prints `{ key, script, platform, verdict, error, failedStep, snapshot, consoleErrors, badResponses, durationMs, exitCode }`; the snapshot is the page's accessibility tree (at most 4,000 characters), never a screenshot.

</details>

### Replaying a round — `qa replay`

`qa replay` re-runs the saved scripts of the last round as a new round, with no AI and no tokens, and records fresh evidence: a video, trace and event log (network, console, page errors and each `step()` label the script reached) for each browser case, a **transcript** for each command-line or API case. Watch the result on the QA page (`branchdiff qa`). [`Runner: tester`](#cases-an-ai-tester-walks-runner-tester) cases are skipped — `qa replay` never starts an agent — and the summary says how many to walk with `qa run`.

```bash
branchdiff qa replay ABC-123                                   # headless; --headed to watch it
branchdiff qa replay --file docs/cases.md --base-url http://localhost:5173
branchdiff qa replay ABC-123 --creds-file ~/sandbox-creds.json --role viewer
```

- **Only some cases:** `--only A01,C*` and `--skip-section B` replay part of the file — the rest are _skipped_ ([details](#running-part-of-a-file)).
- **Only some platforms:** `--platform api,cli` replays just the command-line and API cases, `--platform web` just the browser ones; the rest are shown as _skipped_, never failed — see [Platforms and runners](#platforms-and-runners-platform).
- Each case prints a line as it finishes (`[3/12] A03 replay … pass 4.2s`), a slow case prints a heartbeat every 15 s, and a summary closes the run. Exit code: 0 all passed, 1 nothing replayed, 2 something failed or was blocked.
- **Replay files no findings** — it records evidence and verdicts. To file a failure as a finding for review, run `qa run` (it replays unchanged cases at 0 tokens too).
- **New or changed cases** have no script yet, so they stay _blocked_ until `qa run` explores them. A script whose button or label no longer matches the page is _blocked_ for re-exploring too — a changed UI, not a bug. Cases that can't reach the app are _blocked_ with a tip to check that it's running.
- **App address:** `--base-url`, else a `base_url:` line in the QA root's `guideline.md` (or the cases file). With a declared [sandbox](#qa-on-a-copy-of-your-database-qa-sandbox) the sandbox's address is used and a different `--base-url` is refused; `--no-sandbox` tests the address as before.
- **Test credentials** come only from a file (`--creds-file`, default `~/.branchdiff/<repo-hash>/qa/creds.json`; `branchdiff qa creds` and `branchdiff qa config` print the exact path) — **a dedicated test/sandbox account only, never a real one.** One file serves every platform; each role is whatever that platform needs:

  ```json
  {
    "admin":      { "username": "qa-admin@example.test", "password": "…" },
    "api-client": { "token": "…", "baseUrl": "http://localhost:8080" },
    "cli-user":   { "env": { "APP_KEY": "…" } }
  }
  ```

  - web: `fixtures/login.mjs` in the QA root signs in before anything is recorded — `export default async ({ page, creds }) => { await page.goto('/login'); await page.getByLabel('Password').fill(creds.password); … }` — so the password never appears in a video. `--role admin` picks the role (default: the first). The signed-in state is reused for an hour, but not past a change to the creds file (re-seeding your test app rewrites it, and the old sign-in is gone); `--fresh-login` on `qa run`, `replay`, `demos` and `try` signs in again regardless.
  - api: `const { token } = fixture('creds', 'api-client'); await http('GET', '/api/me', { headers: { authorization: 'Bearer ' + token } });`
  - cli: `await sh('mytool whoami', { env: fixture('creds', 'cli-user').env });`

  Every value in the file is masked out of transcripts, event logs, `run.json`, the QA log and terminal output. A creds file inside the repo gets a warning and is added to `.gitignore`.

  **Where is it?** `branchdiff qa creds` prints the default path (it contains your repo's data-folder id, so it can't be guessed) and, when the file is missing, writes a template there (mode 0600) with `change-me` values to replace; an existing file is never changed and only its role names are shown. `--creds-file <path>` checks or creates another file; `--json` prints `{ file, created, roles, placeholder }`. Until the values are real, every QA command that signs in warns. With no creds file at all, `qa run` tells each explore agent to report sign-in cases blocked ("needs credentials") straight away instead of spending tokens on them, and `qa run` / `qa replay` end with the `qa creds` hint.
- **Git-ignoring media:** before the first recording lands inside the repo, QA adds its video/trace/transcript/log and `bundle/` paths to `.gitignore` (append-only: each path is checked on its own, so a repo that already ignores some gets only the ones still missing) and says so. Opt out with `--no-gitignore` or `"qa": { "gitignore": false }` in `.branchdiff.json`. A creds file git already tracks gets a warning with the `git rm --cached` fix.
- **Only the newest rounds in commits:** every unchanged case's script is copied into each new round, and the next round replays from the latest planned round only — so rounds before it are history. QA lists them in a managed block of `<QA root>/.gitignore` and moves the block forward after every round; record-only rounds after it stay tracked. Same opt-outs as above; deleting the block keeps it deleted.
- **App not running?** The browser cases end up _blocked_ (no tokens spent) with a tip to start the app.
- **Scripts and CI:** `qa replay` never asks a question. `--json` prints just a round summary on stdout; progress stays on stderr.
- **Transcripts** show each command or request with its exit code or status and output, where the video would be. Copy a command, its output or the whole transcript with one click; **Mark step** files a finding that points at that step.
- **Which browser:** `branchdiff doctor` shows it on its `qa web` row (the `qa api` and `qa cli` rows check the other platforms) — Playwright's browser cache first, then an installed Chrome or Edge, then a `qa.browserPath` set in `.branchdiff.json` or `~/.branchdiff/config.json`. Browser cases need `playwright-core` in the project (`npm install -D playwright-core`); command-line and API cases need neither. QA is tested on macOS and Linux; Windows is untested.
- Replay scripts are code written by your agent and run with your permissions. **Review `scripts/` before any unattended or CI replay.**

<details>
<summary>Technical breakdown</summary>

A replay plans from the cases file against the last planned round: a case whose text hashes the same and that has a saved `scripts/<KEY>.mjs` is copied in and replayed; a `fail` is retried once and a pass on retry is `flaky`. Every verdict is written to the round's `run.json` and appended to `log.jsonl`. One browser serves the whole command and one context each case; both are closed however the run ends — a thrown error, Ctrl+C or SIGTERM — and a script's commands are killed with their process group on timeout, at case end and on Ctrl+C, so nothing is left running. The browser runs at full speed: no per-action delay and no end pause while a case runs, only a wait after each action until the page settles (no request in flight, at most 500 ms, then two frames), so a round finishes about as fast as the app responds. The pauses a viewer needs are written beside the recording as `hold` events and added when it is shown: `qa video` freezes the frame there in the encode it already does (still frames only, so every live frame plays once at its real speed), and the QA page's player pauses there. `viewport: 1280x720`, `slowMo: 250` (pause before each action), `hold: 1000` (pause on the end state) and `step_hold: 1500` (pause after each `step()`) lines in `guideline.md` set those pauses. `QA_SLOWMO=250` slows the live browser instead, for one run, to watch it with `--headed`; such a run writes no action pauses. The hold events are pacing, not page activity, so they are left out of the event list, "Copy the event log" and what an agent reads about a finding. Traces keep DOM snapshots but no screenshots — the video already shows the screen.

A script exports `async ({ page, assert, expect, fixture, step, sh, http, workdir, check }) => {}`. `check` replaces the guesses that break as data grows: `check.firstMatching(rows, /renew/)` returns the first row of text matching (it never means "the newest row"), `check.atLeast(rows, 10, 'ledger rows')` asserts a count as a minimum, and `check.words(text)` / `check.inLanguage(text, 'bn')` judge a text's language with numbers, ids, dates, month names and all-capital acronyms (`PAY-1042`, `Nov`, `CSV`) left out. A mismatch is a script error, not a finding. `sh(cmd, { cwd, env, timeoutMs })` runs a command in a fresh temporary folder (`workdir()`, removed afterwards unless the case failed) with an environment that has no credential values, and a 60 s timeout; `http(method, url, { headers, body })` makes a request (relative URLs use the app address); `fixture('name')` is a path under the root's `fixtures/`, and `fixture('creds', role)` returns a role's credentials. A script that never mentions `page` starts no browser. The signed-in browser state from `login.mjs` is cached per root and role in branchdiff's data folder for an hour.

Each platform is one module in QA's platform registry, which owns its ids and aliases, the evidence it writes, the driver it starts (web: one browser per round) and its `doctor` check. `sh`, `http` and `workdir` are shared by every case, so a browser case can still seed data with a command or a request. The QA page picks its viewer from the case's evidence kind (video player or transcript) and, for a kind it has no viewer for, lists the case's files to open or copy.

</details>

### Recording by hand — `qa record`

Test the app yourself: `qa record` opens a browser window on your app with a small **Mark / Finish** bar in the corner (for a command-line tool or an API, record a shell session instead — see [In a terminal](#in-a-terminal-qa-record-platform-cli) below). Everything you do is recorded like a replayed case — video, trace and event log — and every mark becomes an _open_ finding, ready for the fixer, with no AI involved.

```bash
branchdiff qa record ABC-123 --base-url http://localhost:5173
branchdiff qa record ABC-123 --round latest --case A04     # add your marks to the latest round
```

| In the bar | What it does |
| --- | --- |
| **⚑ Mark** or `Ctrl+Shift+M` | Start a mark: the next click on the page picks the broken element (outlined — the click doesn't reach the app) |
| Type a note, then `Enter` | Save the mark. **Mark** and **Finish** save typed text too |
| Label chips · Severity | What kind of problem (`ui`, `copy`, …) and how bad (default `must-fix`) |
| `rule: …` | Save a tester rule into the QA root's `guideline.md` — cases explored from then on follow it |
| `test: …` | Draft a new case in the cases file's _SECTION Z_ — needs a cases file (`--file`, or the root's own); without one the mark is reported as not saved and kept in the round's marks file |
| `Esc` | Cancel the mark |
| **■ Finish** | Save the round and close the browser |

- Each finding records when and where: the video time, the page, the element, what the app did around that moment (errors, failed requests) and the likely code lines. `branchdiff qa findings ABC-123 --status open` lists them; on the QA page (`branchdiff qa`) you can watch the recording and add more marks on the video.
- **A new round** by default; `--round latest` (or a round number) adds the recording to an existing one — a second recording in the same round gets its own key (`REC-2`), never overwriting the first.
- **Closing the window** instead of Finish keeps every mark; if the browser itself quits, the trace is lost and it says so.
- **App address:** `--base-url`, else a `base_url:` line in `guideline.md` or the cases file. `--creds-file` / `--role` sign in first, exactly as for replay, and `--no-gitignore` works the same.
- It needs **a person at the browser window** it opens — not at the terminal, so an agent can start it for you. Where no window can be shown (CI, Linux without a display) it stops with an error; unattended runs use `qa replay`, and agents mark recordings with `qa agent mark`.
- **Typing secrets:** anything typed into a password field, or a field named or labelled like one (`pwd`, `pass…`, "Password" in its label, placeholder or aria-label), is stored masked, and values from the creds file are masked in the event log. The trace, though, keeps the network traffic as sent — a password typed into a login form travels in that request. Sign in through `--creds-file` + `fixtures/login.mjs` (never recorded) rather than typing a real password during a recording, and don't share a trace you typed a secret into.

<details>
<summary>Technical breakdown</summary>

The bar lives in a shadow root on every page of the session, so the app's styles can't change it and keys typed into it never reach the app's own shortcuts. Each mark is also written to `<KEY>-marks.json` in the round as it is made, so a crash mid-session still leaves the marks on disk. On Finish (or when the window closes) each mark becomes a finding with `source: human`: `- at:` carries the video time, page and element, `- context:` the events within half a second of the mark, `- evidence:` the video time, the trace and a screenshot taken at the moment of the mark, and `- code:` up to four `file:line` hits for the element's visible name, searched under the guideline's `code:` folder (or the whole repository when it names none). Typed values land in the event log as `input` events, one per committed change; password-like fields (`type=password`, or a name, id, autocomplete, label, placeholder or aria-label like `token`, `otp`, `pwd`, `pass…`) are masked in the page before the value ever reaches branchdiff. Every mark, rule and draft case is appended to `log.jsonl`, and the round's `run.json` lists the recording with `source: record`. Recording is one of the optional parts of QA's platform registry: `--platform` picks the first listed platform that can record (`web`, then `cli`); one without a recorder stops with a clear message.

</details>

### Hands-off: from QA to fix in one command

Use it when nobody should sit between the test run and the fix — CI, a nightly job, or an agent driving branchdiff for you. One command runs the round, fixes what you allowed, and checks the fixes:

```bash
branchdiff qa run ABC-123 --tool claude --auto-decide 4 --resolve --detach
branchdiff qa logs ABC-123 --follow
```

The one decision is yours, and you make it up front: the `--auto-decide` level says which findings may be fixed without you (level 4 = comments, questions and nits; see [the level table](#agent-decisions-qa-agent-and-auto-decide)). `must-fix` findings always wait for you. Set the level once per project with `"qa": { "run": { "autoDecide": 4 } }`.

What happens, in order:

1. The round runs as usual; failures become findings.
2. Findings within your level are confirmed — a [tester case](#cases-an-ai-tester-walks-runner-tester)'s notes only after a second walk sees them again.
3. Every open finding goes to the fixing agents, exactly like [`qa resolve`](#fixing-findings-with-an-agent-qa-resolve) — including ones you confirmed in earlier rounds.
4. Each fixed finding's case runs again, like `qa resolve --recheck`. Add `--no-recheck` to skip this.

It ends with one summary:

```
Fixed 2 findings: 1 verified, 1 not verified (AI tester only), 0 still failing (reopened), 0 not re-checked
1 finding waits for you (must-fix, not reproduced, or beyond --auto-decide) — confirm on the /qa page, then qa resolve
```

`--resolve` takes the findings that are open when the round ends — the ones your level confirmed just now and any you confirmed earlier. A finding you confirm on the QA page after that is fixed by the next `qa resolve`. Without `--auto-decide`, only findings you already confirmed are fixed, and everything new waits for you.

<details>
<summary>Technical breakdown</summary>

The whole command counts as one QA run on your account, however many agents it starts (explore, tester, reproduce, fixers, re-check walks). The fixing agent takes `--tool`/`--exec`/`--usage-tool`, `--max-case-seconds` and `--no-learnings` from the command line; `--prompt` and `--prompt-file` stay with the explore agents, and the fixer reads its own `"qa": { "resolve": { … } }` config layer. The exit code is the worse of the round's and the fix's: 2 when a finding was filed, a fix was blocked or left files uncommitted, or a re-check reopened a finding or couldn't run. A refused account check keeps its own code. With `--json` the round's object gains `resolve` (`groups`, `usage`, `leftUncommitted`, `skipped`, `recheck`, `waiting`).

</details>

### AI tester — `qa test`

An AI tester works like a person with a screen recorder: branchdiff starts the browser and records it, and the agent drives that same browser. `qa test` walks every selected case now; to have only some cases walked inside each `qa run`, mark them [`Runner: tester`](#cases-an-ai-tester-walks-runner-tester) — [which one fits](#which-way-should-i-run-qa).

```bash
branchdiff qa test ABC-123 --setup-only          # check the setup: browser, sign-in, recording — no agent
branchdiff qa test ABC-123 --tool claude --detach # walk every web case; watch: qa logs --follow
```

`qa test` walks web cases. Add `--platform cli,api` (or `--platform web,cli`) to walk command-line and API cases too — the same way a [tester case](#cases-an-ai-tester-walks-runner-tester) is walked in `qa run`, each check recorded in the case's transcript.

Each web case gets its own recorded browser and one agent. Before it starts, branchdiff prints what will run, which cases are blocked and why, and what the video won't show. While walking, the agent says what it does next (`qa agent step` — the video's subtitles) and files a note the moment something is wrong (`qa agent mark` — a suspected finding pinned to that moment of the video). Each case ends as:

| Result | Meaning |
| --- | --- |
| **AI checked** | Walked, nothing wrong. Waits in the QA page under "Test it yourself" until you mark it **Works** — it never counts as a pass before that, never closes a finding and never makes a demo |
| **fail** | The agent filed notes — decide them in the QA page |
| **blocked** | It couldn't walk the case (a person's case, a missing capability, a screen it couldn't reach), with the reason |

**Before each walk, at no token cost.** The guideline's `setup:` runs once and `reset:` (or the case's own `Reset:`) before each case, and the app must answer — the same preparation a [tester case](#cases-an-ai-tester-walks-runner-tester) gets in `qa run`. A failure blocks that case with the reason instead of spending an agent on it. The browser starts signed in from the saved sign-in; when its start page shows a login form again (the app's tokens rotated or expired since), branchdiff signs in once more from the creds file, says so in the log, and only then hands the browser to the agent — the agent never types a password. `--setup-only` exits 2 when the start page still shows a login form after signing in, so a broken `fixtures/login.mjs` shows up before a round, not after one.

**It stops early.** After 3 cases in a row come back blocked, the rest are left unwalked (shown as _not walked_, with the exact `--only` re-run) instead of spending an agent each on the same missing sign-in or data. A walk's turn budget follows its time: raise `--max-case-seconds` (or give the case a `Timeout:` line) when a long flow runs out of time or turns, or split the case. With `--video`, the tester's steps become the video's subtitle track by themselves — no `--subtitles` needed.

**Walking it with your own agent — `--attach`.** When the agent you already work with (in your own session) should be the tester, `qa test <ticket> --attach` keeps a recorded, signed-in browser open in the background and prints its endpoint and the browser-tool command to attach with. Your agent then walks case by case:

```bash
branchdiff qa agent case A03                          # start it — its clip starts here
branchdiff qa agent step "Open Subscription"          # subtitles and voice
branchdiff qa agent mark <round folder> A03 --kind fix --severity must-fix --text "total is wrong"
branchdiff qa agent result A03 checked                # or issues, or blocked --reason "…"
branchdiff qa stop ABC-123                            # one clip per case, the round is written
```

Cases it never started are marked "not walked". Nothing is spawned, so it isn't counted as a run. Use `--attach-port 9333` to keep the same endpoint every time, so a browser-tool entry you wrote once keeps working. A session nobody uses for 30 minutes ends by itself. `qa record` stays the way you test by hand: your marks there are open findings, while an agent's notes are always suspected until you decide them.

**Which browser tool the tester drives with — `--browser-tool`.** branchdiff records the browser either way, so the video, the notes and the report are the same; the choice is only how the agent sees and drives the page. The default suits most cases; pick DevTools when the case is about what happens under the page.

| | `playwright` (default) | `devtools` |
| --- | --- | --- |
| What it is | Playwright MCP | Chrome DevTools MCP, from the Chrome team |
| Good at | Driving forms and flows: each action hands back the page's accessibility snapshot, so the agent needs fewer calls | Checking what's under the page: console messages, network requests and performance traces, besides snapshots and clicks |
| Watch out for | No console or network tools | A longer tool list the agent reads at start-up; fetched with `npx` on first use (needs network once) |

```bash
branchdiff qa test ABC-123 --tool claude --browser-tool devtools
```

Set it once for a project with `"qa": { "browserTool": "devtools" }` in `.branchdiff.json`; the flag wins over the config.

Beside each video, `videos/<case>.report.md` says what was walked, the notes, the records the agent created (all named `QA …`, so cleanup is one search) and checks it made off video. The exit code is 0 when every case is AI checked, 2 otherwise. Claude Code and opencode get their browser tool wired automatically (`--tool claude` / `--tool opencode`); with `--exec`, your command attaches its own browser tool to `$BRANCHDIFF_QA_CDP_URL`. `--setup-only` starts no agent and writes nothing to the QA root or the repo (the evidence goes to a temp folder).

**Where it may run.** `localhost`, `127.0.0.1`, `::1`, `*.local`, `*.localhost` and private addresses always. Any other host — a dev or preview server — only when the QA `guideline.md` lists it:

```
allowed_hosts: dev.myapp.com, *.preview.myapp.com
- /^pr-\d+\.staging\.myapp\.com$/
```

An entry is an exact host, a glob (`*` stands for one part of the name), or a regex on its own line (the `g` and `y` flags are ignored, so a host is allowed the same way on every check). A host that is not listed is refused before anything starts (before a sandbox copy is made or an app is started, and before `--detach` leaves the terminal), and the message names the line to add. `--print-prompt` only prints: it never starts a sandbox. A regex entry must match the whole host (`/pr-\d+\.staging\.myapp\.com/` and `/^pr-…$/` behave the same). Every page the tester opens is checked the same way: a link to another host is blocked, not followed. It also refuses to start with under 2 GB of memory free, and runs at lower priority. Use a dev server you are allowed to test, with test accounts.

#### In a terminal — `qa record --platform cli`

Testing a command-line tool, or an API with `curl`/`httpie`? `--platform cli` records a shell session instead of a browser: your own shell (zsh or bash) opens in the same terminal, and every command you run becomes a step of the recording — the command, its output, its exit code and how long it took — in the same transcript view the QA page shows for replayed terminal cases.

```bash
branchdiff qa record ABC-123 --platform cli
# …inside the recorded shell:
curl -s localhost:3000/api/items/999
branchdiff qa mark "returns 200 for a missing item" --label data
exit
```

| Inside the recorded shell | What it does |
| --- | --- |
| `branchdiff qa mark "<what is wrong>"` | Flag the last command — it becomes an _open_ finding on that step |
| `--label <label>` · `--severity <level>` | Same labels and severities as the browser bar (default `must-fix`) |
| `--step <n>` | Flag an earlier command instead (`qa mark` confirms which step it marked) |
| `qa mark "rule: …"` · `qa mark "test: …"` | Save a tester rule, or draft a new case — just like the bar |
| `exit` or `Ctrl+D` | Save the round and return to your normal shell |

- **Secrets stay out:** values from the creds file and from password-like variables (`API_TOKEN`, `DB_PASSWORD`, anything named like `*TOKEN*`, `*SECRET*`, `*PASSWORD*`, `*KEY*`) are masked in every command and output — including a value you `export` during the session.
- **Nothing left running:** exiting, closing the terminal or stopping branchdiff ends the shell's background jobs too, and the round is still written with every mark made so far.
- It needs **you at this terminal** — without an interactive terminal it stops with an error. macOS and Linux only for now (Windows isn't supported yet); a shell other than zsh or bash records in bash.

<details>
<summary>Technical breakdown</summary>

The recorded shell loads your usual startup files (`.zshrc` / `.bashrc`) and then adds two hooks — zsh's `preexec`/`precmd`, or a `DEBUG` trap plus `PROMPT_COMMAND` in bash — that log each command line with its folder, start and end times and exit code, and print an invisible terminal marker before and after its output. The terminal's output is captured with the system `script` command (BSD and util-linux flavours both work) and cut at those markers, so each step's output is exactly what that command printed, with colours and progress redraws removed; the terminal merges stdout and stderr, so a step's output holds both. Without `script`, steps keep the command and exit code only. `qa mark` writes the mark next to the session (never into the round while the shell is open); when the session ends, the steps land in `transcripts/<KEY>.json` + `.txt`, each mark becomes a finding with `- evidence: transcripts/<KEY>.txt step N`, and the command is kept as the flagged element, so quoted words in it or in the note feed the code hint. The raw session files are deleted once the transcript is written. Masked values are the creds file's, those of password-like environment variables when the session starts and ends, and values assigned to such names in any command.

</details>

### Fixing findings with an agent — `qa resolve`

```bash
branchdiff qa resolve ABC-123 --tool claude
```

To fix right after the round in the same command, see [Hands-off](#hands-off-from-qa-to-fix-in-one-command).

`qa resolve` hands every _open_ finding — ones you confirmed on the QA page, and ones you marked yourself — to a headless AI agent, the same way `auto` and [`review run`](#ai-review) run one. Findings are grouped by the file their code hint points at, and each group gets its own agent with only those findings (never the whole round). What an agent changes is committed, and each fixed finding shows **Fixed by <commit>** on the QA page. _Suspected_ findings are never touched — they wait for you — and findings whose [review thread](#findings-as-review-threads-qa-export-threads) is still open are skipped, since review fixes those. When it's done, `qa replay` checks the fixes at 0 tokens.

| Flag | What it does |
| --- | --- |
| `--tool <name>` · `--exec "<cmd>"` · `--usage-tool <tool>` | Which AI CLI runs — same presets and token tracking as `auto` and root `--review` |
| `--prompt "<text>"` · `--prompt-file <path>` | Extra instructions for this run (file first, then the text) |
| `--skill-name <name>` | Use your own installed skill instead of the built-in instructions |
| `--no-learnings` | Leave the QA root's `learnings.md` out of the prompt |
| `--max-case-seconds <n>` | Time for one finding (default 300 s); each more finding in the same file adds half |
| `--recheck` | After the fixes, run each fixed finding's case again and say whether the fix held |
| `--print-prompt` | Show exactly what each agent would be told, and stop |
| `--json` | Machine-readable result (progress stays on stderr) |

**Checking the fixes in the same command — `--recheck`.**

```bash
branchdiff qa resolve ABC-123 --tool claude --recheck
```

After the agents commit, the case behind each fixed finding runs again — a scripted case replays at 0 tokens, a [tester case](#cases-an-ai-tester-walks-runner-tester) is walked again. Each finding then says what the re-check showed:

| The summary says | What happened | The finding |
| --- | --- | --- |
| `verified` | The case passed | Stays resolved |
| `not verified` | An AI tester walked it and saw no issue — that is never a pass | Stays resolved; confirm it yourself on the QA page |
| `reopened` | The case still fails | Back to open — the next `qa resolve` takes it again |
| `not re-checked` | The case couldn't run (app down, reset failed), with the reason | Unchanged |

A re-check that walks a tester case uses the same `--browser-tool`, prompt, learnings and sign-in (`--creds-file`, `--role`) as the round it re-checks; only notes the walk filed itself count, so notes from an earlier walk of the case never decide the result. A creds file that cannot be read is reported as "not re-checked" after the fixes are in, never as an abrupt exit.

The re-check runs the QA guideline's `setup:` and `reset:` commands first, exactly like a round, so put your build there and the re-check sees the fixed app:

```
setup: npm run build
```

Without `--recheck`, `qa resolve` re-runs nothing; `qa replay` or `qa run` check the fixes later.

- **Your own edits are safe:** only files that were clean before are committed. If the agent also edited a file you had already changed, it is left uncommitted and listed for you to review.
- **One at a time per repo:** a second `qa resolve` in the same repository stops and says which process holds it. QA sessions keep testing the branch you have checked out — run `qa resolve` on its own branch or git worktree so their build doesn't change under them.
- **Tokens:** the end of the run prints tokens for this run and for the round so far; the QA page's top bar shows the round's total. A tool that reports no usage shows as **untracked**, never 0.

**Telling the agent more.** The prompt is built from layers, each later one taking precedence: branchdiff's built-in instructions → your config defaults (`"qa": { "resolve": { "prompt": "…", "promptFile": "…", "skillName": "…", "learnings": false } }` in `.branchdiff.json` or `~/.branchdiff/config.json`) → an `instructions.md` file in the QA root → the QA root's `learnings.md` → `--skill-name` → `--prompt-file` → `--prompt`. The rules for what the agent must hand back always come last, so no layer can break them. `branchdiff config` and the Stats page's Configs panel list the `qa` keys.

**Learnings.** After each run, branchdiff rewrites `learnings.md` in the QA root from the QA log — patterns you dismissed at least twice (likely false positives), the commits that fixed findings you confirmed, flaky cases — and every agent reads it next time. Only your decisions and verified facts count; an agent's own confirmations never do, so one bad call can't teach later runs to skip a real bug. Add your own notes between `<!-- pinned -->` and `<!-- /pinned -->` — that part is kept as you wrote it.

<details>
<summary>Technical breakdown</summary>

Groups hold at most 5 findings and run one after another (findings without a code hint are grouped together). Each agent gets its findings' blocks as written in `findings.md` — with the `context:` line of what the app did, or the one transcript step a terminal/API finding points at — and must finish with one JSON line, `{"resolved": ["round-2/F3"], "blocked": [{"id": "round-2/F5", "reason": "…"}]}`; without it the group's findings stay open as blocked. Known tools get their machine-readable output flag (for tokens) and their unattended-approval flag appended, exactly like `auto --skill`. The default tool is `"qa": { "resolve": { "tool": "claude" } }`, then `auto.tool` — both read from `~/.branchdiff/config.json` only, never a committed `.branchdiff.json`. After each agent, files that were clean when the run started and are changed now are committed together (`fix: QA round-2/F3 (src/app.ts)`); a commit the agent made itself is used as is. The finding's `resolved-by:` line gets the short commit id. Every agent call is one `agent-call` line in `log.jsonl` (tool, tokens, cost, duration — never the prompt) and adds to the round's `run.json` `usage` totals. The repository lock is `~/.branchdiff/<repo>/qa/resolve.lock`, holding the process id; a lock left by a process that has gone is taken over. Custom prompt text above 32 KB prints a warning but is never cut. `learnings.md` is capped at 8 KB (least frequent, oldest entries go first) and is identical when rebuilt from the same log. Exit codes: 0 all fixed, 1 nothing open, 2 something blocked, failed or left uncommitted, or (with `--recheck`) reopened or not re-checked. The re-check writes a `- recheck:` line onto each finding and runs into the latest round that was planned by `qa run`/`qa replay` (a new round when there is none); a reopened finding keeps the confirm it had, so it goes straight back to the fixer. Re-walking a tester case counts in the same `qa resolve` run.

</details>

### Findings as review threads — `qa export-threads`

```bash
branchdiff qa export-threads ABC-123
```

`qa export-threads` puts a round's confirmed findings that point at code into the branch's [diff review](#branch-comparisons-persistent) as comment threads, so code review and QA share one fix loop. Each finding becomes one thread on its file and line, showing the severity, labels, what was expected and seen, and a link back to the recording at that moment. The threads are fixed like any other review thread — by [`auto`](#ai-review), `review run` or the resolve skill. While a thread is open, its finding card on the QA page shows **In review** (click it to open the thread in the diff view); once the thread is resolved, the finding shows **Fixed by <commit>**. The **Export to review** button in the QA page's top bar does the same for the round you're looking at.

- **Safe to repeat:** a finding that already has a thread is never added twice — not on a re-run, and not after exporting and importing your review data on another machine.
- **Which diff:** the round's branch against the repo's default branch (`--base <branch>` to pick another), the same comparison `branchdiff main <branch>` opens. The review session is created if it doesn't exist yet.
- **The rest stays with `qa resolve`:** findings without a code location aren't exported, and [`qa resolve`](#fixing-findings-with-an-agent-qa-resolve) skips findings whose thread is still in review (it lists them), so a finding never has two fixers. Dismiss or delete the thread in review and the finding goes back to `qa resolve` — the card shows **Dismissed in review**.
- **Files outside the diff:** a finding can point at a file the branch doesn't change. Its thread is still saved, but the diff view's file list doesn't show it, so the command output and the page's toast name those findings — open them from the finding card.
- `--round <n>` picks another round (default: the latest), `--dry-run` shows what would be added without writing anything, `--json` gives the result to scripts and agents. Local and free — no agent runs. Exit code: 0 threads added or already there, 1 nothing to export.

<details>
<summary>Technical breakdown</summary>

"Confirmed" means the finding is _open_ — you confirmed it on the QA page, or you marked it yourself — and not yet resolved. A finding is exported at its first code location (side _new_; a location without a line goes on line 1). Each thread's row in `reviews.db` carries `origin = qa:<QA root id>/<round>/<finding>`, where the QA root id is repo-relative (`ai/ABC-123/qa`) or `data:<name>`, so it is the same on every machine; that column is the dedup key, and review threads written any other way have none. The review-data bundle carries it too, and an import skips a thread whose origin this database already holds under another id. The target session is the active branch-pair session for `<base>..<branch>`, where `branch` is the one recorded in the round's `run.json`. The comment is authored as `branchdiff QA` (a user comment, as you confirmed it), with a `[must-fix]`-style severity tag like review's own threads, so an open must-fix QA thread counts toward `--request-changes` levels exactly as a review one does. Fixes are written back on the next export or when the QA page loads (a POST from the page, through the QA root lock): the finding's `resolved-by:` gets the newest commit on the branch that changed the thread's file after the thread was created, or `review thread <id>` when none did; a dismissed thread leaves the finding open. A finding counts as in review while it has a thread that is open or resolved (the fix is written back on the next sync); a dismissed thread hands it back to `qa resolve` and is never re-filed by a re-export, while a deleted one is gone, so the next export adds a fresh thread. When a finding has several threads, an open one speaks for it. If the repo already has a diff session comparing the pair the other way round (the CLI orders a branch that's already merged as `<branch>..<base>`), the threads go into that session instead of a new one. "In the diff" means the file appears in `git diff --name-only <b1>...<b2>`, the diff view's own file list. The QA page reads each finding's thread along with the round (`reviewThread: { status, file, line }` on `/api/qa/data`, one query), and **In review** opens it through the same link route as a code location, never on a common instance. `--json` prints `{ root, round, branch, base, sessionId, created: [{ finding, threadId, file, line, inDiff }], existing: [{ finding, threadId, status }], noCodeHint, resolvedFromReview, dryRun, exitCode }`.

</details>

### Demo videos — `qa demos`

```bash
branchdiff qa demos ABC-123
branchdiff qa demos ABC-123 --out ~/Desktop/abc-123-demos
```

`qa demos` turns the golden-path cases you want to show off into watchable videos. Mark a case with `- **Demo:** yes` under its Priority (`qa plan` does this for you); once it passes in a round, `qa demos` replays its saved script again — at 0 AI tokens — slowly enough to follow: actions slowed to 600 ms, text typed one character at a time, a 2.5 s pause after each step, in Full HD (1920×1080). Your routine `qa run` and `qa replay` keep their normal speed; `qa run` reminds you when demo cases passed. To send them as one file, [`qa video --recordings demos`](#one-shareable-video-qa-video) joins them with a contents list.

- **What you see:** a glowing circle for the mouse that glides to each button before it is clicked, a ripple and a highlight box on the clicked element, and a caption bar at the bottom naming the current step. Turn it off with `demo_overlay: off` in the QA root's `guideline.md`. Only demos get it by default; routine runs and `qa video` clips of ordinary replays are unchanged unless the QA root's `guideline.md` has the line `overlay: on` — then every web recording (`qa run`, `qa replay`) draws it too, (add `step_hold: 1500` to pause after each step so the caption and the voice have time), and `qa video --voice` says those steps' captions as well.
- **Where they go:** `<QA root>/demos/<KEY>-<title>.mp4` (e.g. `ai/ABC-123/qa/demos/A01-login.mp4`) plus a `demos.md` index (case, title, round, date). `--out <dir>` picks another folder. The default folder is git-ignored once per repo (`**/qa/demos/`; `--no-gitignore` skips that). Nothing is uploaded anywhere.
- **On the QA page:** the queue's **Demos** view lists the newest demo of each case — play it, download it, or copy its path. With none yet, it shows the command to run (with a copy button).
- **No secrets on screen:** sign-in from your test credentials happens before recording starts, so a password is never typed in a demo.
- **Only video platforms:** web cases make demos; command-line and API cases (a transcript, nothing to watch) and cases left out by `--platform` are listed as skipped.
- **Your files are safe:** a file in the demos folder that branchdiff didn't write is left untouched, with a warning; `--force` replaces it.
- `--base-url`, `--creds-file`, `--role`, `--headed`, `--file` and `--json` work as for `qa replay`. Exit code: 0 every demo made, 1 nothing to make, 2 a demo failed or a file was left untouched.

<details>
<summary>Technical breakdown</summary>

Demos come from the latest round the AI planned (the one with `plan.json`), and only from cases whose verdict there is _pass_. Each recording goes to a scratch folder first; only a demo whose replay passes again is encoded with its pauses (one ffmpeg pass, so `qa demos` needs ffmpeg like `qa video`) into the demos folder and into the round as `videos/<KEY>.demo.mp4`. The round also keeps the raw recording `videos/<KEY>.demo.webm` with its events, which `qa video` paces from, so a merged video is paced once. Each is listed in that round's `run.json` under `demos` (`key`, `title`, `video`, `raw`, `file`, `createdAt` as an ISO-8601 time). The browser records at full speed; change the pauses in the QA root's `guideline.md` with `demo_slowMo: 600` (before each action), `demo_step_hold: 2500` (after each `step()`), `demo_hold: 2500` (at the end), plus `demo_typing: 80` (milliseconds per character, typed live) and `demo_viewport: 1920x1080` lines; `QA_SLOWMO` doesn't apply to demos. The mouse, ripple, highlight and caption are drawn inside the page by a script added to the recording's browser context, so they are in the video itself; the caption and mouse position carry across page loads through `sessionStorage`. The glide covers `click`, `dblclick`, `hover`, `check` and `uncheck` on locators; `page.click(selector)` shortcuts skip the glide but still show the ripple and highlight. `demo_overlay: off` removes all of it. Typing one character at a time applies to text-like fields filled with `fill()`; dates, colours, ranges and files are filled at once. "Written by branchdiff" means listed in the demos folder's own `demos.md`, which carries a marker line; a `demos.md` without it is someone else's and is left alone too. Whether a platform can make demos is part of its definition in the QA platform registry, so a future platform with video evidence gets demos without changes here. `--json` prints `{ root, round, out, platforms, demos, notPassing, skipped: [{ key, title, platform, reason }], failed: [{ key, title, error }], foreign, exitCode }`.

</details>

### One shareable video — `qa video`

```bash
branchdiff qa video ABC-123
branchdiff qa video ABC-123 --recordings all --out ~/Desktop
branchdiff qa video ABC-123 --round 3 --cases A01,A03
```

`qa video` joins a round's recordings into a single MP4 you can send to anyone who knows the ticket. No case is run again, and no AI tokens are spent. The video plays in this order:

1. **Title card** — the ticket or round name, the round, its branch, the date, and how many recordings passed and failed.
2. **Contents** — every case with its verdict and the `hh:mm:ss – hh:mm:ss` range it plays at, 12 cases to a page, so a viewer can jump straight to the one they care about.
3. **Each case** — a card with its steps and expected result, then its recording.

| Flag | What it does |
| --- | --- |
| `--recordings <round\|demos\|all>` | `round` (default) merges the round's own run videos, whatever their verdict. `demos` merges the newest [demo](#demo-videos-qa-demos) of each case. `all` puts the demos first as a "Walkthrough" part, then the round. |
| `--round <n>` | Round to take the run videos from (default: latest). |
| `--latest-per-case` | Take each case's newest recording from any round instead of one round: redo one case with `qa replay --only <KEY>`, then make the video without replaying the rest. Each case card names the round its video comes from; the file is `<name>-latest.mp4`. Not with `--round`. |
| `--cases <keys>` | Only these cases, comma-separated: `--cases A01,A03`. |
| `--out <dir>` | Folder the video goes to (default: `<QA root>/video`). |
| `--card-seconds <n>` | How long each title and case card stays on screen (default 3). |
| `--index-seconds <n>` | How long each contents page stays on screen (default 6). |
| `--pause-seconds <n>` | How long each recording's last frame is held before the next card (default 2; `0` cuts straight on). |
| `--voice` | Read the title, each case card and each step caption aloud — see below. Also on `qa run`, `qa replay` and `qa test`, for their `--video`. |
| `--language <tag>` | The video's language, as a tag such as `bn`, `ar`, `hi`, `ja` or `zh-Hant` (default: `qa.video.language`, else `en`) — see "Narration in your language" below. |
| `--subtitles` | Add the captions as a subtitle track a viewer can switch off, and as `<name>.vtt` beside the video — see below. Automatic with `caption_style: track`, and whenever an AI tester's walk is in the video. |

- **At the end of a round:** `qa run --video` and `qa replay --video` finish with one video and print its path (`video` in `--json`). A bare `--video` is `all`: the round's passing `Demo: yes` cases (if any; with none there is no sign-in and no browser) are first recorded at demo pace (0 AI tokens), then the demos and every case of the round are merged. `--video round` skips the demos; `--video demos` merges only them. A case with no recording (API or CLI) still appears: its card is followed by a page showing its commands or requests, each with its exit code or status and the last line of output. `qa test --video` does the same after an AI tester's walk. Add `--voice` to narrate it (the same voice as `qa video --voice`; with no speech program on the machine the video is made silent and a note says so). The rest of the look is the default (3 s cards, 2 s pause); for another, run `qa video` afterwards. A missing ffmpeg or a failed merge only prints a note: the round's result and exit code are unchanged.
- **Where it goes:** `<QA root>/video/<name>-round-<n>.mp4` (`-demos.mp4` for demos, `-round-<n>-all.mp4` for both), replacing the previous one of the same name. The default folder is git-ignored along with the other QA media (`**/qa/video/`). Nothing is uploaded anywhere.
- **No captions in the round video?** Routine round recordings have no cursor, click marks or step captions unless the QA root's `guideline.md` has `overlay: on` (only demos draw them by default). `qa video` prints a one-line hint naming that file when it merges round recordings without it; add the line, replay the round, then make the video again.
- **Subtitles you can switch off:** a caption drawn into the picture can't be hidden. For a video where the viewer decides, put `caption_style: track` in the QA root's `guideline.md` (`demo_caption_style:` for demos only) and record again: the cursor, ripples and highlight stay, but no caption bar is drawn. `qa video --subtitles` (on by itself with that line) then adds the same words as a subtitle track inside the MP4 and as `<name>.vtt` beside it — the title and case lines, each step caption from the moment it appears, and the result. Players such as VLC list the track under Subtitle; the `.vtt` can be searched, translated or loaded by a web page. Captions in a script the voice can't say (Bangla, for example) still appear as subtitles. The track is tagged with the video's language, `--language` (`ben` for `--language bn`, `eng` by default), so players list it under the right name. An AI tester's steps (`qa agent step`) are never drawn into the picture, so a video with a tester's walk in it gets the track by itself — from `qa video` and from every round-end `--video` — and the voice never says a step the viewer can't read. Use one style or the other: `--subtitles` over a recording that has its own caption bar shows every line twice. `burned` (the default) draws captions into the picture, which survives chat apps and PR previews that ignore subtitle tracks.
- **Time ranges as text:** `<name>.chapters.md` beside the video lists the same ranges, ready to paste into a pull request or ticket. The MP4 also carries them as chapter markers, which players such as VLC show as a chapter menu. With `--language`, the part headings in that file are in the video's language too.
- **A voice, if you want one:** `--voice` adds a spoken track. It is short on purpose — the cards carry the full details, the voice only helps a viewer follow along: the title card says what the video is, a case card says the case's name (and, in a test round, whether it passed), and while a demo plays each step's caption is said as it appears, in the same words as the caption on screen — a step's pause lasts until its line has been said, so the voice never runs behind the picture. The contents list and the long step lists are not read. Without `--voice` the video has no sound, and `qa video` says so in one line — naming the speech program this machine would use, or that it has none — so a person or an AI agent knows narration is available (`--json` carries `voiceAvailable`). With `--voice` it first prints which program speaks which language (`Voice: espeak-ng (bn)`), and points to a more natural one when that is a built-in fallback. With nothing configured, `--voice` uses what is already installed: macOS `say` for English, otherwise `espeak-ng` (or `espeak`) speaking the video's language; a configured voice always wins over it. branchdiff ships no voice: on macOS it uses the system `say` with nothing to set up; elsewhere set `"qa": { "video": { "voiceCommand": ["<program>", "<args>", "{out}"] } }` in `~/.branchdiff/config.json` — a program that reads the text from stdin and writes a WAV to `{out}`. A leading `~` in an argument is your home folder. The card text goes to that program, so a cloud engine would receive your captions. `branchdiff doctor` shows a `qa voice` row once a voice is set up; with none, `--voice` stops with exit 2 and tells you the key to set.
  - **Free, offline, no account, any OS — [Piper](https://github.com/OHF-Voice/piper1-gpl):** `python3 -m venv ~/.branchdiff/voice/venv` then `~/.branchdiff/voice/venv/bin/pip install piper-tts` (on Windows: `venv\Scripts\pip`), download a voice — an `.onnx` and its `.onnx.json` — from `huggingface.co/rhasspy/piper-voices` (e.g. `en_US-lessac-medium`; Bangla is `bn/bn_BD/google/medium`, and the repo lists many more languages) into `~/.branchdiff/voice/`, then `["~/.branchdiff/voice/venv/bin/piper", "-m", "~/.branchdiff/voice/en_US-lessac-medium.onnx", "-f", "{out}"]` (Windows: `venv\\Scripts\\piper.exe`).
  - **Free, offline, 100+ languages, any OS — [espeak-ng](https://github.com/espeak-ng/espeak-ng):** `["espeak-ng", "-v", "en", "--stdin", "-w", "{out}"]` (swap `en` for your language: `bn`, `hi`, `ar`, `ta`, `vi`…; `espeak-ng --voices` lists them). Robotic, but it speaks almost every language. Install: Debian/Ubuntu `sudo apt install espeak-ng`, Fedora `sudo dnf install espeak-ng`, Arch `sudo pacman -S espeak-ng`, macOS `brew install espeak-ng`, Windows the `.msi` from its GitHub releases (then use `"C:\\Program Files\\eSpeak NG\\espeak-ng.exe"` as the program).
  - **Already on the machine — macOS:** `say` speaks English with nothing set. For another language pick one of its voices (`say -v '?'` lists them with their language) and set `["say", "-v", "<voice>", "-o", "{out}", "--file-format=WAVE", "--data-format=LEI16@22050"]` with `language` set to match.
  - **Already on the machine — Windows:** `["powershell", "-NoProfile", "-Command", "[Console]::InputEncoding = [Text.Encoding]::UTF8; Add-Type -AssemblyName System.Speech; $s = New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.SetOutputToWaveFile('{out}'); $s.Speak([Console]::In.ReadToEnd()); $s.Dispose()"]`. For another language add a voice under Settings → Time & language → Speech, and put `$s.SelectVoiceByHints(0, 0, 0, [Globalization.CultureInfo]'hi-IN'); ` (your language) before `$s.Speak`.
  - **Narration in your language:** the voice speaks the video's language — `--language <tag>`, or `"qa": { "video": { "language": "bn" } }` in `~/.branchdiff/config.json` (default `en`). A line is said only when it is written in that language's script (at least 60% of its letters), so an English voice never stumbles over Bangla and a Bangla voice never reads English; the other lines stay on screen and in the subtitles. A case card is said when a voice can say its case name. Japanese, Chinese and Korean count their kanji/hanzi, kana and Hangul together. A trailing full stop in any script (`.` `。` `।` `॥` `۔`) is shown but never read. Cards are drawn in that language too: the browser picks its fonts (Chinese and Japanese share characters, not glyphs), and case names, steps and captions in Arabic, Hebrew, Urdu or Persian read right to left. The text reaches your program as UTF-8. Example for Bangla: `"video": { "language": "bn", "voiceCommand": ["espeak-ng", "-v", "bn", "--stdin", "-w", "{out}"] }`.
  - **Several languages in one video:** give each language its own voice under `"voiceCommands"`, and every line goes to the voice of the script it is written in — a Bangla case name in the Bangla voice, branchdiff's English "It passed." in the English one, one after the other:

    ```json
    "qa": { "video": { "language": "bn", "voiceCommands": {
      "bn": ["espeak-ng", "-v", "bn", "--stdin", "-w", "{out}"],
      "en": ["~/.branchdiff/voice/venv/bin/piper", "-m", "~/.branchdiff/voice/en_US-lessac-medium.onnx", "-f", "{out}"]
    } } }
    ```

    Which voice speaks:

    | Voice | Speaks |
    | --- | --- |
    | `voiceCommands["<tag>"]` | lines in that language's script |
    | `voiceCommand` | lines in the video's own language (`language`), unless `voiceCommands` has an entry for it |
    | macOS `say` | English, when no Latin-script language has a voice of its own |

    When two languages share a script (Hindi and Marathi), the video's own language wins, then the order you listed them. A case card is silent when no voice can say its case name — "It passed." alone would say nothing. If you set `language` to another language but your `voiceCommand` is an English voice, move it to `"voiceCommands": { "en": [...] }`. `branchdiff doctor` shows one `qa voice` row per language.
  - **Cards and narration in your language:** branchdiff's own words on the cards and in the voice ("QA recording", "It passed.") are English unless you translate them for the video's language under `"phrases"` in `~/.branchdiff/config.json`. Give only the keys you want; the rest stay English. Numbers use the language's own digits (`{n}` → ১২ for `bn`), and a key that carries a number can have one form per plural category of the language — `.zero` `.one` `.two` `.few` `.many` `.other` (Arabic uses all six; English only `.one` and `.other`) — falling back to `.other`, then to the bare key. Case names, steps and expected results are your own text and never translated.

    ```json
    "qa": { "video": { "language": "bn", "phrases": { "bn": {
      "walkthrough": "পরিচিতি", "sayWalkthrough": "একটি সংক্ষিপ্ত পরিচিতি।",
      "sayPassed": "সফল হয়েছে।", "recordings.other": "{n}টি রেকর্ডিং"
    } } } }
    ```

    | Key | English | Where |
    | --- | --- | --- |
    | `qaRecording` | QA recording | title card kicker |
    | `contents` | Contents | contents page kicker, chapter menu |
    | `walkthrough` | Walkthrough | demo card kicker, part label, title-card subtitle |
    | `testRound` | Test round {n} | part label with `--recordings all` |
    | `testLatest` | Latest test of each case | part label with `--recordings all --latest-per-case` |
    | `testCase` | Test case · round {n} | case card kicker |
    | `expected` | Expected: | case card |
    | `noVideo` | no video | contents list |
    | `noVideoHeading` | No video | heading of the cases without video in the contents text file |
    | `exitWord` | exit | command result on a transcript page (`exit 1`) |
    | `timeoutWord` | timeout | command result on a transcript page when it timed out |
    | `killedWord` | killed | command result on a transcript page when it was stopped |
    | `failedWord` | failed | request result on a transcript page when it got no status |
    | `recordings` | {n} recording / {n} recordings | title card |
    | `passed` | {n} passed | title card |
    | `failed` | {n} failed | title card |
    | `verdictPass` | pass | verdict chip |
    | `verdictFail` | fail | verdict chip |
    | `verdictBlocked` | blocked | verdict chip |
    | `verdictAiChecked` | AI checked | verdict chip |
    | `issuesFound` | Issues found: | an AI tester's case card, before its notes |
    | `issue` | Issue | subtitle and spoken line at an AI tester's note: `Issue (<severity>): <note>` |
    | `sayWalkthrough` | A quick walkthrough. | spoken on a demo title card |
    | `sayResults` | QA results, round {n}. | spoken on a round title card |
    | `sayLatest` | QA results, the latest test of each case. | spoken on a `--latest-per-case` title card |
    | `sayPassed` | It passed. | spoken on a case card |
    | `sayFailed` | It failed. | spoken on a case card |
    | `sayBlocked` | It was blocked. | spoken on a case card |
    | `sayAiChecked` | An AI found no issue; a person still confirms it. | spoken on a case card |
    | `subtitleRound` | QA round {n} | title-card subtitle |
    | `subtitleLatest` | QA, latest of each case | title-card subtitle with `--latest-per-case` |
  - **Write step labels for viewers.** The step label in a script is both the on-screen caption and the spoken line, so write a short plain sentence ("Create a wallet with an opening balance"), not a note to yourself. The first letter is capitalised and a trailing full stop dropped for you. The step times come from the demo's saved event log (`videos/<key>.demo.events.json`), written when the demo is recorded — re-run `qa demos` once for demos made before that.
- **Cases with no video** — command-line and API cases (a transcript, nothing to watch), or a recording that is no longer on disk — stay in the contents list marked "no video".
- **Needs ffmpeg:** `ffmpeg` and `ffprobe` must be on your PATH — see [Installing ffmpeg](#installing-ffmpeg) for your system. `branchdiff doctor` checks on its `qa video` row. For a language not written in Latin letters, a Linux or BSD machine also needs a font for it — see [Fonts for other languages](#fonts-for-other-languages). The cards are drawn by the same browser QA uses for web cases.
- `--file` and `--json` work as for `qa replay`. Exit code: 0 video made, 1 no recording to merge, 2 ffmpeg is missing or could not read a recording.

<details>
<summary>Technical breakdown</summary>

A case's range starts at its details card, so jumping to it shows what is about to be tested. A case with more than 6 steps gets a second card; each card holds for `--card-seconds`. The frame size is that of the largest recording, and smaller recordings are centred on a black frame, never stretched. The pause is part of a case's range, so contents ranges and chapter markers stay contiguous. A recording made at full speed is paced here: its `hold` events become still frames (ffmpeg's `loop` filter, one frame held in memory; which frame a given ffmpeg release repeats is checked once per run), each step's pause is lengthened until its spoken line ends, and narration and subtitles are placed on the paced timeline. Event times count from when the page opened, the video from its first frame; when that frame came seconds late (a script that set up fixtures before opening a page), the recording's `stop` event, written when the video ends, lines the two up. With `--voice` the sound is built as one lossless track from a piece per segment, each exactly as long as its picture, and added once at the end, so it cannot drift against the video however many cases are joined; the voice command is run without a shell, with `{out}` the only placeholder. Every recording and card is encoded once to the same H.264 profile (25 fps, no audio) in a temporary folder, the real length of each is measured, the contents pages are drawn last with those times, and the pieces are then joined without re-encoding. The QA root is locked only while the finished video and its chapters file are copied in, so a round can keep running meanwhile. Demos for `--recordings demos` and `all` are the newest per case across every round, the same ones the `/qa` page's Demos view shows; a demo whose file is gone is left out. Which recordings are videos comes from the QA platform registry, so a future platform with video evidence is merged without changes here. `--json` prints `{ root, round, recordings, file, chaptersFile, seconds, chapters: [{ key, title, kind, verdict, start, end }], missing, exitCode }`, with `start` and `end` in seconds.

</details>

#### Installing ffmpeg

Only `qa video` needs ffmpeg; every other QA command works without it. One package brings both tools it uses, `ffmpeg` and `ffprobe`. Install it on the machine (or container) where you run `branchdiff`, then check:

```bash
ffmpeg -version && ffprobe -version   # both must print a version
branchdiff doctor                     # the "qa video" row turns green
```

| System | Install |
| --- | --- |
| macOS (Homebrew) | `brew install ffmpeg` |
| macOS (MacPorts) | `sudo port install ffmpeg` |
| Debian, Ubuntu, Mint, Pop!\_OS | `sudo apt update && sudo apt install ffmpeg` |
| Fedora | `sudo dnf swap ffmpeg-free ffmpeg --allowerasing` after enabling [RPM Fusion](https://rpmfusion.org/Configuration) (see the Fedora note below) |
| RHEL, Rocky, AlmaLinux | enable EPEL and [RPM Fusion](https://rpmfusion.org/Configuration), then `sudo dnf install ffmpeg` |
| Arch, Manjaro | `sudo pacman -S ffmpeg` |
| openSUSE | `sudo zypper install ffmpeg` |
| Alpine | `apk add ffmpeg` |
| Windows (winget) | `winget install ffmpeg` |
| Windows (Chocolatey) | `choco install ffmpeg` |
| Windows (Scoop) | `scoop install ffmpeg` |
| WSL | the Linux command for your WSL distribution, run inside WSL |

| Situation | What to do |
| --- | --- |
| No admin rights, or no package manager | Download a ready-made build from [ffmpeg.org/download.html](https://ffmpeg.org/download.html), unpack it anywhere, and put the folder holding `ffmpeg` and `ffprobe` on your PATH — `export PATH="$HOME/ffmpeg/bin:$PATH"` in your shell profile, or "Edit environment variables for your account" on Windows. |
| Just installed, still "not on PATH" | Open a new terminal. On Windows the PATH change reaches only terminals opened after the install. |
| Docker image | Add it to the image: `RUN apt-get update && apt-get install -y ffmpeg` (Debian/Ubuntu base) or `RUN apk add --no-cache ffmpeg` (Alpine base). |
| CI | Install it in a step before `qa video`, with the command for the runner's system from the table above. |
| Fedora: "built without the H.264 encoder" | Fedora's own `ffmpeg-free` package leaves out the H.264 encoder (libx264) the video is written with. The RPM Fusion build in the table above has it. |
| Any other system reporting that message | Your distribution's ffmpeg was built without libx264. Check with `ffmpeg -encoders \| grep libx264`; if nothing prints, install a full build (your distribution's multimedia repository, or a build from ffmpeg.org as in the first row). |
| Installed as a Snap or Flatpak | Prefer your system's package. A sandboxed ffmpeg may be unable to read the temporary folder branchdiff prepares the pieces in. |
| A scheduled job (cron, launchd) | The job's PATH is shorter than your shell's — see [Cron doesn't inherit your shell's `PATH` or env vars](#cron-doesnt-inherit-your-shells-path-or-env-vars). |

#### Fonts for other languages

Cards and captions are drawn by a browser, which needs a font for every script in them. macOS and Windows ship fonts for the common scripts; a Linux or BSD machine — a server, a container, CI — may not, and then Bangla, Chinese or Arabic text comes out as empty boxes. When the video's `language` (or a language with its own voice) isn't written in Latin letters, `branchdiff doctor` asks fontconfig and shows a yellow `qa video` row for a language with no font, and `qa video` prints the same warning once before it starts (the video is still made).

| System | Install |
| --- | --- |
| Debian, Ubuntu, Mint, Pop!\_OS | `sudo apt install fonts-noto-core fonts-noto-cjk` |
| Fedora | `sudo dnf install langpacks-<language>` (e.g. `langpacks-bn`) |
| Arch, Manjaro | `sudo pacman -S noto-fonts noto-fonts-cjk` |
| Alpine | `apk add font-noto-all` |
| FreeBSD | `pkg install noto` |

### One zip to share — `qa bundle`

```bash
branchdiff qa bundle ABC-123
branchdiff qa bundle ABC-123 --round 3 --out ~/Desktop
branchdiff qa bundle ABC-123 --dry-run
```

`qa bundle` packs a round into one `.zip` you can send: its findings and verdicts, the recordings (with their event logs), terminal and API transcripts, failure screenshots, any subtitle files, the demo videos, the merged videos from [`qa video`](#one-shareable-video-qa-video), and a `README.md` that lists every file. Nothing is run again and nothing is uploaded. Logs, learnings, the QA guideline, credentials and login state are never included, and text is masked with your credentials' secrets on the way in.

| Flag | What it does |
| --- | --- |
| `--round <n>` | Round to pack (default: latest) |
| `--out <dir>` | Folder the zip goes to (default: `<QA root>/bundle`, git-ignored) |
| `--with-traces` · `--with-scripts` | Also include the Playwright traces (large) or the replay scripts |
| `--dry-run` | List what would go in and its size; write nothing |
| `--file` · `--json` | As for `qa replay` |

The zip is named `<name>-round-<n>.zip` and needs no zip tool to create. Exit code: 0 written, 1 nothing to bundle, 2 it could not be written.

<details>
<summary>Technical breakdown</summary>

What goes in is an allow-list: `findings.md` and `run.json`, each platform's evidence folders (videos, transcripts), `shots/`, caption files, `demos/` and `video/`. Text files are deflated and masked with the credentials file's secrets and password-like environment values; media is stored as is. The archive is written through a temp file and renamed into place, never includes an earlier bundle, and notes in its README when a run was still going. A plain zip holds at most 4 GB per file and in total, and 65 535 entries — beyond that the command stops with exit 2.

</details>

### Desktop notifications — `qa --notify`

```bash
branchdiff qa run ABC-123 --tool claude --notify
```

Add `--notify` to `qa run`, `qa replay`, `qa resolve`, `qa plan`, `qa demos` or `qa record` to get a desktop toast when there's something to know, so you can step away from a long round. Set `"qa": { "notify": true }` in `.branchdiff.json` or `~/.branchdiff/config.json` to have it on for every QA command. It's the same kind of toast as [`review run --notify`](#one-shot-pipe), and off by default.

| Command | Started | Done | Needs you | Failed |
|---|---|---|---|---|
| `qa run` | only when agents explore (cases, agents) | pass/fail counts, findings, tokens, cases at 0 tokens | suspected findings to review (incl. `must-fix` ones `--auto-decide` left for you) | no agent, app not answering, lock timeout |
| `qa replay` | — | pass/fail counts | failing cases to review | browser / `playwright-core` missing |
| `qa resolve` | findings and groups to fix | fixed, left, commits | files you had changed that the agent edited (left uncommitted), blocked findings | an agent failed, another resolve holds the lock |
| `qa plan` | — | new / changed cases | — | the agent failed or returned no cases |
| `qa demos` | — | demo videos written | files left untouched (`--force`) | a demo replay failed |
| `qa record` | the window or shell is open | marks filed | — | app not reachable, no display or terminal |

- **Click to open:** when this repo's `branchdiff qa` page is already running, clicking the toast opens the round there. Otherwise the toast says to open it with `branchdiff qa` — a toast never starts a server.
- **No spam:** never one per case (progress stays in the terminal), and at most one "still running" toast once a command passes 15 minutes — change it with `"qa": { "notifyAfterMinutes": 30 }` (`0` turns it off).
- **Started by an agent:** when `qa record` runs where nobody watches the terminal (an AI agent started it), it always toasts when the window opens — even without `--notify` — so you know to go and test.
- **Not appearing?** Run `branchdiff doctor --notify` — see [Desktop notifications don't appear](#desktop-notifications-dont-appear).

<details>
<summary>Technical breakdown</summary>

"Nobody watches the terminal" means stdin or stdout isn't a TTY. That exception covers only a toast that asks you to act while the command waits for you (the recording window); every other toast follows `--notify` / `qa.notify`. When the round ends, the command sends one toast: failed if something failed, else needs-you if a person has something to look at, else done — each carries the round's counts. The click target comes from the instance registry (`~/.branchdiff/registry.json`): the repo's common instance, `/qa?root=<root>&round=<n>`. The agents QA commands start are told never to run `branchdiff agent notify`, so every event toasts exactly once. Toasts go through the same best-effort notifier as review: a missing notifier never fails or slows a command.

</details>

---

## Part 4 · Automate

Let branchdiff review pull requests on its own. `branchdiff auto` finds open PRs, reviews the ones with new commits, and can run on a cron schedule or as a self-hosted bot. Comments stay local until you — or a schedule — publish them.

---

## Automatic PR review — `branchdiff auto`

`branchdiff auto` finds your open pull requests (GitHub and Bitbucket), works out which ones picked up new commits since their last review, and runs your AI reviewer on them. Nothing happens without your say-so: matching PRs are listed once so you can **pick which ones to review**, and comments **stay local** until you ask for them to be pushed.

Before it starts, `auto` prints a **run summary** — every flag you passed ("Using:") and which default applies to everything you didn't ("Defaults in effect:") — so a command with two dozen possible flags still tells you plainly what this particular run will do. Only lines relevant to the run show up (e.g. resolve-pass lines are omitted when `--resolve` isn't set). It ends with a pointer to `branchdiff guide` for the full flag reference.

```bash
branchdiff auto --tool claude                      # pick from matching PRs (default)
branchdiff auto --tool opencode --review      # review every match, no prompt
branchdiff auto --watch 10 --tool claude --review --notify
branchdiff auto --source 'feature/*,fix/*' --dest main --tool claude
branchdiff auto --tool claude --review --push   # publish comments to the PR
branchdiff auto --tool claude --worktree --parallel 3 --review   # review up to 3 PRs at once
branchdiff auto --tool claude --resolve                          # review, then fix + resolve open threads locally
cd ~/work && branchdiff auto --tool claude                            # every repo directly under ~/work, one combined list
branchdiff auto --repo-paths ~/work/api,../web --tool claude          # name the repos yourself
```

**Which flags for which scenario.** One rule applies to every row below, before anything else: **run it from a real terminal, or pass `--review`.** `auto` always asks (unless told not to), so outside a TTY with no `--review` it refuses immediately rather than hang on a prompt nothing can answer — this has nothing to do with `--tool`/`--exec`. Beyond that, `--tool`/`--exec` is the only flag anything else depends on — without one, `auto` still finds PRs, decides which need review, and lets you pick, but stops short of running an AI (first row). Everything else composes freely, except the two hard requirements called out in bold.

| Scenario                                             | Command                                                          | Requires                                                                                                                                                                           | Optional extras                                                                                                                                                                                                                                                                                                                      |
| ---------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Just see what needs reviewing, no AI yet             | `branchdiff auto`                                                | a terminal (or `--review`) — see rule above                                                                                                                                        | `--source`/`--dest` to narrow the list                                                                                                                                                                                                                                                                                               |
| Interactive, pick which PRs to review                | `branchdiff auto --tool claude`                                  | `--tool` or `--exec`                                                                                                                                                               | `--worktree`, `--fresh`, `--prompt`                                                                                                                                                                                                                                                                                                  |
| Fully unattended (cron, CI, a script)                | `branchdiff auto --tool claude --review`                         | `--tool`/`--exec` **and `--review`** (mandatory here — nothing can answer the prompt in a script)                                                                                  | `--notify`, `--push`                                                                                                                                                                                                                                                                                                                 |
| Never offer to review my own PRs                     | `branchdiff auto --tool claude --review --skip-author`           | `--tool`/`--exec`                                                                                                                                                                  | `--source`/`--dest` (narrow the list too), `--watch` — composes with any other row; `--skip-author` is a filter, not a mode                                                                                                                                                                                                          |
| Leave the giant PRs to a human                       | `branchdiff auto --tool claude --max-files 200 --max-lines 4000` | `--tool`/`--exec`                                                                                                                                                                  | `--min-files`/`--min-lines` to skip trivial ones too; composes with any other row — these are filters, not a mode                                                                                                                                                                                                                    |
| Keep watching for new commits                        | `branchdiff auto --watch 10 --tool claude --review`              | `--watch`                                                                                                                                                                          | `--watch` alone uses the 10-min default; `--review`/`--notify` — not enforced, but there's no one at the terminal to answer the per-cycle prompt otherwise                                                                                                                                                                           |
| Publish comments to the PR                           | `branchdiff auto --tool claude --push`                           | `--tool`/`--exec` — `--push` silently does nothing without an actual review to publish                                                                                             | forge credentials already set up (`gh auth login` / Bitbucket env vars), same as manual `sync push`                                                                                                                                                                                                                                  |
| See the verdict reasoning locally, no remote action  | `branchdiff auto --tool claude --request-changes`                | `--tool`/`--exec` — works with or without `--push`; without it, only a local verdict comment is created, nothing reaches the remote PR and no approve/request-changes call is made | `--approve` too; either alone still gets the other side an AI-written recommendation instead of silence                                                                                                                                                                                                                              |
| Set an actual PR verdict (approve / request changes) | `branchdiff auto --tool claude --push --request-changes`         | **`--push`** — the verdict comment still gets created without it, but the remote approve/request-changes call is skipped                                                           | `--approve` too (full auto-verdict); either alone still gets the other side an AI-written recommendation instead of silence. Any open human-started thread blocks approval too, not just `[must-fix]` ones — except a bare status remark ("PR Updated", "LGTM", "done") or one whose latest reply already signals it's fine to close |
| Review several PRs concurrently                      | `branchdiff auto --tool claude --worktree --parallel 3`          | **`--worktree`** — `auto` refuses `--parallel > 1` without it, since concurrent PRs would race checking out the same working tree                                                  | `--worktree-remove`, `--review` (otherwise the one selection prompt still happens up front, then the picks run in parallel)                                                                                                                                                                                                          |
| Don't touch my working tree at all                   | `branchdiff auto --tool claude --worktree`                       | —                                                                                                                                                                                  | `--worktree-remove` to also clean the checkout up afterward                                                                                                                                                                                                                                                                          |
| Drive an actual review skill, not JSON               | `branchdiff auto --tool claude --skill`                          | `--tool`/`--exec` — `--skill`/`--skill-name`/`--additional-skill` have nothing to pipe to without one                                                                              | `--skill-name`, `--additional-skill`, `--prompt`                                                                                                                                                                                                                                                                                     |
| Review PRs across several repos in one go            | `branchdiff auto --repo-paths ~/work --tool claude`              | — (run it from a parent directory and discovery does the same thing)                                                                                                               | `--repo-concurrency`, `--keep-servers`, `--review`; everything else works per repo exactly as it does in one                                                                                                                                                                                                                         |
| Fix + resolve open threads locally, after review     | `branchdiff auto --tool claude --resolve`                        | `--tool`/`--exec` — `--resolve`/`--resolve-skill-name`/`--additional-resolve-skill` have nothing to pipe to without one                                                            | `--resolve-skill-name`, `--additional-resolve-skill`, `--resolve-prompt`, `--skill` (compose review + resolve in one pass)                                                                                                                                                                                                           |

**Notifications link to the PR.** With `--notify`, each toast — and the `done`/`ready` lines in your terminal — carries a link to the PR (or, for a review that finished without pushing its comments, to the local session view). Clicking it opens your browser directly where supported; anywhere else the URL is shown in the toast and the terminal, so it's still one click away.

**PATH just works, even under cron/systemd/CI with a bare environment.** `auto` and the AI reviewer it spawns can always find `branchdiff`, no setup needed.

<details>
<summary>Technical breakdown</summary>

Clicking a notification toast opens the browser where the OS supports it (macOS with `terminal-notifier` installed; Linux `notify-send` with action support); a toast never blocks or hangs `auto`, even on Ctrl-C.

`auto` hands its own install location to the AI reviewer it spawns, so the reviewer resolves `branchdiff` by name even when the launcher's `PATH` is bare — cron's default, a systemd unit, a CI runner all work without you adding `branchdiff` to the launcher's `PATH`. `auto cron add` already invokes branchdiff by absolute path, so the schedule starts regardless; the reviewer it then launches is covered too. The same install location is also spelled out as literal text in every review and resolve prompt the reviewer receives — skill mode, the classic diff+JSON pipe, and the resolve pass alike — so the reviewer can `export PATH` and self-heal even if its own tool sandbox drops inherited environment variables on top of the process env, a further-nested layer some coding-agent CLIs apply. If `branchdiff` still can't be reached (or a command that worked a moment ago stops working mid-review), the review/resolve skills instruct the AI to stop the pass and report the failure rather than reviewing the checkout manually outside branchdiff — a manual review posts nothing branchdiff can track, and would otherwise repeat as a duplicate PR comment on the next scheduled pass.

</details>

**One `auto` per repo.** A second `auto` in the same repo is refused (two would race on the same PRs); pass `--force-session` to allow one anyway. Running `auto` in several different repos at once is always fine — each is isolated.

### Several repos at once — `--repo-paths`

One `auto` can cover every repo you work on. Run it from a directory that isn't itself a repo and it reviews every git repo **directly under** that directory; `--repo-paths` names the set explicitly instead:

```bash
cd ~/work && branchdiff auto --tool claude              # every repo directly under ~/work
branchdiff auto --repo-paths ~/work --tool claude       # same, without leaving your current directory
branchdiff auto --repo-paths ~/work/api,../web --tool claude   # exactly these two
branchdiff auto --repo-paths ~/work,~/oss --tool claude        # repeatable and comma-separated
```

**How a path is read.** Absolute, relative, or `~/…`. A path that is itself a repo means that repo. Any other directory expands to the git repos that are its **direct children** — one level down only, never recursive, so `~/work` finds `~/work/api` but not `~/work/team/api`. Children whose names start with `.`, and `node_modules`, are skipped. Inside a repo with no `--repo-paths`, nothing changes — that repo is the only target.

**How a cycle runs.** All repos are scanned first (`--repo-concurrency`, default 4, sets how many at once), each reporting `X open, Y need review` as it finishes. Every candidate across every repo is then listed **together**, grouped under per-repo headings, and picked in **one** prompt (ranges help: `1-6,9`). Reviews run one repo at a time, and `--parallel` still applies within a repo. Every other flag behaves per repo exactly as it does in a single one, and each repo keeps its own sessions, comments and skill files.

**Server memory — `--keep-servers <n|all>`.** Each reviewed PR gets its own session server, and those add up across repos. `--keep-servers` caps how many this run leaves running **after each cycle** — default is 4 for a multi-repo run, unlimited (no sweep) for a single repo. `--keep-servers all` keeps everything; `--keep-servers 0` leaves none.

<details>
<summary>Technical breakdown</summary>

A path that doesn't exist, or isn't a directory, stops the run with an error rather than quietly reviewing less than you asked for.

A repo already being reviewed by another `auto` is skipped (with a note) instead of raced; `--force-session` overrides that per repo. Picking enough PRs in one cycle prints a one-time heads-up — a full pass per PR takes a while, and each one parks a `.worktrees/pr-<n>` until it's cleaned up — pointing at `--worktree-remove` and a longer `--watch` interval; purely advisory, nothing about how the cycle runs changes. The threshold scales with `--watch <minutes>` (half the interval, e.g. `--watch 10` warns at 5+ PRs, `--watch 20` at 10+) — a longer interval has more slack before the next cycle, so it tolerates more PRs before the warning is worth showing; bare `--watch`/no `--watch` uses the same 10m default the interval itself falls back to elsewhere, so 5+.

`--keep-servers` is deliberately not a cap on how many servers are alive _during_ a cycle: a cycle reviewing 12 PRs holds up to 12 servers while it works, then retires the oldest down to `<n>` once **every** review has finished, so nothing is ever stopped mid-review. Ctrl-C skips the sweep on purpose — in-flight work is abandoned, not finished, so its servers stay up; `branchdiff killall` is the cleanup, bearing in mind it stops _every_ branchdiff server on the machine, not only this run's.

</details>

**Asking before acting on repos you didn't name.** Because a parent directory can hold repos you weren't thinking about, `auto` asks once — listing the discovered repos and what's about to happen — before reviewing them with `--review` (where you'd never see a list), and before `--fresh` archives their existing comments. Naming repos with `--repo-paths` skips the prompt entirely, and so does a single repo. In a non-interactive shell it refuses and exits instead of guessing, pointing at `--repo-paths` as the way to run unattended. The answer lasts the whole run: under `--watch` you're asked again only if a repo joins the set that your earlier answer didn't cover.

**`--watch` picks up changes to the set.** Each cycle re-resolves the repos, so a repo cloned into the parent directory mid-run appears in the next cycle, and one that's deleted or moved drops out without an error.

**What a cycle costs.** Scanning is one `gh`/Bitbucket query per repo per cycle — 25 repos on `--watch 5` is roughly 300 API calls an hour, so widen the scope deliberately if you're near a rate limit. `--notify` also fires per review event **per PR**, which multiplies quickly across repos.

**Exit codes.** `0` clean — including quitting at the prompt, Ctrl-C, and PRs you chose not to select. `1` a usage refusal where nothing was attempted (a bad `--repo-paths` entry, no repos found, an invalid flag value, a refusal in a non-interactive shell). `2` the run proceeded but something didn't happen: a repo skipped or unreadable, a review that failed, or comments that couldn't be published under `--push`. Deselecting PRs, and PRs that simply needed no review, never make a run non-zero.

### What a pass did — the end-of-cycle report

Every cycle that reviewed at least one PR ends with a report of what it did, in single- and multi-repo runs alike:

```
  Reviewed this cycle (under ~/work)
    api
      done   github #142 feature/login → main — 3 comments  https://github.com/acme/api/pull/142
             session http://127.0.0.1:5391/diff?b1=main&b2=feature/login — running
    web  team/web
      failed github #7 fix/timeout → main — session no longer running  https://github.com/acme/web/pull/7
             session http://127.0.0.1:5402/diff?b1=main&b2=fix/timeout — stopped
  reopen any session with: branchdiff <pr-url>
```

Rows are grouped under the repo they belong to. The directory every repo sits under is named once in the header, and each heading carries whatever path is left below it — so two repos that share a name stay distinguishable, and a single-repo run shows that repo's full path. Each row carries the outcome, the PR URL, and the local session URL marked **running** or **stopped**. It prints after the servers are retired, so the marks are the settled truth rather than a link that just died. A stopped session isn't a lost review — comments and threads live in the database — so reopen it any time with `branchdiff <pr-url>`. A cycle that reviewed nothing prints no report.

#### Choosing the AI

`--tool` covers the common CLIs; `--exec` takes any command that reads a prompt on stdin and prints review JSON on stdout. This table is for `auto`'s **classic** mode (no `--skill`/`--resolve`) — it parses review JSON only, so it doesn't need the AI to run `branchdiff agent` commands itself, and doesn't auto-add an approval flag. `--skill`/`--resolve` mode does need that (see below), and auto-adds the flag for any tool it can detect — from `--tool <name>` or sniffed from `--exec`'s own first word, same detection [usage-tracking](#tokencost-tracking-when-it-turns-on-and-with-exec-specifically) uses — logging what it added and a deny-list reminder:

| Flag                           | Runs                                         |                                Classic mode                                 | Skill/resolve mode                                                                      |
| ------------------------------ | -------------------------------------------- | :-------------------------------------------------------------------------: | --------------------------------------------------------------------------------------- |
| `--tool claude`                | `claude -p`                                  |              ⚠️ add `--dangerously-skip-permissions` yourself               | ✅ auto-adds `--dangerously-skip-permissions`                                           |
| `--tool gemini`                | `gemini -p`                                  |                          ⚠️ add `--yolo` yourself                           | ✅ auto-adds `--yolo`                                                                   |
| `--tool opencode`              | `opencode run`                               |                          ⚠️ add `--auto` yourself                           | ✅ auto-adds `--auto`                                                                   |
| `--tool codex`                 | `codex exec -`                               |        ⚠️ add `--dangerously-bypass-approvals-and-sandbox` yourself         | ✅ auto-adds `--dangerously-bypass-approvals-and-sandbox`                               |
| `--tool cursor`                | `cursor-agent -p`                            | ⚠️ needs Auto-review run mode enabled in cursor settings (no headless flag) | ⚠️ same                                                                                 |
| `--tool llm`                   | `llm`                                        | ✅ `llm` runs no tools at all, so it can't block — it just prints the JSON  | ❌ `llm` runs no tools — use classic mode                                               |
| `--tool antigravity`           | `agy --print-timeout 30m`                    |              ⚠️ add `--dangerously-skip-permissions` yourself               | ✅ auto-adds `--dangerously-skip-permissions`                                           |
| `--exec "<cmd>"` (no `--tool`) | anything else, e.g. `--exec "llm -m gpt-4o"` |                ⚠️ add your tool's auto-approve flag yourself                | ✅ auto-adds it if the command's first word names a known tool, else ⚠️ add it yourself |

The root command's inline `--review` (see [Inline](#inline-start-the-session-and-review-it-in-one-command) above) auto-adds the flag in **both** classic and skill mode — its classic mode also drives the AI through `branchdiff agent` commands, unlike `auto`'s.

#### Token/cost tracking — when it turns on, and with `--exec` specifically

Four tools report usage today: `claude`, `codex`, `antigravity`, `opencode`. There are three ways a pass ends up tracked:

- **`--tool <one of the four>`** — always tracked. The tool's machine-readable output flag (e.g. claude's `--output-format stream-json --verbose`) is appended automatically, same as its autonomy flag in skill mode.
- **A bare `--exec "<cmd>"`, no `--tool`** — tracked automatically **when the command's own first word names one of the four tools** (`claude`, `codex`, `agy` for antigravity, or `opencode`) — env-prefix assignments in front of it (`CLAUDE_CONFIG_DIR=~/.claude-account1 claude -p ...`) are skipped when checking, and a path is reduced to its basename (`/usr/local/bin/claude` still matches). Only the exact first command word counts — never a substring anywhere in the string — so a wrapper script that merely mentions a tool's name (`my-claude-wrapper.sh`) is **not** detected, and nothing about a genuinely custom command changes. A line prints when this fires (`Detected claude → tracking token/cost usage`), so it's never silent. Any other first word (a wrapper, `gemini`, `cursor-agent`, `llm`) stays untracked, same as always — there's no usage flag to add for those.
- **`--tool <name> --exec "<custom command>"` together** (the "tool family + custom launcher" pattern below) — also tracked, off `--tool`'s name, even though `--exec` overrides the actual command. Same reasoning `--skill`'s autonomy-flag lookup already uses for this combination.
- **`--usage-tool <name>`** (explicit) always wins over anything the above would have picked, and works with any `--exec` regardless of what its first word is — this is the one way to track a custom wrapper around a supported tool.

None of this changes what actually runs — only whether branchdiff also asks for and parses machine-readable output alongside it. If detection ever guesses wrong for your setup, `--usage-tool` is the escape hatch.

#### Classic vs skill mode — why both need auto-approve

Root's inline `--review` instructs the AI to run `branchdiff agent comment`/`general-comment` commands itself in **both** classic and skill mode, with a JSON block on stdout as classic mode's fallback branchdiff actually parses; `auto`'s classic mode is JSON-only and never needs this. Run headless, a CLI with approval prompts on blocks on those tool calls and posts nothing usable — a silent or garbled result, not a clean JSON-only review. So every tool that needs it also needs unattended tool access: `auto --skill`/`--resolve` and root's `--review` (either mode) all auto-add the known tool's flag — from `--tool <name>` or sniffed from `--exec`'s first word — logging what was added, plus a reminder to set up a deny-list for that tool (project-level and global permission settings) before relying on this for real reviews; `auto`'s classic mode never appends it, so add it to `--exec` yourself there. branchdiff warns if it looks missing wherever it can't auto-add it. Each auto-approve flag runs the AI unattended, which is why skill/resolve-mode `auto` reviews go in an isolated `.worktrees/` checkout — root's inline `--review` isn't gated on `--worktree` the same way, but the same unattended-tool-access risk to your working tree applies without it.

#### Using your own account, a wrapper, or any custom tool

`auto` runs the AI as a child process that **inherits your shell's environment**, and it launches the command through `sh -c`. That gives you three ways to point it at your own setup — no branchdiff config needed. These apply to whichever CLI you use; the examples happen to use one, but the mechanism is the same for `gemini`, `opencode`, `codex`, or your own binary.

- **A specific account, profile, or config directory (env-prefix).** Anything you export before `branchdiff` reaches the AI, so use whatever env var your tool reads for its account/profile. For example, a CLI that isolates each account in its own config dir (Claude Code uses `CLAUDE_CONFIG_DIR`; other tools have their own):

  ```bash
  # reviews as account1's config, leaves account2 untouched
  CLAUDE_CONFIG_DIR=~/.claude-account1 branchdiff auto --tool claude --skill --review
  ```

  `--tool <name>` still supplies the right invocation _and_ the skill-mode autonomy flag; the env var just selects which account/profile runs it. Set it once with `export` (or in the surrounding script) to apply it to a whole `--watch` session.

- **A tool family plus a custom launcher (`--tool` + `--exec` together).** When you need to override _how_ the tool is launched but still want the family's skill-autonomy flag added for you, pass both — `--exec` sets the command, `--tool` names the family:

  ```bash
  branchdiff auto --tool claude \
    --exec "CLAUDE_CONFIG_DIR=~/.claude-account1 claude -p" --skill --review
  # runs your exact command, and (skill mode) still appends that family's auto-approve flag
  ```

- **Any other binary or wrapper script (`--exec` alone).** Point `--exec` at any command — an absolute path, a `$PATH` executable, or your own wrapper. In skill mode add the auto-approve flag yourself (branchdiff warns if it looks missing):

  ```bash
  branchdiff auto --exec "/path/to/my-reviewer --headless" --skill --review
  ```

> **Shell aliases won't work here** (including under cron) — `auto` launches through a non-interactive `sh -c`, which never loads `~/.bashrc`, so `--exec "my-cli-account1"` fails with "not found". Use the **env-prefix** form above instead, or turn the alias into a tiny wrapper script on your `$PATH` and pass that to `--exec`. A renamed binary (you invoke `claude` as `claude-account1`) works the same way: `--exec` runs it, and adding `--tool claude` alongside still gets you that family's auto-approve flag.

<details>
<summary>Technical breakdown — aliases, wrapper scripts, and cron</summary>

A bare shell alias resolves to nothing under `sh -c`, so turn it into a wrapper script instead (`#!/bin/sh` + `exec env <YOUR_ENV_VAR>=<value> <your-cli> "$@"`) and pass that script to `--exec`.

For a renamed or wrapper binary (`--tool` only accepts its seven preset names, so `--tool claude-account1` errors out naming the known list):

```bash
branchdiff auto --tool claude --exec "claude-account1 -p" --skill --review   # runs claude-account1, still auto-adds --dangerously-skip-permissions
branchdiff auto --exec "claude-account1 -p" --review                          # standalone — add the auto-approve flag yourself in skill mode
```

Under cron, the env-prefix and wrapper-script forms survive unchanged — the `--exec` value is baked verbatim into the schedule, so nothing cron-specific to set up. One caveat per form:

- **env-prefix in `--exec`** — works as-is, but the value lands in the generated per-schedule script (`~/.branchdiff/cron-scripts/<cronId>.sh`) in plain text, so put a config-dir or account selector there, not a raw API key. A key you `export` in `~/.zshrc`/`~/.bashrc` already reaches the tool at every fire via branchdiff's login-shell wrap — no crontab edit needed.
- **wrapper script on `$PATH`** — its directory (e.g. `~/.local/bin`) must be on the `PATH` of the shell running `cron add`, since that `PATH` is snapshotted into the schedule and resolves the wrapper at every fire. The wrapper carries the env, so there are no `VAR=value` crontab lines to add.

Full env story at [Cron doesn't inherit your shell's `PATH` or env vars](#cron-doesnt-inherit-your-shells-path-or-env-vars).

</details>

#### Controls

| Flag                                  | Default                                                    | What it does                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--review`                            | off — asks                                                 | Skips the selection prompt and reviews every matching PR. Without it, PRs that need review are listed once — pick several with comma-separated numbers, `a` for all, or `q` to quit; in a non-interactive shell `auto` refuses rather than guessing.                                                                                                                                                             |
| `--notify`                            | off                                                        | Desktop notification when a review starts, finishes, is pushed, or fails. Silently skipped if your system has no notifier.                                                                                                                                                                                                                                                                                       |
| `--push`                              | off                                                        | Pushes that PR's comments (and, if set, the verdict comment below) to the remote. Without it, everything stays local.                                                                                                                                                                                                                                                                                            |
| `--approve [level]`                   | off; 1 if bare                                             | Always writes a local verdict comment reasoning about whether to approve. `level` (1-5, default 1) sets how strict the gate is. Actually approving on the remote additionally requires `--push`. Full gating rules in [Setting a PR verdict](#setting-a-pr-verdict-approve-level-request-changes-level) below.                                                                                                   |
| `--request-changes [level]`           | off; 1 if bare                                             | Same idea, for requesting changes — same `level` as `--approve` (the two must agree if both are set). See [Setting a PR verdict](#setting-a-pr-verdict-approve-level-request-changes-level) below.                                                                                                                                                                                                               |
| `--watch [min]`                       | off (single pass); 10 if bare                              | Keep looping every `<min>` minutes (`--watch 10`), or every 10 by default (`--watch` alone). Ctrl-C stops cleanly. Each cycle re-resolves the repos, so one cloned into the parent directory mid-run joins the next cycle.                                                                                                                                                                                       |
| `--repo-paths <paths>`                | this directory if it's a repo, else its direct child repos | Repos to review — comma-separated and repeatable, absolute, relative or `~/…`. A path that is itself a repo means that repo; any other directory expands to its **direct** child repos (one level down, never recursive). A path that doesn't exist stops the run.                                                                                                                                               |
| `--repo-concurrency <n>`              | 4 (clamped 1-16)                                           | How many repos are scanned at once. Reviews still run one repo at a time.                                                                                                                                                                                                                                                                                                                                        |
| `--keep-servers <n\|all>`             | every server in a single repo; 4 in a multi-repo run       | How many session servers this run **leaves alive after each cycle** — not a cap on how many are alive during one (a 12-PR cycle holds up to 12, then retires the oldest once every review has finished, never mid-review). Ctrl-C skips the sweep; use `branchdiff killall` to clean up.                                                                                                                         |
| `--source` / `--dest`                 | any                                                        | Branch filters — comma-separated globs (`feature/*`) or `/regex/`.                                                                                                                                                                                                                                                                                                                                               |
| `--worktree`                          | off                                                        | Runs each reviewer in a `.worktrees/` checkout so your working tree is untouched.                                                                                                                                                                                                                                                                                                                                |
| `--worktree-remove`                   | off                                                        | Removes that worktree after each review (kept by default; kept + warned if it holds untracked/modified files).                                                                                                                                                                                                                                                                                                   |
| `--fresh`                             | off                                                        | Archives existing local comments before each review.                                                                                                                                                                                                                                                                                                                                                             |
| `--parallel <n>`                      | 1 (sequential)                                             | Reviews up to `n` of the selected PRs at once instead of one at a time. Requires `--worktree` — otherwise concurrent PRs would race checking out the same working tree.                                                                                                                                                                                                                                          |
| `--no-skip`                           | off (skips reviewed)                                       | Makes every matching PR eligible again, even one already reviewed at its current commit. Use it when a prior review recorded state but posted nothing (e.g. the AI was permission-blocked) — a successful re-review re-stamps the commit and normal skipping resumes.                                                                                                                                            |
| `--skip-author`                       | off                                                        | Drops PRs you opened yourself before they reach the candidate list, matched by the authenticated user (your GitHub login / Bitbucket uuid), so `auto` never offers to review your own work. Best-effort — a PR whose author can't be determined is kept, and if your own identity can't be resolved nothing is skipped.                                                                                          |
| `--max-files <n>` / `--min-files <n>` | any size                                                   | Skips a PR changing more than `n` (or fewer than `n`) files.                                                                                                                                                                                                                                                                                                                                                     |
| `--max-lines <n>` / `--min-lines <n>` | any size                                                   | Same, on diff lines — additions + deletions together.                                                                                                                                                                                                                                                                                                                                                            |
| `--skill`                             | off                                                        | Drive the built-in "branchdiff" review skill instead of the context+JSON pipe — no install needed, see below.                                                                                                                                                                                                                                                                                                    |
| `--skill-name <name>`                 | —                                                          | Drive a custom skill instead (must already be installed via `skill add`; implies `--skill`).                                                                                                                                                                                                                                                                                                                     |
| `--additional-skill <name>`           | —                                                          | Merge another installed skill's guidance into the same pass (repeatable; implies `--skill`).                                                                                                                                                                                                                                                                                                                     |
| `--prompt <text>`                     | —                                                          | Extra instructions passed to the AI for this run — merged into the skill prompt, or forwarded as `review run --prompt` in classic mode. It's **advisory, not a filter**: `--prompt "skip ai/**/plans"` _asks_ the reviewer to ignore those paths; branchdiff still sends the full diff. Quote it so your shell keeps it intact — use double quotes if the text has an apostrophe (`--prompt "don't touch ai/"`). |
| `--prompt-file <path>`                | —                                                          | Reads the same extra instructions from a file; its text comes first, then any `--prompt` text. An unreadable file stops the run before any repo is scanned. |
| `--stack`                             | off                                                        | Injects the immediate ancestor PR's diff summary + description as read-only context, for any PR whose base branch is itself another open PR — see [Stacked PRs](#stacked-prs-ancestor-context-stack) above. Applies to the review pass only (classic and `--skill` alike); no effect on `--resolve`.                                                                                                             |
| `--resolve`                           | off                                                        | After the review pass, drive the built-in "branchdiff" resolve skill: the AI fixes open threads locally and resolves them. Local only — nothing is committed or pushed. Works even without `--skill` (resolves whatever's already open on top of the classic review pass).                                                                                                                                       |
| `--resolve-skill-name <name>`         | —                                                          | Drive a custom resolve skill instead (must already be installed via `skill add --type resolve`; implies `--resolve`).                                                                                                                                                                                                                                                                                            |
| `--additional-resolve-skill <name>`   | —                                                          | Merge another installed resolve skill's guidance into the same pass (repeatable; implies `--resolve`).                                                                                                                                                                                                                                                                                                           |
| `--resolve-prompt <text>`             | —                                                          | Extra instructions merged into the resolve prompt only (separate from `--prompt`, which is the review pass's).                                                                                                                                                                                                                                                                                                   |
| `--resolve-prompt-file <path>`        | —                                                          | `--resolve-prompt` read from a file — file text first, then any `--resolve-prompt` text. |

A PR is re-reviewed only when non-merge commits land on it after the last review, so a `--watch` loop stays quiet until there's actually something new.

#### Skipping PRs by size

`--max-files`, `--min-files`, `--max-lines` and `--min-lines` gate on how big a PR is, so a 900-file dependency bump goes to a human and a one-word typo fix doesn't cost an AI pass at all. Each bound is optional and they compose (`--max-files 200 --max-lines 4000`), the bounds are inclusive, and "lines" means additions + deletions. The measurement is the **whole PR against its base**, not the increment since the last review — a PR over the bound stays skipped as it grows. A size skip is a normal outcome, so the run still exits `0`.

<details>
<summary>Technical breakdown</summary>

Each skip says which flag rejected it and by how much: `skip  github#412 — 412 files changed, over --max-files 200`. Across several repos the individual lines give way to one tally (`skip  6 PRs outside the size bounds (--max-files 200)`), the same way `--skip-author` reports.

It's cheap by construction: the size comes from the PR listing wherever the forge includes it (GitHub does, at no extra request), otherwise from one local `git diff --shortstat` against the base the scan just fetched — and it's measured only for the PRs that were about to be reviewed anyway, after every cheaper filter has already pruned the list. With no bound set, nothing is measured at all. A PR whose size can't be determined (a fork whose head was never fetched) is reviewed rather than dropped, the same way an unknown author is kept.

</details>

#### Re-reviewing a PR whose review failed

A review is recorded against the PR's current commit as soon as it completes — and a run that _completed but posted nothing_ (say the AI was blocked on permissions and exited cleanly) still counts, so the next cycle reports `skip — no new commits since last review`. To make those PRs eligible again, add **`--no-skip`**: it ignores the "already reviewed" check for every matching PR, and a successful re-review re-stamps the commit so normal skipping resumes.

<details>
<summary>Technical breakdown</summary>

The state is one small file per PR under `~/.branchdiff/<repo>/pr-review-*`, keyed by `<platform>#<number>` — deleting it has the same effect as `--no-skip` if you'd rather reset without reviewing.

</details>

#### When the AI reviewer itself errors

If `claude`/`codex`/`gemini`/`--exec` exits non-zero — a subscription or billing issue, an invalid or missing API key, rate-limited (429), overloaded (529), a network error, or the command not found on `PATH` — the per-PR failure line and the `--notify` toast name the reason and a one-line fix. Transient ones (rate-limit, overload, network) note that the next `--watch` cycle retries on its own; the rest need you to act (re-auth, resolve billing, fix `--exec`/`--tool`, or raise `--timeout`). An unrecognised failure still shows the reviewer's clipped output, just without a named reason.

One reason is named separately from a plain "command not found": the AI itself started and ran (`--exec`/`--tool` resolved fine), but its own tool-use sandbox couldn't resolve `branchdiff` — a different binary than `--exec`/`--tool`, so the fix isn't "check `--exec`/`--tool` and PATH" the generic not-found hint gives. branchdiff already hands the AI its own install location as both an env var and a literal `export PATH=...` line inside every review/resolve prompt specifically so it can self-heal past a sandbox that drops inherited env; this failure line means even that didn't land, and points at retrying once (often a one-off sandbox glitch) or installing `branchdiff` globally so it's on this machine's default PATH regardless of what the sandbox strips.

#### When a PR's session fails to start

A PR can also fail before the AI reviewer ever runs, while `auto`/`review run --url` is checking it out into a session — a `git`/`gh` problem, not an AI one. The failure line shows the actual error plus a one-line fix: `gh auth login` for an unauthenticated GitHub CLI, `git worktree prune` (or `branchdiff killall`) for a stale worktree lock left by an earlier interrupted run, a wait-and-retry for a rate limit, installing `gh` if it's missing, or setting `BITBUCKET_USERNAME`/`BITBUCKET_API_TOKEN`. This is reported separately from the AI-reviewer errors above, so a checkout problem is never shown as an AI/Claude auth issue.

#### Picking which PRs to review

Instead of asking about each PR one at a time, `auto` lists every matching PR that needs review once, numbered:

```
[1] github #142 feature/login → main — never reviewed
[2] github #144 fix/timeout → main — new commits
Review which? (numbers comma-separated, 'a'=all, 'q'=quit)
```

Type `1,2` to review both, `1-5` for an inclusive range (or mix them: `1-5,9`), `a` for everything listed, or `q` to quit the cycle without reviewing anything. With several repos in scope the list is grouped under per-repo headings and numbered straight through, so a range picks one repo's PRs in a few keystrokes. PRs left off the list are skipped for that cycle (they're asked about again next time, e.g. under `--watch`). `--review` skips this prompt entirely and reviews everything that needs it.

#### Reviewing several PRs at once — `--parallel <n>`

By default, selected PRs are reviewed one at a time (`--parallel 1`, unchanged from before). Pass `--parallel <n>` to review up to `n` of them concurrently instead — useful when you've picked several PRs and don't want to wait for each one in turn. It requires `--worktree`: each concurrent PR needs its own isolated `.worktrees/pr-<n>` checkout, otherwise two PRs being checked out at the same time would race on your one working tree.

```bash
branchdiff auto --tool claude --worktree --parallel 3 --review
```

#### Driving an actual skill instead of the JSON pipe

By default `auto` pipes diff context to `--exec`/`--tool` and parses review JSON back — the same protocol `review run` uses. Pass `--skill` to switch to skill mode instead: the AI receives the review skill's own instructions (severity tags, analysis passes, session-isolation rules) as its prompt and posts comments itself via `branchdiff agent ...`, so there's nothing to import.

```bash
branchdiff auto --tool claude --skill                                    # built-in skill, no install anywhere
branchdiff auto --tool claude --skill-name security-focused              # a skill you generated yourself
branchdiff auto --tool claude --skill --additional-skill security-focused --prompt "skip files under ai/"
```

- **`--skill`** uses the instructions this package ships internally — nothing is written to `.claude/skills` or anywhere else; it's read straight from source and piped to the AI, so it works with zero setup.
- **`--skill-name <name>`** is for a skill you generated with `branchdiff skill add --name <name>`. Since that content is yours, `auto` requires it to already be installed and exits with an error (naming the exact `skill add` command) if it isn't — it never guesses.
- **`--additional-skill <name>`** folds another _installed_ skill's guidance into the primary pass rather than running it separately — useful for a specialized skill (e.g. security-focused) that doesn't know branchdiff's own comment/resolve commands but adds a review angle worth including.

#### Adding a resolve pass — `--resolve`

After the review pass above (skill or classic — whichever ran), `--resolve` drives the built-in "branchdiff" resolve skill: the AI reads the session's open threads, fixes the code, and resolves them as it goes. It's **local only** — no commit, no push, matching the resolve skill's normal stance. `--resolve` works on its own too — no `--skill` required — resolving whatever threads are already open on that session:

```bash
branchdiff auto --tool claude --resolve                                     # classic review, then resolve
branchdiff auto --tool claude --skill --resolve                             # skill review, then resolve — one session
branchdiff auto --tool claude --resolve --resolve-prompt "leave TODOs alone" # extra resolve-only instructions
```

- **Without `--worktree`,** resolve edits your **actual working tree** — uncommitted, but real. That's expected, not a mistake; just know where the fixes land.
- **With `--worktree`,** fixes land in the same throwaway `.worktrees/pr-<n>` checkout the review pass used (one checkout, shared by both passes) — inspect or extract them manually. `--worktree-remove` still refuses to delete a worktree the resolve pass left dirty (kept + warned), so fixes are never silently thrown away.
- **`--resolve-skill-name`/`--additional-resolve-skill`** mirror `--skill-name`/`--additional-skill` exactly, but for the resolve pass, and need an already-installed `<name>-resolve` skill (`branchdiff skill add --name <name> --type resolve`).
- A resolve pass never advances the "last reviewed" marker on its own — it rides on the same commit-SHA stamp the review pass already sets, so a PR with only local fixes (no new remote commits) is correctly left out of the next `--watch` cycle until the author pushes.

#### Setting a PR verdict — `--approve [level]` / `--request-changes [level]`

These two flags decide whether a PR should be approved or have changes requested, and **always** create a local verdict comment explaining the decision — independent of `--push`. Actually setting the PR's review state (approved / changes requested) on GitHub or Bitbucket additionally requires `--push`; without it, you get the reasoning as local commentary only, and branchdiff never touches the remote review state:

```bash
branchdiff auto --tool claude --request-changes                                 # local-only verdict comment, no remote push or PR state change
branchdiff auto --tool claude --push --request-changes                     # only ever requests changes, never auto-approves
branchdiff auto --tool claude --push --approve --request-changes      # full auto-verdict: whichever applies
branchdiff auto --tool claude --push --approve 2 --request-changes 2  # gate at level 2: also blocks on open [suggestion] threads
```

- **The gate has an optional severity level, 1-5 (bare flag = 1).** Level 1 is today's default: any OPEN thread tagged `[must-fix]` blocks. Each step up also blocks the next severity tag — 2 adds `[suggestion]`, 3 adds `[nit]`, 4 adds `[question]` — and 5 blocks any open thread at all, tagged or not. If both flags are set, they must name the same level; branchdiff refuses to guess between two different ones.
- **The gate is deterministic, not the AI's opinion.** `auto` decides this itself from the session's actual open threads after the pass — an LLM never gets to self-report "this looks safe to approve". Two things block approval: any OPEN thread at or above the chosen severity level (from the AI or a human), **and** any OPEN thread a human started at all, tagged or not — an unresolved human comment is exactly the kind of thing an automated approval must never paper over. The one exception is a bare status remark with no actual feedback in it ("PR Updated", "LGTM", "done", "+1"), which never blocks on its own.
- **Either flag alone still covers both outcomes — just not both as actions.** With only `--request-changes` set: a blocked PR gets an actual `request-changes` call (with `--push`), but a clean one does **not** get auto-approved — the verdict comment instead says "recommend approving this", so a human still sees the pointer. Symmetric with only `--approve` set.

<details>
<summary>Technical breakdown — how the AI reconciles prior threads before deciding</summary>

Before deciding, the AI reconciles **every** open thread from an earlier pass — not just `[must-fix]`-tagged ones, and this check is a property of the thread state itself, not of any particular skill or format: it applies the same way whether the default skill, a custom `--skill-name`, or classic JSON mode is driving the review, regardless of who opened a thread. It judges each by what the comment describes against the current code, never by the thread's stored line number — commits shift lines, so a fix can now sit at a different line, or even a different file, than the one originally flagged.

It checks the thread's **last** comment first: if a human's own most recent reply signals agreement or closure ("fixed", "done", "lgtm", "wontfix", "please close"), the thread is resolved directly, quoting them — the commenter already made the call. Otherwise what the AI may _do_ about a fixed one depends on who opened it: its own prior finding (`author.type` "agent") gets resolved directly (`branchdiff agent resolve` in skill mode, a `resolves` entry in classic mode's JSON); anyone else's (`author.type` "user") never gets resolved, even when the fix is obvious — instead the AI replies with a suggestion so the human still gets a pointer, but the thread stays open, and blocking, until they close it themselves. This is what makes the verdict converge correctly across cycles instead of staying stuck on stale findings, without the tool ever closing someone else's discussion for them without their say-so.

Classic (JSON) mode runs with `--mode full` under the hood when either flag is set, so the AI's context includes prior open threads to reason about — nothing else about classic mode changes.

The verdict comment and the PR-state change are two separate steps: the reasoning is created as a normal local comment and travels to the remote via `--push`'s `sync push`; setting the actual PR state reuses `branchdiff pr approve`/`branchdiff pr request-changes` (see [Agent command reference](#agent-command-reference)) with no comment body of its own. A failed verdict call prints the real error live (e.g. GitHub's "cannot approve your own pull request") instead of a bare "failed". If `sync push` fails, the verdict comment stays local but the remote approve/request-changes call is skipped.

</details>

#### Everything together — a watched, parallel, skill-driven review

```bash
branchdiff auto --tool claude --dest development --source 'BDN-*/dev*' \
  --parallel 3 --worktree --notify --watch 5 --skill \
  --prompt "don't check ai/**/plans"
```

This keeps running until you Ctrl-C. Each cycle it:

1. `git fetch --prune`, then lists every open PR whose **source** matches `BDN-*/dev*` and whose **destination** is `development` and that picked up non-merge commits since its last review.
2. Prompts you once — `Review which? (numbers, 'a'=all, 'q'=quit)` — since there's no `--review` (add it to skip the prompt and review everything matched; needed if nobody's at the terminal to answer each cycle).
3. Reviews your picks **up to 3 at a time** (`--parallel 3`), each inside its own `.worktrees/` checkout (`--worktree`, required for `--parallel > 1`) so your working tree is never touched.
4. Runs in **skill mode** (`--skill`): the built-in "branchdiff" review skill's instructions are piped to `claude -p`, which posts its own comments via `branchdiff agent` — no JSON to import. `--prompt` is merged into that skill prompt, _asking_ the reviewer to skip `ai/**/plans` (advisory — the full diff is still sent).
5. Fires a **desktop notification** (`--notify`) on each review's start/finish/failure — and, in a `--watch` loop without `--review`, when a new cycle has PRs waiting for your selection (so you're not stuck watching the terminal).
6. Waits **5 minutes** (`--watch 5`), then repeats — staying quiet unless a matching PR has new commits.

Comments stay local unless you add `--push`. Worktrees are kept after each review unless you add `--worktree-remove`.

#### Aliasing it

A command this long is worth a shell alias so you can just type its name from the repo. Add to `~/.bashrc` / `~/.zshrc`:

```bash
alias branchdiff-auto-cd='branchdiff auto --tool claude \
  --notify --skill \
  --dest main --source "feature/*,fix/*" \
  --parallel 3 --worktree --watch 5 \
  --prompt "skip generated files"'
```

Run `branchdiff-auto-cd` from any repo checkout to start the same watched, parallel, skill-driven loop. Swap `--dest`/`--source` for your own branch naming, and `--prompt` for whatever instructions matter to your repo — or keep several aliases (one per repo/config) side by side. The single quotes keep the alias literal, so the backslash line continuations above are safe to use.

#### Tips

Alias a variant on top of the base alias instead of duplicating flags (`alias branchdiff-auto-c1='branchdiff-auto-cd --exec "..."'`), and tack extra flags onto any alias at the terminal for a one-off run (`branchdiff-auto-cd --no-skip --push`) — both expand and merge correctly.

> **Skill mode needs unattended tool access.** In skill mode the AI runs `branchdiff agent` commands _itself_. Headless (`claude -p`), a CLI with permission prompts on will block on approvals nothing can grant and post nothing — a silent "0 comments". `--tool claude` handles this for you: in skill mode it appends `--dangerously-skip-permissions` (safe — each review runs in an isolated, detached `.worktrees/` checkout) and logs that it did — same if a bare `--exec "claude ..."` sniffs to a known tool. Set up a deny-list for the tool (project-level and global permission settings) before relying on this for real reviews. If your `--exec` doesn't name a recognized tool, add the flag yourself: `--exec "claude -p --dangerously-skip-permissions"` (or scope it with `--allowedTools`). branchdiff warns if it looks missing.

### Unattended & cron scheduling

`auto` runs in the foreground by default, tied to the terminal that started it — close the SSH session and it's gone. `--detach` forks it into the background instead: the terminal returns immediately, output goes to a session-scoped log file, and the process survives the shell closing.

```bash
branchdiff auto --tool claude --review --detach              # one background cycle, then exits
branchdiff auto --tool claude --review --detach --watch 10   # keeps looping in the background
```

`--detach` requires `--review` — an unattended background process can never answer the PR-selection prompt. Against a discovered `--repo-paths` folder it also requires `--yes` (the backgrounded process has no terminal to confirm discovery, and a detached `--watch` can't come back to re-prompt for a repo cloned in later) — naming repos explicitly skips that, same as a foreground run. It prints a session id, pid, and log path:

```
Started detached auto session a1b2c3d4-e5f6-7890-abcd-ef1234567890 (pid 4821).
  Log: ~/.branchdiff/auto-sessions/a1b2c3d4-e5f6-7890-abcd-ef1234567890.log
  branchdiff auto attach a1b2c3d4-e5f6-7890-abcd-ef1234567890   # follow it live (once available)
```

Add [`--log`](#run-logs-log) and that log becomes a date-filed run log you can list, read and delete by run — worth it for a run you'll come back to hours later. (Either way the file is timestamped and capped — 10 MB by default, or whatever size you hand `--log`; the plain session log just isn't date-filed or listable by run.)

#### Run logs — `--log`

A foreground `auto` writes to the terminal and nothing else; scroll it away or close the window and it's gone. `--log` records the run to a file as well:

```bash
branchdiff auto --tool claude --review --log              # foreground: terminal AND file
branchdiff auto --tool claude --review --detach --log     # background: one timestamped file
branchdiff auto --tool claude --review --log 5MB          # foreground, capped at 5 MB instead of 10
branchdiff auto cron add --start "0 10 * * 1-5" --end "0 20 * * 1-5" \
  --repo-paths "~/work" --tool claude --review --log      # every fire, recorded
```

Every line is a UTC timestamp, a level, then the text — colour codes stripped, columns fixed, so `grep`/`awk`/`cut` work on it as well as your eyes do:

```
2026-09-03T12:53:01.724Z INFO  branchdiff auto — 6:53:01 PM
2026-09-03T12:53:01.812Z INFO    github #12 feat/api → main  review
2026-09-03T12:53:01.846Z WARN    skip — no remote
2026-09-03T12:53:04.031Z ERROR Error: gh not authenticated
```

Logs are filed by the day they ran, so one day's runs sit together:

```
~/.branchdiff/auto-logs/2026-09-03/fg-4821/18-53-01.724.log
                        ~~~~~~~~~~ ~~~~~~~ ~~~~~~~~~~~~
                        date       run id  time it started
```

The run id is the session id for a `--detach`/cron run, or `fg-<pid>` for a foreground one — the same id [`auto list`](#managing-sessions) shows, which is how that listing points straight at the run's log.

| Command                                        | Does                                                                                                                                                                                                             |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `branchdiff auto log list`                     | Every recorded run, grouped under the day it ran, with size and the time of each file. `--date 2026-09-03` narrows to one day; `--json` for scripts (each run carries its `date` and whether it's still `live`). |
| `branchdiff auto log view --id <runId>`        | Prints that run's log, oldest file first. `--lines <n>` prints just the tail of a long `--watch` run's log.                                                                                                      |
| `branchdiff auto log delete --id <runId>`      | Removes that one run's logs, on every day it recorded any.                                                                                                                                                       |
| `branchdiff auto log delete --date 2026-09-03` | Removes a whole day.                                                                                                                                                                                             |
| `branchdiff auto log delete`                   | Removes all of them.                                                                                                                                                                                             |

Deleting asks first, and `--force` skips the prompt — see [Destructive commands ask first](#destructive-commands-ask-first). A run that's still going is never deleted out from under itself; stop it first. `branchdiff info` reports how much space these logs take.

**A log stops growing at its cap.** The cap is 10 MB by default, or any size you hand `--log` as its optional value — `--log 5MB`, `--log 500KB`, `--log 1GB`, or a bare number of bytes (`--log 2000000`), with 100 KB the smallest cap accepted; a size below it, or one that doesn't parse, is refused before the run starts. The cap travels with the flag into `--detach` and cron schedules. Past the cap, only the middle is dropped: the run's start — the invocation, flags and earliest output — and its most recent lines both stay, with a line in between naming how much was removed, so a `--watch` run left recording for days can't quietly fill the disk, and the command that started it is never the part that goes missing.

**An existing cron schedule keeps no log until you re-add it.** A schedule's flags are baked into its generated script when you run `cron add`, so adding `--log` to your shell history changes nothing about a schedule already registered: `auto cron remove --id <cronId>`, then `cron add` again with `--log`. Existing schedules keep working exactly as before in the meantime.

<details>
<summary>Technical breakdown</summary>

**What gets captured.** `auto` does its work by running `review run`, `sync push` and `pr comment` as child processes and echoing their output; the log captures those too, not just `auto`'s own lines. Output is written a whole line at a time — a child's output arrives in chunks that don't align to line boundaries, and timestamping a fragment would split one message across two records. Blank spacer lines are dropped rather than written as empty timestamped rows.

**Levels.** `INFO` is anything on stdout. `WARN` and `ERROR` come from which console call produced the line, not from guessing at its text — so `skip — no remote` is recorded as a warning even though it never says "Warning:". Output relayed from a child process, where that distinction isn't available, falls back to reading the `Error:`/`Warning:` headline and letting the indented detail lines under it inherit that level.

**Size cap.** One file stops growing past its cap — the size `--log` was given (KB/MB/GB or a bare byte count, parsed once at startup so a bad value never starts a run; 100 KB is the floor, since below it the head share and marker line the cap machinery reserves can't both fit), or 10 MB when it was given none. The tee keeps an in-memory byte count (no `stat` per write — a chatty child emits hundreds of appends a second) and, once it passes the cap, the file is rewritten keeping a bounded head — up to a fifth of the cap, enough to comfortably outlast the invocation/flags header and the run's earliest output — plus as much of the tail as fits once room for the marker line itself is set aside, with that line naming how much of the middle was dropped and how much of the tail survived. The rewrite trims to 90% of the cap rather than to the cap itself, so there's real headroom for new output before the file needs capping again — without that, a chatty run would sit right up against the cap and re-trigger this same whole-file rewrite on nearly every subsequent write. Both cuts land on a line boundary — the head at the last one at or before its budget, the tail at the first one at or after its own — falling back to a byte-wise cut only when the relevant side has no line boundary to land on at all (one enormous unbroken line). Because the head is always read from the start of the file, it survives every later cap unchanged; only the middle between it and the growing tail keeps shrinking. The byte count re-syncs from the file each time the cap fires.

**Clocks.** The date directory and the file name are both local wall-clock, read from one clock, so the path is a single coherent moment — the day you'd call it, at the time you'd call it. Every timestamp _inside_ the file is a full UTC ISO-8601 instant, so parsing is never ambiguous. A `--watch` run crossing midnight keeps the directory it started in rather than splitting in two.

**One file per detached run.** `--detach` already has to send the background process's output somewhere; with `--log` that somewhere _is_ the run's log file, so a detached run produces exactly one file rather than a raw copy beside a timestamped one. `auto attach <sessionId>` tails that same file, which means a detached run started with `--log` gets a timestamped `attach` as well. Anything that bypasses normal output — a crash trace — still lands in it, untimestamped, which is exactly where you'd want to find it.

**Without `--log`, the session log still goes through the same tee.** A `--detach`/cron run's `~/.branchdiff/auto-sessions/<sessionId>.log` gets the same timestamped lines and the same capping as a run log, at the 10 MB default — a size handed to `--log` shapes that run's log, and a session log belongs to a run that never asked for one. What `--log` adds is the date-filed layout and the list/read/delete tooling over it. A foreground run without `--log` writes only to its terminal.

**Re-used ids.** A foreground id is only unique while its pid is alive, so the OS handing out pid 4821 again next week produces a second `fg-4821` — under a different date directory, so the two never collide. `--id` addresses every log for an id; `--date` addresses one day's worth.

</details>

#### Managing sessions

| Command                       | Does                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `branchdiff auto list`        | Every running `auto`: foreground runs in other terminals too, alongside every `--detach`/cron session (id, repo(s), pid, mode, watch interval, log path). `--json` for scripts.                                                                                                                                                                                                                                       |
| `branchdiff auto attach <id>` | Read-only tail of that session's log — Ctrl-C stops watching only, never the session itself. An already-ended session prints its existing tail once and exits.                                                                                                                                                                                                                                                        |
| `branchdiff auto log list`    | The runs recorded with [`--log`](#run-logs-log), grouped by day. `auto list` also points at a running session's own log directly when it has one.                                                                                                                                                                                                                                                                     |
| `branchdiff auto stop <id>`   | Sends the same `SIGINT` a foreground Ctrl-C would — releases repo locks, retires servers, logs `Stopped.`. Stopping an id already gone is a clean no-op, not an error.                                                                                                                                                                                                                                                |
| `branchdiff auto stop <pid>`  | Same `SIGINT`, aimed at a **foreground** run by pid instead of a session id (a plain number is never a session id — those are UUIDs). Stopping your own pid, or a pid that's already gone, refuses/no-ops cleanly instead of erroring. The stopped run logs ``Stopped — requested from another terminal (`branchdiff auto stop`).`` instead of a bare `Stopped.`, so its own terminal shows it wasn't a local Ctrl-C. |
| `branchdiff auto stopall`     | Stops every live `auto` session in one call — registered, cron, or unregistered, across every repo (unscoped, like `killall`). Prints one line per session (stopped / already gone / failed) plus a summary count; a failure on one session never skips the rest. Nothing running is a clean, non-error message.                                                                                                      |

Sessions covering different repos (or repo sets) are fully independent — distinct session id, distinct log file, each repo's own lock. Stopping one never touches another.

A foreground `auto` (no `--detach`, no cron) has no session id or log file, but it still shows up in `auto list` — labelled `foreground`, with its pid and repos, plus a `branchdiff auto stop <pid>` hint printed right under it — so you can tell at a glance what's running and stop it from another terminal without hunting down the one that started it. Ctrl-C in that original terminal still works too; `attach` is for `--detach`/cron sessions only (those are the ones with a log to tail).

**`unregistered` sessions.** `auto list` (and the [Stats](#stats-dashboard) page's Auto sessions section) resolve "every live session" as the union of the session registry and every live per-repo lock — a lock held by a pid with no matching registry entry still shows up, flagged `unregistered`, rather than silently vanishing from the list. It's stoppable exactly like any other row (`auto stop <pid>`, the Stats page's per-row Stop, or `auto stopall`); the flag is informational only, surfacing a session whose registration write didn't land for whatever reason.

#### `--yes` — pre-approve the discovery/fresh prompts

A scripted or unattended run against a discovered folder still needs to answer `auto`'s discovery-consent prompt; `--yes` answers it as if you'd typed "yes" yourself, without needing a terminal:

```bash
branchdiff auto --repo-paths ~/work --tool claude --review --yes
```

Re-checked every `--watch` cycle (not just once at the start), so a repo cloned into `~/work` later stays covered too — this is what makes the cron scheduling below (which re-resolves `--repo-paths` forever) work unattended.

#### Scheduling with cron — `auto cron add/list/remove`

For "review PRs from 10am to 8pm on weekdays" (or any start/stop window), branchdiff manages a real cron schedule — crontab entries on Linux, a user LaunchAgent on macOS — tagged so it only ever touches its own lines:

```bash
branchdiff auto cron add --start "0 10 * * 1-5" --end "0 20 * * 1-5" \
  --repo-paths "~/work" --tool claude --review --push
branchdiff auto cron list                      # every branchdiff-managed schedule
branchdiff auto cron remove --id <cronId>      # removes both lines, stops a live session for it too
branchdiff auto cron removeall                 # removes every schedule, incl. orphaned entries/scripts
```

- `cron add` prints exactly what it just scheduled right under the confirmation — the crontab lines (Linux) or LaunchAgent plist paths (macOS) — so you can see it without a separate lookup.
- **Also from the browser** — the Stats page's Cron schedules panel (see [Stats / dashboard](#stats-dashboard)) lists every schedule live, alongside a Kill/Stop/Remove action per row, so day-to-day management doesn't need a terminal at all — `auto cron add`/`removeall` and the standing-trust prompt above still need the CLI.
- Naming repos explicitly (`--repo-paths "~/work/api,~/work/web"`) shows no prompt. Naming a **folder** shows a one-time **standing-trust** prompt first: any repo added to that folder _in the future_ gets reviewed/pushed/verdicted automatically too, not only the repos listed today. Declining writes nothing.
- **`--repo-paths` must be an absolute or `~/`-prefixed path, never a bare relative name.** `cron`/`crond` always runs jobs from `$HOME`, not the directory you were in when you ran `cron add` — a relative `--repo-paths "api,web"` looks fine when you add it, then silently does nothing at every single fire. This is the single most common cron setup mistake; see the Technical breakdown below for how to spot and fix it.
- **`--notify` under cron just works** — no env vars to add yourself. Run `cron add ...` with `--notify` from your normal desktop session (not `sudo`, not a headless SSH session) and toasts fire on schedule exactly like a foreground `--notify` run. Skip it on a genuinely headless server.
- **No catch-up.** A schedule only fires at the exact wall-clock minute it matches, and only while the scheduler itself is running — a minute missed to a sleeping/rebooting machine is skipped, never queued or replayed. Added the schedule after today's `--start` already passed? Today's window just doesn't run; see the Technical breakdown below for how to cover the gap by hand.
- **More than one window a day** (e.g. 11am–1pm _and_ 3pm–6pm)? Run `auto cron add` once per window — each gets its own tagged start/stop pair (`auto cron list` / `auto cron remove --id`), and both share each repo's lock so overlapping windows never double-review a PR.
- Unix only (launchd on macOS, `cron`/`crond` on Linux) — `--detach` itself has no such constraint. `--detach`/`--yes` join the other launch-wide `auto` config keys too — see [Config File](#config-file) below.

<details>
<summary>Technical breakdown</summary>

**Where the schedule actually lives.** Every scheduled flag/value, the forwarded env (`PATH`, `--notify`'s desktop vars), and the login-shell wrap go into a generated script, `~/.branchdiff/cron-scripts/<cronId>.sh` (macOS: same path, referenced from the START LaunchAgent's plist). The crontab START line itself is just `<cron> /bin/sh '<that script>'` — a small constant length regardless of how many flags the schedule carries, which keeps a flag-heavy `cron add` safely clear of the OS's crontab line-length cap (commonly ~1024 bytes). `cron remove`/`removeall` deletes the script along with the crontab/plist entries and any orphaned scripts left behind by a hand-removed entry; nothing to clean up by hand. The **start** entry runs a `--detach --watch` loop (`--yes` appended automatically) so it re-resolves `--repo-paths` live every cycle; the **end** entry runs `auto stop --cron-id <cronId>` (a silent no-op if the start job never fired or already crashed).

**Diagnosing the relative-path mistake.** With `cwd = $HOME`, `auto` exits immediately with "path does not exist" — and on a typical box with no mail transport agent, `cron` itself discards that error, so nothing appears anywhere: no toast, no log, no `auto list` entry. If a schedule seems to be doing nothing, compare `branchdiff auto cron list`'s `last start`/`last end` (a recent timestamp means it DID fire) against `auto list` and `~/.branchdiff/auto-sessions/` — no matching session/log almost always means this cwd mismatch. The same absolute-path requirement applies to the implicit "no `--repo-paths` given → use this directory" default.

**A line break in a scheduled value is flattened, not written raw**, so a `\n`/`\r` inside a free-text `--prompt` can't split the generated crontab line and break every single fire with a silent `sh` syntax error — `cron add` quotes every value through the same function, replacing any line break with a space, and warns when it does so. For a multi-line prompt, use `--prompt-file` (or `--resolve-prompt-file`) instead: the schedule stores the file's absolute path, never its content, so each fire reads the file as it is then — edit it and the next run uses the new text. If the file is gone when a run fires, that run stops with an error (and a desktop notification) rather than reviewing without its prompt.

**On macOS, schedules run via a per-user LaunchAgent, not crontab** — a plain crontab job needs Full Disk Access since Catalina or cron silently kills it before exec, so `cron add` sidesteps that entirely on macOS (`launchctl`-loaded, survives reboots, no manual setup step). The `--start`/`--end` vocabulary maps straight onto launchd's `StartCalendarInterval` fields; the two plists (`<cronId>.start`/`.end`) live in `~/Library/LaunchAgents`, logs in `~/.branchdiff/launchd/`. On an always-on Linux server, confirm `cron` itself resumes after a reboot with `systemctl is-enabled cron` (`sudo systemctl enable --now cron` if not) — there's no branchdiff-side mechanism to re-arm a window missed while the machine was down either way.

**Covering a gap by hand** (missed today's `--start`, or added the schedule late): fire the same invocation manually, dropping `--start`/`--end` and adding `--detach` yourself:

```bash
branchdiff auto --repo-paths "repo-a,repo-b" \
  --tool claude --review --push --skip-author --approve --request-changes \
  --keep-servers 0 --watch 10 --detach
```

This registers as a plain `manual` session (no `cronId`) sharing each repo's lock with the scheduled runs, so nothing double-reviews. The cron `--end` line only stops sessions tagged with its own `cronId`, so stop this one yourself when done (`branchdiff auto stop <sessionId>` from `auto list`). `auto list` shows every session — manual and cron alike — in one combined list, with a `mode` column (`manual` vs `cron (<cronId>)`) telling them apart; `auto cron list` shows schedules only (start/end expressions, next/last fire, running/waiting/idle), with no pid/log — that's what `auto list`/`attach` are for.

**Stopping and reconciliation.** `auto stop --cron-id <cronId>` resolves to the same stop logic as stopping by session id, and finds a schedule's live session even when its registry entry is missing, as long as its per-repo lock is still held. A session stopped this way, or by `cron remove`/`removeall`, logs which command asked for the stop in its own terminal, so it's never mistaken for a local Ctrl-C.

**Upgrading branchdiff under a live session.** A running `--detach`/cron session keeps executing the code it loaded at boot — upgrading the package on disk never reaches a live process, so every `--watch` cycle keeps using the old build until the session ends. `branchdiff --version` shows the on-disk version and can't tell you which build a long-running session actually booted; the session log's own startup line can — the `--tool <name> → --exec "<command>"` resolution is printed once at boot and frozen for the session's lifetime, so a flag missing from that line means the session predates it, whatever the installed version says. To pick an upgrade up mid-window, stop the session and re-fire the generated script by hand:

```bash
branchdiff auto stop <sessionId>          # from `auto list`
sh ~/.branchdiff/cron-scripts/<cronId>.sh # fresh process from the on-disk build
```

Stop **before** re-firing — the old session holds each repo's lock, and a second `auto` over the same repos exits with "every repo is already being reviewed" instead of starting. The manual fire gets a new session id (re-`attach` to the new one), but registers under the same `cronId` because the script exports it, so the cron `--end` line still closes it on schedule — identity is claimed at boot from the live registry, never pinned at `cron add` time. And if the next `--start` fire is soon anyway, do nothing: every fire execs the on-disk binary, so the next window picks the upgrade up by itself.

</details>

#### `--stop-at` — give a run a deadline

A `--watch` run otherwise keeps going until you Ctrl-C it, and a cron-scheduled one until you remove its schedule by hand. `--stop-at <deadline>` gives either one a time to stop on its own — an ISO 8601 datetime or an epoch-millisecond number:

```bash
branchdiff auto --watch 10 --tool claude --review --stop-at 2026-08-25T09:00:00Z
branchdiff auto cron add --start "0 9 * * 1-5" --end "0 20 * * 1-5" \
  --repo-paths "~/work" --tool claude --review --stop-at 2026-09-01T00:00:00Z
branchdiff prune-worktrees cron add --schedule "*/30 * * * *" \
  --repo-paths ~/work --stop-at 2026-08-29T09:00:00Z
```

It stops at the next cycle boundary once the deadline passes — never mid-review — and logs the reason. A cron-fired run additionally removes its own entire schedule once stopped, including a fire that lands after its own deadline (no review pass that time), so a schedule with a deadline never keeps firing past it. A one-shot run (no `--watch`) just validates the flag. `auto list`, `--json`, `/api/auto-sessions`, and the Stats page's Auto sessions section all show it as "stops at `<time>` (in `<duration>`)", switching to "stopping…" once a still-running session is past due; a cron schedule that carries `--stop-at` shows the same deadline next to its next-fire time, both in `auto cron list` and the Stats page's Cron schedules panel.

`prune-worktrees` takes the same flag with the same schedule-lifetime meaning: a fire that lands past the deadline removes its own schedule and prunes nothing, a manual `prune-worktrees --stop-at` run just validates the flag, and `prune-worktrees cron list` plus the same Stats panel show the deadline. It never governs what a run removes — only how long its schedule lives.

<details>
<summary>Technical breakdown</summary>

A deadline already in the past is a startup error for a manually-started run (exit 1, naming the parsed time) — a run that would never do anything is refused up front rather than silently no-op. A cron-fired run is the one exception: firing after its own deadline (the window's start job caught up with, or landed after, an already-passed deadline) is not an error — it performs the same clean stop-and-remove-schedule instead of a review pass, so a catch-up fire can never loop forever. Same contract for `prune-worktrees`: a scheduled fire past its deadline removes the schedule and exits 0 without a prune pass.

The fired process knows which schedule is its via an env var the generated script exports (`BRANCHDIFF_AUTO_CRON_ID` / `BRANCHDIFF_PRUNE_CRON_ID`) — the script is the single carrier that works identically under launchd and crontab, so removal stays scoped to the firing schedule's own namespace (a prune deadline can never remove an `auto` schedule or vice versa).

A deadline that passes with no live run to self-remove its schedule (the gap between one fire ending and the next starting) has no daemon watching for it — `auto cron list`, `prune-worktrees cron list`, and `/api/cron-schedules` sweep it themselves on every read instead, so no schedule with a passed deadline survives more than one list/render past it.

</details>

### Running your own PR-review bot

branchdiff's self-hosted alternative to a hosted bot like CodeRabbit — your infra, your token, your model choice. Everything below is pieces already covered above, assembled end to end:

1. **Create a bot account.** GitHub: a dedicated machine-user account (e.g. `yourorg-review-bot`) added as a collaborator/team member with write access to the target repos. Bitbucket: a dedicated user, same idea.
2. **Generate a scoped token.** GitHub: a fine-grained PAT on the bot account, scoped to the specific repos, with `Pull requests: read/write` + `Contents: read`; authenticate as that account (`gh auth login` under that account's shell/environment, or `GH_TOKEN`). Bitbucket: an Atlassian API token (bot account's email, Bitbucket app, Read + Write on repositories/pull requests), set as `BITBUCKET_USERNAME` / `BITBUCKET_API_TOKEN` — see [Bitbucket](#bitbucket) for the full setup.
3. **Put branchdiff on a server.** Clone the target repos there, install branchdiff, verify the bot identity resolves (`gh auth status`, or the Bitbucket env vars are set).
4. **Pick an AI tool.** `--tool claude` / `--tool opencode` / `--skill` — see [Automatic PR review](#automatic-pr-review-branchdiff-auto) above.
5. **Schedule it.**
   ```bash
   branchdiff auto cron add --start "0 10 * * 1-5" --end "0 20 * * 1-5" \
     --repo-paths "~/work" --tool claude --review --push
   ```
   That posts comments but leaves the approve/request-changes call to a human. For a fully autonomous bot — no one ever looks at a verdict before it lands on the PR — add `--skip-author` (never reviews its own bot-authored PRs), `--approve` + `--request-changes` (post the actual remote verdict, gated on `--push`), and a fixed, **absolute** `--repo-paths` list instead of a folder (skips the standing-trust prompt since there's no one to answer it, and sidesteps the cwd pitfall above since it doesn't depend on cron's `$HOME`):
   ```bash
   branchdiff auto cron add --start "0 10 * * 1-5" --end "0 19 * * 1-5" \
     --repo-paths "/srv/work/repo-a,/srv/work/repo-b" \
     --tool claude --review --push --skip-author --approve --request-changes \
     --keep-servers 0 --watch 10 --notify
   ```
   `--approve`/`--request-changes` without `--push` only ever write a local reasoning comment — never the remote verdict — so this combination needs both to actually act unattended (see the verdict rows in [Which flags for which scenario](#automatic-pr-review-branchdiff-auto) above). `--keep-servers 0` is worth adding here specifically: nobody's opening the browser UI on a headless bot server, so there's no reason to leave any session server resident between cycles — it retires every server this run spawned at the end of each cycle instead of the default (a single named repo has _no_ sweep at all otherwise — every server stays up forever). `--keep-servers` is an explicit override regardless of repo count, so `0` applies the same way to a one-repo `auto` run as it does here with two. `--watch 10` cycles every 10 minutes for the whole window instead of a single pass — this is what makes a 10am–8pm schedule actually keep reviewing all day rather than firing once at 10am and stopping; `--notify` fires a desktop notification on each start/done/push/failure, useful for a machine you're at (skip it on a headless server with no one to see it). Every flag here is baked verbatim into the generated script (see above) — nothing to remember or re-type at fire time, and no `--` separator needed before them; the crontab line this all sits behind stays a short, fixed shape regardless of how many flags this example has.
6. **Check it.** `branchdiff auto cron list` shows each schedule's live status (`running`/`waiting`/`idle`) plus its next and last fire times, so you can confirm the bot is alive without waiting for it to fire:
   ```
     a1b2c3d4  0 10 * * 1-5 → 0 20 * * 1-5        [running]
     auto --repo-paths ~/work --tool claude --review --push
     next start: in 18h (2026-08-04 10:00)   last start: 2h ago (2026-08-03 10:00)
     next end:   in 8h  (2026-08-03 20:00)   last end:   yesterday (2026-08-02 20:00)
   ```

---

## Part 5 · Integrate

Connect branchdiff to GitHub and Bitbucket: view PRs, sync comments both ways, and drive the full PR lifecycle (approve, request changes, merge) from the toolbar or the terminal.

---

## Platform integrations

### GitHub

Sync review comments between branchdiff and GitHub PRs.

**Prerequisites:**

1. Install the [GitHub CLI](https://cli.github.com): `gh --version`
2. Authenticate: `gh auth login`
3. Your repo's git remote must point to `github.com`
4. A PR must be open for your current branch

**Required token scopes.** `gh auth login`'s default browser/device flow already grants everything branchdiff needs — nothing extra to configure for a normal account. The one scope that actually matters is **`repo`** (read/write on pull requests: view, checkout, comment, approve, request changes). Two cases need more:

- **An org enforcing SAML SSO on private repos** also needs **`read:org`**, plus that token authorized for the org: `gh auth refresh -s read:org` and re-authorize when GitHub prompts.
- **A fine-grained PAT** instead of the classic OAuth flow needs `Pull requests: Read and write` + `Contents: Read` on the repos branchdiff will touch (same as the bot-account setup below).

Check current scopes any time with `gh auth status`. A 403 with wording like "Resource not accessible" or naming a missing scope means the token is authenticated but under-scoped — `gh auth refresh -s repo,read:org` fixes it without a full re-login; this is different from an actual auth failure (`gh auth login` again) or a rate limit (wait and retry) — see [When a PR's session fails to start](#when-a-prs-session-fails-to-start) for how `auto`/`review run` tell these apart.

**Push local comments to GitHub:**

1. Write comments in branchdiff (manually or via AI review)
2. Click the PR number button in the toolbar (e.g. `#42`)
3. Click **Push to PR** — each single-comment thread is posted as an inline review comment

**Pull GitHub comments into branchdiff:**

branchdiff pulls automatically the moment a session opens against a PR-linked branch pair — no click required — so the discussion is already there the first time you look. Duplicate comments are skipped on every pull, so a manual pull afterwards is always safe to re-run:

1. Click the PR number button
2. Click **Pull from PR** — all review comments from the GitHub PR are imported as local threads
3. Duplicate comments are automatically skipped

Every pulled thread remembers its PR-side comment id. A later push matches the PR comment by that identity — even if the PR's line numbers or the comment wording have drifted — and only adds genuinely new replies, so a comment that originated on the PR keeps its original author; it is never re-posted under your account.

**Sync All (pull + push in one click):**

1. Click the PR number button
2. Click **Sync All** — pulls remote comments first, then pushes any remaining local unsynced threads

**Include resolved threads not yet resolved on the PR:**

Push and Sync All pick up every thread with unsynced local changes, plus — via a checkbox in the dialog, **on by default** — threads you resolved locally whose resolution hasn't reached the PR (resolved while offline, or a later pull re-stamped the thread as synced). With it on, pushing such a thread posts any new replies and marks the thread resolved on the PR. Uncheck it to push only unresolved threads.

**Per-thread sync badge:**

Every comment thread shows a small GitHub icon with a colored dot when a PR is active. The badge sits between the Collapse button and the Delete icon in the thread header:

- **Green dot** — thread is synced with the remote PR (was pushed or pulled from it)
- **Amber dot** — thread has not yet been pushed to the PR

Click the badge for per-thread actions: **Push this thread** (push only this one), **Pull all from PR**, or **Sync all**. The dot updates automatically after each operation — no page reload needed.

**Sync status bar:**

The dialog always shows a status bar at the top: green ("✓ All local threads are synced with the PR") or amber ("● N thread(s) not yet pushed to PR"). This reflects the actual database state and persists across close/reopen — you never need to re-run an operation just to see the current status.

**First-open preview ("N new"):**

The first time you open the PR sync dialog in a session, branchdiff runs a dry-run pull against the remote. If any remote threads or replies aren't local yet, the pull section shows an amber **N new** chip and a hint like `2 new threads · 5 new replies · click Pull to fetch`. Once you pull, the chip clears. This answers "is a pull necessary right now?" without you having to actually run the operation.

**Push before Request Changes:**

The Request Changes confirm dialog includes a **"Push N pending comments to PR first"** checkbox, on by default. With it checked, branchdiff posts every unsynced local thread before submitting the review — reviewers see your full local context alongside the changes-requested action. Uncheck it to submit the review without pushing first.

**General PR comments:**

Pull also imports PR-level comments (overall comments not tied to a file or line). On GitHub these are issue comments on the PR thread; on Bitbucket they are PR comments without an inline position. They appear in the **General Comments** panel alongside any general comments you've written locally. General comments cannot be pushed back to the PR as inline review comments. When you push, inline file comments are posted first and any general comment last — on both platforms — so the general summary sits at the top of the PR's comment activity.

**Review bodies (GitHub only):**

Pull also imports the note attached to an approve/request-changes/comment review — real feedback that would otherwise only show as a state icon. It appears in the **General Comments** panel like any other comment, and the reviewer badge's tooltip shows the same text on hover. Bitbucket's approve/request-changes action carries no body at the API level, so this is GitHub-only.

**PR description and remote-resolved state:**

The PR description shows in the sync dialog under the title, for both GitHub and Bitbucket. A thread already marked resolved on the remote platform (GitHub's review-thread resolve, Bitbucket's comment resolution) shows a **Resolved on remote** badge locally, distinct from branchdiff's own resolve status — so you can tell a thread someone closed out on the PR itself from one still open there.

### Bitbucket

**Setup — Atlassian API Token**

1. Go to **[id.atlassian.com/manage-profile/security/api-tokens](https://id.atlassian.com/manage-profile/security/api-tokens)** → Create API token with scopes
2. Pick the Bitbucket app, and grant it **Read** + **Write** access to repositories and pull requests
3. Set `BITBUCKET_USERNAME` to your **email address** — Atlassian tokens require email, not username

> **Important:** Repositories: Read is required for private repos — without it, the PR list API returns 401 even if Pull requests scopes are set.

```bash
# Environment variables (restart branchdiff after setting)
export BITBUCKET_USERNAME="your-email@example.com"
export BITBUCKET_API_TOKEN="your-token"

# Or a config file instead
mkdir -p ~/.branchdiff
echo '{"bitbucket":{"username":"...","apiToken":"..."}}' > ~/.branchdiff/credentials.json
chmod 600 ~/.branchdiff/credentials.json
```

**Viewing and Syncing Bitbucket PRs**

View a Bitbucket PR by pasting its URL:

```bash
branchdiff https://bitbucket.org/workspace/repo/pull-requests/123
```

Push and pull review comments identically to GitHub — click the PR number button in the toolbar. Bitbucket comments sync seamlessly with your local review threads. The **Sync All** button, **per-thread sync badge** (amber/green dot), **sync status bar**, and **general PR comment pull** all work identically to GitHub.

### Creating Pull Requests from the UI

When comparing two branches and no PR exists, branchdiff shows an "Open a Pull Request" button in the toolbar platform pill.

**GitHub:**

- Requires GitHub CLI installed and authenticated (same as PR sync)
- Uses `gh pr create` — the branch must be pushed to the remote first
- Source branch (b2) and destination branch (b1) are auto-detected from the comparison

**Bitbucket:**

- Requires Bitbucket credentials configured (same as PR sync)
- Source and destination branches are auto-detected from the comparison

**Steps:**

1. Start a branch comparison (e.g., `branchdiff main..feature`)
2. If no PR exists, the toolbar shows a yellow dot with the platform icon
3. Click the pill to expand the details popup
4. Click **Open a Pull Request** — a modal appears with auto-filled title and branches
5. Edit the title or add a description, then click **Create Pull Request**. The description field has a **Write/Preview** toggle (preview renders the markdown exactly as branchdiff's comment view does — click any image in it to open fullscreen with zoom) and an **Insert** row with **Commit history** and **Change map** buttons that append the branch's commits or the current [change map](#the-change-map-how-this-change-works) to the end of the description as editable markdown — mermaid on GitHub, an uploaded image on Bitbucket for the map; re-clicking either button updates its existing block instead of duplicating it
6. The toolbar automatically refreshes to show the new PR link

> **Tip:** Use ⌘+Enter (Mac) or Ctrl+Enter (Windows/Linux) in the modal to create the PR instantly.

### Managing PRs — Lifecycle Actions

When a PR already exists, the toolbar platform pill becomes a **dropdown menu**. Click the PR badge (e.g. `#42`) to see all available actions:

| Action                     | What it does                                                                                                                                                                                                                                                                                                                                    | Confirmation?                                                                  |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Approve**                | Submit an approval review — tick **also post review comments** to push your pending local threads to the PR as part of approving                                                                                                                                                                                                                | No — executes immediately (the confirm dialog appears when posting comments)   |
| **Request Changes**        | Submit a changes-requested review with an optional comment                                                                                                                                                                                                                                                                                      | Yes                                                                            |
| **Comment**                | Submit a review comment without approval/rejection                                                                                                                                                                                                                                                                                              | Yes — comment is required                                                      |
| **Merge**                  | Merge the pull request                                                                                                                                                                                                                                                                                                                          | Yes — warning displayed (GitHub supports merge, squash, and rebase strategies) |
| **Close PR**               | Close/decline the PR without merging                                                                                                                                                                                                                                                                                                            | Yes — warning displayed                                                        |
| **Reopen PR**              | Reopen a previously closed PR                                                                                                                                                                                                                                                                                                                   | No — only shown for closed PRs                                                 |
| **Mark Ready for Review**  | Convert draft → ready                                                                                                                                                                                                                                                                                                                           | No — only shown for draft PRs                                                  |
| **Mark as Draft**          | Convert ready → draft                                                                                                                                                                                                                                                                                                                           | No — only shown for open PRs                                                   |
| **Edit Title/Description** | Edit the PR title and body inline — the existing description loads verbatim (images and HTML included), with the same Write/Preview toggle and Insert row (Commit history, Change map) the [create-PR dialog](#creating-pull-requests-from-the-ui) has; an emptied description box clears the PR's description only when one was actually there | Opens edit modal with ⌘+Enter to save                                          |
| **Sync Comments**          | Open the comment sync dialog (Pull, Push, and Sync All)                                                                                                                                                                                                                                                                                         | No                                                                             |
| **Open in Browser**        | Open PR on GitHub/Bitbucket                                                                                                                                                                                                                                                                                                                     | Opens in new tab                                                               |

**GitHub** uses the `gh` CLI for all operations (requires `gh auth login`). **Bitbucket** uses the REST API (requires configured credentials).

After any action, the toolbar automatically refreshes to reflect the updated PR state (e.g., a merged PR updates its status).

### CLI Commands for PR, Sync & Session

Everything in [Managing PRs — Lifecycle Actions](#managing-prs-lifecycle-actions) and the sync dialog above is also available from the terminal — same actions, same effect on the PR, just without opening a browser. Commands target a running branchdiff instance via HTTP — they work from any directory.

**Targeting** — all commands accept `--port <n>` (specific port), `--pid <n>` (specific PID), or default to the instance for the current git repo. When multiple instances exist for the same repo, the command lists matches and asks you to specify with `--port`.

#### PR lifecycle

```bash
branchdiff pr info                              # show PR status for current branch
branchdiff pr info --branch feat                # lookup PR for a specific branch
branchdiff pr create --title "Fix bug" \
  --source feat --dest main                     # create a PR
branchdiff pr merge                             # merge (uses repo default strategy)
branchdiff pr merge --strategy squash           # squash or rebase
branchdiff pr approve                           # approve the PR
branchdiff pr approve --comment "LGTM"          # approve with comment (GitHub + Bitbucket)
branchdiff pr request-changes --comment "Fix X" # request changes
branchdiff pr close                             # close without merging
branchdiff pr reopen                            # reopen a closed PR
branchdiff pr draft                             # convert to draft
branchdiff pr ready                             # mark ready for review
branchdiff pr edit --title "New title"          # edit PR title
branchdiff pr edit --body "New description"     # edit PR body
branchdiff pr comment --body "Nice work"        # add a general PR comment
```

Platform (GitHub/Bitbucket) is auto-detected from the running instance's remotes. When both are configured, use `--platform github` or `--platform bitbucket` to disambiguate.

#### Comment sync

```bash
branchdiff sync push                            # push local threads to remote PR
branchdiff sync pull                            # pull remote PR comments into session
branchdiff sync push-thread <id>                # push one thread (8-char id prefix is enough)
branchdiff sync push --port 5392                # target a specific instance
```

Push shows created/updated/skipped counts. Pull shows new threads, new replies, and skipped duplicates.

**Every comment shows its file:line and review commit — locally and once pushed.** An inline comment's first message carries a `` `file:line` · reviewed at `<sha>` `` line under the body (shown in the local UI, and appended when `sync push`/`push-thread` sends it to GitHub/Bitbucket). A general comment (not tied to a file/line) instead carries the review commit plus a `file:line` list of the inline findings pushed in the same batch, since it has nothing of its own to anchor to. This is display-only — the footer is never written into the stored comment body, so it never duplicates on a re-push and stays out of exports. Replies don't carry it, only a thread's first comment.

**Resolved and dismissed threads sync too.** Push reaches every thread with a local change — resolving or dismissing a thread (with its summary reply), editing a comment, replying as the agent, or deleting a comment all mark that thread for the next push — so the resolution rationale and any dismissal decision reach the PR for other reviewers, not just open-thread comments. A reply pulled _from_ the PR is the one case that doesn't re-queue, since it's already there. GitHub and Bitbucket both receive the root comment and its replies the same way. A pushed resolved or dismissed thread is also **closed on the PR**, not just its text — the same push that lands the summary reply marks the PR thread resolved (GitHub review threads resolve, Bitbucket comments resolve), so other reviewers see the rationale _and_ the thread stops demanding attention. This mirror is best-effort alongside the comment push; it never fails the push itself.

#### Session management

```bash
branchdiff session current                      # show active session info
branchdiff session current --json               # JSON output
branchdiff session archive                      # archive current session
branchdiff session history                      # list archived sessions
branchdiff session history --b1 main --b2 feat  # filter by branch pair
branchdiff session delete --id <id>             # delete an archived session
```

---

## Part 6 · Operate & reference

Run and maintain branchdiff: keyboard map, shell completion, manage instances, move data between machines, read your review stats, set defaults in a config file, debug, and find help. The full feature inventory closes out the guide.

---

## Keyboard shortcuts

| Key       | Action                             |
| --------- | ---------------------------------- |
| `j` / `k` | Next / previous file               |
| `n` / `p` | Next / previous hunk               |
| `Shift+C` | Toggle the sidebar's Commits panel |
| `Shift+F` | Toggle the sidebar's Files panel   |
| `u`       | Unified view                       |
| `s`       | Split view                         |
| `f`       | Full file view                     |
| `m`       | Open change map                    |
| `w`       | Hide / show whitespace             |
| `x`       | Collapse / expand current file     |
| `Shift+X` | Collapse / expand all files        |
| `r`       | Toggle file as viewed              |
| `/`       | Focus search                       |
| `?`       | Show keyboard shortcuts            |
| `Esc`     | Close modal / blur search          |

---

## Shell completion

Tab-completion for branches, subcommands, and flags is available for **zsh** and **bash**.

### Auto-install (global install only)

When you install branchdiff globally, the post-install script runs `branchdiff completion install` automatically:

```bash
npm install -g @encryptioner/branchdiff@latest
# → Restart your terminal — completion is active
```

### Manual install

```bash
branchdiff completion install   # auto-detects zsh or bash
```

Or print the script and source it yourself:

```bash
branchdiff completion zsh       # print zsh completion script
branchdiff completion bash      # print bash completion script
```

**Manual zsh setup** (if auto-install did not add it to `.zshrc`):

```bash
branchdiff completion zsh > ~/.zfunc/_branchdiff
echo 'source ~/.zfunc/_branchdiff' >> ~/.zshrc
exec zsh
```

**Manual bash setup:**

```bash
branchdiff completion bash > ~/.local/share/bash-completion/completions/branchdiff
# Restart your shell
```

### What gets completed

| Context                             | Completions offered                                                                                                                                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First positional arg                | All git branches (local + remote), `staged`, `unstaged`, `HEAD`, `.`, subcommands                                                                                                                                                                             |
| Second positional arg               | All git branches (for two-ref comparison)                                                                                                                                                                                                                     |
| `--mode`                            | `file`, `git`, `delta`                                                                                                                                                                                                                                        |
| `--base` / `--compare`              | All git branches                                                                                                                                                                                                                                              |
| `branchdiff review <tab>`           | `context`, `threads`, `import`, `run`, `skill`, `guide`                                                                                                                                                                                                       |
| `branchdiff review context <tab>`   | `--format`, `--files`, `--full-files`, `--no-instructions`, `--with-threads`, `--stack`                                                                                                                                                                       |
| `branchdiff review run <tab>`       | `--exec`, `--mode`, `--prompt`, `--url`, `--dry-run`, `--files`, `--fresh`, `--worktree`, `--worktree-remove`, `--timeout`, `--notify`, `--stack`                                                                                                             |
| `branchdiff code <tab>`             | `review`, `resolve`, then each one's flags; `--focus` offers `security`, `performance`, `errors`, `types`, `logic` |
| `branchdiff auto <tab>`             | `--watch`, `--source`, `--dest`, `--tool`, `--exec`, `--review`, `--notify`, `--push`, `--approve`, `--request-changes`, `--worktree`, `--worktree-remove`, `--fresh`, `--timeout`, `--parallel`, `--skill`, `--skill-name`, `--additional-skill`, `--prompt` |
| `--tool`                            | `claude`, `opencode`, `codex`, `gemini`, `cursor`, `llm`, `antigravity`                                                                                                                                                                                       |
| `branchdiff history` / `show <tab>` | All git branches and refs                                                                                                                                                                                                                                     |
| `branchdiff skill add <tab>`        | `--target`, `--dir`, `--out`, `--type`, `--name`, `--force`                                                                                                                                                                                                   |
| `branchdiff agent <tab>`            | every agent subcommand, then `--session`, `--port`, `--yes`                                                                                                                                                                                                   |
| `branchdiff sync <tab>`             | `push`, `pull`, `push-thread`                                                                                                                                                                                                                                 |
| `branchdiff pr <tab>`               | `info`, `create`, `merge`, `approve`, `request-changes`, `close`, `reopen`, `draft`, `ready`, `edit`, `comment`                                                                                                                                               |
| `branchdiff session <tab>`          | `current`, `archive`, `history`, `delete`                                                                                                                                                                                                                     |
| `branchdiff list` / `killall <tab>` | `current`                                                                                                                                                                                                                                                     |
| `branchdiff kill <tab>`             | `--repo`, `--pid`, `--port`, `--worktree-remove`                                                                                                                                                                                                              |
| `branchdiff completion <tab>`       | `install`, `zsh`, `bash`                                                                                                                                                                                                                                      |

Branch names come from `git branch -a` at completion time, so remote branches appear once fetched.

---

## Instance management

Multiple repos open at once — each gets its own port starting at 5391. You can also run multiple sessions **within the same repo** when comparing different ref pairs.

**Every tab says what it shows.** Browser tab titles put the most specific part first and the repo last — `main ↔ feature · 12 files +40 -3 · myrepo — branchdiff`, `A03 · QA round 3 · ABC-123 · myrepo — branchdiff`, `Stats · all repos — branchdiff` — and change as you move between files, rounds or sections. The repo part is the folder name; a linked git worktree shows as `repo:<worktree>`, two running repos with the same folder name show their parent folder too (`work/api`), and machine-wide pages (Guideline, Changelog, Stats for all repos) show `global`. The VS Code extension names its editor tabs the same way.

### Interactive terminal picker — `branchdiff view`

A full-screen alternative to the raw commands below — arrow keys (or `j`/`k`) to move, digits (shown next to each row) to jump straight to it, `Enter` to select, `Esc` to go back, `q` to quit from anywhere, `r` to refresh the current screen's counts on demand. Up to 9 rows, a single digit `1`-`9` jumps instantly; past 9 rows every row switches to a 2-digit code (`01` through the last row's number, shown next to each row). There too, a digit no code can start with jumps instantly — pressing `6` on a 16-row menu (nothing runs `60`-`69`) goes straight to row `06` — while any digit that _could_ start a code waits briefly for its second keystroke before resetting. A shortcut legend stays pinned at the bottom of every screen, and the highlighted row shows a one-line hint naming what it does and its CLI equivalent. Lists longer than the terminal is tall — the browse list's multi-line instance rows, a repo-wide branch list in New comparison — scroll in place around the highlighted row rather than running past the bottom of the screen, with a dim `↑ N more above` / `↓ N more below` line naming what's hidden on either side:

```bash
branchdiff view
```

From inside a repo, a `git repo: <path>` line under the title shows which repo you're scoped to, and the main menu offers **both** a repo-scoped and an all-repos variant of Stats, Browse, and Kill-all side by side — either scope can be what you want even while standing inside a repo, so `view` doesn't pick one for you:

- **Stats (this repo)** / **Stats (all repos)** — opens the usage dashboard scoped to this repo, or every repo, same as `branchdiff stats --repo` / `branchdiff stats`
- **Browse running instances (this repo) (N)** / **Browse all running instances (all repos) (N)** — sessions for this repo, or every session on the machine, shown with the same detail and most-recently-reviewed-first order as `branchdiff list`: port, pid, started-ago (with the absolute timestamp), last-reviewed, PR label, the destination/source/mode description, its worktree path if it has one, and the session's URL. Pick one to open it in the browser, change its comparison, or kill it (with a confirmation and a tip on what's affected). A diff session also offers **Review code with AI** and **Resolve comments with AI** — they run [`branchdiff code review --port <n>` / `code resolve --port <n>`](#from-the-terminal-branchdiff-code-review-code-resolve) on that session, show the pass live, and return to the picker on a key press
- **Kill all instances (this repo)** / **Kill all instances (all repos)** — stops every instance for this repo, or every instance on the machine, with a confirmation
- **New comparison** — pick branch1/branch2 (type to filter, or type any ref that isn't in the list — a SHA, tag, `HEAD~N`) and start a new session
- **Config** — prints the effective config and its sources, same as `branchdiff config`
- **Branches** / **History** / **Search code** — browse local + remote branches and tags, browse commit history, or search tracked file contents, same as `branchdiff branches` / `branchdiff history` / `branchdiff search <query>` (Search prompts you for a query first)
- **QA** — opens this repo's [QA review page](#qa-mode), same as `branchdiff qa`
- **Auto sessions** / **Cron schedules** — lists every running auto session, or every cron schedule, same as `branchdiff auto list` / `branchdiff auto cron list`
- **Guideline** / **Changelog** — opens this user guide, or the changelog, same as `branchdiff guide` / `branchdiff changelog`
- **Quit**

Run it **outside a git repository** and it still works: no `git repo:` line, only the all-repos variant of Stats, Browse, and Kill-all is offered (unqualified — there's no repo-scoped alternative to contrast it with), and New comparison/Branches/History/Search code/QA are hidden (there's no repo for them to act on) — Config, Auto sessions, Cron schedules, Guideline, and Changelog stay available either way.

Piping `view`'s output (e.g. `branchdiff view < /dev/null`, or running it from a script) skips the interactive picker entirely and prints the same plain list `branchdiff list` / `branchdiff list current` would.

<details>
<summary>Technical breakdown</summary>

Built with Ink (React for CLIs), rendered full-screen via the terminal's alternate screen buffer — the same mechanism `vim`/`htop` use, so your normal scrollback is untouched and restored exactly as it was on quit, Ctrl+C, or any other exit. Actions that shell out (New/Change comparison, Stats, Config, Branches, History, Search code, QA, Auto sessions, Cron schedules, Guideline, Changelog) leave the picker, run the underlying command with its normal terminal output, and return automatically once it's done — Config, Auto sessions, and Cron schedules specifically wait for a keypress first, since their output would otherwise be covered again immediately.

Stats/Branches/History/Search code/QA/Guideline/Changelog never pile up a server per click: each one reuses one shared instance instead of spawning its own — the machine-wide one behind Guideline/Changelog/`Stats (all repos)` (same content no matter which repo you're in), and a separate per-repo one behind `Stats (this repo)`/Branches/History/Search code/QA — and either one starts only if nothing's already serving it. Both are deliberately separate from any actual diff/review session for the repo, so ending one never disturbs the other. Once opened, the status line under the menu shows that page's actual link, as an OSC 8 terminal hyperlink: a modifier-click opens it directly in terminals that support the escape sequence (most modern ones do), with the exact combo down to the terminal — e.g. macOS Terminal.app: Cmd+double-click; iTerm2: Cmd+click; most Linux/Windows terminals: Ctrl+click — a plain click never opens it, in any terminal. Either way the visible text is the plain URL, copyable by hand if the browser doesn't open it.

</details>

### VS Code extension

**branchdiff for VS Code** is a new companion extension that brings the same "glance without a terminal" idea to your editor, mirroring what `branchdiff view` above offers at the command line. It's a thin client — no feature is reimplemented, the full branchdiff web app just gets an editor-tab viewport alongside a glance panel.

**Install:**

- **Open VSX** — search "branchdiff" in the Extensions pane of any Open VSX-backed editor: Cursor, Windsurf, Antigravity, VSCodium, Theia, and Gitpod. This is the live install path today: [open-vsx.org/extension/Encryptioner/branchdiff](https://open-vsx.org/extension/Encryptioner/branchdiff).
- **VS Code Marketplace** — coming soon. Mainline VS Code users, use the manual `.vsix` install below in the meantime.
- **Manual `.vsix` (no marketplace, works in any editor above too)** — every release's `.vsix` is attached to [GitHub Releases](https://github.com/encryptioner/branchdiff-releases/releases). Download it, then either Extensions pane → `⋯` → **Install from VSIX…**, or:
  ```bash
  code --install-extension branchdiff-<version>.vsix
  ```
  The same file installs into any Open VSX-backed fork via that editor's own CLI (`cursor`, `windsurf`, `codium` — all take `--install-extension`). Manual installs don't auto-update — to upgrade, install the next release's `.vsix` over it (the old version is replaced, no uninstall needed).

Requires the branchdiff CLI on your PATH (any [install method](#install) above).

**What it adds:**

- **Zero-touch startup** — opening a git workspace adopts an already-running branchdiff server for that repo, or starts one in the background. No command to type.
- **In-editor UI** — the complete branchdiff web app embedded in an editor tab, following your editor's light/dark theme from the first frame; VS Code's own shortcuts (Command Palette, Quick Open, sidebar, panel, terminal, save, settings, Explorer/Search/Source Control/Extensions) keep working while it has focus. Links that open elsewhere (History/Search/Stats from the app's own menu, another repo's "open →" link) open as a new tab instead.
- **Activity-bar panel** — live counts for Stats, Instances, Auto sessions, Cron schedules, and Configs, plus quick links to Branches, History, Search code, QA, Guideline, Changelog, and New comparison. A refresh icon re-fetches on demand instead of waiting on the poll.
- **Status bar** — the branchdiff logo plus a running-server count; click for a quick-pick menu with the same rows.
- **Named editor tabs** — each editor tab carries the same title as the page's browser tab, most specific part first (`A03 · QA round 3 · ABC-123 · myrepo`, `Stats · all repos`), and follows it as you move around — so several branchdiff tabs stay easy to tell apart.

**Mirrors `view`'s scope split.** Like the terminal picker above, the extension never picks a scope for you — Stats and Instances each show as two rows, "(this repo)" and "(all repos)":

| `branchdiff view` row                              | VS Code equivalent                                                                   |
| -------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Stats (this repo) / Stats (all repos)              | Activity-bar / status-bar **Stats (this repo)** / **Stats (all repos)**              |
| Browse running instances (this repo) / (all repos) | Activity-bar / status-bar **Instances (this repo)** / **(all repos)**                |
| Kill all instances (this repo) / (all repos)       | Status-bar quick-pick **Kill All Instances (This Repo / All Repos)**                 |
| New comparison                                     | Activity-bar **New comparison…** row, or the `branchdiff: Compare Branches…` command |
| Config                                             | Activity-bar **Configs** row                                                         |
| Branches / History / Search code                   | Activity-bar **Branches** / **History** / **Search code** rows                       |
| QA                                                 | Activity-bar / status-bar **QA** row, or the `branchdiff: Open QA` command            |
| Auto sessions / Cron schedules                     | Activity-bar **Auto sessions** / **Cron schedules** rows                             |
| Guideline / Changelog                              | Activity-bar **Guideline** / **Changelog** rows (open in browser)                    |
| Review code with AI / Resolve comments with AI (on a diff session) | No extension equivalent — run `branchdiff code review` / `code resolve` in the integrated terminal |
| Quit                                               | Close the editor tab — a server started outside the extension is never killed by it  |

The two surfaces are hand-kept in sync rather than sharing code — `packages/vscode` is a standalone thin client with no dependency on CLI internals — so a change to one side of this table should always be checked against the other.

<details>
<summary>Technical breakdown</summary>

The extension activates on workspace open, computing the workspace's repo hash the same way the CLI does and adopting a healthy registry match or spawning `branchdiff --no-open --quiet` as a foreground child it owns. The embedded editor tab is a `WebviewPanel` iframing the server root; keystrokes inside the cross-origin iframe are forwarded to VS Code's own keybindings via `postMessage`, and the app mirrors the editor's color theme for the session only, without touching its own persisted theme preference.

</details>

### Zed

No branchdiff extension exists for Zed yet — instead, a ready-made copyable `tasks.json` runs branchdiff commands from Zed's own task runner.

**Setup:**

1. Save the JSON below as `~/.config/zed/tasks.json` (global) — recommended, since branchdiff works the same in every repo. Use a project's own `.zed/tasks.json` instead only if you want these tasks in just that one repo — don't save it to both, or every task shows up twice in the picker.
2. Open any git repo in Zed. No reload needed.

```json
[
  {
    "label": "branchdiff: Open picker (view)",
    "command": "branchdiff view",
    "cwd": "$ZED_WORKTREE_ROOT",
    "use_new_terminal": true,
    "reveal": "always",
    "reveal_target": "center"
  },
  {
    "label": "branchdiff: Stats (this repo)",
    "command": "nohup branchdiff stats --repo >/dev/null 2>&1 & disown",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "hide": "on_success"
  },
  {
    "label": "branchdiff: Stats (all repos)",
    "command": "nohup branchdiff stats >/dev/null 2>&1 & disown",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "hide": "on_success"
  },
  {
    "label": "branchdiff: Instances (this repo)",
    "command": "branchdiff list current",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "reveal_target": "center"
  },
  {
    "label": "branchdiff: Instances (all repos)",
    "command": "branchdiff list",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "reveal_target": "center"
  },
  {
    "label": "branchdiff: Branches",
    "command": "nohup branchdiff branches >/dev/null 2>&1 & disown",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "hide": "on_success"
  },
  {
    "label": "branchdiff: History",
    "command": "nohup branchdiff history >/dev/null 2>&1 & disown",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "hide": "on_success"
  },
  {
    "label": "branchdiff: Guideline",
    "command": "nohup branchdiff guide >/dev/null 2>&1 & disown",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "hide": "on_success"
  },
  {
    "label": "branchdiff: Changelog",
    "command": "nohup branchdiff changelog >/dev/null 2>&1 & disown",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "hide": "on_success"
  },
  {
    "label": "branchdiff: Kill server (this repo)",
    "command": "branchdiff killall current",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "reveal_target": "center"
  },
  {
    "label": "branchdiff: Kill server (all repos)",
    "command": "branchdiff killall",
    "cwd": "$ZED_WORKTREE_ROOT",
    "reveal": "always",
    "reveal_target": "center"
  }
]
```

**What's included:** Open picker (drops into `view`'s full menu — Stats, Browse, New comparison, Branches, History, Search, Guideline, Changelog, Kill-all), Stats / Instances / Kill server each as a "(this repo)" and "(all repos)" pair, Branches, History, Guideline, and Changelog.

**"Kill server (all repos)" stops every branchdiff instance on the machine**, not just this one, with no confirmation prompt. Reach for "Kill server (this repo)" unless you mean every repo.

**Running one:**

1. `Cmd-Shift-R` (macOS) / `Alt-Shift-T` (Linux/Windows) opens the task picker directly. (`Cmd-Shift-P` / `Ctrl-Shift-P` → `task: spawn` also works.)
2. Pick a task and press Enter.
3. A printed `http://localhost:<port>/...` URL is clickable — modifier+click it (Cmd+click on macOS, Ctrl+click elsewhere) to open the browser.

<details>
<summary>Technical breakdown</summary>

Stats/Branches/History/Guideline/Changelog run as `nohup <cmd> >/dev/null 2>&1 & disown` instead of the plain command. These commands own a dashboard server that keeps running after opening the browser (shared across repos so closing one review session never disturbs another), and without backgrounding, the CLI itself would sit in the foreground indefinitely on a fresh server, holding its Zed task tab open forever. Backgrounding returns control to the task immediately every time, so `hide: on_success` reliably closes the tab regardless of whether that run started a fresh server or reused one — the server itself keeps running detached from the terminal, exactly as it's meant to. Trade-off: output is discarded (`>/dev/null`), so a real failure here (e.g. `branchdiff` not on `PATH`) fails silently instead of showing an error — acceptable since the browser tab (or its absence) is already the signal.

`Instances` and `Kill server` never spawn a server (registry-file only) and always exit immediately, so they don't need this.

</details>

```bash
branchdiff list              # show all running instances (with URLs); annotates each with the last AI review time and sorts most-recently-reviewed first
branchdiff list current      # only the instances for the repo you're in
branchdiff open              # reopen browser for this repo (prompts to choose if multiple running sessions)
branchdiff killall           # stop all instances
branchdiff killall current   # stop only the instances for the repo you're in
branchdiff kill --port 5391  # stop a specific instance by port
branchdiff kill --pid 12345  # stop a specific instance by PID
branchdiff kill --repo       # stop instances for current repo only
branchdiff kill --port 5391 --worktree-remove   # also remove that session's .worktrees/pr-<n> checkout
branchdiff clear             # stop this repo's instance and delete its review data
branchdiff prune             # delete all stored data (~/.branchdiff)
branchdiff doctor       # diagnose install / environment issues
branchdiff doctor --notify   # also fire a test desktop notification
branchdiff update       # self-update (auto-detects package manager)
branchdiff version      # print current version
branchdiff version --check  # check npm for latest version
branchdiff info         # show repo fingerprint, installation info, and state table size
branchdiff state reset  # clear UI state (collapse, viewed markers) without affecting sessions
branchdiff state reset --scope "collapsed:main:feat:git"   # one scope key only
```

`list current` and `killall current` both narrow to the repo you're standing in — the set you usually mean when several repos are open. Outside a repo they report an empty result rather than failing, so they're safe in a script; `list current --json` still prints `[]`.

Opening a session's port on its own (`http://localhost:5392`) takes you straight to that session's comparison, so you never have to remember the full query string.

Rerunning `branchdiff` with the **same ref pair** in a repo that already has a running instance **reuses** it (just reopens the browser). Use `--new` to force a restart. Running with a **different ref pair** starts a new session on the next available port.

### Stale-tab protection across port reuse

If you stop branchdiff and later run a _different_ review session on the same port (e.g. port 5391 hosted PR1's review, then later hosts PR2's), any browser tab still pointed at that port will not silently show the new session's comments. branchdiff handles this in two layers:

- Every API request from the UI carries an `X-Branchdiff-Server-Id` header. The server rejects requests carrying the previous process's id with `409 STALE_SERVER`.
- The UI also polls `/api/info` and detects the mismatch, then shows an amber banner ("a new review session is running on this port — this tab's session is no longer active") with a **Refresh** button. All API traffic is gated until you refresh.

The result: a tab opened for one PR review can never display threads or comments from a later, unrelated review that happens to claim the same port.

### Background mode

Run branchdiff in the background to free your terminal:

```bash
branchdiff main --detach     # run in background, prints URL and exits
branchdiff main -d           # short form

# Check status later
branchdiff list               # shows URLs for all running instances

# Stop when done
branchdiff killall            # stop all instances from any directory
```

Logs are written to `~/.branchdiff/logs/`.

### Close session from the browser

Every 3-dot menu (toolbar, commit detail, file browser, changelog, guideline) has a **Close session** button at the bottom. Clicking it stops the server and closes the browser tab — equivalent to running `branchdiff kill` from the terminal.

### Running multiple sessions in the same repo

Useful when you want to review a colleague's PR while also diffing your own branch:

```bash
# Terminal 1 — review a PR branch
branchdiff main feature/payments

# Terminal 2 — check your own work in progress
branchdiff main feature/auth

# Both open in separate browser tabs; branchdiff open will prompt which to focus
branchdiff open
```

Each session keeps its own comments, viewed markers and collapse state. Because two are live, `agent` and `review` commands need to know which one you mean — pass `--port` / `--session`, or set `BRANCHDIFF_SESSION_ID` for the shell. See [One AI, one session](#one-ai-one-session).

---

## Export & Import

Back up your review & tour data and restore it on another machine — useful when switching devices, collaborating with a teammate, or archiving finished reviews.

### Export

```bash
branchdiff export --all                        # export every session
branchdiff export --all --output backup.json   # custom filename
branchdiff export abc123 def456                # specific sessions only (ids as arguments)
```

The output is a self-contained JSON file containing sessions, comment threads, replies, and code tours.

### Import

```bash
branchdiff import backup.json                          # merge (default)
branchdiff import backup.json --conflict skip          # skip duplicates
branchdiff import backup.json --conflict overwrite     # overwrite existing
branchdiff import backup.json --dry-run                # preview without writing
```

**Conflict strategies:**

| Strategy          | Behaviour                                                 |
| ----------------- | --------------------------------------------------------- |
| `merge` (default) | Keep whichever version has the newer timestamp            |
| `skip`            | Leave existing data untouched, ignore incoming duplicates |
| `overwrite`       | Replace existing sessions with the imported version       |

Sessions are matched by their semantic key (`branch1 + branch2` for branch comparisons, `ref + HEAD hash` for snapshots) — not UUID. This prevents duplicate ghost sessions when importing across machines.

A round-trip preserves everything: PR number/platform/description, files/lines reviewed, sync state, and comment review verdicts all survive an export → import cycle, in the CLI and the browser alike. Comments merge the same way threads do — an edited-on-source comment with a newer timestamp wins on import; normal day-to-day use stays append-only. Importing on a different repo remaps any imported viewed/collapse state to that repo, so it actually shows up instead of being silently orphaned under the source repo's identity. A malformed or partial file is reported precisely — which entity is missing what field, rather than a bare parse error.

### UI

Both Export and Import are also available in the **3-dot menu** (⋯) on the diff view and file browser:

- **Export** — opens a checklist of sessions; select which to include and download the file. The downloaded filename includes the repository name and timestamp (e.g. `branchdiff-export-my-repo-2026-01-15_10-30-00.json`).
- **Import** — upload a `.json` export file, choose conflict strategy, and confirm. A warning appears if the file came from a different repository.

---

## Account and usage

branchdiff's diff viewer, history, stats and everything else that runs on your machine need no account. The AI features do: `auto`, `review run`, `--review`, `review import`, `code review`, `code resolve`, `code context`, `qa run`, `qa plan`, `qa resolve`, and a review or resolve skill running your AI tool. You get **10 free runs with no account at all**, then a free sign-in, once.

**What counts as a run?** One branchdiff review pass, one resolve pass, or one QA command — a `qa run` round, a `qa plan` or a `qa resolve` is one QA run however many agents it starts, and a round that only replays saved scripts starts none and counts nothing. `code context` counts as a review run. Your AI tool (Claude Code, Codex, Antigravity, OpenCode, Gemini) and whatever you pay it stay entirely yours: the account only counts branchdiff runs, so you can see what you use and so limits can be set later.

### The free trial

The first 10 AI runs need no sign-in. After each one a dim line tells you how many are left (louder at the last two). The count is kept on branchdiff's account service per machine, so reinstalling or deleting `~/.branchdiff` does not restart it. CI, containers and machines without an OS machine id get no trial and need an account from the first run. A trial run needs a connection to the account service; an AI run needs the network anyway. If many new installs share your network address (an office, campus or ISP), the first trial may be told to wait: the message says how long, or you can sign in now with `branchdiff login`, which skips the trial.

When the trial runs out in a terminal, sign-in starts right there and your command carries on. In cron, pipes or another tool's shell it never prompts: it prints `BRANCHDIFF_SIGN_IN_REQUIRED` and exits with code 4, and a scheduled `auto` refuses at startup and shows one desktop notification a day.

### Signing in

`branchdiff login` signs you in with GitHub or Google. That account is only your branchdiff login: it has nothing to do with the GitHub, Bitbucket or other accounts your repos use.

| Where you are | What to run | What happens |
|---|---|---|
| Laptop with a browser | `branchdiff login` | Opens the page; the terminal continues by itself |
| SSH or a headless server | `branchdiff login --remote` (automatic over SSH) | Prints a link and a match code; open it on any device, confirm, the terminal continues |
| Nothing from this machine can reach the page | `branchdiff login --paste` | Open the link anywhere, copy the code it shows, paste it into the terminal |

The terminal and the page both show a short **match code**; confirm they match before approving. `--provider github|google` preselects a provider, `--label <name>` names the device, `--no-browser` only prints the link.

### Several devices, one account

Sign in on each machine and usage adds up on the one account. `branchdiff account devices` lists them; `--revoke <id>` signs another one out remotely (it asks for a new sign-in on its next run). `branchdiff account label <name>` renames this device. A plan may limit how many computers use it; see [Plans and pricing](#plans-and-pricing).

### Limits and resets

Limits are per kind of run (review, resolve, QA) plus a total, per day and per month. Days reset at 00:00 UTC, months on the 1st. Limits are set on the account service and can change without updating branchdiff; `branchdiff account` shows yours. When a limit is reached the run stops with `BRANCHDIFF_LIMIT_REACHED` (exit code 5), says which limit and when it resets, and what you can still run. A dim line warns at 80%. A `qa run` that reaches a limit keeps the cases it already replayed, marks the ones an agent would have explored as blocked with the reason, and exits with the same code.

### Plans and versions

Your account is on a plan: `branchdiff account` shows it in the terminal, the Account panel on the [Stats](#stats-dashboard) page shows it in the browser, and `branchdiff doctor` lists it as its `plan` row. A plan keeps working when you update to a new major version of branchdiff. A plan can also run for a set period, after which the free plan applies again.

Some plans cover only up to one major version, for example a licence sold for 3.x. On a newer major version such an account runs on the free plan, and branchdiff tells you so:

- `branchdiff account`, the Account panel and `branchdiff doctor` name the plan that was set aside and the version it covers.
- The first AI run each day prints the same line.
- If you reach a free-plan limit, the limit message adds it.

Each one says what to do: stay on the covered version (for 3.x: `npm i -g @encryptioner/branchdiff@3`) to keep your plan, or upgrade at the link shown.

### Plans and pricing

Plans and prices live on one public page, <https://encryptioner.github.io/branchdiff-releases/pricing.html>, so they are the same whichever version of branchdiff you run.

| Where | How |
|---|---|
| Terminal | `branchdiff account plans` (`--json` for scripts) |
| Browser | the 3-dot menu's **Plans and pricing**, or the link in the [Stats](#stats-dashboard) page's Account panel |
| Web | the pricing page above |

Every limit message, `branchdiff account` and `branchdiff doctor`'s `plan` row end with the same link.

**Buying a plan.** Press Request on the page, or use the links `branchdiff account plans` prints (they carry your account id). The private form is recommended; a GitHub issue is public, so never put a phone number, PIN or transaction id in one. You get payment details by reply, and the plan is on within 24 hours of payment: `branchdiff account` shows it and its end date. Auto-renew is coming soon; until then nothing renews on its own and you get a reminder before your plan ends. Refunds follow the `Refunds` section of `TERMS.md`.

**Computers.** A plan covers a set number of computers (the page lists them). `branchdiff account` shows how many you use, for example "2 of 3 computers"; `branchdiff account devices --revoke <id>` frees one at once, and a computer unused for 30 days frees itself. A run on one computer too many stops with `BRANCHDIFF_DEVICE_LIMIT` (exit code 5) and names the command to free one. Each computer signs in on its own: a sign-in copied from another computer stops with `BRANCHDIFF_SIGN_IN_REQUIRED` and asks for `branchdiff login`. CI runners and containers may use a copied sign-in; their runs count toward your limits.

**A paused account.** If an account is paused (for example while we ask about a shared account), the limit message says why and `branchdiff account` and the Stats page show "Paused". Reply to the issue or form you bought through.

<details><summary>Technical breakdown</summary>

- Prices are never built into branchdiff. `account plans` and the `/pricing` page read `pricing.json` from the public site; its address and the pricing page's come from the account service, so they can move without a release. A price list this version can't read shows the page link instead.
- Only `https` links from the price list become buttons, and text in it is shown as text. Public issue links carry only your opaque account id; your sign-in name goes only into the private form link.
- `account plans` and the `/pricing` page fetch the price list only when you open them; the local server never fetches it.
- A computer counts when it is signed in, not revoked, and seen in the last 30 days; the oldest keep working and the newest one past the limit is refused. The check rides on the allowance read every run already makes, so it adds no wait.
- A sign-in is "copied" when this computer's machine hash differs from the one its device was registered with. After that refusal this computer gets a new device id, so `branchdiff login` registers it as its own computer.

</details>

### Offline

If the account service can't be reached, runs continue on your last known limits for 24 hours (72 hours when the service itself reports an outage), then stop with the hosts to check, `branchdiff doctor`, and where to report it. Usage is queued and syncs when it is back; a run queued more than two days earlier (for example before you signed in) is counted on the oldest day the service accepts. Your account and device records are written again before each sync until one succeeds, so a first sync that failed never leaves usage stuck in the queue. Signed-out trial runs always need a connection.

### Coupons and invites

`branchdiff logout` signs this device out (queued usage is sent first).

`branchdiff account redeem <code>` takes a coupon (`BD-…`) or a friend's invite code. `branchdiff account` shows your own invite code and the line a friend runs (`npx @encryptioner/branchdiff login --ref <code>`). Invites give both of you a bonus that starts when limits begin.

### What is sent

| Sent | Never sent |
|---|---|
| Account id and provider handle | Code, diffs, prompts |
| Device label, OS, branchdiff version | File paths, repo or branch names |
| Per day: runs by kind, durations, token totals your AI tool reported | Remotes, PR links |
| A one-way hash of your machine id (it also anchors the free trial's count) | The raw machine id |

See exactly what was sent and what is queued: `branchdiff account usage --raw` (it also lists this machine's counts stored under its hashed id). Privacy policy and terms: the public `branchdiff-releases` repository (`PRIVACY.md`, `TERMS.md`).

### Where to see it

| In the terminal | In the browser |
|---|---|
| `branchdiff account` (`--json` for scripts) | the Account panel on the [Stats](#stats-dashboard) page |
| `branchdiff account usage [--days n] [--raw]` | the same panel's usage and limits |
| `branchdiff doctor` (account, plan, reachability, queue) | n/a |

<details>
<summary>Technical breakdown</summary>

- **Where the count lives.** The free trial is one document per hashed machine id on the account service, written by a machine-bound identity a trial relay issues once; the relay rate-limits new identities per IP (a shared address gets a "try again in N minutes, or sign in" message, never "blocked") and keeps a global IP blocklist. Each trial run is reserved at the gate before the agent starts (an attempt is a run), so killing a process mid-run cannot dodge it. The server allows only +1 at a time, at least 5 seconds apart, never above the trial size.
- **Choke points.** Every pass is gated in one place: `runReviewPipeline` (root `--review`, `review run`, classic `auto`, `code review`), the resolve pass `auto --resolve` and `code resolve` share, `auto`'s skill pass, `code context`, `review import`, the `agent` write commands, and each QA command before its first agent. A skill-driven session counts once per kind per 30 minutes, not once per comment, and parallel `agent` writes inside one pass count exactly one run. When `auto` or `code resolve` is refused, nothing prompts for sign-in: `auto` starts no further reviews that cycle (the rest show `not started`), cleans up its worktrees and servers, and exits 4 (sign-in required) or 5 (limit reached); `code resolve` exits 4 or 5 straight away. Agents branchdiff spawns carry a per-pass token file, so they are not counted twice; a bare environment variable bypasses nothing.
- **Plan choice.** The assigned plan applies while its period (`planUntil`) hasn't ended and branchdiff's major version is within the plan's coverage; otherwise the default plan applies. Coverage is every version unless the account service sets a highest major (`maxMajor`) on the plan, or on the account, which wins over the plan. It is data on the service, so it changes without a branchdiff update. A dev build with no version counts as covered. The once-a-day line is tracked in `~/.branchdiff/version-note.json`.
- **Gate cost.** A signed-in check reads the plan, grants, promotions and today's and this month's usage in two parallel rounds and is reused for 60 seconds. While nothing is limited it is one check per process.
- **Credentials.** `~/.branchdiff/account-credentials.json` (mode 0600; separate from the Bitbucket token file `credentials.json`) holds only the account id, provider handle, device id and Firebase refresh token; the provider's own token never reaches the CLI. The short-lived id token lives in `account-cache.json`. Neither is exported, printed or read from repo config.
- **Clock defense.** The cache stores the server time of the last contact and the highest local time seen; a clock set back below it counts as expired. This is a deterrent, not a guarantee.
- **Per-machine limits.** A plan with per-machine limits needs this machine's usage. When the OS machine id can't be read, AI runs are refused with a message that says so, never let through unchecked. A cached plan that no longer parses counts as never verified.
- **Known limits.** Patching the open CLI, spoofing the OS machine id as root, and brand-new machines can still avoid the free-trial count; each costs more than a free account.
- **Environment.** `BRANCHDIFF_ACCOUNT_TARGET=emulator|dev|prod` picks the backend (never repo config). Setup and deploys: `docs/dev-guide/ACCOUNT-FIREBASE.md`.

</details>

## Stats / dashboard

See how much branchdiff has actually reviewed for you — reviews run, comments posted, lines and files reviewed, resolution and approval rates, and a per-PR breakdown — aggregated across **every repo** under `~/.branchdiff`, or narrowed to just the one you're in.

```bash
branchdiff stats                          # opens the /stats dashboard (last 30 days by default)
branchdiff stats --repo                   # scope to the current repo only (default: all repos)
branchdiff stats --no-open                # print a text summary to stdout instead
branchdiff stats --json                   # machine-readable JSON (for scripts — also what the dashboard's visualize view accepts)
branchdiff stats --share                  # a shareable markdown summary block
branchdiff stats --days 30 --no-open      # time-window: last N days (default 30; --days 0 = all time)
branchdiff stats --since 2026-07-01 --until 2026-07-31 --no-open   # explicit range
branchdiff stats --today --no-open        # time-window: today only
branchdiff stats --json --sections sessions   # only compute some sections of the JSON
branchdiff stats --file                   # write the JSON to an auto-named file instead of stdout — no more copying long output out of a terminal
branchdiff stats --file my-stats.json     # or a name of your own
branchdiff stats --share --file           # writes the markdown summary to a file instead
```

`--sections` (comma-separated: `totals,charts,prs,sessions,qa`) is a scripting knob for `--json` — compute only the pieces a script actually reads instead of the whole aggregate. Each value's name matches a section on the dashboard (same names the **What's stats?** glossary uses):

| `--sections` value | Dashboard section(s) it feeds                                                                                                                                                          | What it computes                                                                                                                                                                                                     |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `totals`           | **Overview** (the KPI tiles and highlight pills) and **Repos** (the per-repo table); also backs the verdict, Resolved, and thread-status pies and the repo bar chart inside **Charts** | Summary counts — reviews, threads, comments, replies, verdicts, resolved, severity, My activity/Whole PR splits, files/lines — plus aggregate token usage (tokens, cost, untracked-session count), repeated per repo |
| `charts`           | **Trends** (the reviews/comments time series) and the Token usage panel + Total/By repo toggle inside **Charts**                                                                       | The by-date/by-tool series: reviews, comments, my-comments, tokens, and a per-tool token/cost breakdown                                                                                                              |
| `prs`              | **PRs** (the Recent PRs table)                                                                                                                                                         | One row per PR: pass count, verdict, severity-tagged comment counts, resolved-thread fraction                                                                                                                        |
| `sessions`         | **Sessions** (the session-by-session table)                                                                                                                                            | One row per review session: branches, files/lines, created/last-reviewed dates, tool, pass count, tokens, cost                                                                                                       |
| `qa`               | **QA** (the QA tiles and per-round table)                                                                                                                                              | The `qa` block: rounds, cases by platform, findings by status and label, resolved rate, decided by human vs agent, AI usage, and one row per round                                                                   |

Anything not named comes back zeroed or empty rather than absent — the JSON's shape never changes — so one script can read either a full or a filtered response the same way. The one exception is `qa`: it appears only when the scope has QA rounds, so the output for a repo that never used [QA mode](#qa-mode) is unchanged. Invalid names are rejected with the valid list, so a typo can't silently zero half the output. The same filter is available over HTTP as `?sections=charts,prs` on the stats API the dashboard uses.

The dashboard shows:

- **KPI tiles** — reviews, comments, threads, replies, lines reviewed, files reviewed. Hover any tile for exactly what it counts — the Reviews tile breaks down branch-pair vs snapshot (a local ref/branch comparison with no PR attached counts too), and the rest note whether the My activity / Whole PR toggle affects them.
- **Highlights** — resolution rate, approval rate, average comments/lines per review, tokens used, busiest day, longest daily streak. Each only appears when the underlying counts make it meaningful (no "0%" noise on a near-empty history). Dollar figures never print as static text anywhere in the dashboard — the Tokens used pill's hover shows estimated cost, same as the token chart and per-tool/per-repo breakdowns below. Token figures print compact everywhere in the dashboard (`2.06M`, not `2,056,792`) — pills, chart axes, per-tool and per-repo text — and every one of them carries the exact locale-formatted number on hover, so precision is one hover away.
- **Charts** — verdict breakdown (approved / changes requested / commented) taken from branchdiff's own review verdict (`auto` / `review run`), so it populates for Bitbucket PRs as well as GitHub; plus thread status (open / resolved / dismissed), a resolved-by-whom split (you / resolve skill / platform), a reviews-and-comments time series (auto-downsampled to weekly/monthly over long windows), and a per-repo bar chart.
- **By platform** — GitHub vs Bitbucket split, when your sessions span both.
- **Token usage** — total tokens and estimated cost, a token time series, and a per-tool breakdown, for every pass run with a usage-reporting tool (`claude`, `codex`, `antigravity`, `opencode` — see [Choosing the AI](#choosing-the-ai)). Hovering the time series shows both tokens and cost for that day, not tokens alone. Chart axes label in the same compact form as the rest of the dashboard. On the all-repos view, a Total/By repo toggle switches the same chart to a per-repo bar breakdown — both draw from the one stats fetch, no extra request. A pass run with any other `--tool`/`--exec`, or one whose usage line the tool didn't emit, counts as **untracked**, so the totals never claim more certainty than they have. The panel, its highlight pills, and the `--share`/copy-summary line all stay hidden until at least one pass has real usage data — an all-untracked history shows nothing. `branchdiff stats --json` and the CLI text output always carry the full numbers (including the untracked count), regardless of what the dashboard abbreviates.
  <details><summary>Technical breakdown</summary>

  **Limitation — the interactive review skill isn't trackable.** Token capture only works when branchdiff itself spawns the AI process and can read its stdout: `auto --tool claude/codex/antigravity/opencode` or `review run --exec ... --tool ...`. Running the branchdiff-review skill inside your own interactive `claude`/`codex`/etc. session is the reverse — your session calls `branchdiff review context`/`review import` as plain CLI commands, and branchdiff never launches or observes an AI process in that flow. There's no subprocess stdout to parse, so those passes always count as untracked, no matter how the review actually went. This is a structural limit, not a bug: fixing it would need the AI session to self-report its own usage back to branchdiff, which no interactive tool does today.

  **Live terminal echo shows more than the final reply, for claude and opencode.** The same machine-readable stream that captures tokens/cost also carries the model's thinking blocks and tool calls — printed live as `[thinking] ...` and `[tool] <name>: <headline arg>` lines alongside the reply text, in the order the model produced them, so a tracked pass in the terminal reads closer to what an interactive session shows rather than only the final answer. `codex` and `antigravity` currently echo final text only.

  </details>

- **Recent PRs** — a table per pull request: review pass count (every re-review of the same PR counts, not just its first), verdict, severity-tagged comment counts (must-fix / suggestion / nit / question), and resolved-thread fraction. Each PR number links to the PR on its forge (GitHub or Bitbucket) in a new tab. Comment bodies and PR descriptions are never included — counts only. A **↗** next to the pass count jumps straight to that PR's row in **Sessions** below, when it has a matching one.
- **Sessions** — session-by-session breakdown: one row per review session with a real comparison (PR-linked, a plain branch-pair, or a local snapshot), sorted by created date. The tree view's file-browser session (nothing to compare) never appears here, and neither does a snapshot session with zero activity — a working-tree/`HEAD~N`/SHA comparison nobody ever ran a pass or reviewed files on. A branch-pair session always appears even with zero activity, since it's a persistent, reusable comparison rather than one-off SHA churn — branches, files/lines reviewed, and created/last-reviewed dates, since what was actually reviewed is the primary data here. Click a row (or Tab to it and press Enter) to expand its full detail: repo, reviewed commit, active/archived status (with the archive date once archived), the PR link, tool, pass count, and tokens (hover for the exact count and, where the tool reported one, its cost). Click **Files** / **Lines** / **Created** / **Last reviewed** (or Tab to one and press Enter) to sort by that column. A pass that ran on an untracked tool (or whose usage line didn't parse) shows **untracked** in the expanded Tokens line — same distinction the aggregate Token usage panel above makes. Browser-only — `branchdiff stats --json` carries the same per-session rows (`sessionsUsage`) for scripting, but `--share`/text output stay at the repo/PR level to avoid duplicating the Recent PRs table.
- **QA** — shown only once the scope has [QA](#qa-mode) rounds (from every root the repo has used, same window and `--repo` scope as the rest): rounds, cases by platform (only cases that actually ran or were recorded: blocked and skipped ones are not counted), findings by status and label, resolved rate (resolved ÷ open + resolved), who decided each finding (a person or an agent), and AI usage, plus a per-round table (cases, findings, tokens, tool, last change) that pages in 25 at a time like Sessions. The header's copy button copies the QA summary as markdown; each row copies its round folder path or a plain-text summary. QA agent usage also joins the **Token usage** panel: a separate QA line in the time series and `(QA)` entries in the per-tool list, never counted into the review totals. A QA root folder that was moved or deleted simply counts as zero.

  <details><summary>Technical breakdown</summary>

  Each round is read from its `run.json` (cases, `usage`) and `findings.md` only, cached by file modification time, and dated by whichever of the two changed last. In `stats --json`, QA token usage appears as extra `tokensByDate` / `tokensByTool` entries carrying `"source": "qa"` (entries without `source` are review usage, exactly as before); a QA entry's `sessions` counts rounds. The per-round rows are `qa.roundsUsage` (whole in `--json`, first page on the dashboard, with `qa.roundsUsageTotal` as the true count). `--share` and the text summary add a **QA** block.

  </details>

- **Per-repo breakdown** — a table of reviews, comments, threads, and last-reviewed date for every repo (hidden when scoped to one repo), plus a compact summary per repo: passes (times reviewed), distinct PRs, approved, changes-requested, and suggestions (`Passes`/`PRs`/`A`/`CR`/`S`; the summary tooltip expands every code). A Tokens column joins the table once any repo has real usage data — same gate as the global Token usage panel — so token/cost spend is visible per repo, not just as one combined total; it prints compact with the exact figure on hover like every dashboard token spot, while the CLI text and `--share` "Top repos" line carry the full number.
- **Jump to** — a row of pills across the top links straight to each section below (Overview, Charts, Trends, Repos, PRs, Sessions, QA, QA runs, Instances, Auto sessions, Cron schedules, Configs — whichever actually have something to show). Each is a real link carrying that section's id as a URL hash (`#stats-section-overview`, etc.), so copying it from the address bar (or right-clicking a pill) gives a direct, bookmarkable link to that part of the dashboard; opening one expands a collapsed section automatically. This row, and the filters/toggles/export buttons above it, stay pinned to the top of the dashboard as you scroll, so switching between sections or adjusting the time window never needs a trip back up.
- **QA runs** — appears on its own, only while a `qa run|resolve --detach` of this repo is running (or finished within the last day), and opens itself when one is running. Each row shows the status (_Running_, _All passed_, _Needs your review_, _Nothing ran_, _Stopped_), the root, the command, a stopwatch, and the latest output lines; **Open QA page** jumps to that root's rounds, **Follow** copies `branchdiff qa logs --follow`, and **Stop** (with a confirm) ends the run and its agents — the same as `branchdiff qa stop`. It polls every few seconds while something runs and is hidden on the machine-wide Stats page (outside a repository) and under pasted data. Mirrors `branchdiff qa runs`.
- **Quick commands** — four collapsible sections mirroring CLI commands you'd otherwise run in a terminal: **Instances** (`branchdiff list`), **Auto sessions** (`branchdiff auto list`), **Cron schedules** (`branchdiff auto cron list` **and** `branchdiff prune-worktrees cron list` — both namespaces in one list, each row tagged by kind), and **Configs** (`branchdiff config` — see [Config File](#config-file) below for the precedence model). Each fetches live data on expand, grouped by repo, with a **Refresh** button, and lets you act on any entry directly — **Kill** an instance, **Attach**/**Stop** an auto session, **Remove** a cron schedule (works on either kind) — every action button's tooltip naming the exact CLI command it performs.
- **Bulk actions** — once a section has at least one entry, a page-level **Kill all** / **Stop all** / **Remove all** button appears, matching the per-row commands (`branchdiff killall`, `auto stopall`); the Cron schedules section's **Remove all** clears both namespaces (`auto cron removeall` and `prune-worktrees cron removeall` together, since the one section already shows both). Same click-to-arm, click-again-to-confirm pattern as every per-row action.

<details>
<summary>Technical breakdown</summary>

A **refresh icon at the top of the dashboard** reloads the whole page at once — the usage-stats query plus whichever quick-command sections you currently have expanded — spinning while it works and toasting success or naming any section that failed. A foreground (non-detached) auto session shows only **Stop** (no **Attach** — it has no log file to tail); stopping it this way prints `Stopped — requested from the Stats page.` in the terminal it's running in, so whoever's sitting there knows it wasn't their own Ctrl-C. An auto session found only through its live per-repo lock (no matching registry entry) is flagged **unregistered** — informational only, it stops exactly like any other row. Firing a bulk action disables every button (bulk and per-row) in that section until it resolves, then toasts a count of how many succeeded; the Instances section also badges the row matching the port you're viewing Stats from as **this session** — informational only, **Kill** still works on it like any other row.

</details>

**My activity vs Whole PR.** A toggle at the top of the dashboard switches the author-scoped numbers — comments, threads, replies, verdict breakdown, severity counts, and the trends comments series — between **My activity** (the default) and **Whole PR**:

- **My activity** counts only _your_ work: comments and verdicts from branchdiff's automated reviews, plus anything you did manually (a comment, approve, or request-changes — whether through branchdiff or directly on GitHub/Bitbucket, which branchdiff re-reads on its next pull). Other people's comments and other bots are excluded.
- **Whole PR** counts everyone on the PR — you, teammates, and other bots.

branchdiff's verdict is approve or request-changes only, so the **My activity** verdict pie has no "Commented" slice; switch to **Whole PR** to see teammates' commented reviews as a third slice. Reviews, lines, files, and passes are always yours regardless of the toggle (they are branchdiff sessions). **What's stats?**, next to the scope toggle, opens a scrollable explanation of every section on the dashboard plus a glossary defining each class; the upload icon in its header opens the visualize-paste view. Your identity is resolved from `gh` (GitHub) and your Bitbucket credentials; if it can't be resolved, your manual actions can't be attributed and fall under Whole PR only.

**Resolved (by whom).** Every Resolve/Dismiss click or resolve-skill pass now records who acted, split into four slices: **You** (a Resolve/Dismiss click in the browser), **Resolve skill** (the resolve skill, `review import`, or `review run` applying an AI resolve), **Platform** (resolved directly on GitHub/Bitbucket — this can be a teammate, not just you), and **Other (pre-tracking)** for threads resolved before this attribution existed. This chart is always whole-repo and doesn't switch with the My activity / Whole PR toggle above — a local `reviews.db` has exactly one operator, so "You" and "Resolve skill" are already unambiguous without needing your login.

**Time window:** preset chips (All / 90d / 30d / 7d / Today, defaulting to 30d) or a custom date range, both reflected in the URL so a filtered view is shareable. **Scope:** an "All repos" / "This repo" toggle, also reflected in the URL (`?scope=repo`). The activity toggle is reflected in the URL too (absent for the default My activity view, `?activity=pr` otherwise).

**Sharing:** **Copy summary** copies a markdown block (the same shape `--share` prints) to your clipboard; **Export PNG** downloads the dashboard as an image, matching your current theme.

**Visualize stats from anywhere.** The upload icon beside the close button in **What's stats?** opens a paste view: drop in the JSON output of `branchdiff stats --json` (run on any machine) and click **Visualize** to render it through this same dashboard — a teammate's numbers, a CI artifact, or an old snapshot, without loading anything into your server. While active, a **Viewing pasted data** badge marks the mode and a **Reset to original** button sits beside it; resetting or reloading the page returns to your own stats. On a remote machine with no browser handy, `branchdiff stats --file` writes that same JSON straight to a file — pull it over and paste its contents into this view. `--file`'s success message also prints an OS-appropriate one-liner (`pbcopy`/`clip`/`xclip`) to pipe the saved file straight to the clipboard, so an SSH session can skip opening the file at all.

<details><summary>Technical breakdown</summary>

The paste is validated against the exact shape the dashboard reads before anything renders — an invalid paste names the first missing key inline and keeps your text for fixing, it never partially renders. Accepted data lives in the tab only: nothing is persisted, sent to the server, or written to `~/.branchdiff`, and reload drops it.

What changes while pasted data is shown: the preset chips, date range, scope toggle, **Refresh**, and **Platform activity** are disabled (they re-query this server, which isn't the data source anymore), and the live-server sections — **QA runs**, **Instances**, **Auto sessions**, **Cron schedules**, **Configs** — are hidden along with their jump pills, since they'd show this machine's processes next to someone else's stats. The Sessions table's **Load more** is suppressed for the same reason. The My activity / Whole PR toggle, **Copy summary**, and **Export PNG** keep working — they derive from whatever data is displayed. The effective scope comes from the pasted payload's own `window.scope`, not the URL.

</details>

### Platform activity

The **Platform activity** button opens a modal that pulls _your_ cross-platform pull-request activity — across **both GitHub and Bitbucket** — over a date range you choose, preseeded from the dashboard's current window, into four dimensions: **PRs authored**, **PRs approved/reviewed**, **Commits pushed**, and **Comments/reviews given**.

It's a query-builder, not an auto-load: you pick a date range, toggle which platforms and which dimensions you want, then click **Fetch**. Nothing runs until you do, so a quick glance at a single dimension costs only that one query. Each dimension carries a cost badge — **fast** (authored, approved: list searches), **medium** (commits), or **slow · per-PR walk** (comments, which has to fetch each PR's review history) — so you can drop the expensive one when all you need is a tally. The **fast** dimensions (authored, approved) come checked by default; the costlier **commits** and **comments** start unchecked, so the expensive ones are opt-in. While it runs, a spinner shows the two platforms fetching independently.

**Platforms default to both.** GitHub and Bitbucket run independently: each is fetched on its own, so one can come back with results while the other reports a missing credential or rate-limit. Deselect a platform you don't care about, or have no credential for, before fetching.

**Scope is your tracked repos** — the repos you've run `branchdiff` in (running it in a new one is the only "registration" needed). Pick specific repos in the **Repos** checklist, or **Select all**; **Fetch** stays disabled until at least one is checked.

Results open in a near-full-screen modal: a sticky filter bar (repo dropdown, platform toggle, free-text search — all client-side, no re-fetch), an **Insights** card summarizing the report at a glance, a **By PR** rollup, and per-platform tables for each dimension you queried. **Copy all** copies the whole report as markdown; **Reconfigure** goes back to the query form.

Reachable three ways: `branchdiff stats` (auto-opens the dashboard), the **3-dot menu** → **Stats**, or the `--no-open`/`--json`/`--share` flags for scripting and AI agents.

<details>
<summary>Technical breakdown</summary>

The filter bar's repo dropdown lists only the repos already in the report (not every tracked repo) and offers **Select all** but no **Clear** (an empty selection would show nothing, so **Apply** stays disabled until at least one repo is staged); checking boxes never hits the API — narrowing takes effect only once you click **Apply**, recomputing the Insights figures and every Copy markdown string to match. The platform toggle (**All** / **GitHub** / **Bitbucket**) only appears when both platforms actually returned data; both per-platform variants of every figure are computed up front, so switching never re-fetches. The whole report scrolls as one page, with the header and filter bar pinned and a floating **↑** button once you've scrolled down.

The **Insights** card only shows a figure for a dimension you actually checked (never a misleading zero for one you didn't) — the four raw activity counts; how many of your reviews/comments landed on **other people's PRs** versus your own; the review-verdict breakdown; commits split by category and grouped under their top ticket IDs; and your busiest day.

The **By PR** rollup is one row per PR across both platforms that you authored, reviewed, or commented on. Each row's 💬 button reveals that PR's comments inline: on **GitHub** the count is already in the report (the global events feed, capped near 90 days/300 events by GitHub itself) so it just displays; on **Bitbucket** it fetches on first click, since the automatic scan only covers PRs you authored or reviewed — this button is the per-PR way to pull comments for any other tracked PR. Collapsing the list never clears the count once known.

The per-platform tables: **commits** carries a **Ticket** column pulling each branch's ticket ID out of its name (`ABC-123/dev/v1/…` shows `ABC-123`), grouping work by ticket across branches. **Approved/reviewed** carries a **Verdict** column, and on a changes-requested row also shows who approved it instead when that's available (from Bitbucket's PR participants, or GitHub's changes-requested set). Bitbucket counts every review you gave — approved, changes-requested, and comment alike.

</details>

---

## Options

| Flag                 | Description                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `--mode <file\|git>` | Diff mode (default: `git`)                                                                                          |
| `--port <n>`         | Port (default: auto-assigns from 5391)                                                                              |
| `--no-open`          | Don't auto-open browser                                                                                             |
| `--dark`             | Dark theme                                                                                                          |
| `--unified`          | Unified view (default is split)                                                                                     |
| `--quiet`            | Minimal terminal output                                                                                             |
| `--new`              | Archive current session and start fresh                                                                             |
| `-p, --previous [n]` | Compare branch against Nth previous commit (default: 1). Use `-p 0` for unstaged-only view                          |
| `--worktree`         | With a GitHub or Bitbucket PR URL: check the PR out into `.worktrees/pr-<n>` instead of switching your working tree |
| `--no-sync`          | Skip fast-forwarding the compared branches from their remote first                                                  |

Subcommands have their own flags — `branchdiff <command> --help` lists them. Two appear on every `agent` and `review` subcommand:

| Flag             | Description                                 |
| ---------------- | ------------------------------------------- |
| `--session <id>` | Act on this session (see `branchdiff list`) |
| `--port <n>`     | Act on the session served on this port      |

**Environment variables**

| Variable                | Effect                                                                          |
| ----------------------- | ------------------------------------------------------------------------------- |
| `BRANCHDIFF_SESSION_ID` | Pins every command in the shell to one session — no `--session`/`--port` needed |
| `BRANCHDIFF_PORT`       | Same, by port                                                                   |
| `BRANCHDIFF_DEBUG=1`    | Diagnostic output (see [Debug Mode](#debug-mode))                               |

`review run` and `auto` set the first two automatically on the AI they launch, which is what keeps concurrent reviews from reading each other's sessions.

---

## Config File

Stop retyping long flag sets. branchdiff reads two optional JSON files and fills in any flag you didn't pass on the command line — a flag you actually type always wins.

| File                        | Scope                                                                |
| --------------------------- | -------------------------------------------------------------------- |
| `~/.branchdiff/config.json` | Global — applies everywhere                                          |
| `.branchdiff.json`          | Folder-level — a repo root, or the directory you ran branchdiff from |

Both are optional; a missing file is not an error. Three top-level keys are recognized:

- **`defaults`** — mirrors the root command's flags (`base`, `compare`, `mode`, `port`, `open`, `detach`, `quiet`, `dark`, `unified`, `new`, `previous`, `worktree`, `sync`), by their commander attribute name (`--no-open` → `open`).
- **`auto`** — mirrors every `auto` flag, by its camelCase name (`--max-files` → `maxFiles`).
- **`ui`** — browser preferences, global config only (never a `.branchdiff.json`): `fileSort` sets the diff view's file ordering (`path-asc`, `path-desc`, `status-asc`, `status-desc`, `changes-asc`, `changes-desc`). Saved automatically when you pick an order from the [sidebar sort button](#sidebar-file-sorting) — hand-editing works too.

```json
// .branchdiff.json
{
  "defaults": { "port": "6100", "dark": true },
  "auto": { "notify": true, "maxFiles": 200, "skipAuthor": true }
}
```

**Precedence** — a flag you pass on the CLI always wins. For the root command, `.branchdiff.json` in the directory you ran branchdiff from beats `~/.branchdiff/config.json`. For `auto`, every key falls into one of three tiers:

- **Launch-wide** — resolved once for the whole run (e.g. `repoPaths`, `watch`, `keepServers`): CLI flag → launch directory's `.branchdiff.json` → global config → built-in default.
- **Per-repo** — resolved separately for each target repo, so a multi-repo run can give each its own size gates, skill, notify setting, and so on: CLI flag → that repo's own `.branchdiff.json` → launch directory's `.branchdiff.json` → global config → built-in default.
- **Exec-only** (`exec`, `tool`) — only from `~/.branchdiff/config.json` or a CLI flag, never from any `.branchdiff.json` — a committed folder-level config can't make `auto` run an arbitrary shell command the moment someone else clones the repo.
- **UI-only** (`ui.*`) — browser preferences such as the diff view's file ordering; global config only, so a repo you clone can't restyle your viewer.
- **QA** (`qa.*`) — `model` and `subagentModel` (also `qa.<command>.model` / `.subagentModel`, see [Choosing the model](#choosing-the-model-model)), `platform`, `gitignore`, `leanAgents`, `notify`, `notifyAfterMinutes`, `browserPath`, `browserTool`, the [project defaults](#project-defaults-qa-config) `baseUrl`, `casesFile`, `role`, `provides`, `privilegedRoles`, and per command (`run`, `plan`, `resolve`) `prompt`, `promptFile`, `skillName`, `learnings` (plus `run.caseConcurrency`, `run.maxCaseSeconds`, `run.groupBy`, `run.autoDecide`): the repo's `.branchdiff.json` wins over the global config. Each command's `tool`, `credsFile`, `video.voiceCommand`, `video.voiceCommands`, `video.language` and `video.phrases` are read from `~/.branchdiff/config.json` only — they choose what runs or which file is read, the same reason as `auto`'s exec-only tier. See [QA mode](#qa-mode).
- **Review** (`review.*`) — `model` and `subagentModel` ([Choosing the model](#choosing-the-model-model)) and `leanAgents`, for `review run`, root `--review`, `code review` and `code resolve`: the launch directory's `.branchdiff.json` wins over the global config, and `--lean` / `--no-lean` win over both. See [Lean agents](#lean-agents-lean). `tool` names the AI CLI [`code review` / `code resolve`](#from-the-terminal-branchdiff-code-review-code-resolve) run when neither `--tool` nor `--exec` is given — those two commands only; `review run` and root `--review` always take the flag. `tool` is read from `~/.branchdiff/config.json` only: it picks the command that runs unattended, so a repo `.branchdiff.json` that sets it is ignored with a warning.

Run `branchdiff config` to see the fully-merged effective config for where you're standing, with the tier each value came from — a key nobody set anywhere still shows its actual built-in default, so you never have to hunt for what a flag defaults to. `branchdiff config sample` writes a starter file with the commonly-useful keys (`--full` for every key with a fixed default, `--global` for `~/.branchdiff/config.json` instead of the current directory).

**Also from the browser** — the same resolution is browsable at `branchdiff stats` → **Configs**: pick a launch directory and expand **Global** / **Launch dir** / each repo to see its raw file plus the fully-resolved per-key table (the `defaults`, `auto`, `ui`, `qa`, and `review` section blocks sit alongside), with **create** offered wherever a file doesn't exist yet (seeded from what's currently in effect). Copy a file's path/content or open it in your default editor straight from the tree. A row whose value came from something other than the section's built-in default is highlighted and labeled `changed ← <tier>` instead of the plain `← <tier>`, so an override never blends into the rest of the table; the `ui` block's `fileSort` value is spelled out in plain language (e.g. `Lines changed, descending`) with the raw config value alongside it in parentheses, rather than only the raw `changes-desc` string.

<details>
<summary>Technical breakdown</summary>

`yes` is a launch-wide field never read from a target repo's own `.branchdiff.json` — its consent decision is made before any individual (possibly untrusted, discovered) repo's own config is read, so a discovered repo can't self-approve its own inclusion.

Full per-tier field lists:

| Tier                                 | Fields                                                                                                                                                                                                                                                                                                                                     | Can be set from                                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Launch-wide                          | `repoPaths`, `repoConcurrency`, `keepServers`, `watch`, `forceSession`, `detach`                                                                                                                                                                                                                                                           | CLI, launch-dir `.branchdiff.json`, global config                                                  |
| Launch-wide (global/launch-dir only) | `yes`                                                                                                                                                                                                                                                                                                                                      | CLI, launch-dir `.branchdiff.json`, global config — **not** a target repo's own `.branchdiff.json` |
| Per-repo                             | `model`, `subagentModel`, `source`, `dest`, `review`, `notify`, `push`, `approve`, `requestChanges`, `worktree`, `worktreeRemove`, `fresh`, `timeout`, `parallel`, `skip`, `skipAuthor`, `maxFiles`, `minFiles`, `maxLines`, `minLines`, `skill`, `skillName`, `additionalSkill`, `prompt`, `resolve`, `resolveSkillName`, `additionalResolveSkill`, `resolvePrompt`, `promptFile`, `resolvePromptFile` (config paths resolve against that repo's root), `leanAgents` (the `--lean` flag) | CLI, that repo's own `.branchdiff.json`, launch-dir `.branchdiff.json`, global config              |
| Exec-only                            | `exec`, `tool`                                                                                                                                                                                                                                                                                                                             | CLI, global config only                                                                            |

`branchdiff auto cron add` resolves `repoPaths` at the same launch-wide tier and order (CLI → the directory you ran `cron add` from → global config). Since the crontab job itself always runs with `cwd = $HOME`, a launch-dir `.branchdiff.json` set anywhere other than `$HOME` won't be read again at fire time — put a durable `repoPaths` in the global config instead if you rely on config rather than `--repo-paths` for a scheduled run.

An unrecognized key in either file prints a warning naming the key and file, then is ignored. Malformed JSON fails clearly: for the root command and a single-repo `auto` run this stops the command; for a multi-repo run, a bad per-repo config only skips that one repo, while a bad global or launch-directory config stops the whole run.

`config sample --full` groups every valid key under its correct `defaults`/`auto` section; a key with no single fixed default (e.g. `maxFiles`, `base`, `skillName`) is never guessed at with a placeholder, just named in a note after the file is written. `exec`/`tool` only become eligible with `--full --global`, matching the exec-only tier's own restriction. `config --json` emits the same resolution as JSON, and `--dir <path>` resolves against an arbitrary directory — given a directory that isn't itself a repo, both expand to every repo directly under it, the same depth-1 rule `auto`'s own discovery uses.

A bare key name can exist in more than one section with a different meaning — `detach` is both a root-command flag and a whole-run `auto` flag; `worktree` is both a root-command flag and an `auto` per-repo flag. The CLI and the Stats "Configs" section always show each key under its own section heading (`defaults` vs `auto — …`) so the two are never confused. The Stats page's ⓘ button explains these same precedence rules, including the caveat that the launch-dir tier is wherever you point it, not a fixed parent folder — branchdiff has no ancestor-directory config cascade.

</details>

---

## Debug Mode

Set `BRANCHDIFF_DEBUG=1` to print diagnostic output from branchdiff to the terminal. Works in all versions, including the published npm package.

```bash
BRANCHDIFF_DEBUG=1 branchdiff origin/main origin/my-feature
```

**What it logs:**

| Log line                                                                 | Means                                                                        |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `GitHub remote: { owner, repo }`                                         | GitHub remote was detected                                                   |
| `GitHub remote: none`                                                    | No GitHub remote found in this repo                                          |
| `Bitbucket remote: { workspace, repoSlug }`                              | Bitbucket remote was parsed from git remote URL                              |
| `Bitbucket credentials: username=...`                                    | Which username was loaded from env or config file                            |
| `Bitbucket credentials: none`                                            | No credentials found — set `BITBUCKET_USERNAME` + `BITBUCKET_API_TOKEN`      |
| `Bitbucket fetchDetails error: ... 401`                                  | Credentials exist but are invalid or missing **Pull requests: Read** scope   |
| `Bitbucket PR lookup: { branch, destinationBranch, resultCount: 0 }`     | Credentials valid, no open PR found for that exact source → destination pair |
| `Bitbucket PR lookup: { branch, destinationBranch, resultCount: 1 }`     | PR was found (problem is elsewhere)                                          |
| `GitHub getPr error: ...`                                                | `gh pr view` failed — check `gh auth status`                                 |
| `GitHub PR lookup: { branch, baseBranch, resultCount: 0, number: null }` | No open PR found for that exact head → base pair                             |
| `GitHub resolvePrNumberForBase error: ...`                               | `gh pr list --head/--base` failed — check `gh auth status`                   |
| `GitHub getFiles/getComments/pullComments error`                         | Comment sync step failed                                                     |
| `Bitbucket getDiffStatFiles error`                                       | Comment push: failed to list PR files                                        |
| `git getBlobMap(branch) error`                                           | Branch comparison: git ref not found or invalid                              |
| `git getBranchFileContent(branch, file) error`                           | File content fetch failed for that branch/file                               |
| `git getBranches error`                                                  | Could not list git branches                                                  |

**Common fixes from debug output:**

- **Bitbucket 401** — `BITBUCKET_USERNAME` must be your email address (Atlassian API tokens use email, not username). Also ensure **Repositories: Read** scope is enabled (required for private repos).
- **Bitbucket resultCount: 0** — verify the branch name shown matches the PR's source branch exactly on Bitbucket, and that the PR's destination matches the branch you're comparing against (a branch with open PRs to more than one destination only matches the one branchdiff is actually comparing).
- **repoSlug or workspace wrong** — check your git remote URL: `git remote get-url origin`.
- **getBlobMap error** — the branch ref passed to branchdiff doesn't exist locally; run `git fetch` first.

**`--debug` — full stack traces on a fatal error.** Separate from `BRANCHDIFF_DEBUG=1`: that env var streams the diagnostic detail in the table above while a command runs _normally_; `--debug` is a leading global flag that only matters when a command _fails_, printing the full stack trace under the one-line `Error:` message. Place it before the subcommand — `branchdiff --debug auto`, not `branchdiff auto --debug` — because it's a root-level option read before the subcommand dispatches. Whether or not `--debug` is set, every fatal prints a red `Error:` line and names the per-run log file under `~/.branchdiff/logs/` where that invocation's full output is kept; `--debug` just brings the stack trace into the terminal too.

---

## Troubleshooting

#### "Not a git repository"

Run from inside a git working tree.

#### A fatal error with no detail, or just a non-zero exit

Rerun with `--debug` placed before the command — `branchdiff --debug <command>` — for the full stack trace (see [Debug Mode](#debug-mode)). Every fatal also names the per-run log file under `~/.branchdiff/logs/` where the invocation's full output, including the trace, is kept.

#### branchdiff can't see a remote that `git remote -v` clearly shows

Very old `git` versions emit remote output in a format branchdiff doesn't recognize, so the remote looks absent even though it's configured and `git remote -v` prints it fine. Update `git` to the latest release (`git --version` to check what you're on) and retry.

#### Port already in use

Use `branchdiff --port 7000`.

#### UI won't load / stale state

Run `branchdiff --new`.

#### "Local &lt;branch&gt; not updated: local branch has diverged"

Your local copy has commits the remote doesn't, so branchdiff won't touch it and compares the local revision instead. The most common cause is a rewritten remote — a `push --force-with-lease` after a `reset --hard`, an amend, or a rebase — rather than anything you committed locally.

If the branch isn't checked out anywhere, realign the ref without a checkout:

```bash
git fetch origin --prune
git branch -f <branch> origin/<branch>
```

If it _is_ checked out, `git rebase` or `git merge` to keep the local commits, or `git reset --hard origin/<branch>` if they're disposable. A worktree holding the branch has to be removed first (`branchdiff prune-worktrees`) — git refuses to move a ref another checkout owns. On a review-only host, `git branch -D <branch>` is simpler still: nothing there needs a local branch. `--no-sync` silences the step without changing anything.

#### "Refusing to review stale code"

The branch being reviewed is behind the pull request, so the review would describe an old revision. Update it (`gh pr checkout <n>`, or `git pull`) and retry. `--allow-stale` reviews the local revision anyway.

#### "N branchdiff sessions are live for this repo"

You have more than one session open here, so branchdiff won't guess which one you meant. It lists them; pick one:

```bash
branchdiff list                          # see every running session
branchdiff agent list --port 5391        # target one by port
branchdiff agent list --session <id>     # or by session id
branchdiff agent list --yes              # use the last-active one deliberately
```

Working on one session for a while? Set it once and drop the flag:

```bash
export BRANCHDIFF_SESSION_ID=<id>        # every command in this shell now targets it
```

Closing the sessions you're done with (`branchdiff kill --port N`) also makes the message go away. See [One AI, one session](#one-ai-one-session).

#### `branchdiff auto` says it's "refusing to review without confirmation"

You ran it somewhere without a terminal to prompt in (a script, CI, a pipe). Add `--review` to review every match unattended, or run it in a normal terminal to get the selection prompt.

#### `branchdiff auto` skips a PR you expected it to review

It only reviews PRs with _non-merge_ commits since their last review, so merging main into your branch doesn't retrigger one. `--fresh` forces a clean review of the current state.

#### The AI reviewed an older revision than the pull request is on

The review checkout is parked on the commit it was last reviewed at. A `.worktrees/pr-<n>` holding untracked or modified files — anything a `--resolve` pass wrote, or your own scratch edits — is deliberately never moved onto a newer commit, so the reviewer keeps reading that revision and reports that nothing has changed. Clear the checkout, then make the pull request eligible again:

```bash
branchdiff prune-worktrees                                  # drop the stale pr-<n> checkout
branchdiff auto --tool claude --worktree --no-skip --review  # re-review at the current head
```

`--no-skip` is the second half of this: a review is recorded against the commit it ran at, so a pull request whose head has not moved since is skipped on the next cycle even with a fresh checkout.

<details><summary>Technical breakdown</summary>

Two independent pieces of state decide which revision a review actually reads, and neither one is the diff:

- **The checkout.** `ensureWorktree` re-detaches a reused `.worktrees/pr-<n>` onto the pull request's head SHA on every cycle — except when the checkout is dirty, where it returns the path untouched rather than clobbering work. The head SHA comes from the forge, so a force-pushed branch moves the checkout with it; a same-named local branch left behind on an old commit is never used as the source of truth.
- **The reviewed-at record.** `~/.branchdiff/<repo>/pr-review-*` stores the commit each pull request was last reviewed at, and eligibility is the symmetric difference between that commit and the current head with merges filtered out — so a force-push that _removes_ commits still counts as new work, while merging the base branch in still does not.

The diff, the size gate and the verdict footer all read the forge's head SHA directly, so they stay correct even when the checkout is held back — which is why a pass in this state completes cleanly and reports no findings rather than failing. `branchdiff list` prints each session's `worktree:` path, and `git -C <path> rev-parse HEAD` inside it tells you which commit the reviewer is actually reading.

</details>

#### `auto` can't start a PR's session

`auto` checks each PR out into a review session before the AI reviewer runs, and that checkout can fail — a `git`/`gh` problem, not an AI one. The usual culprit is a stale worktree or `index.lock` left behind by an earlier interrupted run (a crash, a `kill`, or a `--worktree --detach` server that never retired). Clear it and retry:

```bash
branchdiff killall          # retire any leftover detached servers
branchdiff prune-worktrees  # drop stale worktrees git no longer sees, plus any lingering pr-<n>
```

`gh pr checkout`'s "branch already used by another worktree" is the most common shape of this — branchdiff recovers from it automatically when it safely can: if the branch is held by a **clean, branchdiff-owned** `.worktrees/pr-<n>` leftover from a prior cycle (not a live sibling under `--parallel`, not dirty, not your own worktree or the main checkout), it removes that stale worktree and retries once, no action needed. When it can't — the branch is checked out in your own worktree, a dirty `pr-<n>`, or a possibly-live `--parallel` sibling — it skips that PR with a message naming exactly where the branch is held and how to free it, instead of crashing the run.

`branchdiff prune-worktrees` reports removed vs kept (a worktree with untracked/modified files is kept and reported, same guard `kill --worktree-remove` uses) and only ever touches branchdiff's own `pr-*` worktrees, never one you or another tool created; add `--repo-paths <paths>` for a sweep across repos instead of just this one. `scripts/prune-worktrees.sh` does the same thing as a standalone shell script for a cron entry (see its own header for setup) — same kept-not-deleted guarantee for a dirty `pr-*`, so a scheduled run never silently destroys uncommitted work — reach for it for scheduled cleanup outside of any branchdiff session; the CLI command above covers a one-off run.

The same step can fail for other checkout-time reasons — an unauthenticated `gh`, a rate limit, missing `gh`, or missing Bitbucket creds — each shown on the failure line with its one-line fix. See [When a PR's session fails to start](#when-a-prs-session-fails-to-start) for the full list, and run `branchdiff <pr-url>` directly in the repo to see the raw `git`/`gh` output for the failing checkout.

#### "detected dubious ownership" when using `--worktree`

git's `safe.directory` is matched per exact path, so a worktree branchdiff creates under your repo isn't automatically covered. branchdiff now trusts the worktrees it creates itself; if you still hit this on an older version:

```bash
git config --global --add safe.directory '/path/to/repo/.worktrees/pr-123'
```

#### A tester case always ends blocked — "no recorded check" or "video not usable"

A tester case needs evidence a person can review. A web case is blocked when its recording is missing or too short — check the app opens at its address (`qa test ABC-123 --setup-only` shows the recorded browser on its own). A command-line or API case is blocked with "no recorded check" when the tester ran no command through `branchdiff qa agent exec`: with `--exec`, make sure your agent runs its checks with that command; an API case whose requests need a sign-in token ends blocked too, so keep that one scripted (`Runner: ai`).

#### A re-check says "not re-checked", or reopens a finding you know is fixed

The re-check runs the case against the app as it is running. "app went down" or "not reachable" means the app was not answering — start it and run `qa resolve ABC-123 --recheck` again (or `qa replay ABC-123`). A fix that is committed but not yet built is still the old app: put the build in the QA guideline's `setup:` line (for example `setup: npm run build`) so every round and re-check runs it first.

#### `qa video` says ffmpeg is missing, or has no H.264 encoder

`qa video` joins recordings with `ffmpeg` and `ffprobe`, which branchdiff does not ship. Run `branchdiff doctor` and read its `qa video` row, then follow [Installing ffmpeg](#installing-ffmpeg) — it has the command for each system, the no-admin route, and the Fedora case where ffmpeg is present but cannot write H.264. If you installed it a moment ago, open a new terminal first.

#### Desktop notifications don't appear

`--notify` is best-effort and never blocks a review. Linux needs `notify-send` (`libnotify-bin`); macOS and Windows work out of the box. Under WSL or on a headless box there's no notification daemon, so it silently no-ops — the terminal output is always the source of truth.

Start with **`branchdiff doctor --notify`**. It reports which backend your platform will use and whether it's installed, fires one test toast, and — if you don't see it — lists exactly what to check on your OS. `BRANCHDIFF_NOTIFY_DEBUG=1` on any command prints what was attempted. Between them they separate the two cases that look identical from outside: nothing was fired at all, versus the OS accepted the notification and chose not to show it.

The second case is the common one on **macOS**, where a toast is attributed to the app that requested it and notification permission is granted **per app**. Which app that is depends on the backend:

- **`terminal-notifier` installed** (`brew install terminal-notifier`) — toasts are attributed to _terminal-notifier_, which appears in System Settings → Notifications as its own entry you can allow. This is the default when it's on your PATH, and it's also the only backend with click-to-open.
- **Otherwise** — the built-in `osascript` is used, and its toasts are attributed to **Script Editor**. If Script Editor's alert style is "None", they land silently in Notification Center. Worse, on some machines Script Editor never appears in that list at all — macOS won't prompt for it either, so there is no way to grant the permission. Installing `terminal-notifier` is the fix for that.

Either way: set the relevant app to Allow Notifications, style Banners or Alerts. `BRANCHDIFF_MAC_NOTIFIER=0` forces the built-in path if a `terminal-notifier` install misbehaves.

#### Native module errors (`better-sqlite3`)

Its compiled `.node` binding is locked to one Node major version at a time, and breaks two ways:

- **ABI mismatch** — you switched Node versions (`nvm use`, an OS update, a new machine) and the binding wasn't rebuilt for the new one. The error names both versions (`NODE_MODULE_VERSION X` vs `Y`).
- **Missing entirely** — "Could not locate the bindings file". Common on NTFS/FUSE mounts: the binding gets orphaned if a branchdiff server held it open while something replaced the file underneath it.

Either way, stop every branchdiff process first — rebuilding while one still holds the binding open just orphans it again — then rebuild for whichever Node version you actually run branchdiff under:

```bash
branchdiff killall
npm rebuild -g better-sqlite3
```

Working from a source checkout (`pnpm install`) instead of the published package? `pnpm rebuild better-sqlite3` can silently no-op if pnpm believes the install already succeeded once, even with the binding file gone. If the file's still missing afterward, rebuild it directly:

```bash
cd node_modules/.pnpm/better-sqlite3@*/node_modules/better-sqlite3
npx node-gyp rebuild --release
```

`branchdiff doctor` is the way to confirm the fix worked — it actually opens a database, not just checks the module is requireable, so it catches this reliably. Run it under **every** Node version/entry point you invoke branchdiff from, not just your current shell — see the next entry for why that matters with `nvm`.

#### Using `nvm` with more than one Node version (including a cron-scheduled `auto`)

A single `node_modules/better-sqlite3` holds one compiled binding at a time. If you run branchdiff under more than one Node version (e.g. `nvm use 24` sometimes, an older default `node` other times), whichever version you last rebuilt the binding for works and every other version breaks with the ABI-mismatch error above — `branchdiff doctor` under each Node path you use is how to check.

<details>
<summary>Technical breakdown — why a cron schedule pins one exact Node binary</summary>

`branchdiff auto cron add`'s generated script bakes in `process.execPath` and `process.argv[1]` — the exact Node binary and branchdiff script that ran the `add` command — not a bare `branchdiff` resolved from `cron`'s PATH at fire time. That's deliberate: `cron` never sources `.bashrc`/`.nvmrc`/`nvm.sh`, so resolving `nvm` fresh on every single fire would be more moving parts, not fewer.

Two consequences: changing your shell's default Node version (`nvm alias default <n>`) has zero effect on a schedule that already exists — check what's actually pinned with `cat ~/.branchdiff/cron-scripts/<cronId>.sh | grep exec`, and `auto cron remove --id <id>` + re-`add` under the Node version you want if it's wrong. And while `auto cron add` checks the binding before writing anything (so it can't schedule an already-broken job), it can't protect against the binding breaking _after_ the schedule exists — that fails silently on every fire with nothing but the session log to notice.

</details>

#### Cron doesn't inherit your shell's `PATH` or env vars

`cron` starts every job with a short built-in `PATH` and no environment — so `git`/`gh`, an AI CLI in a user-local directory, or forge credentials (`GH_TOKEN`, `BITBUCKET_USERNAME`/`BITBUCKET_API_TOKEN`) can all resolve to nothing under cron even though they work fine when you run `branchdiff` yourself. `auto cron add` handles all of this automatically — nothing to hand-edit in `crontab -e`.

<details>
<summary>Technical breakdown — how each kind of value is carried, and doing it by hand</summary>

`PATH`, `DISPLAY`, and `DBUS_SESSION_BUS_ADDRESS` are copied once, as a snapshot, straight into the schedule's generated script from the shell running `add` — fine, since none of them rotate. Forge auth (`BITBUCKET_USERNAME`/`BITBUCKET_API_TOKEN`/`GH_TOKEN`/`GITHUB_TOKEN`/`GH_HOST`/`GH_ENTERPRISE_TOKEN`) is never snapshotted, since a token rotated after `cron add` would otherwise sit stale for the schedule's whole lifetime — instead the scheduled job's exec runs inside your own login shell, sourcing your profile fresh on every fire, so a rotated token is picked up by the very next cycle. A team using only GitHub, only Bitbucket, or no `--notify` simply has fewer snapshot vars to copy — no warning either way.

A custom `--exec` command's own env vars ride the same login-shell wrap — `export` one in `~/.zshrc`/`~/.bashrc` and the scheduled job sees it at every fire, no crontab edit needed. The alternative is a plain `VAR=value` line at the top of the crontab (`crontab -e`, applies to every job in that file):

```
MY_TOOL_API_KEY=your-key
```

Either way, a schedule already running when you add the var won't pick it up until its next fire — its already-spawned `--watch` loop keeps the environment it started with for its whole lifetime (forge auth aside, which refreshes every cycle) — see **Covering today's gap** above to restart it now instead of waiting.

If you write the crontab line yourself instead of using `auto cron add`, none of the above happens automatically: add `PATH`/`--notify` vars by hand, wrap your own command in `$SHELL -ilc '...'` (or `export` forge auth directly on the crontab line) for live-resolved auth, and make sure `branchdiff` itself is on that `PATH` (this prints its directory):

```bash
dirname "$(dirname "$(readlink -f "$(which branchdiff)")")"
```

</details>

#### "GitHub CLI (gh) is not installed"

Install from https://cli.github.com then `gh auth login`.

#### PR or comment sync not working

Run with `BRANCHDIFF_DEBUG=1` (see [Debug Mode](#debug-mode) above).

#### Something else

Run `branchdiff doctor`.

---

## Destructive commands ask first

Anything that permanently deletes data or removes a schedule confirms before acting, and `--force` skips that prompt:

| Command                                     | Deletes                                                                                |
| ------------------------------------------- | -------------------------------------------------------------------------------------- |
| `branchdiff clear`                          | All review data (comments, threads, sessions) for the current repo                     |
| `branchdiff prune`                          | Everything, for every repo — and stops running servers / `auto` runs / schedules first |
| `branchdiff state reset`                    | Persisted UI state (collapse state, viewed-file markers) for a repo                    |
| `branchdiff auto log delete`                | Recorded [run logs](#run-logs-log)                                                     |
| `branchdiff auto cron removeall`            | Every `auto` schedule                                                                  |
| `branchdiff prune-worktrees cron removeall` | Every `prune-worktrees` schedule                                                       |

```bash
branchdiff clear                  # asks: Permanently delete all review data for <repo>? (y/N)
branchdiff clear --force          # deletes immediately
```

**In a script, cron job, or CI, `--force` is required** — without a terminal there is no way to answer the prompt, so these commands refuse and exit 1 rather than deleting on an assumption (or hanging forever waiting for an answer that can't arrive). The refusal names what it would have deleted and which flag to pass.

Commands that only _stop_ things — `branchdiff kill`, `killall`, `auto stop`, `auto stopall` — don't ask. Nothing is lost: review data lives in SQLite and outlives the process, so a stopped session reopens with everything intact.

## Data & privacy

Everything is local. No outbound calls except:

- `localhost` (UI ↔ CLI server)
- GitHub API via your local `gh` CLI (only for PR viewing and comment sync — only when you click a sync button)
- branchdiff's account service, for AI features only (what is sent: [Account and usage](#account-and-usage)). Google's logs for that service keep the network address of each write for 30 days; branchdiff reads them only to look into a shared or misused account
- The public price list, only when you open `branchdiff account plans` or the Plans and pricing page

Stored in `~/.branchdiff/`:

- `registry.json` — running instance metadata
- `config.json` — your global flag defaults, if you've created one (see [Config File](#config-file))
- `<repo-hash>/` — per-repo SQLite with comment threads

Reset current repo: `branchdiff clear`
Wipe everything: `branchdiff prune`

Export data for backup or device migration: `branchdiff export --all` (see [Export & Import](#export-import))

---

## Help & reference

```bash
branchdiff --help           # all commands and flags
branchdiff version          # print the installed version
branchdiff version --check  # check if a newer version is available on npm
branchdiff guide            # open this guide in browser (no repo needed)
branchdiff changelog        # release notes in browser (no repo needed)
```

Both pages carry a **User Guide** / **Changelog** link pair in the header — each opens the hosted copy on [`branchdiff-releases`](https://encryptioner.github.io/branchdiff-releases), which always reflects the latest published version, unlike the pages above which reflect the version you have installed.

---

## Stay up to date

When a newer version is published, an amber dot appears on the **⋮** button in the browser view. Click **⋮ → Check for updates** to see your version, the latest version, and the exact command that will run — plus a **See what's new** link to the hosted changelog. Confirm twice and watch the output; when the run succeeds, the dialog lists what changed since your version — the bold title of every changelog entry of every version in between, newest version first, exactly the list `branchdiff update` prints (see [Update branchdiff](#update-branchdiff)). Then restart branchdiff to apply the update — close the session (⋮ → Close session) and run `branchdiff` again.

From the terminal, the same update is one command: `branchdiff update`. It asks for confirmation before changing anything; pass `--yes` to skip the prompt (scripts, automation). `--pm <npm|pnpm|yarn|brew|pip|scoop|apt|binary>` overrides install-channel detection if it ever picks the wrong one.

<details>
<summary>Technical breakdown</summary>

- **Where "latest" comes from:** the npm registry. A release publishes to npm first and the other channels (Homebrew, pip, Scoop, apt, standalone binary) follow via CI, so on those channels the badge can appear shortly before `brew upgrade`/`apt install` can actually serve the version. The badge means "a new release exists".
- **How the browser update runs:** the server spawns `branchdiff update --pm <channel> --yes` and streams its output to the dialog. The dialog's two-step confirm is the confirmation layer, which is why the spawned command passes `--yes`.
- **Channels that need a terminal:** `apt` (sudo password) and a standalone binary installed to a sudo-owned path (`/usr/…`, `/opt/…`) can't be updated from the browser — the dialog shows the command with a Copy button instead of a Run button.
- **Offline is normal:** if the registry can't be reached, no badge appears and the dialog says so; nothing errors.
- **Check frequency:** the server asks the registry at most once per hour and caches the answer; **Check again** in the dialog forces a fresh lookup.
- **Dev installs:** when branchdiff runs from a source checkout rather than an install, the badge, the menu item, and the dialog are hidden entirely — updating would touch the installed package, not the checkout.
- **Custom registry for testing:** `BRANCHDIFF_UPDATE_REGISTRY` env var overrides the registry URL the check fetches (defaults to `https://registry.npmjs.org`).
- **Skills nudge after a successful update:** once the spawned update exits successfully, the server asks the _newly installed_ binary for its skills hash (`--skills-hash`) and compares it against the hash this (still-running, old) process shipped with. A difference means the release changed the [AI review skill](#ai-review) content, and the dialog adds a note pointing at `branchdiff skill add` (or, for a plugin-marketplace install, the `/plugin` menu), plus a **See more** link opening this guide's [Updating installed skills](#updating-installed-skills) section in a new tab. `branchdiff update` prints the same nudge in the terminal. No difference, or the check itself fails (e.g. a channel whose shim takes a moment to point at the new binary) — no note; nothing to do either way.
- **Where the success screen's what's-new list comes from:** the server reads the just-installed package's `CHANGELOG.md` off disk after the spawned update finishes (see [Update branchdiff](#update-branchdiff)'s breakdown for the resolution rules) and slices it against the version this server was running when the run started. No changelog next to the binary — the standalone download — means no list; the restart note and the hosted-changelog link still stand.

</details>

---

## Uninstall

Choose the command that matches your installation method.

#### npm

```bash
npm uninstall -g @encryptioner/branchdiff
```

#### pnpm

```bash
pnpm remove -g @encryptioner/branchdiff
```

#### yarn

```bash
yarn global remove @encryptioner/branchdiff
```

#### Homebrew (macOS / Linux)

```bash
brew uninstall branchdiff
brew untap encryptioner/branchdiff
```

#### pip / uv / pipx

```bash
pip uninstall branchdiff
```

Or: `uv tool uninstall branchdiff` / `pipx uninstall branchdiff`.

#### Scoop (Windows)

```powershell
scoop uninstall branchdiff
scoop bucket rm branchdiff
```

#### apt (Debian / Ubuntu)

```bash
sudo apt remove branchdiff
sudo rm /etc/apt/keyrings/branchdiff.gpg
sudo rm /etc/apt/sources.list.d/branchdiff.list
sudo apt update
```

#### Standalone binary (Windows / macOS / Linux)

Delete the `branchdiff` (or `branchdiff.exe`) binary from its folder. If you added it to PATH manually, remove the PATH entry.

---

### Remove all data (prune)

Uninstalling the package or binary does **not** delete branchdiff's local data. To wipe everything:

```bash
branchdiff prune
```

Or manually:

```bash
rm -rf ~/.branchdiff
```

This removes all review sessions, comment threads, code tours, credentials, and UI state for every repository. The operation is irreversible, so it [asks first](#destructive-commands-ask-first) — `--force` skips the prompt, and is required when there's no terminal to answer it. Before wiping, `prune` also stops every detached `auto` run and removes every cron schedule (both `auto`'s and `prune-worktrees`'s) — nothing is left alive to rewrite state mid-wipe, or to keep firing against a directory that no longer exists.

<details>
<summary>Technical breakdown</summary>

Order: stop detached `auto` runs, remove cron schedules (crontab lines, launchd plists, generated scripts — both namespaces), stop session servers, then wipe the directory. The stop is an abrupt `SIGTERM`, not the graceful `SIGINT` a normal `auto stop` sends — there's no cycle-boundary handler to wait on for an explicit wipe, and everything the run might write is about to be deleted anyway. The confirmation prompt lists what's about to be stopped and removed (servers, auto runs, schedules) before asking. The schedule sweep runs even if `~/.branchdiff` was already deleted by hand, so a stale crontab/launchd entry doesn't outlive a manual cleanup either; a cron backend that can't be reached (e.g. no `crontab` binary) warns and the wipe continues rather than being blocked by it.

</details>

### Prune stale worktrees

`branchdiff prune-worktrees` (see [`auto` can't start a PR's session](#auto-cant-start-a-prs-session) above for the recovery use case) also stops the session server running on each worktree it removes, and can be put on its own schedule:

```bash
branchdiff prune-worktrees --repo-paths ~/work
branchdiff prune-worktrees cron add --schedule "*/30 * * * *" --repo-paths ~/work
branchdiff prune-worktrees cron list                        # cronId, schedule, next/last fire
branchdiff prune-worktrees cron remove --id <cronId>
branchdiff prune-worktrees cron removeall
```

A schedule can be given a self-removal deadline with `--stop-at` — same flag, same semantics as [`auto`'s](#-stop-at-give-a-run-a-deadline): a fire that lands past it removes the schedule and prunes nothing, so a temporary pruning window needs no manual `cron remove` afterwards.

A session server running on a worktree about to be removed is stopped first — never an unrelated repo's same-named worktree, since matching is scoped to the repo, not just the worktree name. A worktree kept for holding uncommitted/untracked changes keeps its session running. Review data (threads, comments) is never deleted this way — only the live server stops. If a live `auto --worktree` run is watching the same repo, it would just recreate a worktree this command removes on its next cycle, so that case prints a warning naming the session instead of being fought.

`cron add` schedules on the same launchd/crontab backend `auto cron` uses, but in its own namespace (its own marker, its own generated-script directory) — removing every `auto cron` schedule never touches a `prune-worktrees` one, and vice versa. Unlike `auto cron`'s start/stop window, this is a single one-shot fire: no live session in between, output redirected to a per-cron log, and `cron list`'s "last fire" read from that log's timestamp. **Also from the browser** — the Stats page's Cron schedules panel lists these alongside `auto`'s schedules, tagged by kind, with the same Remove action.

---

## Everything at a glance

Each feature links to the section that covers it:

- [**Commit detail view**](#individual-commit-detail-view) — click any commit in the history sidebar to open a full diff page with metadata, file list, and session-aware comment threads
- [**Local-first**](#data-privacy) — runs entirely on your machine, no data leaves localhost
- [**Dark and light themes**](#light-and-dark-mode) — automatic system detection, manual toggle in toolbar or CLI flag
- [**Split, unified, and full views**](#themes-appearance) — switch instantly with toolbar buttons or keyboard shortcuts
- [**Three diff modes**](#diff-modes) — Git (commit ancestry), File (content comparison), Delta (disagreements between modes)
- [**Inline comments**](#inline-comments) — click any diff line to leave feedback with severity tags
- [**Persistent review sessions**](#review-sessions) — comments survive new commits when comparing named branches
- [**AI review and fixes in one command**](#from-the-terminal-branchdiff-code-review-code-resolve) — `branchdiff code review` posts inline comments, `branchdiff code resolve` fixes them in your checkout; built-in instructions, no skill to install, uses the AI CLI already on your machine
- [**AI review skill**](#ai-review) — `branchdiff skill add` creates Claude Code skills; use `/branchdiff-review` to post comments
- [**AI resolve skill**](#ai-review) — `/branchdiff-resolve` reads open threads, makes the code fixes, marks each resolved
- [**Any AI supported**](#any-other-ai) — copy-paste prompts or pipe: `branchdiff review context | your-ai-tool`
- [**Automatic PR review**](#automatic-pr-review-branchdiff-auto) — `branchdiff auto` watches your open PRs and reviews the ones with new commits; lets you pick which to review (or none/all), notifies on your desktop, publishes only when told to, and can review several at once with `--parallel`
- [**Run logs**](#run-logs-log) — `auto --log` records a run to a timestamped, date-filed log (foreground, `--detach` or cron alike), so what a pass did survives the terminal it scrolled past; `auto log list/view/delete` reads and clears them by day or by run
- [**One command across every repo**](#several-repos-at-once-repo-paths) — point `auto` at a parent directory (or list repos with `--repo-paths`) to scan them all, pick from one combined candidate list, and end each pass with a report of what was reviewed and where to find it
- [**Isolated reviews**](#reviewing-without-touching-your-working-tree) — `--worktree` reviews a PR in `.worktrees/` so your working tree is never switched; each AI review is pinned to one session and can't drift onto another PR
- [**Commit history browser**](#history-repo-at-a-commit) — `branchdiff history` for the log, `branchdiff show <ref>` for the whole repo at a commit, plus per-file history that follows renames. Toggle a **commit graph** to see branches and merges as continuous colored lanes with merge curves — click a node to open its commit, hover for details, and read the on-screen legend for what each symbol means. A **First parent** toggle switches between every reachable commit and just the ref's own line (skips whatever a merge pulled in from elsewhere) — handy on a range where the branch has synced from a shared branch. Select any commit's short hash to copy it, or the button next to the commit count to copy the whole visible list at once. The list scales with the repo, so **Load all** stays smooth on repos with thousands of commits, graph included
- [**Branch & tag browser**](#the-file-browser) — `branchdiff branches` lists every local and remote branch and tag with last-commit times and tracking info, with a search box to filter by name and an All/Local/Remote toggle to narrow the branches list; click one to open its history, or hover to copy its name or open it in a new tab
- [**Code search**](#the-file-browser) — `branchdiff search <query>` runs a `git grep` across tracked files, grouped by file, with literal/regex and case options. Scope to a ref with `--ref` (e.g. a PR head); add `--json` to print structured results to stdout for scripts and AI agents instead of opening the browser
- [**Blame view**](#the-file-browser) — open a file in `branchdiff tree` and press **Blame** to see each line's last commit, author, and message grouped into hunks; the view is virtualized so even very large files scroll smoothly
- [**Cross-page navigation**](#navigating-the-diff-view) — history, branches, search, and the file browser each carry the same icon nav in their header to jump between views; the **Back** button falls back to closing the tab (and then the dashboard) when there's no page to return to, instead of doing nothing
- [**Back to top**](#navigating-the-diff-view) — a floating button appears once you scroll down in history, branches, search, changelog, the user guide, the stats dashboard, or the diff view, jumping back to the top in one click
- [**Typo-tolerant refs**](#history-repo-at-a-commit) — mistype a ref in `history`/`show` and branchdiff suggests the closest branch or tag before giving up
- [**GitHub PR sync**](#github) — push local comments to GitHub PR, pull GitHub comments into branchdiff
- [**Bitbucket PR sync**](#bitbucket) — same push/pull workflow for Bitbucket Cloud PRs
- [**Create PRs from UI**](#creating-pull-requests-from-the-ui) — open pull requests on GitHub or Bitbucket directly from the toolbar when no PR exists
- [**PR lifecycle actions**](#managing-prs-lifecycle-actions) — approve, request changes, comment, merge, close, reopen, toggle draft, and edit PR title/description directly from the toolbar dropdown
- [**File browser**](#the-file-browser) — navigate repo tree with syntax highlighting (`branchdiff tree`)
- [**Code tours**](#code-tours) — AI-generated guided walkthroughs of your codebase
- [**Keyboard-driven**](#keyboard-shortcuts) — navigate files, hunks, and views without touching the mouse
- [**Destructive commands ask first**](#destructive-commands-ask-first) — `clear`, `prune`, `state reset`, `auto log delete` and both `cron removeall`s confirm before deleting, `--force` skips the prompt, and a script or cron job without a terminal is refused rather than guessed at
- [**Export & Import**](#export-import) — back up review & tour data to JSON and restore it on another machine; conflict strategies: merge, skip, overwrite
- [**Multiple instances**](#instance-management) — run several sessions simultaneously: different repos each on their own port, or different branch comparisons within the same repo
- [**QA mode**](#qa-mode) — test a change against its manual cases in the running app (web apps, plus command-line and API cases): an AI agent writes and runs the cases, you confirm what's broken on the `/qa` page or record a session yourself, and an agent fixes the confirmed findings
- [**VS Code extension**](#vs-code-extension) — in-editor UI plus an activity-bar glance panel mirroring `branchdiff view`'s repo/all-repos split; install from Open VSX or a manual `.vsix` (Marketplace coming soon)
- [**Close session from browser**](#close-session-from-the-browser) — stop the server and close the tab from any 3-dot menu, no terminal needed
- [**UI state persistence**](#navigating-the-diff-view) — collapse state, viewed file markers, and filter preferences persist across port changes and machines via repo fingerprinting
- [**Sidebar filtering**](#sidebar-filtering) — filter files by 10 states: Commented, Uncommented, Resolved, Viewed, Unviewed, Stale (viewed but changed), Collapsed, Expanded, Staged, Unstaged
- [**Working tree toggle**](#working-tree-changes) — switch between staged and unstaged changes from the toolbar