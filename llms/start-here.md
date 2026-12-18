## Part 1 · Start here

Install branchdiff and get oriented. The points just below are the whole story in brief — everything later in this guide expands one of them.

---

## What branchdiff does

> **Create the difference.**

branchdiff takes a task from idea to merged pull request on your own machine. Your AI tool does the work; you see every change, test it for real, and decide what ships.

- **Hand over a task** — the [yard board](#yard-a-ticket-board-your-ai-tool-works-through) specs, plans and builds tickets in their own checkouts, and asks when it is unsure. It is not only for developers: start a board as a product manager, researcher, designer or writer (`yard init --role <name>`) and it gets that work's own stages, words and approval points
- **See any change** — working tree, commits, branches, tags, or a GitHub/Bitbucket PR, in split, unified, or full-file layouts, with inline comments that persist across commits
- **Review and fix with any AI** — `branchdiff code review` / `code resolve`, or the skills in Claude Code, opencode and every `SKILL.md`-reading agent
- **Test the running app** — [QA mode](#qa-mode) runs your test cases, records them and files what fails
- **Show it and ship it** — [a narrated video](#showcase) of the change, then the pull request, with your comments synced
- **Automate PR review** — `branchdiff auto` reviews your open pull requests, on a schedule if you like

Everything later in this guide expands one of these. Start with [Getting started](#getting-started) to install, or skim the [Quick Reference](#quick-reference) for the command you need.

---

## How your work flows

There are two ways in. Start from a **task** and let the [yard board](#yard-a-ticket-board-your-ai-tool-works-through) carry it, or start from **code you already have** and run each step yourself. Both meet at the same review, test and ship steps.

```
  FROM A TASK                        FROM CODE YOU HAVE

  branchdiff yard                    branchdiff
  board ► project ► ticket           your branch, or a PR
          │                                 │
          ▼                                 │
  spec ► plan ► build ► verify              │
  (one column each, guided                  │
   by skills you choose)                    │
          │                                 │
          └────────────────┬────────────────┘
                           ▼
                    review  ⇄  fix
                           ▼
                    test (QA)  ⇄  fix
                           ▼
                    pull request
```

| Step | On the board | By hand |
| --- | --- | --- |
| Say what you want | Add a ticket with a short brief | Write the code, yourself or with your AI tool |
| Plan and build | The `spec`, `plan` and `build` [stages](#yard-a-ticket-board-your-ai-tool-works-through), run by your AI tool in the ticket's own checkout | — |
| See the change | Open the diff from the ticket | [`branchdiff`](#viewing-diffs) |
| Review and fix | The `review` stage | [`code review`, `code resolve`](#ai-review) |
| Test and fix | The `qa` stage | [`qa run`, `qa resolve`](#qa-mode) |
| Ship | The `pr` stage opens the pull request | [`pr create`](#platform-integrations) |
| Show it | Run [`showcase`](#showcase) on the ticket's branch; the video appears on the ticket | `showcase` |

On the board you choose which stages a ticket goes through, which skills guide each one (yours or the built-in ones), and where it stops for your approval. Workers ask when they are unsure, and you can leave a note or chat with them at any time.

**You can just ask your AI tool.** After `branchdiff skill add` (once), type what you want in Claude Code, opencode or any agent that reads skills, and look at the result in the browser:

| Say this | What happens |
| --- | --- |
| "Put these three tasks on the board" | Tickets are added to the [yard board](#yard-a-ticket-board-your-ai-tool-works-through) |
| "What needs me on the board?" | Lists the questions and approvals waiting for you |
| "Review my change" / "Fix the review comments" | [Comments appear on the diff](#ai-review), then get fixed |
| "Test this ticket in the browser" | A [QA round](#qa-mode) runs and records each case |
| "Make a demo video of this" | A [narrated video](#showcase) is rendered |

**Other people's pull requests?** [`branchdiff auto`](#automatic-pr-review-branchdiff-auto) reviews every open PR with new commits, on a schedule.

**New here?** Run `branchdiff yard demo` to watch three tickets move across a board with no AI tool, or `branchdiff` in any repository to see your own changes.

## Workflow guides

Ten short guides explain how each part of branchdiff works, one workflow per guide, in plain words, with screenshots from a demo project and, where one exists, a link to its video guide on YouTube. Start with [the overview](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guides-start-here/), or open the one you need. They are online pages; the rest of this guide holds the full detail and every command.

| Guide | What it covers |
| --- | --- |
| [Yard task board](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-yard-task-board/) | Queue tickets and let AI workers do them stage by stage |
| [See and review a change](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-see-and-review-a-change/) | Any change in a browser, with comments that last |
| [AI review and fix](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-ai-review-and-fix/) | An AI reviews, then fixes, and you read everything |
| [QA](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-qa/) | Test cases run against the real app, recorded |
| [Showcase video](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-showcase-video/) | Screenshots and clips become a narrated video |
| [Auto PR review](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-auto-pr-review/) | Review every open pull request on a schedule |
| [Account and plans](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-account-and-plans/) | Runs, free trial, sign-in, devices and prices |
| [Stats](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-stats/) | What branchdiff did for you, across every project |
| [Phone and remote](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-phone-and-remote/) | Your board and reviews in your pocket |
| [Browse and search](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-browse-and-search/) | History, branches, search and the one-screen picker |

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

**What works where.** "Partly" means it works with a gap, named in the last column.

| Feature | macOS | Linux | Windows | WSL | Note |
| --- | --- | --- | --- | --- | --- |
| Diff viewer and comments | Yes | Yes | Yes | Yes |  |
| AI review and resolve | Yes | Yes | Yes | Yes | needs one AI tool (Claude Code, Codex, Gemini CLI, opencode, Antigravity, Grok Build, GitHub Copilot CLI or pi) |
| Pull requests and their comments on GitHub | Yes | Yes | Yes | Yes |  |
| Yard ticket board | Yes | Yes | No | Yes | on Windows it runs inside WSL |
| Scheduled reviews (auto cron) | Yes | Yes | No | Partly | macOS uses launchd and Linux cron; Windows has no scheduler support, and WSL needs cron running |
| Desktop notifications | Yes | Partly | Yes | No | Linux needs a running notification daemon; WSL and bare SSH have none |
| QA of web apps | Yes | Yes | Yes | Yes |  |
| QA videos | Yes | Yes | Yes | Yes | Linux needs Noto fonts for languages not written in Latin letters |
| Narration (--voice) | Yes | Yes | Yes | Yes | macOS and Windows speak with no setup; Linux needs eSpeak NG, or a natural voice from branchdiff voice setup |
| Showcase videos | Yes | Yes | Yes | Yes | Linux needs Noto fonts for languages not written in Latin letters |
| QA on a copy of your database | Yes | Yes | Yes | Yes | needs the client tools of your database |
| Phone and remote access | Yes | Yes | Partly | Partly | tested on macOS and Linux; on Windows and WSL it has not been tried |

### Outside tools branchdiff uses

branchdiff never ships these programs. Each one is free and comes from its own project; install only the ones for the features you use. `branchdiff doctor` lists each one as found or not, with what it unlocks, and `branchdiff doctor --for <feature>` checks one feature and prints the install line for this computer (`--json` for an AI tool).

| Tool | Needed for | Required | Home |
| --- | --- | --- | --- |
| Git | Diff viewer and comments, Yard ticket board | Yes | https://git-scm.com/downloads |
| GitHub CLI | Pull requests and their comments on GitHub | No | https://cli.github.com |
| Claude Code | AI review and resolve, Yard ticket board | No | https://docs.claude.com/en/docs/claude-code/setup |
| Codex CLI | AI review and resolve, Yard ticket board | No | https://github.com/openai/codex |
| Gemini CLI | AI review and resolve, Yard ticket board | No | https://github.com/google-gemini/gemini-cli |
| opencode | AI review and resolve, Yard ticket board | No | https://github.com/sst/opencode |
| Grok Build | AI review and resolve, Yard ticket board | No | https://docs.grok.com/build |
| GitHub Copilot CLI | AI review and resolve, Yard ticket board | No | https://docs.github.com/en/copilot/how-tos/copilot-cli |
| Antigravity CLI | AI review and resolve, Yard ticket board | No | https://antigravity.google/docs/cli |
| pi | AI review and resolve, Yard ticket board | No | https://pi.dev |
| Chromium for Playwright | QA of web apps, QA videos, Showcase videos | No | https://playwright.dev/docs/browsers |
| FFmpeg (with ffprobe) | QA videos, Showcase videos | No | https://ffmpeg.org/download.html |
| Noto fonts | QA videos, Showcase videos | No | https://fonts.google.com/noto |
| eSpeak NG | Narration (--voice) | No | https://github.com/espeak-ng/espeak-ng |
| Kokoro voice | Narration (--voice) | No | https://github.com/thewh1teagle/kokoro-onnx |
| Piper voice | Narration (--voice) | No | https://github.com/OHF-Voice/piper1-gpl |
| terminal-notifier | Desktop notifications | No | https://github.com/julienXX/terminal-notifier |
| notify-send (libnotify) | Desktop notifications | No | https://gitlab.gnome.org/GNOME/libnotify |
| Tailscale | Phone and remote access | No | https://tailscale.com/download |
| PostgreSQL client tools | QA on a copy of your database | No | https://www.postgresql.org/download/ |
| MongoDB Database Tools | QA on a copy of your database | No | https://www.mongodb.com/docs/database-tools/installation/ |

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
| See where things stand here              | `branchdiff status [--json]`                                        |
| List every command by task               | `branchdiff commands [group] [--json]`                              |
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
| Ticket board worked by your AI tool      | `branchdiff yard`                                                   |
| Dark mode / unified view                 | `branchdiff main --dark --unified`                                  |
| Clean up stale PR worktrees across repos | `branchdiff prune-worktrees --repo-paths ~/work`                    |

Any ref works: branch name, commit SHA, tag, `HEAD~N`, `origin/<branch>`.

---
