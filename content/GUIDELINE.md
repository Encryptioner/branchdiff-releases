<!-- AUTO-GENERATED - DO NOT EDIT IN THIS REPO. Source of truth: private repo. Edits here will be overwritten on the next release. -->

# User Guide

## Part 1 · Start here

Install branchdiff and get oriented. The points just below are the whole story in brief — everything later in this guide expands one of them.

---

## What branchdiff does

> **Create the difference.**

branchdiff takes a task from idea to merged pull request on your own machine. Your AI tool does the work; you see every change, test it for real, and decide what ships.

- **Hand over a task** — the [yard board](#yard-a-ticket-board-your-ai-tool-works-through) specs, plans and builds tickets in their own checkouts, and asks when it is unsure. It is not only for developers: start a board as a product manager, researcher, designer or writer (`yard init --role <name>`) and it gets that work's own stages, words and approval points
- **See any change** — working tree, commits, branches, tags, or a GitHub/Bitbucket/GitLab PR, in split, unified, or full-file layouts, with inline comments that persist across commits
- **Review and fix with any AI** — `branchdiff code review` / `code resolve`, or the skills in Claude Code, opencode and every `SKILL.md`-reading agent
- **Test the running app** — [QA mode](#qa-mode) runs your test cases, records them and files what fails
- **Show it and ship it** — [a narrated video](#showcase) of the change, then the pull request, with your comments synced
- **Automate PR review** — `branchdiff auto` reviews your open pull requests, on a schedule if you like
- **Give one instruction to a team** — [`branchdiff team`](#ai-team-several-boards-on-one-instruction): a lead plans, members build, test or write on boards of their own, and you get one report

### Start where you are

Each of these works on its own, with nothing before it. Take the one you need now and add the next when you want it.

| You want to | Type |
| --- | --- |
| See a change and comment on it | `branchdiff` |
| Let your AI tool review it, then fix it | `branchdiff code review` |
| Test the running app | `branchdiff qa` |
| Show it in a video | `branchdiff showcase` |
| Review every open pull request | `branchdiff auto` |
| Hand over a task and get it back done | `branchdiff yard` |
| Give one instruction to a whole team | `branchdiff team` |

Everything later in this guide expands one of these. Start with [Getting started](#getting-started) to install, or skim the [Quick Reference](#quick-reference) for the command you need.

---

## How your work flows

There are two ways in. Start from a **task** and let the [yard board](#yard-a-ticket-board-your-ai-tool-works-through) carry it, or start from **code you already have** and run each stage yourself. Both meet at the same review, test and ship stages.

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

| Stage | On the board | By hand |
| --- | --- | --- |
| Say what you want | Add a ticket with a short brief | Write the code, yourself or with your AI tool |
| Plan and build | The `spec`, `plan` and `build` [stages](#yard-a-ticket-board-your-ai-tool-works-through), run by your AI tool in the ticket's own checkout | — |
| See the change | Open the diff from the ticket | [`branchdiff`](#viewing-diffs) |
| Review and fix | The `review` stage | [`code review`, `code resolve`](#ai-review) |
| Test and fix | The `qa` stage | [`qa run`, `qa resolve`](#qa-mode) |
| Ship | The `pr` stage opens the pull request | [`pr create`](#platform-integrations) |
| Show it | The `showcase` stage makes a short video; it is in the ticket's **Files** | [`showcase`](#showcase) |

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

Short guides explain how each part of branchdiff works, one workflow per guide, in plain words, with screenshots from a demo project and, where one exists, a link to its video guide on YouTube. Start with [the overview](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guides-start-here/), or open the one you need. They are online pages; the rest of this guide holds the full detail and every command.

Rather watch first? [The idea in 43 seconds](https://www.youtube.com/watch?v=qkIMFiupXD0), or [a whole day, from an idea to finished work, in seven and a half minutes](https://www.youtube.com/watch?v=ROqkR8IsvM4).

| Guide | What it covers |
| --- | --- |
| [Yard task board](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-yard-task-board/) | Queue tickets and let AI workers do them stage by stage |
| [AI team](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guide-ai-team/) | One instruction for a lead and its members |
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

Also works with `uv tool install branchdiff` or `pipx install branchdiff`. Auto-selects the correct binary for your OS and architecture. No Node.js required.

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

`branchdiff auto cron add`/`cron list`/`cron remove` are **Unix only** — not available on Windows. On macOS they're backed by launchd (user LaunchAgents); on Linux by `cron`/`crond` crontab entries. The `--start`/`--end` cron-expr vocabulary and `cronId` are the same on both. Everything else, including a plain `--watch` loop without `cron`, works the same on every OS above, except what the table marks: on Windows the ticket board and AI teams need WSL, and QA and the connector for AI tools work partly.

**What works where.** "Partly" means it works with a gap, named in the last column.

| Feature | macOS | Linux | Windows | WSL | Note |
| --- | --- | --- | --- | --- | --- |
| Diff viewer and comments | Yes | Yes | Yes | Yes |  |
| AI review and resolve | Yes | Yes | Yes | Yes | needs one AI tool (Claude Code, Codex, Gemini CLI, opencode, Antigravity, Grok Build, GitHub Copilot CLI, Cursor or pi) |
| Pull requests and their comments on GitHub | Yes | Yes | Yes | Yes |  |
| Yard ticket board | Yes | Yes | No | Yes | on Windows it runs inside WSL |
| branchdiff inside your AI tool (connector) | Yes | Partly | Partly | Partly | needs an AI tool that takes connectors; tried on macOS, not yet on Linux, Windows or WSL, and on Windows the tools that have a command of their own are added by you |
| Scheduled reviews (auto cron) | Yes | Yes | No | Partly | macOS uses launchd and Linux cron; Windows has no scheduler support, and WSL needs cron running |
| Starting boards and AI teams when you sign in | Yes | Yes | No | Partly | macOS uses a LaunchAgent and Linux systemd; Linux without systemd and WSL get one line to paste, and on Windows boards and teams run inside WSL |
| Desktop notifications | Yes | Partly | Yes | No | Linux needs a running notification daemon; WSL and bare SSH have none |
| QA of web apps | Yes | Yes | Partly | Yes | built and tested on macOS and Linux; not yet tried on Windows, where command-line cases are not recorded |
| QA videos | Yes | Yes | Partly | Yes | not yet tried on Windows; Linux needs Noto fonts for languages not written in Latin letters |
| Narration (--voice) | Yes | Yes | Yes | Yes | macOS and Windows speak with no setup; Linux needs eSpeak NG, or a natural voice from branchdiff voice setup |
| Showcase videos | Yes | Yes | Yes | Yes | Linux needs Noto fonts for languages not written in Latin letters |
| QA on a copy of your database | Yes | Yes | Yes | Yes | needs the client tools of your database |
| Phone and remote access | Yes | Yes | Partly | Partly | tested on macOS and Linux; on Windows and WSL it has not been tried |
| Teaching a model one job (AI model team) | Yes | Partly | No | Partly | macOS needs Apple silicon; Linux and WSL need an NVIDIA card and have not been tried; on Windows it runs inside WSL |
| Running your own model in an app | Yes | Yes | Yes | Yes | optional: the training program can run the model too |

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
| Python 3 | Teaching a model one job (AI model team) | No | https://www.python.org/downloads/ |
| MLX-LM | Teaching a model one job (AI model team) | No | https://github.com/ml-explore/mlx-lm |
| Unsloth | Teaching a model one job (AI model team) | No | https://unsloth.ai/docs |
| Ollama | Running your own model in an app | No | https://ollama.com/download |

<details><summary>Install commands for macOS, Linux and Windows</summary>

| Tool | macOS | Linux | Windows |
| --- | --- | --- | --- |
| Git | xcode-select --install (or brew install git) | sudo apt install git (Debian/Ubuntu)<br>sudo dnf install git (Fedora)<br>sudo pacman -S git (Arch) | winget install --id Git.Git -e |
| GitHub CLI | brew install gh | sudo apt install gh (Debian/Ubuntu)<br>sudo dnf install gh (Fedora)<br>sudo pacman -S github-cli (Arch) | winget install --id GitHub.cli |
| Claude Code | npm install -g @anthropic-ai/claude-code | npm install -g @anthropic-ai/claude-code | npm install -g @anthropic-ai/claude-code |
| Codex CLI | npm install -g @openai/codex | npm install -g @openai/codex | npm install -g @openai/codex |
| Gemini CLI | npm install -g @google/gemini-cli | npm install -g @google/gemini-cli | npm install -g @google/gemini-cli |
| opencode | npm install -g opencode-ai | npm install -g opencode-ai | npm install -g opencode-ai |
| Grok Build | curl -fsSL https://x.ai/cli/unified/install.sh \| bash | curl -fsSL https://x.ai/cli/unified/install.sh \| bash | irm https://x.ai/cli/unified/install.ps1 \| iex |
| GitHub Copilot CLI | brew install --cask copilot-cli | npm install -g @github/copilot (Node 22+) | winget install GitHub.Copilot |
| Antigravity CLI | curl -fsSL https://antigravity.google/cli/install.sh \| bash | curl -fsSL https://antigravity.google/cli/install.sh \| bash | irm https://antigravity.google/cli/install.ps1 \| iex |
| pi | curl -fsSL https://pi.dev/install.sh \| sh | curl -fsSL https://pi.dev/install.sh \| sh | npm install -g --ignore-scripts @earendil-works/pi-coding-agent (Node 22.19+) |
| Chromium for Playwright | npx playwright install chromium | npx playwright install --with-deps chromium | npx playwright install chromium |
| FFmpeg (with ffprobe) | brew install ffmpeg | sudo apt install ffmpeg (Debian/Ubuntu)<br>sudo dnf install ffmpeg (Fedora, RPM Fusion)<br>sudo pacman -S ffmpeg (Arch) | winget install ffmpeg (then open a new terminal) |
| Noto fonts | nothing to install: macOS has fonts for every language | sudo apt install fonts-noto-core fonts-noto-cjk (Debian/Ubuntu)<br>sudo dnf install langpacks-{lang} (Fedora)<br>sudo pacman -S noto-fonts noto-fonts-cjk (Arch)<br>apk add font-noto-all (Alpine) | nothing to install: Windows has fonts for every language |
| eSpeak NG | nothing needed: macOS speaks with say (brew install espeak-ng adds more languages) | sudo apt install espeak-ng (Debian/Ubuntu)<br>sudo dnf install espeak-ng (Fedora)<br>sudo pacman -S espeak-ng (Arch) | nothing needed: Windows speech is built in |
| Kokoro voice | branchdiff voice setup kokoro (English, about 500 MB, natural) | branchdiff voice setup kokoro (English, about 500 MB, natural) | branchdiff voice setup kokoro (English, about 500 MB, natural) |
| Piper voice | branchdiff voice setup piper (English; add a model for another language) | branchdiff voice setup piper (English; add a model for another language) | branchdiff voice setup piper (English; add a model for another language) |
| terminal-notifier | brew install terminal-notifier | not used on Linux (see notify-send) | not used on Windows |
| notify-send (libnotify) | not used on macOS | sudo apt install libnotify-bin (Debian/Ubuntu)<br>sudo dnf install libnotify (Fedora)<br>sudo pacman -S libnotify (Arch) | not used on Windows |
| Tailscale | brew install --cask tailscale | curl -fsSL https://tailscale.com/install.sh \| sh | winget install --id tailscale.tailscale |
| PostgreSQL client tools | brew install libpq && brew link --force libpq | sudo apt install postgresql-client (Debian/Ubuntu)<br>sudo dnf install postgresql (Fedora)<br>sudo pacman -S postgresql-libs (Arch) | the installer from postgresql.org/download/windows (command line tools) |
| MongoDB Database Tools | brew tap mongodb/brew && brew install mongodb-database-tools | the package for your distribution from mongodb.com/try/download/database-tools | the MSI from mongodb.com/try/download/database-tools |
| Python 3 | brew install python | sudo apt install python3 python3-venv (Debian/Ubuntu)<br>sudo dnf install python3 (Fedora)<br>sudo pacman -S python (Arch) | not used on Windows (use WSL) |
| MLX-LM | pip install "mlx-lm[train]" (in a Python environment of its own; Apple silicon) | not used on Linux (see Unsloth) | not used on Windows |
| Unsloth | not used on macOS (see MLX-LM) | uv pip install unsloth --torch-backend=auto (in a Python environment of its own; NVIDIA card) | not used on Windows (use WSL) |
| Ollama | curl -fsSL https://ollama.com/install.sh \| sh | curl -fsSL https://ollama.com/install.sh \| sh | irm https://ollama.com/install.ps1 \| iex |

For the Fedora font line, `{lang}` is the language code, such as `bn` or `ja`. FFmpeg has more routes (MacPorts, no admin rights, the Fedora H.264 case) in [Installing ffmpeg](#installing-ffmpeg).

</details>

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
| **pip**               | `pip install --upgrade branchdiff`                              |
| **uv**                | `uv tool install branchdiff@latest`                             |
| **pipx**              | `pipx upgrade branchdiff`                                       |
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
branchdiff update --pm pip      # Force pip (also: uv, pipx)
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

### Files from an older version

Version 3.2.0 keeps everything in one `.branchdiff` folder. Bring your older files there once:

```bash
branchdiff migrate --dry-run     # every move, and what has to stop first; changes nothing
branchdiff migrate               # do it, for all your projects, from any folder
branchdiff migrate --undo        # move the files back, and say how to install the older version
```

The first command after an update offers this by itself. In a script or a schedule nobody can answer, so it stops and says `Your files are from an older version. Run: branchdiff migrate`.

| Before 3.2.0 | Now |
|---|---|
| `.branchdiff.json` in a project | `.branchdiff/settings.json` (only with `--shared`, see below) |
| `.branchdiff-yard/` | `.branchdiff/yard/` |
| `.worktrees/` | `.branchdiff/worktrees/` (only what branchdiff made; checkouts of other tools stay) |
| `~/.branchdiff/config.json` | `~/.branchdiff/settings.json` |
| `~/.branchdiff/<code>/` | `~/.branchdiff/repos/<project>-<code>/` |
| sign-in and usage files in `~/.branchdiff/` | `~/.branchdiff/account/` |
| logs, schedules, the page's theme and lists of what runs | `~/.branchdiff/state/` |

**Nothing is deleted.** Settings, reviews and boards are copied first, to `~/.branchdiff/safety-copies/`. Then the files are moved, and every comment, ticket and checkout is looked for again. If one is missing, that project is put back and named, with the reason, and the others go on: only its own commands wait. Reviews that no version can open stay in the safety copies. A power cut in the middle is no problem: run it again and it finishes. Sign-ins and passwords are moved, never copied. Delete the safety copies yourself when you are sure all is well.

**Everything of branchdiff has to stop first.** The command lists what runs and stops it after your yes. A ticket stage that is stopped starts again later. Restart your open AI tools afterwards: each may still hold the older branchdiff. On a system that does not show which programs run, like a small container, it asks you to close your AI tools yourself.

**Update every branchdiff on the computer,** for example one under another Node version. An older one goes on writing to the older places. The next `branchdiff migrate` adds its reviews to the others.

**The settings your team shares** stay in `.branchdiff.json` until you say otherwise, and are still read there. When everybody has 3.2.0, one person runs `branchdiff migrate --shared` in the project and commits the move with the command it prints. It moves the shared file of that project only. Until then nobody can change a shared value.

**Tools that skip `.worktrees/`** (ESLint, TypeScript, Jest and others) should skip `.branchdiff/` instead.

| Option | What it does |
|---|---|
| `[version]` | Up to one version, oldest migration first. Left out: the version you have |
| `--here` | Only the shared home files and the project you are in. Its commands work at once; other projects wait until you run `branchdiff migrate` |
| `--repo-paths <paths>` | Also these projects, or every project in these folders, if branchdiff has no record of them |
| `--stop` | Stop everything that runs without asking |
| `--yes` | Do not ask when nothing has to stop |
| `--json` | The result for a script; exit code 1 when something is left |

### Quick Reference

| I want to…                               | Command                                                             |
| ---------------------------------------- | ------------------------------------------------------------------- |
| See my uncommitted changes               | `branchdiff`                                                        |
| Compare with main                        | `branchdiff main`                                                   |
| Compare two branches                     | `branchdiff main feat`                                              |
| View a GitHub PR                         | `branchdiff https://github.com/owner/repo/pull/123`                 |
| View a Bitbucket PR                      | `branchdiff https://bitbucket.org/workspace/repo/pull-requests/123` |
| View a GitLab PR                         | `branchdiff https://gitlab.com/group/project/-/merge_requests/123`  |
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
| Help for one command                     | `branchdiff help <command>`, like `branchdiff help team plan`        |
| List every command by task               | `branchdiff commands [group or command] [--json] [--full]`          |
| Clear UI state                           | `branchdiff state reset` (`--scope <key>` wipes one scope only)      |
| Show PR status                           | `branchdiff pr info [--json]`                                       |
| Create a PR for the branches I compare   | `branchdiff pr create --title "Fix"`                                |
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
| AI team reference for AI agents          | `branchdiff team guide`                                             |
| Ticket board worked by your AI tool      | `branchdiff yard`                                                   |
| See everything that runs                 | `branchdiff running`                                                |
| Pause everything, and go on              | `branchdiff pause all`, `branchdiff resume all`                     |
| Stop everything                          | `branchdiff stop all`                                               |
| See what the board needs from me         | `branchdiff yard status`                                            |
| Give one instruction to an AI team       | `branchdiff team`                                                   |
| Start boards and teams when I sign in    | `branchdiff at-login on`                                            |
| Watch a demo team, with nothing set up   | `branchdiff team demo`                                              |
| Read and approve what a team wrote       | `branchdiff team outbox`                                            |
| Use branchdiff from my AI tool           | `branchdiff connector add`                                          |
| See what my AI tools did on my boards    | `branchdiff record`                                                 |
| See, change and share settings           | `branchdiff settings`                                               |
| Move files from an older version         | `branchdiff migrate`                                                |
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

The toggle saves your choice to `~/.branchdiff/state/theme` (`light` or `dark`). Every server hands that value to the page before it first paints, so a session on a new port opens in the right theme with no flash. Browser storage is not used: it is separate for each port, so a copy kept there would differ between sessions. Until you use the toggle nothing is saved and the page follows your system setting. `--dark` and the VS Code extension's `?theme=` link apply to that one session only and never overwrite the saved choice; toggling inside VS Code does not save either, since the editor owns the theme there.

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

### Viewing a GitLab pull request

```bash
branchdiff https://gitlab.com/group/project/-/merge_requests/123
```

The address uses GitLab's own `merge_requests` path. It needs a GitLab token (`GITLAB_TOKEN`, or `"gitlab"` in `~/.branchdiff/credentials.json`); a self-managed GitLab also needs `GITLAB_HOST`. See [GitLab](#gitlab) for the token scope, the host rules and what differs from GitHub and Bitbucket.

---

## Diff modes

### Git mode (default)

Standard `git diff branch1...branch2`: what changed on the second branch since the two went apart.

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
- **Resolved** — files with resolved comment threads, whether resolved locally or on the remote platform (GitHub/Bitbucket/GitLab) — the fastest way to find review feedback that's already been addressed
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

- **On a folder:** Mark all viewed / Mark none viewed, for the files in that folder; Expand all / Collapse all diffs in that folder
- **On a file:** View / Unview the file; Expand / Collapse its diff

The menu shows only relevant actions based on the current state — e.g., if all files in a folder are already expanded, only "Collapse all" is shown.

### Marking files as reviewed

Click the **eye icon** on any file header (or press `r`) to mark it as reviewed. The toolbar shows a progress indicator tracking how many files you have reviewed. If a viewed file's content changes later, it's automatically flagged as **stale** (amber dot) so you can re-review it — filter by the **Stale** badge to find them.

**Mark all viewed** and **Mark none viewed** in the toolbar do it for all files. For one folder, right-click it in the file tree: the same two are there.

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

If the compared branches also match an open GitHub/Bitbucket/GitLab PR, branchdiff remembers that PR's number alongside the session. If that PR closes and a **different** PR later opens for the same branch names, branchdiff notices the PR number changed — the next time it looks up the PR (opening the diff, `branchdiff auto`, or `review run --url`) — and starts a fresh session automatically, same effect as `--new` but without you having to remember it. The old PR's comments are archived, not deleted; see them with `branchdiff session history`.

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

Comments are stored as standard GitHub-Flavored Markdown and render correctly when synced to GitHub, Bitbucket or GitLab. Every thread's first comment shows a small "reviewed at `<sha>`" line underneath (plus `file:line` for inline threads) — visible here and, once you `sync push`, on the remote PR comment too — so it's always clear which commit a finding applies to. Because that line changes with the commit, `sync push` recognizes an already-posted comment by its remote id rather than its exact text, so running it again after the PR picks up new commits never reposts what's already there.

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

Use the **comment count button** in the toolbar to see a dropdown of all open threads. Click any thread to jump directly to it, or press `.` and `,` to go through the open ones from top to bottom. The copy icon on a thread gives the command that resolves it in a terminal. The toolbar also shows counts for open vs. resolved threads.

### General-comments jump

When unresolved **general** PR comments exist (comments not tied to a file/line), the toolbar shows a separate `comment` chip with their count next to the per-file counter. Click it to expand the General Comments panel at the top of the diff and scroll to its first thread — symmetric to the file-level navigation. This works the same way in the branch comparison view and the file browser (`branchdiff tree`/`show`).

General comments from **one review pass** — an AI summary, any general remarks, and the deterministic verdict — consolidate into a single comment body (sections separated by `---`), so a pass reads as one block and pushes to the PR as one comment (one notification per pass). General comments **pulled from the PR** are separate threads, matching how they appear on the remote. Inline findings stay anchored to their own `file:line`.

---

## AI review

Review and fix diffs with any AI assistant — no plugin, no MCP server, no special setup.

```
  your diff ──► code review ──► comments + verdict ──► you read them
                                                           │
   commit ◄── you check `git diff` ◄── code resolve ◄──────┘
```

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
| A PR URL | `branchdiff code review https://github.com/o/r/pull/12` | A GitHub, Bitbucket or GitLab pull request (GitLab: a merge request address) |
| A branchdiff URL | `branchdiff code resolve 'http://localhost:5391/diff?b1=main&b2=feature'` | The session open in your browser |
| A thread id (`code resolve` only) | `branchdiff code resolve 3f9a1c2e` | One comment thread — full id or its first 8 characters |
| `--port <n>` / `--session <id>` / `-y` | `branchdiff code resolve --port 5391` | A session that is already running |

A session that is already running for the target is reused; otherwise one is started in the background, without opening a browser.

**Which AI runs it** — the first of these that is set:

1. `--exec "<command>"` — any command that reads instructions on stdin
2. `--tool <name>` — `claude`, `opencode`, `codex`, `gemini`, `cursor`, `antigravity`, `grok`, `copilot`, `pi` (the last three unmeasured)
3. `"review": { "tool": "claude" }` in `.branchdiff/settings.json` or `~/.branchdiff/settings.json`
4. `"auto": { "tool": … }` in `~/.branchdiff/settings.json`
5. the first AI CLI found on your PATH — branchdiff says which one it picked and how to pin it

A known tool gets its unattended-approval flag and its token-tracking flag added for you, with the same [deny-list reminder](#classic-vs-skill-mode-why-both-need-auto-approve) `auto` prints.

**Flags on both commands:**

| Flag | What it does |
| --- | --- |
| `--prompt <text>` / `--prompt-file <path>` | Extra instructions for this pass, on top of the built-in ones (file text first) |
| `--additional-skill <name>` | Merge an installed `<name>-review` / `<name>-resolve` skill's guidance into the same pass (repeatable) |
| `--worktree` / `--worktree-remove` | Work inside `.branchdiff/worktrees/` so your branch and working tree are untouched; remove it afterwards when it holds no changes |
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
branchdiff code resolve main..feature --worktree     # fixes land in .branchdiff/worktrees/, not your checkout
```

**Before you run `code resolve`:** the AI edits files unattended. Without `--worktree` the fixes land in your current checkout next to any uncommitted work — branchdiff warns when there is some, and lists the files it changed afterwards. Commit or stash first, or use `--worktree`, to keep the two apart. Only one resolve runs per repository at a time, shared with [`qa resolve`](#fixing-findings-with-an-agent-qa-resolve).

To replace the built-in instructions with your own skill entirely, use [`auto --skill-name`](#driving-an-actual-skill-instead-of-the-json-pipe) or the [slash commands](#claude-code-opencode-skills). The same two passes are also rows in [`branchdiff view`](#interactive-terminal-picker-branchdiff-view).

<details>
<summary>Technical breakdown</summary>

`code review` runs the same review pass as `review run` and root `--review --skill`: one pass id, so the AI's summary and the verdict land in a single general comment; the verdict comes from the open threads, never from the AI's own opinion. `code resolve` runs the same resolve pass as `auto --resolve`. The agent is pinned to one session through its environment, so it cannot post to another session running at the same time.

A lone word after `code resolve` could be a thread id or a ref. Threads are looked up across every session of the repository first: exactly one match selects that thread and its session, several matches are listed and nothing runs, and no match makes the word a ref. A ref that looks like a thread id can always be written as a range (`a..b`).

Comments on a working-tree or single-commit review belong to the commit they were made on. After a new commit, bare `code resolve` reports no open threads on the working tree and lists any other running session that still has some, with the command for each.

With `--worktree`, a pull request uses `.branchdiff/worktrees/pr-<n>` (the checkout a review of the same PR made is reused) and a branch comparison uses a worktree named after the reviewed branch. The fixes stay there uncommitted; the summary prints the path. `--worktree-remove` deletes the worktree only when it holds no untracked or modified files, so after a resolve pass that made edits it is kept.

Interrupting either command (Ctrl-C, or a `kill` from a script) stops the AI process and everything it started, prints what was posted or resolved so far, and exits 130. With `--json`, a failure inside the command prints `{ "error", "hint" }` and exits 1; an argument the parser rejects keeps its plain message. Neither command ever prompts or opens a browser, so both run from cron, CI, or another AI agent.

</details>

### Claude Code, opencode — Skills

Slash commands for when you are already inside an agent session and want the review or the fix to happen there. Install skills once, then use them in any session:

```bash
branchdiff skill add   # creates .claude/skills/branchdiff-{review,resolve,context,qa,showcase,yard,team}/SKILL.md
```

The review, resolve, qa, showcase, yard and team skills are short stubs: they run `branchdiff skill show <review|resolve|qa|showcase|yard|team>` and follow its output, so a `branchdiff update` refreshes their instructions without re-running `skill add`. Run that command yourself to read the steps. For `review` it prints what an ordinary review needs and says when to print one of the other sections (pull request address, extra arguments, stacked pull requests, change map, verdict): `branchdiff skill show review --section "Change map"`. `--toc` lists the sections and `--all` prints everything. `branchdiff auto`, `branchdiff code review` and `branchdiff --review --skill` always give your AI tool all of it. (`context` is installed in full, so it works on a machine without branchdiff.)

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
| `/branchdiff-showcase`                                                       | Make a product video from your shots ([details](#showcase)) |
| `/branchdiff-yard`                                                           | Queue tickets and drive the ticket board from the chat ([details](#yard-a-ticket-board-your-ai-tool-works-through)) |
| `/branchdiff-context`                                                        | Gather this machine's AI memories into one portable file ([details](#carry-your-ai-context-to-another-device)) |

**Skill options:**

```bash
branchdiff skill add --type review           # review skill only
branchdiff skill add --type resolve          # resolve skill only (also: context, qa, showcase, yard, team)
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

**As an additional skill**, the output is a pair — `ai-context-review` and `ai-context-resolve` (`--label` renames them) — written from the reviewer's side: what keeps the code maintainable, what a reviewer must check, conventions and known pitfalls. It is merged into every pass, so its length is a token budget that fits what you have: by default (`--budget auto`) it grows with the material and is shared out between your projects by how much each one has to say — a project with two notes gets two lines, a large one gets a real section, and no project can crowd out the rest. `--size compact|standard|detailed` scales that budget (×0.6, ×1, ×1.5); `--budget 6k` sets it outright. Each project sits in its own block, so one can be removed by deleting that block or with `--remove`. `--kinds review,resolve,qa` picks the files (default `review,resolve`): `qa` adds `ai-context-qa`, written from the tester's side, for [QA runs](#your-own-qa-skill). The `--label` name is at most 55 characters. Use it anywhere branchdiff reviews:

```bash
branchdiff code review --additional-skill ai-context
branchdiff code resolve --additional-skill ai-context
branchdiff main feature --review --tool claude --additional-skill ai-context
branchdiff review run --exec "claude -p" --additional-skill ai-context
branchdiff auto --tool claude --additional-skill ai-context --resolve --additional-resolve-skill ai-context
/branchdiff-review additional-skill: ai-context      # in a chat
```

Or for every `auto` run of a repo, in its `.branchdiff/settings.json`: `"auto": { "additionalSkill": ["ai-context"], "additionalResolveSkill": ["ai-context"] }`.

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
| `--as file\|skill\|both`, `--label`, `--kinds`, `--split`, `--out` | what is written, the skill name, which skill files, one output per project, where |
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
| `gemini-project`             | `.gemini/skills`                   | This repo, Gemini CLI      |
| `gemini-user`                | `~/.gemini/skills`                 | Every repo, Gemini CLI (Antigravity's CLI reads it too) |
| `antigravity-user`           | `~/.gemini/config/skills`          | Every repo, Antigravity    |
| `copilot-project`            | `.github/skills`                   | This repo, GitHub Copilot  |
| `copilot-user`               | `~/.copilot/skills`                | Every repo, GitHub Copilot |
| `grok-project`               | `.grok/skills`                     | This repo, Grok Build      |
| `grok-user`                  | `~/.grok/skills`                   | Every repo, Grok Build     |
| `pi-project`                 | `.pi/skills`                       | This repo, pi              |
| `pi-user`                    | `~/.pi/agent/skills`               | Every repo, pi             |

**Easiest: name your AI tool.** `--target codex` puts the skills into the folder of this repo that Codex reads. It works with `claude`, `codex`, `gemini`, `antigravity`, `opencode`, `copilot`, `grok` and `pi`. More short names: `project`/`local`, `user`/`global`/`home`, `agents`.

Without `--target` the skills go into Claude Code's folder, which most AI tools read, or into the folder of the AI tool you have when it does not read that one. The output says who reads the folder, and names each AI tool on this computer that does not, with the command for it.

```bash
branchdiff skill add --target codex                    # this repo, for one AI tool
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

All skills but `context` read their steps from `branchdiff skill show`, so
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

**4. GitLab PR URL** (GitLab calls it a merge request; same — auto-creates a session):

```
/branchdiff-review https://gitlab.com/group/project/-/merge_requests/123
```

For PR URLs, the skill runs `branchdiff <pr-url> --no-open` under the hood — that command checks out the PR locally, derives base/compare refs, and starts the session.

**Multiple sessions per repo can run in parallel** — one per ref pair. `branchdiff <pr-url>` reuses an existing session only when the repo _and_ the derived ref pair both match. If your workspace already has sessions running for unrelated refs, the PR URL starts a new one alongside them.

**Extra guidance for one pass — `instructions`.** Both `/branchdiff-review` and `/branchdiff-resolve` accept an optional free-form `instructions` argument after the URL/ref, e.g. `/branchdiff-review <url> skip files under ai/`. Applied alongside the normal workflow, not instead of it — the same knob `branchdiff auto --prompt` uses for unattended runs.

**Another skill in the same pass — `additional-skill`.** Both also accept `additional-skill: <name>[,<name>…]`, e.g. `/branchdiff-review additional-skill: ai-context`. The agent reads the installed `<name>-review` (or `<name>-resolve`) skill and applies it in the same pass — the in-chat form of `--additional-skill`, searching the same skill directories in the same order. A name that isn't installed is reported and skipped.

**Desktop notifications — `--notify`.** Add `--notify` to `/branchdiff-review` or `/branchdiff-resolve` (e.g. `/branchdiff-review <url> --notify`) to get a desktop toast when the pass starts and when it completes — useful if you step away from the chat during a long review. It fires via `branchdiff agent notify` and is off by default. It only applies when you run the skill yourself; when `branchdiff auto` drives a skill, `auto` fires its own toasts and the skill stays silent.

> **Session lifecycle** — a skill-created session keeps running in the background until you stop it explicitly (`branchdiff killall` or `branchdiff kill --port N`). It does **not** auto-end when the review/resolve pass completes. The skill prints the session URL at the end of each run so you can jump back to the browser. If the session was started with `--worktree`, its `.branchdiff/worktrees/pr-<n>` checkout is _not_ removed when you stop it — add `--worktree-remove` to `kill`/`killall` to clean it up too (kept and reported instead if it holds untracked or modified files).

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

A branch-pair comparison is committed-only by default — exactly `git diff b1...b2`: what changed on the second branch since the two went apart, nothing more. When you want to also see your currently staged or unstaged changes layered onto it (only meaningful once your checked-out branch is one side of the comparison), two independent toggles cover it. Both are off unless you turn them on, and the page URL is the single source of truth — there's no separate saved preference, so whoever opens a link (you, a teammate, or an AI) sees exactly the layers the sender had on.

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

`--sync` resolves the matching thread on GitHub (collapsed as resolved), Bitbucket or GitLab. It only works for threads that were pushed to the PR first, and it's best-effort — if the remote is unreachable you get a warning and the local resolve still stands.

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

The map can also be dropped straight into a PR description: the [create-PR](#creating-pull-requests-from-the-ui) and [edit-PR](#managing-prs-lifecycle-actions) dialogs' description field has an **Insert** row with a **Change map** button that appends the current map to the end of the description as ordinary editable mermaid markdown — the end, never the caret: an inserted block is a self-contained section (its own heading and closing rule) and must not land mid-sentence inside your own prose. The markdown is the same on every platform, so the Write/Preview toggle renders the real diagram either way while you're still drafting. Bitbucket can't render mermaid on its own page, so on Bitbucket every diagram (the whole-change overview and each section's file drill-down) is converted to an uploaded image automatically at save time — never on insert or while just previewing, so nothing is written to the repo until you actually create or save the PR. Re-clicking after the diff has moved on doesn't duplicate the block — it finds the one already in the description and replaces it, so refreshing a stale map (or the **Commit history** button next to it, same row) is one click, not a manual delete-and-reinsert. The button reads **Update change map** once a block is already present, and a small **×** button next to it removes the block outright. Each inserted block opens with its own `### Change map` / `### Commit history` heading and closes with a `---` rule, so a description carrying both (or either alongside your own prose) reads as clearly bounded sections, not one undifferentiated wall of markdown. A **Clear** button next to the Write/Preview toggle, above the description field, empties the whole field in one click — useful for starting a description over from scratch rather than deleting each inserted block one at a time. Any image in a rendered description preview — an uploaded Bitbucket map included — opens fullscreen on click, with the same zoom in/out/reset controls the change-map diagram dialog has. In either fullscreen viewer — image or diagram — once the content is wider than the dialog the cursor turns into a hand: grab it and drag to pan, which is the quickest way around a zoomed-in diagram or a wide change map. Ctrl/⌘+scroll, or a trackpad pinch, zooms in and out centered on the cursor; plain scroll still scrolls.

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
- The **Insert change map** button itself is platform-agnostic: it always appends the prose plus the mermaid fences verbatim, ASCII duplicates dropped — the same markdown on GitHub, Bitbucket and GitLab, so editing and the live Preview toggle behave identically either way and nothing gets written to any forge just from inserting or previewing. GitHub and GitLab need nothing further; both render mermaid natively.
- Bitbucket has no mermaid support, so its description needs every diagram rasterized to an image — but that conversion happens only at **save** time (create or edit), never while the dialog is still open being drafted. On save, if the description's change-map block still holds mermaid fences, each one (the whole-change overview, then one per section drill-down) is rendered to its own PNG in the browser (light theme, white background — the image ends up on Bitbucket's white page), one at a time — mermaid keeps internal state that isn't safe for rendering several diagrams at once — and uploaded to the repo's Downloads area through the Bitbucket API under its own filename (`change-map-<key>-<index>.png`), and the block is rewritten to reference each image in place of its fence, captioned from that diagram's own title. The filenames are keyed to the context (PR id when editing, source branch when creating) plus the diagram's position, so a later save overwrites the same files instead of accumulating versions. Rendering or uploading is all-or-nothing: if any one diagram fails, every diagram in the map (not just the failed one) falls back to its ASCII fence instead — a map that's part pictures, part raw syntax would read worse than one that's consistently text — with an inline note; the save itself still goes through. Whatever the previous save actually left in the repo (however many images that was) is checked against what the outgoing description still references after this save, and anything no longer linked — the whole change-map set, if the block was removed or fell back to ASCII, or just the extras if this save produced fewer diagrams than last time — is deleted instead of left orphaned on bitbucket.org. Images the final description still links elsewhere always survive, whether branchdiff or the PR author uploaded them: the delete decision scans the text actually being saved, not branchdiff's own filenames.
- Every insert drops the session-bookkeeping `Tier:` line (which also carries the session's pass count); it informs a review pass, not a PR reader. The spliced-in block (on either platform) opens with a `### Change map` heading and closes with a `---` rule — both already meant to be visible to a PR reader, and together they're also the marker a re-click of **Insert change map**/**Update change map** scans for to find and replace exactly that span instead of appending a second copy (`findInsertBlock`/`upsertBlock`, `change-map.ts`). No separate invisible wrapper: an HTML comment renders as literal text on Bitbucket, so it isn't invisible everywhere, and the visible heading is a marker Bitbucket can't mangle. The button's own label is just a live lookup for that heading in the current description text, not separately tracked state — and the same lookup drives the **×** remove button's visibility.
- When the session already has a linked PR, the map is computed with that platform in hand and includes only the matching diagram format — mermaid alone for a GitHub or GitLab session, ASCII alone for a Bitbucket one — rather than shipping the format that will never render there. A session with no linked PR yet (a bare `--refs` comparison, or before the first push) gets both, since the map can't know ahead of time where the comment is headed.
- **Commit history** is the row's other button, identical marker/heading/update-in-place mechanics but a different source: it's a fresh `git log --first-parent b1..b2` (the local session's compared branches, whichever the dialog is scoped to), not the change map — under its own `### Commit history` heading, a plain `shortHash` + message list. `--first-parent` walks only the branch's own line rather than a plain two-dot log, so a branch that periodically merges a shared integration branch in doesn't drag that branch's commits into the description — this insert is always first-parent, with no toggle (unlike the standalone history view, which defaults to the full walk and lets the reader switch). Merge commits stay in the list, tagged `_(merge)_`. The list is capped at 100 rows — a capped list gets `(N of total commits)` appended right onto the `### Commit history` heading, so it never silently reads as the whole story — and any single subject line past 120 characters is truncated with `…` so one runaway line can't blow up the list. It fetches on every click, so a stale insert (new commits landed since the last click) is fixed the same way a stale change map is — click the button again. No mermaid/image handling needed here; the list renders identically on both forges.
- Everything is bounded so a huge PR still gets a readable map: the area table tops out at 20 rows, wiring edges and file reads at fixed caps. Any wiring failure degrades to the churn table alone — map computation can never block or fail a review.
- The two thresholds are constants exported from the module (`MAP_MIN_FILES = 3`, `MAP_MIN_LINES = 80`) — single knobs, changeable without touching logic.
- Mermaid diagrams in comment threads follow the branchdiff theme live — toggle light/dark and an existing diagram re-renders in place.
- In branchdiff's own comment view, a mermaid fence can open with a `title:` YAML frontmatter block; the "view full diagram" popup uses it as its sticky header (falling back to a generic "Diagram" label when absent), staying pinned as you scroll a diagram taller than the popup. Mermaid always renders from the frontmatter-**stripped** source — the popup's own header already shows the title, so mermaid never also renders its own internal one — which means title extraction never depends on the frontmatter being valid YAML either: a malformed title (e.g. unbalanced quotes) degrades to "diagram with no title", never to no diagram at all. If the diagram body itself is genuinely invalid, the raw chart source is shown with a visible "Failed to render diagram" note instead of failing silently. GitHub, Bitbucket and GitLab render mermaid (or the ASCII fallback) through their own pipelines, so this local title/fallback handling is specific to branchdiff's own comment view.
- The popup opens sized to fit — scaled up if the diagram is naturally small, down if it's larger than the popup allows, fitting both width and height so nothing is cut off or left in a sea of blank space. Zoom in/out/reset controls sit next to a download button (then close) that saves the rendered diagram as a standalone `.svg` file, named from its title when one is set.

</details>

### Stacked PRs — ancestor context (`--stack`)

When a PR's base branch is itself another open PR's head branch — a stacked review — reviewing it alone hides the reasoning and diff of the PR it builds on. `--stack` on `review context`, `review run`, and `auto` detects that immediate ancestor and injects its description and file-level diff summary as a clearly labeled, read-only `## Ancestor Stack Context` section ahead of the diff under review, on GitHub, Bitbucket and GitLab.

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

- `--tool <name>` — shorthand for a known AI CLI: `claude`, `codex`, `opencode`, `gemini`, `cursor`, `llm`, `antigravity`, `grok`, `copilot`, `pi` (the last three unmeasured). Same presets `auto` uses.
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

`branchdiff <pr-url> --worktree` checks a GitHub, Bitbucket or GitLab PR out into `.branchdiff/worktrees/pr-<n>` instead of switching your branch, so whatever you had open stays open. `branchdiff review run --worktree` does the same for the AI reviewer, and `--worktree-remove` cleans up afterwards (a worktree holding untracked or modified files is kept and reported, never force-deleted). Since a `<pr-url> --worktree` session stays running until you stop it, its worktree instead cleans up via `branchdiff kill --port N --worktree-remove` (or `killall --worktree-remove`) — same dirty-worktree guard. `branchdiff auto --worktree` also accepts `--worktree-remove` and forwards it to the `review run` it spawns for each PR.

**A force-pushed branch is reviewed at its new head** — a review checkout is always parked on the exact commit the pull request points at, so a branch rewritten with `git reset --hard` and a force-push is read as it stands now. A same-named local branch left behind on the old commit by an earlier checkout never stands in for it.

**A dirty review checkout is left exactly as it is** — a `.branchdiff/worktrees/pr-<n>` holding untracked or modified files is never re-pointed at a newer commit, for the same reason `--worktree-remove` never deletes one: the files in it are worth more than an automatic refresh. A resolve pass writes its fixes there, so a checkout that has been through `--resolve` stays dirty and stays on the commit it was reviewed at. Clear it when you want the next review to start from the PR's current head:

```bash
branchdiff prune-worktrees     # drops stale worktrees, plus any lingering pr-<n>
git worktree remove --force .branchdiff/worktrees/pr-<n>   # or remove one by hand
```

**A worktree whose directory vanished gets recreated automatically** — if the `.branchdiff/worktrees/pr-<n>` checkout disappears between review cycles (an ephemeral disk reset, a container restart, manual cleanup) while git still has it registered, the next `--worktree` review prunes that stale registration and recreates the checkout rather than failing on a missing directory.

**Seeing where a worktree session landed** — `branchdiff list` prints a `worktree:` line with the checkout path for any session started with `--worktree` (also in `--json` output), and the browser toolbar shows the same as a small badge next to the branch name — hover it for the full path.

**Seeing which PR a session is linked to** — once a branch-pair session is reconciled against a GitHub, Bitbucket or GitLab PR, `branchdiff list` and every startup banner (`branchdiff <pr-url>`, reattaching to an already-running instance, `--detach`) show a `<platform> #<number>` tag next to `PORT`/`pid` — nothing is shown until the link is known (e.g. a plain `branchdiff main..feature` with no PR yet).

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

> **Full AI agent reference:** `branchdiff agent guide` outputs the complete CLI reference for AI agents — all commands grouped by workflow (comments, PR, sync, sessions, review pipeline). QA mode has its own, `branchdiff qa guide` (see [QA mode](#qa-mode)). **Read a guide cheaply:** `agent guide`, `review guide`, `qa guide` and `yard guide` all answer `--toc` (list the section headings) and `--section <text>` (print only the sections whose heading contains the text; no match exits 2 and lists every section), so an AI tool reads the contents first and pulls just what its task needs. `qa guide` and `yard guide` are long, so without a flag they print only what every task needs (what it is for, the usual loop, exit codes) and the list of sections; `--all` prints everything, for example `branchdiff qa guide --all > QA-AGENTS.md`.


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

## AI tool transcripts

Every agent branchdiff starts (review, resolve, `auto`, `code`, QA) gets the prompt and your diff on its input. AI tools save a transcript of each session in your home folder, so by default branchdiff asks them not to: Claude Code gets `CLAUDE_CODE_SKIP_PROMPT_HISTORY=1` and saves no session file. The command itself is unchanged, so your own `--exec` is covered too. A value you set yourself wins; `BRANCHDIFF_KEEP_TRANSCRIPTS=1` keeps transcripts on (useful to `--resume` a pass). Codex skips its rollout file under [`--lean`](#lean-agents-lean); for Gemini CLI, set `general.sessionRetention` in its own settings. [Yard](#yard-a-ticket-board-your-ai-tool-works-through) workers are the exception: their sessions are saved, because a ticket offers the command that opens one.

The input is also saved to a private temp file for the agent to re-read; it is deleted when the agent ends, and a file left by a killed run is removed the next time an agent starts.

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
| Cursor, Antigravity, Grok Build, GitHub Copilot CLI, pi | nothing — no documented option trims start-up without cutting a capability | — (Grok Build, Copilot and pi unmeasured: not installed here) |
| llm | nothing to trim (runs no tools) | — |

[Yard](#yard-a-ticket-board-your-ai-tool-works-through) workers start lean by default (`yard config --no-lean` turns it off). They keep the shell, files, subagents, skills, hooks and MCP servers, background tasks and the saved session (so a worker can be resumed from a terminal); the one-word limit check after a usage limit gets no tools at all. Claude Code: unmeasured on this machine's real setup. opencode: unmeasured. Other tools: as in the table above.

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
// ~/.branchdiff/settings.json — the default for every repo
{ "auto": { "model": "claude-sonnet-5-5" }, "review": { "model": "claude-sonnet-5-5" }, "qa": { "model": "claude-sonnet-5-5" } }
// <risky-repo>/.branchdiff/settings.json — only this repo's passes use Opus
{ "auto": { "model": "claude-opus-5-5" } }
```

**Which one wins** (first match): a model already in your `--exec` text → `--model` → the repo's `.branchdiff/settings.json` → the launch directory's → `~/.branchdiff/settings.json` → the tool's own default. A model in settings belongs to the AI tool set beside it: run another tool and it goes without that model, with a warning; add `--model` to give it one. `auto` reads `auto.model` **per repo**, so one cron schedule gives each repo its own model. `qa` also reads `qa.<plan|run|resolve>.model`, which beats `qa.model` (`qa test` reads `qa.run.model`, like its tool).

**In a cron schedule, leave `--model` out** if repos should choose for themselves: a `--model` typed on `auto cron add` is part of every fire's command and beats every repo's own `model`. `auto cron add` prints a note when you combine them across several repos.

| Tool | Flag branchdiff adds | Status |
| --- | --- | --- |
| Claude Code | `--model <name>` | verified |
| opencode | `-m <name>` | verified |
| Codex CLI, Gemini CLI, Cursor, Antigravity, Grok Build, GitHub Copilot CLI, pi | `--model <name>` | from each tool's documentation, unmeasured (not installed here) |
| llm | `-m <name>` | from its documentation, unmeasured |
| Any other command | none — a warning names the tool and the run uses its own default; put the flag in `--exec` yourself | — |

**Where you see it.** The run's start lines show `model <name> (flag|config)`; `auto` prints `#412 model <name> (config)` before each PR's agent starts, so `auto --log` records it; each QA `agent-call` event in `log.jsonl` carries `model`. The Stats page's Sessions table shows a **Model** for each session — the model of its most recent pass, `—` when that pass ran on the tool's default.

**Subagent model — `--subagent-model`.** Agents that delegate (Claude Code's subagents, for one) pick a model per delegated task. `--subagent-model <name>` (or `subagentModel` in config) tells the agent which model to use for that work, without touching the model the agent itself runs on — `--model opus --subagent-model haiku` plans on Opus and fans out on Haiku. It takes the same commands as `--model` except `code context` (that pass collects context and never delegates, so it has no `--subagent-model`), the same config places (`auto.subagentModel` per repo, `review.subagentModel`, `qa.subagentModel`, `qa.<plan|run|resolve>.subagentModel`) and precedence as `--model`, minus the `--exec` step: no tool has a subagent flag, so the name travels as one line in the pass prompt. A runtime that cannot choose a model per delegated task uses it wherever it can, and one that never delegates ignores it. The run's start lines show `subagents on <name> (flag|config)`; `auto` prints it per PR beside the model line.

```bash
branchdiff code review --tool claude --model opus --subagent-model haiku
branchdiff auto --tool claude --skill --subagent-model haiku   # config "auto": { "subagentModel": "…" } is read per repo
```

The tokens and cost branchdiff reports for a pass come from the agent process's own closing totals, so they include what its subagents spent.

<details>
<summary>Technical breakdown</summary>

One helper (`model-flag.ts`) decides and adds the flag; every spawn site calls it, so the commands cannot drift. The flag is added at the end of the command, after the usage and autonomy flags and before the lean start-up, so a lean fallback re-run (`lean-fallback`) keeps the model. The name may use letters, digits and `. _ : / @ [ ] -` (so `opus[1m]` and `anthropic/claude-sonnet-5-5` work) and is always single-quoted, because the command runs under `sh -c` where `[1m]` is a glob. An `--exec` that already names a model (`--model x`, `--model=x`, `-m x`, `-m=x`) is left alone with a note, and a compound command (`&&`, `||`, `;`, `|`) gets no flag and a warning, since an appended flag would land on its last segment.

`auto` applies the model per PR from that repo's merged options, never into the command resolved once at start-up (which is global-only), so two repos with two models in one run each get their own. It hands the already-modelled command to the `review run` it spawns in classic mode; that child never reads `review.model` itself while `auto` drives it, so parent and child cannot disagree. A model the tool rejects shows the tool's own message; it is not treated as a lean-option failure, so there is no pointless full-start-up re-run.

Unlike `exec` and `tool`, `model` may come from a repo's `.branchdiff/settings.json`: it is a name, not a command, and per-repo `prompt`, `skill` and `resolve` already shape cost the same way. A model name that is not valid is reported once and ignored.

</details>


---

### Model tiers: high, medium, low

Instead of a model name you can think in three tiers: **high** for the hardest work (specs, plans), **medium** for most of it, **low** for quick or simple steps. Each tier means a model, and where the tool takes them, an effort level and a fast mode. branchdiff ships them filled in; `branchdiff models` shows the table, and you change one cell with `branchdiff models set`:

```bash
branchdiff models                                              # every tool's high, medium and low
branchdiff models set claude high --model 'opus[1m]' --effort max
branchdiff models set codex low --effort low --fast
branchdiff models reset claude high                            # back to branchdiff's default
```

Only what you change is saved (`~/.branchdiff/model-tiers.json`), so when branchdiff's defaults move to a newer model, every tier you left alone follows. Claude Code's defaults are its own names `opus`, `sonnet` and `haiku`, which always mean the newest model of each kind. A tool with no model in a tier runs on its own default. To go back to the tool's own model, use `branchdiff models set <tool> <tier> --model default --effort none`, or empty the field in **Setup → Models**. When a tool says it no longer knows a model, the run's message names the tier and the `models set` line to fix it. A model you chose for one AI tool is never handed to another. `branchdiff doctor` says how many tiers you changed.

Every command that takes `--model` also takes `--tier high|medium|low`, `--effort`, `--fast` and `--subagent-tier` (the tier its subagents are told to use): `code review|resolve|context`, `review run`, the root `--review`, `auto` and the QA agent commands (`qa plan|run|resolve|test`, `showcase --ai`). `--model` wins over `--tier`; a `--tier` on the command line wins over a model in a config file. In config the same words sit beside `model`: `"review": { "tier": "high" }`, `"auto": { "tier", "effort", "fast", "subagentTier" }` (per repository, like `model`), `"qa": { "tier", "effort" }` and per QA command. With none of them set, the command is exactly what it was.

Effort is one scale for every tool (`low`, `medium`, `high`, `max`), passed only where branchdiff has checked the option; asking for it on another tool prints one line and runs without it:

| Tool | Model | Effort | Fast |
|---|---|---|---|
| Claude Code | `--model` (measured) | `--effort` (measured) | not available |
| Codex | `--model` (docs) | `-c model_reasoning_effort=…` (docs, unmeasured) | `-c service_tier=fast` (docs, unmeasured) |
| opencode | `-m` (measured) | not set by branchdiff: its own option is `--variant`, and the values depend on the model. Put it in `--exec` | not available |
| Antigravity, GitHub Copilot CLI | `--model` (docs, unmeasured) | `--effort` (docs, unmeasured) | not available |
| pi | `--model` (docs, unmeasured) | `--thinking` (docs, unmeasured) | not available |
| Grok Build | `--model` (docs, unmeasured) | not available (its docs name no effort values) | not available |
| Gemini CLI, Cursor | `--model` where documented | not available | not available |

**An effort that is not on this scale,** like `xhigh` or an opencode variant, goes into `--exec`. branchdiff leaves it as it is: `--exec "claude -p --effort xhigh"`, `--exec "opencode run --variant high"`.

**On the yard board.** Each [yard](#yard-a-ticket-board-your-ai-tool-works-through) stage runs on a tier (on a developer board spec, plan and grill on high, every other stage on medium), read on the AI tool that stage really runs on (a backup account on another tool gets that tool's model for the same tier). Change it for the whole board in **Setup → Models**: each stage takes a tier or a model by name, and an effort, and the page shows what will really run. Or with `branchdiff yard stages model <stage> --tier high` (or `--model <name>`, `--effort`, `--fast`; add `--project <KEY>` for one project); one ticket in its window's **Run settings → Model per stage**, or `branchdiff yard edit <id> --stage-tier build=high`. An account profile's own model beats the built-in tier but not a setting you made. What each tier means for one board only: `branchdiff models set … --board`, or the tier table in the same Setup section.

**Another AI tool for one stage** (Claude Code builds, Codex reviews): give the stage an [account profile](#yard-a-ticket-board-your-ai-tool-works-through) of its own. It beats the ticket's account for that stage only.

```bash
branchdiff yard worker set codex --tool codex                    # a profile; sign Codex in once: codex login
branchdiff yard stages model review --worker codex               # --worker default takes it away
```

On the board: **Setup → Models → Account** (greyed out until a second account exists: add one under **AI accounts**). The review stage reads and fixes, so both are Codex's work there. The account of a stage is each person's own: a profile name means an account on one computer, so a shared setup file never carries one, and yours stays when the file changes. Moving a ticket to another account moves the stage it is at too, for that ticket alone.

Work never stops only because that account cannot do it:

```
the stage's account ─▶ your backup accounts ─▶ the ticket's usual account ─▶ then it waits
```

| The stage's account | What happens |
|---|---|
| Is at its usage limit or rate limit, or its AI service does not answer | The stage goes on at once with the next account, and is back on its own once that one is free |
| Is signed out | The same. It is looked at again after an hour, or at once with **Use the main account now** |
| Lost its folder, or its AI tool is not installed | The next account runs it. The ticket and **Setup** say why |
| Is not on this board any more | The ticket's usual account runs it, and **Setup** says so. Removing one that a stage uses is refused, with the command that takes it away |
| Is changed in Setup while a ticket waits for it | The ticket goes on within seconds |

The history shows which account ran each stage, so you see when the one that built also reviewed. Would you rather wait than that? `branchdiff yard worker default <name> --backups none` for the board, or `yard edit APP-1 --backups none` for one ticket. A waiting ticket goes on with `yard edit APP-1 --worker default`, or the button in its **Run settings**; `yard edit APP-1 --stage-tier review=default` gives the stage its own account back.

A stage's helpers (sub-agents) are told to use the stage's tier held to medium: a high stage's helpers run on medium, a medium stage's on medium, a low stage's on low. A weaker helper can miss what a stage needs, so going lower is your choice: `--subagent same|high|medium|low|<model>|none` (a tier above the stage's is held to the stage's). The run log's `model:` line says what each stage ran on and why.

<details>
<summary>Technical breakdown</summary>

`model-tiers.ts` holds `DEFAULT_TIERS`, reads the person's file (cells that fail validation are ignored) and resolves each field in order default → yours → board. `setTierCell` keeps only fields that differ from the layer below, so setting a cell back to the default removes it. A yard stage's choice is resolved once, when the stage starts, by `resolveStageModel` (`yard/stage-models.ts`) from four layers (the role's tier for the stage, the board's `stage_models`, the project's, the ticket's `stageModels`); a model and a tier replace each other layer by layer, and effort, fast and sub-agent pass through. Effort and fast reach the command through `applyEffort` / `applyFast` (`EFFORT_FLAGS`, `FAST_FLAGS` in `model-flag.ts`), next to `applyModel`; with nothing set the command is byte-identical.

</details>

## QA mode

QA mode checks a change against its manual test cases in the running app, files what fails as findings for you to confirm, and hands the confirmed ones to an AI agent to fix. Everything is kept as plain files (`findings.md`, `run.json`, videos, transcripts) in a **QA root** — a ticket's `ai/<ticket>/qa/`, a `qa/` folder next to a cases file, or branchdiff's data folder for a free-form name.

```
  cases ──► qa run ──► passed ──► done (next time: replayed at no AI cost)
               │
               └──► finding ──► you confirm ──► qa resolve ──► run again
```

**What it tests:** web apps (in a real Chromium browser), plus command-line and HTTP API cases (recorded as a transcript instead of a video). QA is built and tested on macOS and Linux. On Windows it has not been tried, and command-line cases are not recorded there; [WSL](#install) works like Linux.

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

**What goes into git?** Recordings and logs are ignored for you; see [What to commit and what to git-ignore](#what-to-commit-and-what-to-git-ignore).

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

**For AI agents:** `branchdiff qa guide` prints what an agent needs to run the loop unattended: the loop, what the exit codes mean, when a person is needed, a command for each task and the list of sections. `--section "qa run"` prints one command's flags and JSON output, `--all` the whole guide. It is separate from `branchdiff agent guide` (review and comments), so an agent only reads what its task needs. `branchdiff skill add` installs a short `branchdiff-qa` skill beside the review and resolve ones; it tells a chat agent to run `branchdiff skill show qa` and follow it (so a `branchdiff update` refreshes the steps with no `skill add` re-run) — everything it describes works without it.

**Lean agents.** The agents `qa run`, `qa plan` and `qa resolve` start lean by default — only what QA needs, so each turn costs far fewer tokens, with every capability QA relies on kept (subagents, the browser, your project instructions, and for `qa resolve` your hooks and MCP servers). To give them your full setup instead, set `"qa": { "leanAgents": false }` in `.branchdiff/settings.json` or `~/.branchdiff/settings.json`. What lean means per tool, and what it saved: [Lean agents](#lean-agents-lean).

### Which way should I run QA?

| I want… | Run this | What it costs | Read |
| --- | --- | --- | --- |
| Repeatable checks that get cheaper every round | `qa run ABC-123 --tool claude` | Tokens the first round, then 0 for every unchanged case | [Running a round](#running-a-round-qa-run) |
| An AI to just look at a few cases, no scripts | `- **Runner:** tester` on those cases, then `qa run` — or `qa test` to walk every case now | Tokens every round | [Cases an AI tester walks](#cases-an-ai-tester-walks-runner-tester) · [AI tester](#ai-tester-qa-test) |
| To test it myself, recorded — or walk it with my own AI chat | `qa record ABC-123` · `qa test ABC-123 --attach` | 0 tokens · your chat's own tokens | [Recording by hand](#recording-by-hand-qa-record) · [AI tester](#ai-tester-qa-test) |
| Everything, then fix what is safe to fix without me | `qa run ABC-123 --tool claude --auto-decide 4 --resolve` | Tokens for the round, the fixes and the re-checks | [Hands-off](#hands-off-from-qa-to-fix-in-one-command) |

Every way lands in the same place: rounds, findings and evidence on the `/qa` page (`branchdiff qa`), and `qa findings ABC-123` for the same list in a terminal.

**Do I need test scripts?** No. You need test cases, which are a few lines of plain language, and `branchdiff qa plan ABC-123` can write them from your ticket. What differs is who carries them out:

- **A saved script** (the default): an agent writes it on the first round, and later rounds replay it with no AI and no tokens. Best for checks you repeat.
- **An AI tester**, no script: add `- **Runner:** tester` to a case, or run `branchdiff qa test ABC-123`. It costs tokens every round. Best for screens that still change often. A clean walk shows as "AI checked" until you mark it **Works**.
- **Your own AI chat**: `branchdiff qa test ABC-123 --attach`.
- **You**, recorded: `branchdiff qa record ABC-123`, no AI.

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

- `--platform <list>` on `qa plan`, `run`, `replay`, `record` and `demos` limits a command to some platforms, comma-separated: `--platform api,cli` runs just the command-line and API cases, with no browser or `playwright-core` needed. Default: all of them — or a `platform: api,cli` line in the QA root's `guideline.md`, then `"qa": { "platform": "api,cli" }` in `.branchdiff/settings.json` (the flag wins).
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

`<round>` is a round number or `latest` of the resolved QA root (`--file`, else the ticket named in the branch, else the last root used), or the path of a round folder (`<root>/round-<n>`, as printed by `qa agent findings --json`). `--verdict works|broken|agree|disagree` gives case feedback on a case key instead of a finding and needs level 2 or higher. `--label` (repeatable or comma-separated) replaces the finding's labels; an unknown label is rejected with the allowed list. `--kind test` needs `--steps` and `--expected`. The JSON shapes are in `branchdiff qa guide --section "qa agent"`.

</details>

### Your own QA skill

Know-how you carry between projects — domain rules, roles, test-data habits, "always check both languages" — can go into every QA agent. Write it as an installed skill named `<name>-qa` (`~/.claude/skills/<name>-qa/SKILL.md`, or any folder skills are read from) and name it:

```bash
branchdiff qa run ABC-123 --tool claude --additional-skill acme
```

`qa plan`, `qa run`, `qa test` and `qa resolve` take the flag (repeatable or comma-separated); `"qa": { "additionalSkill": "acme" }` in config sets it for good, and a flag replaces the config. Each command prints the size of what it merged, warns past about 8,000 tokens (every agent pays for them), and lists it as `additionalSkills` in `--json`. [`code context --kinds qa`](#carry-your-ai-context-to-another-device) can write a first `<name>-qa` for you.

<details>
<summary>Technical breakdown</summary>

Only `<name>-qa` is read — an installed `<name>-review` is never used instead. A name that isn't installed, the name `branchdiff`, a name over 55 characters or a file `branchdiff skill add` generated is skipped with a warning, and the command goes on without it. The text sits after `--skill-name` and before `--prompt-file`, so what you type for one run still comes last, and the output contract after that. The fix and re-check agents of `--resolve` and `--recheck` get it too.

</details>

### Project defaults — `qa config`

Flags you pass on every call can live in the `qa` section of `.branchdiff/settings.json` (this repo) or `~/.branchdiff/settings.json` (every repo). A flag you type always wins; the repo file wins over the global one.

| Key | Same as | Note |
| --- | --- | --- |
| `baseUrl` | `--base-url` | A `base_url:` line in the QA root's `guideline.md` or the cases file wins over it |
| `casesFile` | `--file` | Used last, when no `--file`, earlier round or default cases file exists; `{ticket}` stands for the target; must be inside the repo |
| `role` | `--role` | |
| `credsFile` | `--creds-file` | `~/.branchdiff/settings.json` only — a committed path could point at someone else's file |
| `provides` | `--provides` | Capabilities the app has, for cases with a [`Requires:`](#running-part-of-a-file) line |
| `additionalSkill` | `--additional-skill` | A name or a list of names: [your own QA skill](#your-own-qa-skill) |
| `privilegedRoles` | — | Role names that earn the warning below (default `root*`, `admin*`, `super*`, `owner*`) |
| `app` | — | How a round starts your app when it does not answer: [Let rounds start your app](#let-rounds-start-your-app) |
| `overlays` | — | What closes popups over the page: [Popups, tours and cookie notices](#popups-tours-and-cookie-notices) |
| `run.maxUsd` | `--max-usd`: the most the agents of one round may cost, in US dollars | |
| `run.caseConcurrency` · `run.maxCaseSeconds` | the `qa run` flags of the same name | |
| `run.groupBy` | — | `"section"` packs explore agents by `##` section rather than by `Module/Section` |
| `run.autoDecide` | `qa run --auto-decide` | A level 1–5 for every round of this repo; the flag wins |
| `sandbox` | `--no-sandbox` | Run rounds on a copy of the database: [QA on a copy of your database](#qa-on-a-copy-of-your-database-qa-sandbox). `false` in `~/.branchdiff/settings.json` turns every repo's block off |

`branchdiff qa config` lists every value that applies and the file each comes from (`--json` for scripts); `branchdiff config` and **Settings in force** on the Stats page show the same keys. The credentials file is shown as a path only.

**A privileged role can hide bugs.** With no `--role` and no `role` setting, QA uses the first role in the credentials file. When that role looks like an administrator, QA prints a one-line warning and still runs as that role — choose another with `--role` or `"qa": { "role": "student" }`.

<details>
<summary>Technical breakdown</summary>

A flag counts as typed even when it equals its default, so `--max-case-seconds 300` beats a configured `600`. `--base-url` takes the flag, then the guideline or cases file, then `qa.baseUrl`. A `casesFile` that still holds `{ticket}` with no ticket to fill in, or that points outside the repo, is ignored. Invalid values (a `groupBy` other than `module`/`section`, a non-integer `maxCaseSeconds`, an empty role) are dropped with a warning naming the key.

</details>

### QA on a copy of your database — `qa sandbox`

A QA round writes data: it signs up users, submits forms, runs scripts. Run against your own database, that data lands in your real one. With a `qa.sandbox` block in `.branchdiff/settings.json`, every QA command tests a **per-ticket copy** of the database through its **own copy of your app**, on a free port, while your own server keeps running untouched. branchdiff only ever *reads* your database: it copies it, tests the copy, and then tells you how to keep or delete it. Nothing is ever applied to the original.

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

`qa run`, `qa replay`, `qa test`, `qa demos` and `qa resolve --recheck` start the sandbox themselves and stop it when they end; `qa try` and `qa record` use a sandbox that is already up and never start one. Two rounds on one ticket share it, and the first to end never stops the other's. The copy is reused between rounds with the work already in it; `qa sandbox up --fresh-copy` starts over from the current database, and is refused while that ticket's apps are running (run `qa sandbox down` first). `--no-sandbox` skips it for one command, and `"qa": { "sandbox": false }` in `~/.branchdiff/settings.json` turns every repo's block off on this machine. Passing a `--base-url` that is not the sandbox's is refused.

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

`qa plan` writes the ticket's manual test cases — or updates them after the code changed — with a headless AI agent (the same `--tool` / `--exec` presets as [`qa run`](#running-a-round-qa-run)). The agent follows the `/test-manual` method: cases in sections, coverage of happy paths, validation, errors, roles and loading/empty states (and, for a feature that deletes, resets, suspends or archives, a case for what each other role sees while it runs and after it ends), a priority each, about 30–60 cases in all, a `Where to Find It:` line (the login role and menu path with the exact on-screen labels, or the endpoint or command) so a newcomer can reach the screen, and a `Platform:` line on every case (`web`, `api` or `cli`) so `qa run` knows how to test it. The one or two golden paths per section that tell the feature's story end to end get `Demo: yes` — never a refusal, an API case or a terminal case.

**Your unchanged cases stay exactly as they are.** The agent returns only the cases it adds or rewrites; branchdiff merges them into the file, so every other case keeps its text — and keeps replaying at 0 tokens in the next `qa run`. Nothing asks: the file is written and the new and changed cases are listed. Then run `qa run`. A `Reset:` line runs as a shell command before the case, so only a person writes one: a case keeps the `Reset:` you added, and one an agent returns is left out and reported (`resetDropped` with `--json`).

| Flag | What it does |
| --- | --- |
| `--base <ref>` · `--head <ref>` | What the change is compared with: `--base` is a branch, tag or commit to measure from (default: your repo's default branch), `--head` where it ends (default: `HEAD` plus uncommitted changes) |
| `--platform <list>` | Only write cases for these platforms (default: all — the agent picks what fits each requirement) |
| `--dry-run` | Run the agent and print the new and changed cases, but write nothing |
| `--print-prompt` | Show exactly what the agent would be told, and stop |
| `--tool` · `--exec` · `--usage-tool` · `--max-case-seconds` | Which AI CLI writes the cases, and how long it may take (default 300 s) |
| `--prompt` · `--prompt-file` · `--skill-name` · `--additional-skill` · `--no-learnings` | Tell the agent more — same layers as `qa run` (config key `"qa": { "plan": { … } }`) |
| `--file` · `--json` | Which cases file (default below), machine-readable output |

- **Where it reads from:** the ticket's newest `spec-v<N>.md` and `original-requirement.md` in `ai/<ticket>/requirements/`, its plans in `ai/<ticket>/plans/`, and the commits and changed files of the comparison (uncommitted changes included). For a project without `ai/` folders, pass the requirements with `--prompt-file`. Plans are optional: tell the agent `--prompt "don't use ai/**/plans"` and they — and any other path the sentence names — are left out of what it reads.
- **What it compares:** every run prints the comparison it used first, e.g. `Comparing main → HEAD + working tree`. With no `--base` that is your repo's default branch, and the line says so. QA is often done against something earlier — the previous release, or the commit you last tested: `qa plan ABC-123 --base release/1.2` plans for what changed since it, and `--base main --head feature/x` plans for another branch's committed work without checking it out. The agent writes cases for what the change adds or alters, not for behavior it leaves untouched. A ref that doesn't exist stops the command before any agent starts.
- **Where it writes:** `--file`, else the cases file the last round used, else `ai/<ticket>/tests/<ticket>-manual-test-cases.md`, else `cases.md` in the QA root.
- **Cases with no test data:** a case says in its preconditions where its data comes from. When nothing provides it yet, the case says "no source yet", and the command names those cases at the end (`noDataSource` with `--json`). Add the data, for example with a `setup:` line, before you pay for a round. It never stops the plan.
- Exit code: 0 planned (also when nothing needed to change), 2 an agent failed or returned no cases.

<details>
<summary>Technical breakdown</summary>

Code trims the agent's input before it starts: `spec-v<N>.md` (the highest N, else `spec.md`) and `original-requirement.md` from `requirements/`, every `plans/*.md` except grill reviews (unless a prompt sentence excludes them — the same detection `review` uses for "don't check …", read from `--prompt`, `--prompt-file` and config `qa.plan`, and applied to the changed-file list too), the merge base of `--base` (default: `origin/HEAD`, else `main`, else `master`) and `--head` (default `HEAD`), `git log` subjects since it, `git diff --name-status` and one `--shortstat` line from it to the head (the working tree when no `--head` is given; committed content only when one is), and the existing cases as ID, title, platform and hash only — no case bodies (an agent that rewrites a case reads it from the file itself). Requirement text over 48 KB is split at `##`/`###` headings into parts, one agent per part, and the answers are merged by code. The agent ends with the cases between a `BEGIN CASES` and an `END CASES` line. Merging: a returned case identical to the existing one changes nothing; a known ID replaces that case in place; a new ID goes to the end of the section with the same heading (else the same `SECTION <letter>`, else a new section at the end of the file), and an ID already taken gets the next free number of its letter. A case without a `Platform:` line gets the first listed platform, aliases are written as the canonical id, and a case for a platform outside `--platform` is skipped and listed. Each agent call is an `agent-call` line in the QA root's `log.jsonl` (`command: "plan"`), counted in the latest round's usage when there is one.

</details>

### Is everything ready? — `qa doctor`

```bash
branchdiff qa doctor ABC-123
```

Most rounds that test nothing fail on the setup: the app is not running, nobody can sign in, a browser is missing. `qa doctor` looks at all of it first, costs no AI tokens and changes nothing. Each line is `ok`, or says what is wrong and the one thing to do.

| It checks | From |
|---|---|
| The app answers | `base_url:` and `health_url:` in the QA `guideline.md`, else `qa.baseUrl` |
| Other addresses the cases use, like an admin app on its own port | one `needs_url: http://localhost:3001` line each |
| A test account is there and can sign in | the file `branchdiff qa creds` shows, and `fixtures/login.mjs` |
| The browser and the AI tool, also whether that tool can walk web cases with `Runner: tester` | this computer |
| Apps that [`qa.sandbox`](#qa-on-a-copy-of-your-database-qa-sandbox) starts | your settings: a round starts them, so your own app may be off |
| `setup:` and `reset:` | only shown; `--run-setup` and `--run-reset` run them and print their real error, since they can change data |

Exit code 0 means ready, 2 means something to fix; `--json` gives the same list to a script or an AI tool. A round makes the free checks by itself too, and starts no agent when an address it needs does not answer.

**A database command that cannot sign in?** `setup:` and `reset:` lines run without the passwords of your shell. Put the connection in the command, or in a file your database client reads by itself, such as `~/.pgpass` or `~/.my.cnf`.

#### Let rounds start your app

On a board nobody is there to start servers. Say how in `.branchdiff/settings.json`:

```json
{ "qa": { "app": { "start": "pnpm dev", "health": "/api/health" } } }
```

When the address does not answer, the round starts the command in the checkout it tests, waits until `health` answers (120 seconds, `startSeconds` changes it), and stops it at the end. An app that already runs is used and left running, so it has to run the code you want to test; the round says so. For a command that starts the app in the background, add how to stop it: `"start": "docker compose up -d", "stop": "docker compose down"`. To test on a copy of the database as well, use [`qa.sandbox`](#qa-on-a-copy-of-your-database-qa-sandbox) instead: it starts the apps too.

- **Keys and passwords:** the start command runs without the variables of your shell whose names look secret, like `JWT_SECRET` or `STRIPE_API_KEY`. The round names them. Put what your app needs into an env file it reads.
- **Two rounds at once:** a round never tests an app that a round of another checkout started. It waits until that round ends, or ends itself with the reason.
- **Stopping:** `qa stop` ends the AI tools first and then the app, and gives your `stop` command up to a minute.

#### Popups, tours and cookie notices

A welcome tour over the page stops every click under it. List what closes it, or the browser storage value that keeps it away:

```json
{ "qa": { "overlays": { "click": ["Skip tour", "Accept all"], "storage": { "tour_seen": "true" } } } }
```

`click` takes a button's exact name, or a selector such as `.tour .close`. It is pressed whenever it shows, so do not list a name your app also uses for real, like "Save" or "Close": use a selector there. Nothing you did not list is ever pressed.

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
| `--max-usd <amount>` | Start no more agents once the ones of this round cost this much (default: no cap; `qa.run.maxUsd`). With an AI tool that reports no cost it cannot be kept, and the round says so before it starts or at the first answer |
| `--no-smoke` | Run every case, even when the first ones show that the setup is broken (see [When cases could not run](#when-cases-could-not-run)) |
| `--max-case-seconds <n>` | Time for one case (default 300 s); each more case the same agent explores adds half (1 case 300 s, 3 cases 600 s, 5 cases 900 s), plus each case's `Timeout:`. Cases in one group share the agent's start-up and sign-in, so each extra case needs far less. Past it the agent is stopped and its cases are _blocked_, their scripts kept as drafts |
| `--auto-decide [level]` | Let branchdiff confirm the findings within a level — same table as [`qa agent`](#agent-decisions-qa-agent-and-auto-decide) |
| `--prompt` · `--prompt-file` · `--skill-name` · `--additional-skill` · `--no-learnings` | Tell the agent more — same layers as `qa resolve` (config key `"qa": { "run": { … } }`) |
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
- **Progress while it runs.** Each case prints a line such as `[3/12] A03 replay … pass 4.2s · 25% · elapsed 2m 00s · about 6m 00s left (average 40.0s a case) · checked 14:32:10`, and a case that takes long repeats it every 15 seconds. The time left comes only from the cases that already finished; before the first one it says "time left unknown until a case finishes". Cases run in parallel finish faster than their average, and cases a filter skips still count as left, so the time shown is then an upper bound. It goes to the terminal's error output, so `--json` stays clean.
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

Planning is code: a case replays when its text hashes the same as in the last planned round and that round kept its `scripts/<KEY>.mjs`. Lines that only label a case — `Requires:`, `Demo:`, `Priority:`, `Test Type:`, `Serial:`, `Timeout:`, `Reset:`, `Smoke:` — are left out of that hash, so marking a passing case `Demo: yes` or changing its priority keeps its script. The tester rules are left out too: adding or editing a rule never sends saved scripts back to an agent, and a rule applies to the cases that are explored from then on. Saved scripts that fail on a selector are re-explored instead of filed. A case that ends _blocked_ keeps whatever script its agent wrote as `scripts/<KEY>.draft.mjs`; the draft moves into each new round until the case is scripted, and the next explore agent is told to start from it — or finish it yourself, `qa try` it, and save it as `<KEY>.mjs`. Explore groups are keyed by platform, then the case's `Module/Section:` field (else the `## ` heading above it), at most 5 cases each. Each agent's prompt is the built-in instructions plus the platform's own "how to explore" part, your layers, the task (its cases, tester rules, script paths, app address, scratch folder) and the output contract. The agent must end with one JSON line, `{"cases": [{"key": "A01", "status": "scripted", "via": "mcp", "tried": true, "lastTry": {"verdict": "pass", "error": null}}, {"key": "A02", "status": "blocked", "reason": "…"}]}`; a case missing from it, a missing script, one that doesn't parse (`node --check`), or one whose replay throws something other than a node:assert failure (or waits for a selector that never matches) is _blocked_, and that script is deleted so the next run explores the case again. With Claude Code, each agent is started with `--strict-mcp-config --mcp-config <scratch>/mcp-<platform>.json`: web agents get one Playwright MCP (`--headless --isolated --output-dir <scratch> --image-responses omit`, on the same browser replay uses — the project's own `@playwright/mcp`, else `npx @playwright/mcp@0.0.82`), command-line and API agents none. branchdiff itself never attaches to an existing browser. Scripts are replayed one at a time in the round's one browser while agents run in parallel. A failing case is filed with the agent's own `expected` / `observed` / root-cause hint when it saw the bug too, at least one label (`bug` when none was given) and severity `must-fix` unless the agent said otherwise. `--auto-decide` then confirms findings within the level; a finding from this run's own exploration only when the replay reproduced it (a `fail`, not a `flaky`). Agents run in their own process group, so a timed-out or interrupted agent is stopped with everything it started. Each run gives its agents their own scratch folder, `.playwright-mcp/<root>-r<round>-<id>/`, deleted at the end (and `.playwright-mcp/` too once empty), so several QA sessions in one repository never delete each other's files. Every agent call is an `agent-call` line in `log.jsonl`; `run.json` records `usage.zeroTokenCases`, `byPlatform` and each explored case's share of its agent's cost. A few tips are shown once per repository: a round that ran entirely at 0 tokens, many cases blocked (is the app running?), must-fix findings waiting.

</details>

#### When cases could not run

A blocked case tested nothing, so it says nothing about your change. The end of the round, the `/qa` page, the ticket on a board and `--json` (`blockedBy`) group these cases by cause, and each cause says whose side it is on and the one next step:

| Side | Examples | What to do |
|---|---|---|
| Your app's setup | The app is not running, no test account, no test data, a failed `setup:` line, a popup over the page, a service with no test key, no browser | Fix the setup. Where the AI tool found the exact line or command, it is shown as **Suggested**; branchdiff never makes that change itself |
| The AI tool | Usage limit, service down, signed out | Wait, switch account or sign in, then run again |
| The test script | It broke by itself, waited for something that never showed, ran out of time | Run the round again: it is written anew |
| The test case | It expects something the app does not have, or only a person can check it | Decide which is right |

**It stops early.** The first group of new cases runs alone, cases marked `- **Smoke:** yes` before the others. When cases end blocked for a reason every other case would meet too, the round ends there and the rest stay _not run_: at once for the AI tool, after three in a row for your setup. Fix the cause and run again with `--update-round` to go on in the same round.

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

It writes each tool's own permission setting: Claude Code `.claude/settings.local.json` (kept out of git), Gemini CLI `.gemini/settings.json`, opencode `opencode.json`, Codex `~/.codex/rules/branchdiff.rules`, Antigravity `~/.gemini/antigravity-cli/settings.json` (user-wide, from its documentation, unmeasured; on Windows its rules match only the bare command). Existing settings stay, and `--dry-run` shows the change first. Run it once more after an update: a new version can bring commands that have to ask.

**What still asks:** every command that deletes, publishes, says yes for you (like approving a plan or a text), starts or installs a program, or changes settings. So a yes stays yours. `branchdiff allow --help` lists them all. The testers `qa run` and `qa test` start never ask: they run unattended, and `qa agent exec` refuses outside their walks anyway. A prefix rule cannot see a flag, so `--exec` on `auto`, `code` and `qa run` is covered by the allow rule. `--debug` before a command always asks, and so does `--json` before a command that asks. Gemini CLI documents only an allow list, so it has no ask list and allows these too. `--global` for Claude Code honors `CLAUDE_CONFIG_DIR`. Restart the AI tool once, since they read these files at start-up. For another tool, allow shell commands that start with `branchdiff` in its settings.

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
- **Test credentials** come only from a file (`--creds-file`, default `~/.branchdiff/repos/<project>-<code>/qa/creds.json`; `branchdiff qa creds` and `branchdiff qa config` print the exact path) — **a dedicated test/sandbox account only, never a real one.** One file serves every platform; each role is whatever that platform needs:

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
- **Git-ignoring media:** before the first recording lands inside the repo, QA adds its video/trace/transcript/log and `bundle/` paths to `.gitignore` (append-only: each path is checked on its own, so a repo that already ignores some gets only the ones still missing) and says so. Opt out with `--no-gitignore` or `"qa": { "gitignore": false }` in `.branchdiff/settings.json`. A creds file git already tracks gets a warning with the `git rm --cached` fix.
- **Only the newest rounds in commits:** every unchanged case's script is copied into each new round, and the next round replays from the latest planned round only — so rounds before it are history. QA lists them in a managed block of `<QA root>/.gitignore` and moves the block forward after every round; record-only rounds after it stay tracked. Same opt-outs as above; deleting the block keeps it deleted.
- **App not running?** The browser cases end up _blocked_ (no tokens spent) with a tip to start the app.
- **Scripts and CI:** `qa replay` never asks a question. `--json` prints just a round summary on stdout; progress stays on stderr.
- **Transcripts** show each command or request with its exit code or status and output, where the video would be. Copy a command, its output or the whole transcript with one click; **Mark step** files a finding that points at that step.
- **Which browser:** `branchdiff doctor` shows it on its `qa web` row (the `qa api` and `qa cli` rows check the other platforms) — Playwright's browser cache first, then an installed Chrome or Edge, then a `qa.browserPath` set in `.branchdiff/settings.json` or `~/.branchdiff/settings.json`. Browser cases need `playwright-core` in the project (`npm install -D playwright-core`); command-line and API cases need neither. QA is tested on macOS and Linux; Windows is untested.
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

Set it once for a project with `"qa": { "browserTool": "devtools" }` in `.branchdiff/settings.json`; the flag wins over the config.

Beside each video, `videos/<case>.report.md` says what was walked, the notes, the records the agent created (all named `QA …`, so cleanup is one search) and checks it made off video. The exit code is 0 when every case is AI checked, 2 otherwise. Claude Code and opencode get their browser tool wired automatically (`--tool claude` / `--tool opencode`); with `--exec`, your command attaches its own browser tool to `$BRANCHDIFF_QA_CDP_URL`. `--setup-only` starts no agent and writes nothing to the QA root or the repo (the evidence goes to a temp folder).

**Where it may run.** `localhost`, `127.0.0.1`, `::1`, `*.local`, `*.localhost` and private addresses always. Any other host — a dev or preview server — only when the QA `guideline.md` lists it:

```
allowed_hosts: dev.myapp.com, *.preview.myapp.com
- /^pr-\d+\.staging\.myapp\.com$/
```

An entry is an exact host, a glob (`*` stands for one part of the name), or a regex on its own line (the `g` and `y` flags are ignored, so a host is allowed the same way on every check). A host that is not listed is refused before anything starts (before a sandbox copy is made or an app is started, and before `--detach` leaves the terminal), and the message names the line to add. `--print-prompt` only prints: it never starts a sandbox. A regex entry must match the whole host (`/pr-\d+\.staging\.myapp\.com/` and `/^pr-…$/` behave the same). Every page the tester opens is checked the same way: a link to another host is blocked, not followed. It also refuses to start with under 1 GB of memory free, and runs at lower priority. Use a dev server you are allowed to test, with test accounts.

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

- **Secrets stay out:** values from the creds file and from password-like variables (`API_TOKEN`, `DB_PASSWORD`, anything named like `*TOKEN*`, `*SECRET*`, `*PASSWORD*`, `*KEY*`) are masked in every command and output — including a value you `export` during the session. A setting that is one plain word (`KEYRING_BACKEND=file`) stays readable; the value of a password or secret is always masked.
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

`qa resolve` hands every _open_ finding — ones you confirmed on the QA page, and ones you marked yourself — to a headless AI agent, the same way `auto` and [`review run`](#ai-review) run one. Findings are grouped by the file their code hint points at, and each group gets its own agent with only those findings (never the whole round). What an agent changes is committed, and each fixed finding shows **Fixed by `<commit>`** on the QA page. _Suspected_ findings are never touched — they wait for you — and findings whose [review thread](#findings-as-review-threads-qa-export-threads) is still open are skipped, since review fixes those. When it's done, `qa replay` checks the fixes at 0 tokens.

| Flag | What it does |
| --- | --- |
| `--tool <name>` · `--exec "<cmd>"` · `--usage-tool <tool>` | Which AI CLI runs — same presets and token tracking as `auto` and root `--review` |
| `--prompt "<text>"` · `--prompt-file <path>` | Extra instructions for this run (file first, then the text) |
| `--skill-name <name>` | Use your own installed skill instead of the built-in instructions |
| `--additional-skill <name>` | Add [your own `<name>-qa` skill](#your-own-qa-skill) to the instructions |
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

**Telling the agent more.** The prompt is built from layers, each later one taking precedence: branchdiff's built-in instructions → your config defaults (`"qa": { "resolve": { "prompt": "…", "promptFile": "…", "skillName": "…", "learnings": false } }` in `.branchdiff/settings.json` or `~/.branchdiff/settings.json`) → an `instructions.md` file in the QA root → the QA root's `learnings.md` → `--skill-name` → `--prompt-file` → `--prompt`. The rules for what the agent must hand back always come last, so no layer can break them. `branchdiff config` and **Settings in force** on the Stats page list the `qa` keys.

**Learnings.** After each run, branchdiff rewrites `learnings.md` in the QA root from the QA log — patterns you dismissed at least twice (likely false positives), the commits that fixed findings you confirmed, flaky cases — and every agent reads it next time. Only your decisions and verified facts count; an agent's own confirmations never do, so one bad call can't teach later runs to skip a real bug. Add your own notes between `<!-- pinned -->` and `<!-- /pinned -->` — that part is kept as you wrote it.

<details>
<summary>Technical breakdown</summary>

Groups hold at most 5 findings and run one after another (findings without a code hint are grouped together). Each agent gets its findings' blocks as written in `findings.md` — with the `context:` line of what the app did, or the one transcript step a terminal/API finding points at — and must finish with one JSON line, `{"resolved": ["round-2/F3"], "blocked": [{"id": "round-2/F5", "reason": "…"}]}`; without it the group's findings stay open as blocked. Known tools get their machine-readable output flag (for tokens) and their unattended-approval flag appended, exactly like `auto --skill`. The default tool is `"qa": { "resolve": { "tool": "claude" } }`, then `auto.tool` — both read from `~/.branchdiff/settings.json` only, never a committed `.branchdiff/settings.json`. After each agent, files that were clean when the run started and are changed now are committed together (`fix: QA round-2/F3 (src/app.ts)`); a commit the agent made itself is used as is. The finding's `resolved-by:` line gets the short commit id. Every agent call is one `agent-call` line in `log.jsonl` (tool, tokens, cost, duration — never the prompt) and adds to the round's `run.json` `usage` totals. The repository lock is `~/.branchdiff/repos/<project>-<code>/qa/resolve.lock`, holding the process id; a lock left by a process that has gone is taken over. Custom prompt text above 32 KB prints a warning but is never cut. `learnings.md` is capped at 8 KB (least frequent, oldest entries go first) and is identical when rebuilt from the same log. Exit codes: 0 all fixed, 1 nothing open, 2 something blocked, failed or left uncommitted, or (with `--recheck`) reopened or not re-checked. The re-check writes a `- recheck:` line onto each finding and runs into the latest round that was planned by `qa run`/`qa replay` (a new round when there is none); a reopened finding keeps the confirm it had, so it goes straight back to the fixer. Re-walking a tester case counts in the same `qa resolve` run.

</details>

### Findings as review threads — `qa export-threads`

```bash
branchdiff qa export-threads ABC-123
```

`qa export-threads` puts a round's confirmed findings that point at code into the branch's [diff review](#branch-comparisons-persistent) as comment threads, so code review and QA share one fix loop. Each finding becomes one thread on its file and line, showing the severity, labels, what was expected and seen, and a link back to the recording at that moment. The threads are fixed like any other review thread — by [`auto`](#ai-review), `review run` or the resolve skill. While a thread is open, its finding card on the QA page shows **In review** (click it to open the thread in the diff view); once the thread is resolved, the finding shows **Fixed by `<commit>`**. The **Export to review** button in the QA page's top bar does the same for the round you're looking at.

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

`--style story` (default `cards`) makes a short video instead: each passing case from its recording, then what is broken and the score, without `--ai`. It takes the story options of [`showcase`](#showcase): `--cut`, `--mobile`, `--quality`.

With the default `cards` style the video plays in this order:

1. **Title card** — the ticket or round name, the round, its branch, the day it ran, and how many recordings passed and failed.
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
- **A voice, if you want one:** `--voice` adds a spoken track. It is short on purpose — the cards carry the full details, the voice only helps a viewer follow along: the title card says what the video is, a case card says the case's name (and, in a test round, whether it passed), and while a demo plays each step's caption is said as it appears, in the same words as the caption on screen — a step's pause lasts until its line has been said, so the voice never runs behind the picture. The contents list and the long step lists are not read. Without `--voice` the video has no sound, and `qa video` says so in one line — naming the speech program this machine would use, or that it has none — so a person or an AI agent knows narration is available (`--json` carries `voiceAvailable`). With `--voice` it first prints which program speaks which language (`Voice: espeak-ng (bn)`), and points to a more natural one when that is a built-in fallback. With nothing configured, `--voice` uses the first of these that this machine has: Kokoro (a natural voice, English) when you installed it, [Piper](https://github.com/OHF-Voice/piper1-gpl) where you have a voice model, macOS `say`, the Windows built-in voice, then `espeak-ng` (or `espeak`) speaking the video's language; a configured voice always wins over all of them. branchdiff ships no voice and downloads none unasked, and every engine below runs on your own computer: nothing is uploaded. `branchdiff voice list` shows what can speak here, `voice try` plays a sample before you render anything, and `--voice-name <name>` picks the narrator for one video. For any other program, set `"qa": { "video": { "voiceCommand": ["<program>", "<args>", "{out}"] } }` in `~/.branchdiff/settings.json` — a program that reads the text from stdin and writes a WAV to `{out}`. A leading `~` in an argument is your home folder. The card text goes to that program, so a cloud engine would receive your captions. `branchdiff doctor` shows a `qa voice` row once a voice is set up; with none, `--voice` stops with exit 2 and tells you the key to set.
  - **Hear and choose a voice — `branchdiff voice`:**
    - `branchdiff voice list` — every voice that can speak here, by language and source (your command, kokoro, piper, say, sapi, espeak), with its licence where known. `--json` for scripts.
    - `branchdiff voice try [text] [--voice-name <name>]` — speaks a short sample into a temporary WAV, prints its path and plays it when the machine has a player. Nothing is written to a repository.
    - `branchdiff voice setup kokoro|piper` — prints each install step, runs them after you answer yes (or with `--yes`), then plays a sample. Everything goes under `~/.branchdiff/voice/`, or under `--dir <path>`, which is then searched too.
    - `branchdiff voice folder` — the folders searched and what is in each. `folder add <path>` searches one of yours too, `folder remove <path>` stops, and `folder find [path]` looks for models and offers to add their folders (below).
    - `branchdiff voice use <name>` — makes that narrator the default (`qa.video.voiceName`); `branchdiff voice use --previous` returns to the one it replaced.
    - `--voice-name <name>` on `qa video`, `qa run|replay|test` and `showcase` picks the narrator for one video, ahead of a storyboard's `voice` and of `voiceName` in the config. With Kokoro it is a Kokoro voice (`af_heart` by default); with Piper it is a model name; a name the chosen engine does not know stops with exit 2, and an engine that has no names (`say`, `espeak`) says it ignored it.

    | Your machine | Pick | Why |
    | --- | --- | --- |
    | 8 GB of memory or more | Kokoro (`af_heart`, `am_michael`) | The most natural free local voice; about a third of real time on a laptop CPU |
    | Under 8 GB, an old CPU, or a big batch | Piper `medium` (`lessac`, `amy`) | Half the memory, faster; a little robotic |
    | macOS, nothing to install | `say` | Built in |
    | Windows, nothing to install | the Windows voice | Built in; add a Natural voice in Settings for better quality |
    | Bangla and other languages | `espeak-ng` (install lines under [Outside tools](#outside-tools-branchdiff-uses); command below) | Robotic, but it speaks almost everything |
    | A promo or sales video | Kokoro, or a voice you have checked | See the licence note below |

  - <a id="kokoro"></a>**Natural, free, offline — Kokoro (recommended for English):** run `branchdiff voice setup kokoro` and answer yes. It needs Python 3.10–3.13 (`uv` fetches one when you have it), about 500 MB of disk and about 550 MB of memory while a line is spoken. Once its model files and Python are under `~/.branchdiff/voice/`, `--voice` uses it by itself for English, ahead of Piper, and `branchdiff doctor` shows `--voice speaks en with kokoro (af_heart)`. Voices: `af_heart`, `af_bella` (US female), `am_michael`, `am_fenrir` (US male), `bf_emma` (UK female), `bm_george` (UK male). Kokoro is Apache-2.0, so it is fine in a public video.

    <details><summary>Technical breakdown</summary>

    The steps `voice setup kokoro` runs, which you can also run yourself. macOS and Linux:

    ```
    mkdir -p ~/.branchdiff/voice/kokoro && cd ~/.branchdiff/voice
    uv venv -p 3.12 kokoro-venv && uv pip install -p kokoro-venv/bin/python kokoro-onnx soundfile
    cd kokoro
    curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
    curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
    ```

    Windows (PowerShell), the same with `kokoro-venv\Scripts\python.exe` and `curl.exe`. Without `uv`, `python -m venv kokoro-venv` and its `pip install kokoro-onnx soundfile` do the same.

    branchdiff looks for `kokoro/kokoro-v1.0.onnx` and `kokoro/voices-v1.0.bin` beside a `kokoro-venv` Python that can import `kokoro_onnx`, and speaks through a small script it writes beside them (`say.py`: text on stdin, WAV to the path it is given, voice name as an argument; `b*` voices speak `en-gb`). Only English uses it. Model files without a working Python give a `doctor` warning that names `voice setup kokoro`. Measured on a 12-core laptop with no GPU, one process per line: about 0.3× real time and 550 MB at peak (Piper `lessac-medium` about 0.15× and 240 MB), so two parallel workers stay near 1.1 GB.

    </details>

  - **Lighter — Piper:** `branchdiff voice setup piper` installs it with one English voice (`en_US-lessac-medium`) and plays a sample; the manual steps are below. Faster and smaller than Kokoro, and it has many languages.
  - **Piper by hand, any OS — [Piper](https://github.com/OHF-Voice/piper1-gpl):** `python3 -m venv ~/.branchdiff/voice/venv` then `~/.branchdiff/voice/venv/bin/pip install piper-tts` (on Windows: `venv\Scripts\pip`), download a voice — an `.onnx` and its `.onnx.json` — from `huggingface.co/rhasspy/piper-voices` (e.g. `en_US-lessac-medium`; Bangla is `bn/bn_BD/google/medium`, and the repo lists many more languages) into `~/.branchdiff/voice/`. That is all: `--voice` finds it, and `branchdiff doctor` shows a row such as `--voice speaks en-US with piper (en_US-lessac-medium)`. To pick one model yourself, set `["~/.branchdiff/voice/venv/bin/piper", "-m", "~/.branchdiff/voice/en_US-lessac-medium.onnx", "-f", "{out}"]` (Windows: `venv\\Scripts\\piper.exe`) as the voice command. `branchdiff prune` deletes `~/.branchdiff/voice` too, so you would install the voice again.

    <details><summary>Technical breakdown</summary>

    Models are looked for in your voice folders (below), then in `~/.branchdiff/voice`, `~/.local/share/piper` and `~/.piper` (those folders only, not their subfolders): an `.onnx` with its `.onnx.json` beside it, which names the language. With several models for one language the `high` one wins, then `medium`, then `low`. The program used is the first of: `piper` on PATH, `venv/bin/piper` in one of those folders, a Python that can `import piper`. A model in another language that is written like the video's (an English model for a German video) is left unused, so it never reads those lines.

    </details>

  - <a id="voice-folders"></a>**Voices you already have, anywhere — voice folders:** a model can stay where it is, each one in a different folder or on a different disk. Nothing is moved or copied, and `qa video`, `qa run|replay|test` and `showcase` pick from them with `--voice`.

    ```
    your folders (in the order added) ─▶ ~/.branchdiff/voice ─▶ ~/.local/share/piper ─▶ ~/.piper
         one list, saved as qa.video.voiceFolders in ~/.branchdiff/settings.json
    ```

    ```bash
    branchdiff voice folder add ~/Downloads/piper-bangla    # search this folder too
    branchdiff voice folder find                            # look through your home folder, then offer to add
    branchdiff voice folder find /Volumes/disk              # or another disk
    branchdiff voice folder                                 # what each folder holds
    ```

    | Voice | What the folder must hold |
    |---|---|
    | Piper | an `.onnx` with its `.onnx.json`, in the folder itself |
    | Kokoro | `kokoro-v1.0.onnx` and `voices-v1.0.bin`, in the folder or its `kokoro/` subfolder. A folder with only these two is run by the Kokoro install under `~/.branchdiff/voice/` (`voice setup kokoro`) or one in another searched folder; branchdiff writes nothing into your folder |

    Recognised and reported, but not used: a Kokoro model in another format, a Coqui XTTS model (`model.pth`, `config.json`, `vocab.json`; run it through your own `voiceCommand`), and a Piper model without its `.onnx.json`. The same Piper name in two folders: the folder added first wins. A folder that is not there, such as an unplugged disk, is skipped. `find` looks a few levels deep, follows no links, and skips `node_modules`, `Library` and `AppData`; it runs only when you ask, never during a render. A folder must be a full path, and the list is read from your own settings only, never a repository's, because a program found in such a folder (`venv/bin/piper`, a Kokoro Python) is run: add only folders you trust. `find` says so before it adds anything, and an AI tool asks you before it adds, removes or looks for folders. A Kokoro install that no longer works (after a Python upgrade) is passed over for the next one. `branchdiff prune` deletes `~/.branchdiff/voice`, never your folders.
  - **Free, offline, 100+ languages, any OS — [espeak-ng](https://github.com/espeak-ng/espeak-ng):** `["espeak-ng", "-v", "en", "--stdin", "-w", "{out}"]` (swap `en` for your language: `bn`, `hi`, `ar`, `ta`, `vi`…; `espeak-ng --voices` lists them). Robotic, but it speaks almost every language. Install: Debian/Ubuntu `sudo apt install espeak-ng`, Fedora `sudo dnf install espeak-ng`, Arch `sudo pacman -S espeak-ng`, macOS `brew install espeak-ng`, Windows the `.msi` from its GitHub releases (then use `"C:\\Program Files\\eSpeak NG\\espeak-ng.exe"` as the program).
  - **Already on the machine — macOS:** `say` speaks English with nothing set. For another language pick one of its voices (`say -v '?'` lists them with their language) and set `["say", "-v", "<voice>", "-o", "{out}", "--file-format=WAVE", "--data-format=LEI16@22050"]` with `language` set to match.
  - **Already on the machine — Windows:** with nothing else installed, `--voice` speaks English through the built-in Windows voice (PowerShell `System.Speech`, text sent on stdin). Add a voice under Settings → Time & language → Speech for another language or a better one, and name it with `--voice-name`. To run it yourself, set `["powershell", "-NoProfile", "-Command", "[Console]::InputEncoding = [Text.Encoding]::UTF8; Add-Type -AssemblyName System.Speech; $s = New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.SetOutputToWaveFile('{out}'); $s.Speak([Console]::In.ReadToEnd()); $s.Dispose()"]` as the voice command, with `$s.SelectVoiceByHints(0, 0, 0, [Globalization.CultureInfo]'hi-IN'); ` before `$s.Speak` for another language.
  - **Online voices (ElevenLabs, OpenAI, Azure):** they can sound best, but your captions are sent to that company. Only if that is acceptable, wrap the service's API in a small script that reads text on stdin and writes a WAV to `{out}`, and set it as `voiceCommand`. branchdiff never picks one by itself.
  - **Licences:** `voice list` shows each voice's licence. Kokoro is Apache-2.0; Piper voices each have their own licence, so read the voice's model card before a public video; system voices follow your system's terms. `branchdiff showcase --voice` prints one line when its voice is known to be non-commercial. The audio is always written at 44.1 kHz, which every phone and browser plays.
  - **Narration in your language:** the voice speaks the video's language — `--language <tag>`, or `"qa": { "video": { "language": "bn" } }` in `~/.branchdiff/settings.json` (default `en`). A line is said only when it is written in that language's script (at least 60% of its letters), so an English voice never stumbles over Bangla and a Bangla voice never reads English; the other lines stay on screen and in the subtitles. A case card is said when a voice can say its case name. Japanese, Chinese and Korean count their kanji/hanzi, kana and Hangul together. A trailing full stop in any script (`.` `。` `।` `॥` `۔`) is shown but never read. Cards are drawn in that language too: the browser picks its fonts (Chinese and Japanese share characters, not glyphs), and case names, steps and captions in Arabic, Hebrew, Urdu or Persian read right to left. The text reaches your program as UTF-8. Example for Bangla: `"video": { "language": "bn", "voiceCommand": ["espeak-ng", "-v", "bn", "--stdin", "-w", "{out}"] }`.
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
    | a Piper model on the machine | its own language, when no voice command covers it |
    | macOS `say` | English, when no Latin-script language has a voice of its own |
    | `espeak-ng` / `espeak` | the video's language, when nothing above speaks it |

    When two languages share a script (Hindi and Marathi), the video's own language wins, then the order you listed them. A case card is silent when no voice can say its case name — "It passed." alone would say nothing. If you set `language` to another language but your `voiceCommand` is an English voice, move it to `"voiceCommands": { "en": [...] }`. `branchdiff doctor` shows one `qa voice` row per language.
  - **Cards and narration in your language:** branchdiff's own words on the cards and in the voice ("QA recording", "It passed.") are English unless you translate them for the video's language under `"phrases"` in `~/.branchdiff/settings.json`. Give only the keys you want; the rest stay English. Numbers use the language's own digits (`{n}` → ১২ for `bn`), and a key that carries a number can have one form per plural category of the language — `.zero` `.one` `.two` `.few` `.many` `.other` (Arabic uses all six; English only `.one` and `.other`) — falling back to `.other`, then to the bare key. Case names, steps and expected results are your own text and never translated.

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
    | `showcaseKicker` | Showcase | line above the title in a `showcase` video |
    | `whatChanged` | What changed | heading of the `showcase` card listing the changed files |
    | `filesChanged` | {n} files changed | shown and spoken on that card |
    | `showcaseOutro` | Thanks for watching. | last card of a `showcase` video |
    | `endCard` | Made with branchdiff — Create the difference | silent closing card on a video made without a plan that removes it; a translation must still contain "branchdiff" or the English text is used |
    | `sideBefore` | Before | label of the old screen in a before/after pair |
    | `sideAfter` | After | label of the new screen in a before/after pair |
    | `sideLeft` | Left | label of a left window with no `role=` |
    | `sideRight` | Right | label of a right window with no `role=` |
    | `results` | Results | heading of the QA score card in a story video |
    | `statPassed` | passed | label of the passed count on that card |
    | `notTested` | Not tested | heading of the untested-cases card, and its count on the score card |
    | `verdictReady` | Ready | verdict on the score card: nothing failed and no finding is open |
    | `verdictNeedsWork` | Needs work | verdict on the score card otherwise |
    | `moreItems` | {n} more | last line of a card list that does not fit |
    | `noteVideo` | Video | heading in the ticket note written beside a story video |
    | `noteCases` | Cases in the video | heading in that note |
    | `noteNotShown` | Not shown | heading in that note |
    | `noteFindings` | Findings | heading in that note |
    | `noteNoResult` | no result | why a case is not shown |
    | `noteSkipped` | skipped | why a case is not shown |
    | `noteFlaky` | flaky | why a case is not shown |
    | `noteDemoCut` | left out by the demo cut | why a case is not shown |
  - **Write step labels for viewers.** The step label in a script is both the on-screen caption and the spoken line, so write a short plain sentence ("Create a wallet with an opening balance"), not a note to yourself. The first letter is capitalised and a trailing full stop dropped for you. The step times come from the demo's saved event log (`videos/<key>.demo.events.json`), written when the demo is recorded — re-run `qa demos` once for demos made before that.
- **Cases with no video** — command-line and API cases (a transcript, nothing to watch), or a recording that is no longer on disk — stay in the contents list marked "no video".
- **Needs ffmpeg:** `ffmpeg` and `ffprobe` must be on your PATH — see [Installing ffmpeg](#installing-ffmpeg) for your system. `branchdiff doctor` checks on its `qa video` row. For a language not written in Latin letters, a Linux or BSD machine also needs a font for it — see [Fonts for other languages](#fonts-for-other-languages). The cards are drawn by the same browser QA uses for web cases.
- `--file` and `--json` work as for `qa replay`. Exit code: 0 video made, 1 no recording to merge, 2 ffmpeg is missing or could not read a recording.

<details>
<summary>Technical breakdown</summary>

A case's range starts at its details card, so jumping to it shows what is about to be tested. A case with more than 6 steps gets a second card; each card holds for `--card-seconds`. The frame size is that of the largest recording, and smaller recordings are centred on a black frame, never stretched. The pause is part of a case's range, so contents ranges and chapter markers stay contiguous. A recording made at full speed is paced here: its `hold` events become still frames (ffmpeg's `loop` filter, one frame held in memory; which frame a given ffmpeg release repeats is checked once per run), each step's pause is lengthened until its spoken line ends, and narration and subtitles are placed on the paced timeline. Event times count from when the page opened, the video from its first frame; when that frame came seconds late (a script that set up fixtures before opening a page), the recording's `stop` event, written when the video ends, lines the two up. With `--voice` the sound is built as one lossless track from a piece per segment, each exactly as long as its picture, and added once at the end, so it cannot drift against the video however many cases are joined; the voice command is run without a shell, with `{out}` the only placeholder. Every recording and card is encoded once to the same H.264 profile (25 fps, no audio) in a temporary folder, the real length of each is measured, the contents pages are drawn last with those times, and the pieces are then joined without re-encoding. The QA root is locked only while the finished video and its chapters file are copied in, so a round can keep running meanwhile. Demos for `--recordings demos` and `all` are the newest per case across every round, the same ones the `/qa` page's Demos view shows; a demo whose file is gone is left out. Which recordings are videos comes from the QA platform registry, so a future platform with video evidence is merged without changes here. `--json` prints `{ root, round, recordings, pauseSeconds, voice, voiceAvailable, language, subtitles, file, chaptersFile, subtitlesFile, seconds, chapters: [{ key, title, kind, verdict, start, end }], missing, exitCode }`, with `start` and `end` in seconds.

</details>

**Videos from the yard's QA stage.** A QA stage that tested something makes a video with a spoken voice and subtitles; the board's `qa_video` setting changes that or turns it `off`, and one ticket can have its own. A computer without ffmpeg makes none, and one without a voice makes it silent: the stage goes on, and the ticket says what is missing and how to install it. When a video is made, the round is recorded to be watched: each step gets a caption and a short pause, every case card says the case's name and what it should show (its `Expected:` line), and stretches where nothing moved are cut. Your QA guideline still decides when it says otherwise (`overlay: off`, `step_hold: 400`). The same for a round you run yourself: `QA_STEP_VIDEO=1 branchdiff qa run <ticket> --video`.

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

Add `--notify` to `qa run`, `qa replay`, `qa resolve`, `qa plan`, `qa demos` or `qa record` to get a desktop toast when there's something to know, so you can step away from a long round. Set `"qa": { "notify": true }` in `.branchdiff/settings.json` or `~/.branchdiff/settings.json` to have it on for every QA command. It's the same kind of toast as [`review run --notify`](#one-shot-pipe), and off by default.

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

## Showcase

`branchdiff showcase` turns the screenshots and clips of a change into one captioned MP4 for a demo, a client update or a PR. Drop the pictures in `./showcase/` (or `./screenshots/`) and run:

```
  screenshots, clips, a QA round ──► storyboard ──► narrated MP4 + PR note
```

```bash
branchdiff showcase
branchdiff showcase ./showcase --voice --cut full
branchdiff showcase --qa ABC-123 --cut demo
branchdiff showcase --ai --brief "for the client demo, plain words"
```

A plain render needs no AI and no account. It needs `ffmpeg` and a browser (`branchdiff doctor` checks both). The file name is the storyboard:

| File name | Meaning |
| --- | --- |
| `03-pay-with-card@mobile.png` | Order 3, caption "Pay with card", phone frame (`@desktop`: browser frame) |
| `checkout--03-…` | Words before a double dash are the chapter the shot belongs to |
| `!04-empty-cart.png` or `issue--04-…` | Shows a problem; only used with `--cut full` |
| `04-flow.txt` beside `04-flow.webm` | Caption first, then narration lines; `in=1` / `out=3` trim the clip; `case=A01` labels it with a QA case |
| `05-before--…` and `05-after--…` | One before/after comparison |
| `06-left--…` and `06-right--…` | Two windows at one moment; `role=Admin` in the `.txt` names a side |

### Choosing the words

The words on screen, and the ones read aloud, can come from four places. Start at the top and go down only when you need more control.

| You want | Do this | AI and tokens |
| --- | --- | --- |
| A quick video | Name the files: `03-pay-with-card.png` becomes the caption "Pay with card" | None |
| Your own sentences for a shot | Put a `.txt` beside it, such as `04-flow.txt`: caption on the first line, narration below | None |
| Full control of order, highlights and timing | `--write-storyboard`, edit `storyboard.json`, then `--storyboard showcase/storyboard.json` | None |
| Your AI tool to write it | `--ai --brief "for the client, plain words"`, then read the result before sharing | One video run |

Choose the length with `--cut demo` (what works, short) or `--cut full` (also the problems and what was not tested).

While it renders, each scene prints `[done/total]` with the percent, the elapsed time, about how long is left and the time of the check. The time left comes from the scenes already rendered, so it is unknown until the first one finishes.

### Choosing a voice

`--voice` reads the captions aloud with a speech program on your own computer. Without it the video is silent, with captions. Every voice comes out as loud as other videos on the web, so nobody reaches for the volume.

| You want | Do this |
| --- | --- |
| The most natural free voice (English) | `branchdiff voice setup kokoro`, about 500 MB once |
| Something lighter or an older computer | `branchdiff voice setup piper` |
| Nothing to install | Just add `--voice`: macOS and Windows speak with their built-in voice. Linux needs `espeak-ng` first: `sudo apt install espeak-ng` (Debian/Ubuntu), `sudo dnf install espeak-ng` (Fedora), `sudo pacman -S espeak-ng` (Arch). It is robotic; Kokoro or Piper sound better |
| To hear before choosing | `branchdiff voice list`, then `branchdiff voice try --voice-name bm_george` |
| Another narrator for one video | `--voice-name am_michael` (Kokoro also has `af_heart`, `af_bella`, `am_fenrir`, `bf_emma`, `bm_george`) |
| To keep that choice | `branchdiff voice use am_michael` (`--previous` goes back) |
| Another language (Bangla, Hindi, Arabic…) | `--language bn` (or `hi`, `ar`…) with a voice for that language: the steps are just below |
| Your own speech program or service | Set it in config, see [One shareable video](#one-shareable-video-qa-video) |

Before a public or sales video, check the voice's licence with `branchdiff voice list`.

**Narrating in another language** (Kokoro speaks English only, so use espeak-ng or a Piper model for the language):

1. Install a voice for it. The quickest is `espeak-ng`, which speaks over 100 languages: see the install line for your system in the table above, or [Outside tools branchdiff uses](#outside-tools-branchdiff-uses). For a more natural voice, put a Piper model for that language (an `.onnx` and its `.onnx.json`) in `~/.branchdiff/voice`; the steps are in [One shareable video](#one-shareable-video-qa-video).
2. Run `branchdiff showcase ./showcase --voice --language bn` (use your language code).
3. Check with `branchdiff voice list`. A line is spoken only when a voice for its language is set up; with none, that line stays silent and its caption stays on screen.
4. To use espeak-ng for one language and another voice for English in the same video, add `voiceCommands` to `~/.branchdiff/settings.json`: the example is in [One shareable video](#one-shareable-video-qa-video).

**Before and after.** `--before-after side` (default on desktop) shows the two shots next to each other, `sequence` one after the other (default with `--mobile`), `off` leaves the before shots out. branchdiff never switches your checkout to take them: capture the "before" shots yourself, or let the [`/branchdiff-showcase` skill](#claude-code-opencode-skills) walk you through it.

**Ticket note.** When the video shows test cases or problems, `<name>.note.md` is written beside it: the cases with their steps and start times, what is not shown and why, and the findings. Paste it on the PR; branchdiff never posts it. `--no-note` skips it.

**QA round in the video.** `--qa [target]` adds the passing cases, open findings, untested cases and the score from a [QA round](#qa-mode); it is on by default when the branch's ticket has one. `--no-qa` leaves it out. `branchdiff qa video <t> --style story` tells the same story from the QA side.

**Let your AI tool write it — `--ai`.** Your AI tool looks at copies of the pictures and a few frames of each clip and writes the narration, captions, focus boxes and clip trims. `--brief "<text>"` (or `--brief-file <path>`, or `showcase.brief` in the global `~/.branchdiff/settings.json`; a repo's `.branchdiff/settings.json` is ignored with a warning) says what the video is for. It counts as one video run on your account however many looks it takes, signed-out users get a trial run, and the pictures go to your AI tool, so check them for tokens, emails and customer data first. A tool that cannot read pictures renders from the file names and counts nothing.

**Shots the AI wants.** When it needs more pictures it lists them, with ready file names, in `showcase/WANTED.md`. The video renders anyway; `--wait-for-shots` stops before rendering (exit 0, status `waiting-for-shots` with `--json`), and `--interactive` waits at a terminal for you to add them.

**Where the video goes.** `--out <dir>`, else the QA root's `video/` when a QA round is in it or the branch names a ticket, else `showcase/out/`. See [what to commit](#what-to-commit-and-what-to-git-ignore).

**What your plan unlocks.** Free renders at 720p (`--quality fast`) with an end card. Paid plans add `--quality final` (1080p), `--mobile`, no end card, and your own name, logo and colours from `qa.video.brand` in your global config. A feature your plan lacks prints one line and the video renders with the Free settings (exit 0). See [Account and usage](#account-and-usage) for the plan list.

**Skill.** `/branchdiff-showcase` runs the whole flow from an agent chat: it asks what the video is for, where to save and whether to narrate, then renders. Then it looks at the finished video on one picture, checks the screens and the words, and fixes what is wrong; that uses no further AI run on your account.

<details>
<summary>Technical breakdown</summary>

The AI pass works on copies of the shots in a temp folder, never the repository. Its reply is validated against the storyboard's scene ids before anything is used, so a made-up scene is dropped. Scene results are cached; `branchdiff clear` empties the cache. One render runs at a time per output folder (a lock), and every clip and card is encoded to one profile so the final join is a stream copy. Exit codes: 0 rendered, 1 nothing rendered, 2 rendered but something was left out (also when the AI pass failed and the video came from the file names), 4 sign-in required, 5 limit reached (`--ai` only).

</details>

## Start your boards and teams when you sign in

After a restart no board and no AI team runs until something starts it. Put them on one list, and your computer starts them each time you sign in to it.

**On the page:** open **Settings** in the menu of any branchdiff page. **Starts when you sign in to this computer** is at the top: every board and AI team of this computer with a switch, what runs now, and why something will not start. From your phone you can read the list; it is changed only on the computer.

**In a terminal:**

```bash
branchdiff at-login on             # in a board's folder: this board starts from the next sign-in on
branchdiff at-login on acme        # an AI team, with all its boards
branchdiff at-login                # the list, and what is wrong with what will not start
branchdiff at-login off acme       # off the list; what runs now goes on
```

- **It is off until you turn it on**, on each computer, and nothing starts at the moment you do. To try it at once: `branchdiff at-login run`.
- **What you paused stays paused.** Everything else goes on where it was, so tickets that wait start and use your AI account. Not wanted? `branchdiff at-login on --paused` opens that board or team paused: nothing new starts until you press **Resume**.
- **A board of a team** starts with its team, never alone.
- **They start one after another,** in the order you added them. One that cannot start stops no other. Your branchdiff plan sets how many boards run at once; the list says what there is no room for.

```
 at-login on ──▶ the list ──▶ one entry your computer reads ──▶ you sign in ──▶ teams and boards run
```

| Your computer | What happens |
|---|---|
| macOS | macOS may tell you that a new background item was added. You see it under System Settings, General, Login Items. It may ask whether "node" may open your Documents folder: say yes when a board is in there |
| Linux with systemd | It counts from your next sign-in. Signing out ends the boards, as Linux ends everything you started; to keep them: `loginctl enable-linger` |
| Windows with WSL | Windows has to start WSL. The command prints one line to paste into a Windows terminal, once, and the one that takes it away. Boards you add later need no new line |
| Other systems | The command prints the line to add, once, to what runs when you sign in |

**You are told once how it went.** After you sign in, one notice says what is running and how many things need you, and names first what did not start. It has names of boards and teams only, because it can show on a locked screen. No notice came? `branchdiff at-login` shows when your computer last started them and why something did not start; `branchdiff doctor` names in one line which ones do not start, and a team says it under **Needs you**.

**It says "will not start"?** The list names the reason beside each row. Did an update move node or branchdiff? Then type `branchdiff at-login on <a name on the list that will start>` once; that sets it up again for all of them.

Signing in to your computer is not signing in to branchdiff: your [branchdiff account](#words-branchdiff-uses) is `branchdiff login`. Scheduled reviews (`branchdiff auto cron`) start by themselves already and are not on this list.

<details>
<summary>Technical breakdown</summary>

The list is `~/.branchdiff/state/at-login.json`. What your computer reads is one small file, there as long as something is on the list: `~/Library/LaunchAgents/com.branchdiff.at-login.plist` on macOS, `~/.config/systemd/user/branchdiff-at-login.service` and its link in `default.target.wants` on Linux. It runs `branchdiff at-login run --signed-in` with the full paths of node and branchdiff and the `PATH` your AI tools were found on, so turn it on from the terminal you normally work in. Everything starts through your own shell, so keys and addresses from its files are there too (sh, bash, zsh, ksh and dash; not fish). What it says goes to `~/.branchdiff/state/logs/at-login.log`, and how the last start went is in `~/.branchdiff/state/at-login-last.json`. With a data folder of your own (`BRANCHDIFF_DATA_DIR`) there is a second list and a second file.

</details>

## Use branchdiff from your phone

Every branchdiff page works at phone, tablet and desktop widths: the diff and review pages (the file list becomes a **Files** drawer, unified view is the default on a phone), QA and its player, Stats, the yard board, the guide, the changelog and the instance lists. On a touch screen every control is at least 44 px, anything that appears on hover is always visible, a long press shows a tip or the right-click menu, and the page never scrolls sideways except inside code and diffs. On a touch screen, tapping a line number picks the line and an action bar at the bottom offers **Comment**, **Extend** (then tap the last line of the range), **Clear** and **Undo**; a phone's diff toolbar keeps its view options in one overflow menu; the file list drawers close with `Esc`, ✕ or a swipe to the left, and the sidebar and tour panel resize with a finger. Split view scrolls sideways inside its own box. Videos in a diff play in place. A desktop with a mouse looks exactly as before, and so does the VS Code extension.

On a phone, upright or on its side, the controls make room for the content. What you open or close stays that way after a reload, in that browser.

| Page | Pinned at the top | One tap away |
|------|-------------------|--------------|
| Diff | One line: repository, line counts, branches | Tap the line for branches, swap, pull request and view controls. Each file's ⋯ has comment, full file and copy path |
| Stats | The time window and the section jumps | **Filters** |
| Yard board | **Board / Plan / Usage**, **More** and [whose turn it is](#whose-turn-is-it); **+** floats for a new ticket | **More** has the text filter and the board settings |
| Guide | The part tabs | The menu button has every section |
| Yard ticket | The next action and jumps to **Watch**, **Set up**, **Results** | ⋯ has every other action. The phone's Back button closes the ticket |

On a diff, **Files** at the bottom has previous and next file buttons beside it.

Remote access shares the whole computer, not only the yard: the board, every diff and review session, QA, Stats, the guide and the changelog each get their own tailnet port while sharing is on, and one sign-in on the phone covers all of them. You do not need the yard to use it. Run these once on the computer branchdiff runs on, from any folder (`branchdiff yard remote` is the same command):

```bash
branchdiff remote on        # check Tailscale and share every branchdiff page with your own devices
branchdiff remote link      # a one-time sign-in link and QR: open it on the phone, once
branchdiff remote status    # on or off, the address, whether a link is waiting
branchdiff remote new-link  # sign every device out and make a new link
branchdiff remote off       # stop sharing; every device is signed out
```

`remote on` checks that Tailscale is installed, signed in and allowed to share, and on Linux that your user may run it; each failure is one line that says the reason and the fix:

| Reason | What you see | Fix |
|--------|--------------|-----|
| Tailscale missing | Tailscale is not installed | Install it, sign in, run `remote on` again |
| Signed out | Tailscale is not connected | `tailscale up` (or open the app) and sign in |
| Serve disabled | Tailscale Serve is not enabled for your tailnet | Enable it at the link shown, run again |
| Not operator (Linux) | Tailscale lets only its operator share from this computer | Once: `sudo tailscale set --operator=$USER` |
| Port in use | Something else is already shared on that port | `tailscale serve status`, turn it off, run again |
| Other | Tailscale did not start sharing, with its first output line | Fix what it says, run again |

After a restart, Tailscale is often up later than your boards. Each page tries again for three minutes, so your phone finds it at the same address as before.

Only devices on your own tailnet can reach branchdiff, and each one signs in once with the link: after that the phone stays signed in for 30 days.

**What works from another device.** Everything you can see on the computer you can see from the phone: every page, every list, every video. You can also do nearly all of it: approve, push, change limits and settings. A few things stay on the computer, because they would cut you off or give whoever holds the phone its folders, programs or sign-ins. The page says so next to the button and offers the command to copy:

| From the phone | On the computer |
|----------------|-----------------|
| Look at every page | |
| Add, start, answer, approve, retry and stop work; run a review or a QA round | |
| Change every limit and timer, turn a project's push on or off | |
| Change repositories' branches and settings | Add a repository or folder, or move one |
| Add account profiles and choose the order | Set an account folder |
| See that a notify command is set | See, change or try the notify command |
| See remote access, turn it off | Turn it on, make a sign-in link |
| | Open a file in your editor, update branchdiff, close the session |
| | Make an auto review schedule, or change a setting that names a program or file |
| | Export or delete your work record |
| Work with your team, or pause it | Choose its folders, connect posting accounts, install a toolkit, let it start plans by itself, stop it |

**Finding a page's remote address.** While sharing is on, branchdiff shows each page's remote address next to its local one, so you never have to build it by hand:

- **Terminal:** every command that prints a local address (`branchdiff`, `code review`, `code resolve`, `review run`, `qa`, `stats`, `guide`, `changelog`, `list`, `status`, `auto`, `yard diff`) prints a second line under it: `↗ https://<computer>.<tailnet>.ts.net:<port>/…  from your other devices`. The port and path are the same; only the host changes.
- **Browser:** on the computer itself, each page's ⋯ menu has **Copy remote link**, which copies the address of the page you are on. A page opened on the phone already uses the remote address, so it has no such item.
- **AI tools:** the `--json` output of `code review`, `code resolve`, `list` and `status` has `remoteUrl` beside `url` (`null` while sharing is off). The review and resolve skills end with a `Remote:` line under the session link when there is one.

A remote address is shown only for a port that is actually shared. Ports 443 and 8443 are never shared, because Tailscale Serve uses them itself.

#### Alerts on your phone or laptop

The board can notify the device you are looking at it on, with nothing to install or set up on the computer. Open **Remote access** (the globe, or the board menu's **Alerts on this device**) and tap **Turn alerts on**; the browser asks once and a test notification shows right away (**Send a test** repeats it). A phone or laptop signed in over remote access is offered this once, in a small message with a **Turn on** button, and on a remote device the dialog shows it first. From then on that device shows a notification when a ticket needs you or is done, for the same events as `notify_on`, and tapping it opens the ticket. The tab title starts with the number of tickets that need you (`(2) Board · Yard …`), and a board added to the Home Screen shows it on its icon where the phone supports that.

| Device | What to do |
|--------|------------|
| Android, desktop Chrome, Edge, Firefox, Safari on a Mac | Tap **Turn alerts on** |
| iPhone or iPad (iOS 16.4 or later) | Tap **Share → Add to Home Screen**, open the board from that icon, then **Turn alerts on** |

**Install as an app:** on a remote device the Remote access dialog also has an **Install as an app** row, shown only in the way that browser supports. Chrome and Edge (Android and desktop) show an **Install app** button once the browser says the board can be installed; iPhone and iPad show the Share → Add to Home Screen steps; Firefox, a browser that offers no install and the installed app itself show nothing or "Installed on this device", never a button that does nothing. Installing is optional except on iPhone and iPad, where alerts need it.

Alerts come from the open page: while the board's tab or Home Screen app is open, even in the background, they arrive; once it is closed, or the phone has put it to sleep, nothing comes. To be told on a phone that is not looking at the board, use [your own notify command](#notifications-and-your-own-command) with a push app such as ntfy. The choice is kept per device and per address, like the browser's own permission; a page whose address is not secure (plain `http` to another computer) cannot offer alerts, so use the remote access address. Someone looking at the board gets no alert, only the count in the title.

<details><summary>Technical breakdown</summary>

The page compares each board poll with the one before and alerts on a ticket whose event changed (`gate`, `human`, `blocked`, `failed`, `held`, `waiting`, `done`) when `notify_on` lists it; the first poll after opening only remembers, so nothing old is replayed. While alerts are on the board keeps polling in a hidden tab (browsers slow that down to about once a minute after a few minutes). Notifications go through a small service worker (`/sw.js`), because Android's Chrome offers no other way; it keeps no copy of any page. The Home Screen manifest (`/manifest.json`) is fetched with the sign-in cookie, since remote access asks for it on every file. Nothing is stored on the computer and no push service is involved, which is why a closed page gets nothing.

</details>

**Sign-in timetable**

| What | How long | Where you see it |
|------|----------|------------------|
| Sign-in link and QR | 15 minutes, works once | `remote link` prints the time it stops working; the Remote dialog counts down and offers a new QR when it runs out |
| A device that signed in | 30 days, until `remote new-link` or `remote off` | — |
| After 30 failed sign-ins within 10 minutes | Sign-in locked for 10 minutes | `remote status` and the Remote dialog say so |

A link that ran out is harmless: run `remote link` again (or **Show sign-in QR**); devices already signed in stay signed in. `branchdiff remote status` shows until when a waiting link works, and `remote status --json` gives AI tools `linkExpiresAt` and `signIn` (these durations in minutes and days), never the link itself. The dialog is in the board's globe button or its 3-dot menu → **Remote access**. **The sign-in link is shown only in your own terminal or on the board's globe button or 3-dot menu → Remote access on the computer; never run `remote link` from an AI chat or paste the link into one.** See [Moving between pages](#moving-between-pages) to jump between boards, reviews and QA rounds. Every page a ticket links to then works from the phone (links point at the tailnet address, the same ports as on the computer): the yard board, diffs with comments, replies and PR comments, QA and its videos, Stats, the guide and the changelog.

From the phone you can also start the work: a diff's 3-dot menu has **Run review** and **Run resolve**, the QA page has **Run QA round**, and a ticket's **Reviews, QA and videos** section (shown once the ticket has run a stage or has a review, round or video) has a run button per repository. Each asks once ("This starts a branchdiff review pass with your tool. It counts like running the command yourself."), shows the output as it arrives, and ends with what the exit code means; **Stop** ends it, closing the panel does not. Account sign-in and plan limits apply exactly as if you had typed the command.

<details>
<summary>Technical breakdown</summary>

Every branchdiff server on the computer asks one gate before it routes anything. A request from the computer itself (loopback, no proxy headers) passes unchanged. A request that came through Tailscale Serve must carry the tailnet name as its Host and a device cookie: `deviceId.issuedAt.keyId.hmac`, signed with the key in `~/.branchdiff/account/remote.json` (mode 0600), `HttpOnly`, `Secure`, `SameSite=Lax`, 30 days; writes also check the Origin. Anything else is refused: another Host gets 403, a missing or stale cookie gets 401 (`sign in required`, which the page turns into one sentence and a Reload), and a request that carries `Tailscale-User-*`, `X-Forwarded-*` or `Forwarded` headers is never treated as local. The sign-in token is random, kept only as a hash, valid 15 minutes and for one use; repeated bad tokens or forged cookies lock sign-in for a while. `new-link` and `off` replace the key, which signs every device out. Nothing binds `0.0.0.0`: Tailscale Serve forwards each tailnet port to the server's loopback port, one share per server, withdrawn when the server stops, and `remote off` withdraws only the ports branchdiff itself shared; shares whose server is gone are dropped within about half a minute. `remote status --json` and `remote on --json` carry no link, token or key.

Review, resolve and QA passes started from a page run the CLI itself, detached, with the output in a log under `~/.branchdiff/state/page-passes/` (mode 0600) and its exit code in an `.exit` file beside it, so a server that restarted mid-pass still knows how it ended; the page follows it by offset, one pass per kind and target runs at a time, and Stop signals the recorded process group only while it is still the process that was started. Nothing in the server counts or gates a run: the command does, so a sign-in or limit refusal appears as its own exit code (4 or 5) and first line. What a request that came through the tailnet may change is one table, checked before the page's own code; a change that is not in the table is refused. The answer names the reason and, as `command`, what does it on the computer. A link to another port goes through `/remote/open` on the server the page is on: it shares that branchdiff server if needed, and only a branchdiff server that is running, then sends the browser there. The responsive layer is three variants in `app.css` (`phone` under 640 px, `tablet` 640 to 1023 px, `touch` for a coarse pointer), switched off inside the VS Code webview (`html[data-host=vscode]`); only the files drawer and the unified default need JavaScript (`useViewport`).

</details>

## Yard — a ticket board your AI tool works through

Hand over a task and get back a branch that was planned, built, reviewed and tested, with a video and a pull request. `branchdiff yard` opens a ticket board for this repository (or a folder holding several). You add tickets; your AI tool works through each one stage by stage in its own git checkout, and stops for you where you asked it to. Your own checkout is never touched. Linux and macOS (on Windows, use WSL).

```
  board ► project (optional) ► ticket
                                  │
  lanes:    spec ► plan ► build ► verify ► review ► QA ► showcase ► PR
               │      │                       │     │
               └──────┘                       └─────┘
          you approve or answer           fixes loop back

  each stage runs skills: built-in, yours, or plain instructions
```

Which stages a ticket goes through, and where it stops for you, are your choice.

```bash
branchdiff yard                                          # start the board and open it
branchdiff yard demo                                     # three demo tickets, no AI tool needed
branchdiff yard add --title "Export report to CSV" --desc "From the report page"
branchdiff yard status                                   # what needs you, with the command to run
```

**A ticket with all its stages ends in a pull request, opened without asking.** To be asked first: `branchdiff yard config --autonomy gated`.

`branchdiff yard` starts the board server in the background and returns, so you can close that terminal; the board's link is shown by `branchdiff yard status` and `branchdiff status` only while it runs. A stage already running is its own process and finishes by itself, but nothing new starts while the board server is down (`branchdiff yard down` stops it, and names the stages still running; wait for them before you rebuild or relink branchdiff). To reach the board and every other page from a phone, see [Use branchdiff from your phone](#use-branchdiff-from-your-phone); to run a board in each of several folders, see [Several boards on one computer](#several-boards-on-one-computer). How many tickets are worked on at once is set by [Parallel](#several-tickets-at-once). The tool is the one `branchdiff code review` would use, and the board names it before the first ticket (with none on this computer, it shows how to install one); pick another with `branchdiff yard --tool opencode` (or `--exec "<command>"`, `--model <name>`).

**The words on the board.**

| Word | What it is |
|---|---|
| **Board** | One ticket board: the folder you run `branchdiff yard` in. It has its own tickets, repositories and settings, kept in `.branchdiff/yard/`. A computer can run several boards. |
| **Repository** | A git repository the board's tickets change. A board has one or more; the first is the folder you started in. One ticket can change several of them. |
| **Project** | An optional group of tickets on one board with its own prefix (`SHOW-1`), repositories, branch pattern, stages, approvals and AI account. A board can hold many projects, and each project picks which of the board's repositories it uses. A board with no project just numbers its tickets. |
| **Ticket** | One piece of work. It runs stage by stage in its own git checkout. Open means not yet finished or skipped. |
| **Stage** | One part of a ticket (spec, plan, build, review, ...), run by your AI tool. |
| **Worker** | The AI tool while it does one stage of one ticket. **Parallel** is how many work at once. |
| **Account profile** | The AI account, tool and model a worker runs on (`yard worker set`, **Runs on** on the board). A ticket uses its own profile, else its project's, else the board's. Not a second kind of worker. |
| **Kind of work** | The set of stages a ticket starts with: `full`, `feature`, `bug`, `minor`, `task`, `hotfix`, or your own. The commands call it `--scale`. |
| **Approvals** | Where a ticket stops for you: `auto` never, `gated` after the spec, after the plan's final version and before the pull request, `step` after every stage. The commands and `board.json` call this `autonomy`. |
| **Waiting / Held** | A queued ticket that cannot start. **Waiting**: nothing to do here; it starts by itself when a limit is over, a worker is free or another ticket is done. **Held**: it needs you (a sign-in, a needed ticket that was skipped or removed). The card says why. |
| **Needs / Follows** | Links between tickets. `needs` waits for another ticket and merges its code in before every stage; `follows` only orders the start. |
| **Lane** | A board column: one per group of stages (Backlog, Spec, Plan, Build, Test, Review, QA, Done by default). See [Board lanes](#board-lanes). |
| **Wave** | In the Plan view, wave 1 waits for nothing and each later wave starts after the one before it. See [Plan view and waves](#plan-view-and-waves). |

**Where to open it.** `branchdiff yard`, the **Yard** row of [`branchdiff view`](#interactive-terminal-picker-branchdiff-view), the **Yard** row of the [VS Code extension](#vs-code-extension), or `/yard` on the repository's shared page server.

**Stages.** All 14 run: `spec`, `plan`, `grill`, `test-plan`, `build`, `verify`, `test-cases`, `audit`, `fix`, `review`, `qa`, `showcase`, `deploy`, `pr`. `--scale` picks a starting set, the [kind of work](#your-usual-kind-of-work) (`full`, every stage but `deploy`, on a new board; `feature`, `bug`, `minor`, `task`, `hotfix`), `--stages`, `--with` and `--skip` adjust it. `review` runs [`code review` and `code resolve`](#from-the-terminal-branchdiff-code-review-code-resolve) on the ticket's own diff; `qa` runs a [QA round](#qa-mode); `pr` pushes the branch and opens the pull request.

| Stage | What it does | What the board needs from it |
|---|---|---|
| `spec` | Works out what to build: answers its own clarifying questions from the ticket and the code, writes the spec, then reviews it hard | `spec.md` in the ticket folder (the spec, or an index of its files); no code |
| `plan` | Turns the spec into checked steps and build stories, then reviews the plan | `plan.md` (the plan, or an index of its files), ending with the build stories; no code |
| `grill` | A last critical check of the spec and plan before any code | `grill.md` (or an index), and the plan updated; no code |
| `test-plan` | Test cases from the plan, before the code exists | `test-plan.md` (or an index); no code |
| `build` | Builds in small steps and checks each one; one story per run when the plan has stories | commits on the ticket branch |
| `verify` | Type check, lint and tests; fixes what the change broke | what it ran, in the handoff |
| `test-cases` | Manual test cases a person or a QA agent walks | `ai/<id>/tests/<id>-manual-test-cases.md` in the repository the cases test: the file the `qa` stage reads |
| `audit` | Checks the diff against the requirement and the test cases | `audit.md` in the ticket folder (the result, or an index of its versions) and the number of gaps; read-only |
| `fix` | Fixes what the audit or QA found, most severe first | commits; says "nothing" when nothing is left |
| `review` | Runs [`code review` and `code resolve`](#from-the-terminal-branchdiff-code-review-code-resolve) | — |
| `qa` | Runs a [QA round](#qa-mode) | — |
| `deploy` | A release checklist: order, configuration, migrations, checks after release, rollback | `deploy.md`; read-only |
| `pr` | The pull request's title and description | `pr.md`, posted as the description as it is; branchdiff pushes the branch and opens the pull request |

The built-in stages are thorough: each run reads a few thousand tokens of instructions before it starts. A short `text: ...` skill on a stage replaces that with your own lighter instructions.

`audit` and `deploy` never change the branch: a commit made in either ends the stage Blocked and names the files.

#### Your usual kind of work

A new board starts each ticket on the whole flow, `full`: spec, plan and a last look at it, test plan, build, verify, test cases, audit and fixes, review, QA with a video, showcase, pull request. That is about 13 AI runs a ticket, up to 28 when work is sent back; the new-ticket form and `yard add` say the number. **Make another one yours in one click:**

- **Menu → Stages and skills → Kinds of work:** tick the stages of a kind, or **Add a kind** of your own, then **Make it my usual**. For one project, choose the project at the top first.
- **In the new-ticket form:** choose another kind and press **Make "…" my usual**.
- **In a terminal:** `branchdiff yard scale set my-flow plan,build,verify,review`, then `branchdiff yard scale usual my-flow` (`--project SHOP` for one project).

- **Different kinds on one board:** each ticket has its own. A chip on the card names it (`full`, `feature`, or **own stages** once you changed them), a filter shows one kind, and the ticket's window or `yard edit APP-3 --scale full` gives an open ticket another one; stages that ran stay.
- **A board you had before** keeps `feature` until you choose, so an update never makes it open pull requests. The board asks once.
- **Few AI runs left** in your free trial or your month: the form starts on the largest kind that still fits, and says so. The Free plan also has limits a day (5 reviews, 5 resolves, 3 QA rounds): about one whole ticket with two rounds of QA fixes a day. What does not fit goes on the next day.
- **No way to run QA here yet?** The form names what is missing and lets you leave QA out of that ticket.
- **With approvals off, `full` opens the pull request by itself.** Choose `gated` to be asked first.

**Open findings are never sent by themselves.** When the QA rounds are used up and something is still open, the ticket stops before its pull request, also with approvals off and when you did the stage before it yourself (`yard done`): approve it to send it anyway, or ask for one more round. That yes is yours: a worker and a connected AI app are refused. **A video never holds a ticket up:** when `showcase` cannot make one, the ticket goes on and says why. **Test cases follow the change:** when a fix changes what a person sees or does, only the cases it touches are updated.

**Fix loops.** An audit that finds nothing skips `fix`. When `fix` ends with something fixed and `audit` is earlier in the ticket's stages, the ticket goes back to `audit` for up to `loop_max` rounds (history says `fix → audit (round 1 of 2)`); a fix that says "nothing" moves on. When `qa` ends with findings still open (or `BUG-*.md` with Status Open) and `fix` is in the ticket's stages, it goes to `fix`, then to `review` when the ticket has one, and back to `qa`, so the last QA round always tests code that was reviewed, for up to `qa_rounds` rounds, then moves on and the card says `qa rounds used up; 2 findings open`. A QA round where every case was blocked ends Failed. `0` turns a loop off.

**Your own stages and skills.** A stage can be renamed, moved, hidden or removed, and you can add your own. Each stage runs one skill or several, in order: a skill name your AI tool has installed, a path to a `SKILL.md`, `text: instructions`, or `default:<stage>` (branchdiff's own procedure, which is never shown). A stage with no skills runs its built-in procedure. To add a stage:

```bash
branchdiff yard stages add security --label Security --about "OWASP pass" --after verify
branchdiff yard stages skill add security my-security-skill
branchdiff yard stages skill add security "text: check every query for injection" --optional
branchdiff yard add --title "Login form" --with security
```

| Do this | Command |
| --- | --- |
| See the stages and their skills | `yard stages` |
| Rename, describe, replace the skills | `yard stages edit <key> [--label ..] [--about ..] [--skill <ref>...]` |
| Reorder, hide, remove, start over | `yard stages move <key> --after <other>`, `yard stages hide <key>`, `yard stages remove <key>`, `yard stages reset` |
| Reorder or drop one skill | `yard stages skill move <key> <n> --to <m>`, `yard stages skill remove <key> <n>` |
| Change what a kind of work runs | `yard scale set <name> <stage,stage>` |
| Choose the kind new tickets get | `yard scale usual <name> [--project <KEY>]` |

On the board, the same is under the menu's **Stages and skills**.

A stage a ticket is in cannot be removed or hidden (the message names the tickets). A preset that names a removed stage drops it and says so. A stage you add has no push of its own: only `pr` and a project's Allow push publish.

**Basic or thoughtful built-in steps.** On the Free plan each built-in stage follows basic steps: one careful pass. Paid plans follow the thoughtful steps, where a critic reviews the spec and the plan before work starts and each stage checks its own work more closely. Both keep their documents in the same place under the same names: `requirements/spec-v1.md`, `plans/overview-v1.md` with one file per story, `tests/`. So after an upgrade the board reads on in the files you already have. **Stages and skills** says which set your board runs, and each run's log has a `procedures:` line (`basic`, `thoughtful` or `own`). Your own skills run on every plan. If you just upgraded and the board still says basic, run `branchdiff account` once so this computer saves the new plan.

**Your skills replace the procedure, never what the board needs.** When a stage lists your own skills, they replace its built-in procedure; the last column above still applies, because the board reads those files. `default:<stage>` brings a built-in procedure into any stage's list.

**branchdiff's own skills add to a stage.** `yard stages skill add review branchdiff:security-check` keeps the stage's built-in steps and adds the skill, basic or thoughtful as your plan gives. See [Skills branchdiff brings](#skills-branchdiff-brings).

**Pick from the skills you have installed.** In **Stages and skills**, open a stage and choose **Choose a skill** (or start typing): the list shows branchdiff's built-in procedures and [skills](#skills-branchdiff-brings), the skills in this repository and in your own folders for every AI tool branchdiff knows (Claude Code, Codex, Gemini CLI, Antigravity, opencode, GitHub Copilot, and the shared `.agents/skills`), each worker account's skills, and Claude Code plugin skills, each with its description and where it comes from. A skill your workers' AI tool won't load by name says so; picking it saves its path instead. A skill installed by another tool's installer (a skills pack, `npx skills add`, a plugin) shows up there with no extra step. The same list for an AI agent or a script: `branchdiff yard stages skill available --json` (each entry has the exact `yard stages skill add` command to run).

**Files the stages create.** Stages write into the ticket folder and, when a repository keeps an `ai/` folder, into `ai/<ticket id>/` inside it.

| Path | What it holds | Keep in git? |
|---|---|---|
| `.branchdiff/yard/` | The board: tickets, logs, the ticket folders | No (hidden from git automatically) |
| `.branchdiff/worktrees/` | The tickets' checkouts | No (hidden from git automatically) |
| `ai/<id>/requirements/`, `ai/<id>/plans/` | Spec, plan, review notes | Yes |
| `ai/<id>/tests/*.md`, `ai/<id>/tests/bugs/` | Test cases and bug reports | Yes |
| `ai/<id>/tests/*-screenshots/` | Screenshots | Your choice |
| `ai/<id>/tests/*-videos/`, `ai/<id>/tests/results/` | Screen recordings and run output | No |

Suggested `.gitignore` lines:

```gitignore
ai/*/tests/*-videos/
ai/*/tests/results/
```

<details><summary>Technical breakdown</summary>

Each built-in stage's prompt has three parts, in this order: what the board needs from the stage (the last column of the table above), a short note on running a written procedure with nobody at the keyboard (questions become a NEEDS-HUMAN stop, approvals are the board's, branches are the board's, missing tools are skipped and named), and then the procedure itself. Where the procedure and the board's needs disagree, the board's needs win, and the prompt says so.

The procedures are built into branchdiff and change only with a release. They are kept out of logs, handoffs and printed prompts (`yard run <id> <stage> --print-prompt` shows `[built-in <stage> procedure]` in their place), and only instruction sentences are masked, so a spec or plan that copies a template from a procedure is never altered. `branchdiff doctor` shows their version on the yard row (`built-in stage procedures <version>`). The installed-skill list is read when you open it, from the frontmatter of each `SKILL.md` only; it never sends a full path, only one relative to the repository or under `~`.

</details>

**The board.** One [lane](#board-lanes) per group of stages (on a phone, one at a time: swipe or use the tabs). Open a ticket to change its stages, move it, read what the workers wrote and watch their output. The ticket opens in a side panel (a full screen on a phone) whose sections fold (your choice is remembered), **Expand** beside ✕ shows the whole ticket in a large view with its sections side by side (**Smaller** puts it back; remembered), **Expand** beside any section's title (Live, Chat, Files, Brief, Build stories, Repositories, Waits on, Run settings, Recent activity, Stage history, Stage times, Accounts and spending and the rest; always shown on a touch screen, on hover or focus otherwise) opens just that section large under the ticket's name, status and stages (`Esc` closes it and leaves the ticket open), the sticky header keeps two rows apart: under a line of chips (status @ stage, the account it runs on, tokens, cost), the **actions** row starts with what the ticket waits for (**Approve** at an approval, **Give to worker** for a parked ticket) and shows a few more, and its **⋮** menu holds the rest (Remove last, in red), **Save as template...**, **Customize sections**, and **Open all** / **Close all** for the shown tab (on a phone the header keeps only the first action beside ⋮); under it, the **tabs** row: **Watch**, **Set up**, **Results** and **All** (every group, the start for a new reader; the tab you pick is remembered for every ticket; arrow keys move between tabs; opening a ticket's times from the Usage view shows Results for that time only). A tab shows a dot or count where to look: Watch while a worker runs (or how many chat messages), Set up when the ticket waits on another one, Results with its files and runs, plus a blue dot at an approval; the panel opens with where the ticket stands: its stages (hover one for what it does) and what needs you. When the worker asks a question, the answer box and **Send answer and continue** sit right under it (at an audit stop, **Answer and fix** sends your answer to the fix stage instead of running the audit again, the same as `branchdiff yard answer <id> "<answer>" --fix`); at an approval, a **Waiting for your approval** block holds **Approve** and a feedback box with **Request changes**; a finished ticket starts with a closed **Finished - not right yet? Give feedback** section; commits made outside the yard and a ticket held in chat each get a short note with one button (**Mark stage done**, or **Mark done** / **Hand back**). Below that come the shown tab's sections (All shows the three groups **Watch and talk**, **Set up**, **Results**), with counts in their titles; the section that matters now has a blue edge and a label and opens by itself (Live: *running*; Files: *check before approving*; Waits on: *holding this ticket*) unless you closed it, and a click anywhere on a section's heading row opens or closes it. **Files** starts with where things are on the board's computer: the ticket folder (its spec, plan and notes) and each repository's `ai/<id>` folder; **Repositories** adds each repository's folder and the ticket's checkout of it. The **Code** chip of **Files** lists what the ticket changed, per repository, with a **Commits** chip beside **Code** in the Files section and a switch between **Files** (filters, and one file's diff right there) and **Commits** (the saves the ticket made, newest first, across all its repositories; open a row to see the files that save changed, copy its full id, filter by repository). A long history scrolls inside its own box and lists the newest 200 per repository. No review is needed for either; `branchdiff yard files <id> --json` returns the same lists for an AI tool. Each has **Copy**, quoted so it pastes into that computer's terminal (`cd` works, spaces included); opened from another device, the page names the computer; a checkout not made yet says it is made when the first stage starts. `branchdiff yard status --json` gives the same as `paths` on each ticket. On a board whose stages change code, **Code** beside the kinds lists every file the ticket changed in each repository (added, changed, deleted or renamed, lines added and removed, and what is not committed yet); filter by repository, change, file type or path (the filters stay in the page address, so a link reopens the same view; on a phone they fold behind **Filters**), and click a file to see its diff right there, side by side on a wide screen, with **Open in diff page** and Copy for its path. `branchdiff yard files <id> [--only-code] [--json]` lists the same. **Files** scrolls inside its own box once the list is long. **Files** lists everything the workers wrote, in the ticket folder and in each checkout's `ai/<id>/` folder, sorted into kinds (Docs, Images, Video, Audio, Data); click one to open it large, move with **Prev**/**Next** or the arrow keys (a swipe on a phone), switch Markdown, CSV and JSON between **Preview** and **Source**, copy the text or the file's path, or open it in a tab, the **Done** column folds away with its count shown, long lists show the first 40 rows with **Show all**, and **✕**, `Esc` or a swipe to the right closes it. `?` in the header explains the board; the `?` key lists the shortcuts (`a` asks before it approves).

**Files a worker made.** **Files** has a filter for each kind. An HTML page (**Pages**) opens with its own styles and pictures, and **Source** shows its code. When it also needs scripts, or styles and fonts from the web, **Show full design** loads them. The page always stays closed off: it cannot read or change your board, though a page with its full design shown can load addresses from the web. A ticket that reads text from outside never gets that button. Under **Code**, tap a file and its changes open right below it; **View full file** shows the whole file large, with **Only changes**, side by side, and previous and next.

**Steer a ticket from its panel.** When a stage waits for your OK, the panel says which stage finished, that **Approve** accepts it and starts the next stage by name (or finishes the ticket), and that **Request changes** runs the same stage again with your words. The **Brief** section is an editor: **Save** is off while the ticket runs (a worker already read it) and for an empty or unchanged text, and **Expand** opens a large editor with **Source** and **Preview**; a draft you have not saved survives a board refresh. Beside **Change stages**, the **Instructions** box takes one `stage: what you want` per line and is saved together with the stage list (a stage missing from the box loses its instruction; an unknown stage name is reported before anything is saved). **Rerun stage...** picks a stage and runs it and every stage after it; a finished ticket reopens. **First**, **Earlier**, **Later** and **Last** move the ticket within its column and show `2 of 5 in Spec`. Each card with company in its column also has ↑ and ↓ buttons (shown on hover or keyboard focus with a mouse, always shown on a touch screen), and with a mouse a card can be dragged to a new place in its column. The tickets a column shows first start first. **Files** has kind chips with counts (Docs, Images, Video, Data), **Show hidden files** (files under `.git` and git-ignored files stay out of the list until you ask), **Copy folder path**, **Sync files** and, in the large viewer, **Raw** (the file exactly as served; video seeks in Safari). **Customize** (toolbar) chooses which sections show and in what order: **Show** checkboxes, **Move up** / **Move down**, **Reset to default**; a section that needs you (a question, an approval, a failure) shows anyway and says why, and a **Hidden: ... · Show** line lists the rest. The choice is kept per person on this machine and the wide two-column view is unchanged.

| Do this | Command |
| --- | --- |
| Edit the brief | `yard edit <id> --desc "..."` |
| Set or clear a stage's instruction | `yard edit <id> --stage-note build="..."` (empty value clears) |
| Run a stage again and the ones after it | `yard rerun <id> --stage <stage>` |
| Move a ticket within its column | `yard order <id> --move earlier\|later\|first\|last --ids <column ids in order>`, or `--position <n>` |
| Re-read the ticket's files | `yard sync <id>` |

**Everything is linked.** A ticket shows what branchdiff did for its branch: the review sessions (**Open review** opens that diff), the QA rounds (**Open QA page** or **Open round**) and the QA videos, which play in the ticket (**Open in QA** shows them on the QA page; **Open Stats** opens this repository's Stats). The other way round, the diff page, a QA round and a Stats session show a **Ticket `<id>` · `<status>`** chip that opens the card. Work you start yourself on a ticket's branch (`branchdiff code review`, `qa run`, `showcase`) appears on the ticket too, and those commands print one `Ticket <id> on the board:` line when their branch is a ticket's. Nothing is added to any of these pages in a repository with no board.

**Approvals.** By default tickets run without stopping. Choose `gated` (stop after the spec, after the plan and before the pull request; with `grill` on the ticket the plan's stop comes after it, so you approve the plan that is built) or `step` (after every stage) for the whole board, in its header or with `branchdiff yard config --autonomy gated`, or for one ticket.

| Do this | Command |
| --- | --- |
| Approve, or send back with what to change | `yard approve <id>`, `yard revise <id> "..." [--stage S]` (a finished ticket reopens) |
| Answer a worker's question | `yard answer <id> "..."` |
| Add a correction | `yard note <id> "..." [--stage <name>]` |
| Talk to a ticket's worker | `yard chat <id> "..."` (no text prints the thread, `--follow` keeps printing it); the **Chat** section of the ticket does the same (each message has a **Copy** button) |
| Make a running worker start fresh | `yard compact <id>`; the **Compact now** button in the ticket's **Chat** section, beside how full its context is (Claude Code) |
| Add a ticket without starting it | `yard add --backlog`; the backlog tick in the new ticket form |
| Pause a ticket, or go on with it | `yard pause <id>`, `yard resume <id>`; the pause sign on its card, or **Pause** and **Resume** at the top of the ticket |
| Stop a ticket's stage now | `yard stop <id>`; **Stop** at the top of the ticket |
| Pause the whole board, or go on | `yard pause`, `yard resume`; **Pause board** in the board's header, then **Resume board** |
| Pause it and end what runs too | `yard pause --now`; **Stop it now** on the paused board |
| Do a stage yourself | `yard claim <id>` (prints where to work), then `yard done <id> "..."` |
| Say that the whole ticket is done already | `yard finish <id> "what was done, and where it is"`; the **Already done** button |
| See what happened to a ticket, and why it is back | `yard history <id>`; the **What happened** section of the ticket |
| Take in new commits from the base branch | `yard refresh <id>` (also automatic before each stage; `yard edit <id> --freshen manual` turns that off) |
| Delete a ticket (its branches are always kept) | `yard remove <id>`; `--cleanup` also removes its checkout |
| Continue an existing branch | `yard add --title "..." --branches <branch> --after plan` |
| See what ran for a ticket | `yard runs <id>` (reviews, QA rounds and videos), `yard diff <id>` opens its diff |
| Follow from a chat or script | `yard status --json`, `yard watch --json --until needs-you` |
| See every finished ticket too | `yard status --all` (also with `--json`) |
| See what one worker is doing now | `yard live <id>` (`--json` has `live`) |

`yard status` lists every open ticket and the 10 newest finished ones, so it stays short however long a board lives. With `--json`, `finished.total` says how many finished ones there are, and `--all` lists them all (`all: true` in the MCP tool `yard_status`). A script that counts finished tickets needs one of the two.

Every button on the board is one of these commands (all prefixed `branchdiff`), so you can drive it from any AI chat: `branchdiff skill add` installs [`/branchdiff-yard`](#claude-code-opencode-skills) for that. With the skill installed, the assistant ends each reply about the board with a short block (board link, remote link when on, its AI team, a pause, tickets, what needs you, when it last checked), the same block `branchdiff yard status` prints under "For a chat reply" and `yard status --json` gives as `footer`. Does something else go on at the same time? Under **Also** stands one line for each other running board or AI team that works or needs you, with its link: at most three, the ones that need you first. It says only the name, how many things wait and the address, never what a ticket is about. With remote access on, a link is shown twice, for this computer and for your other devices, each on its own line.

**Watching a worker.** The **Live** section of a running ticket shows what its worker is doing now: the step, its subagents (running, done or failed, with their latest action), background tasks, its todo list and a timeline of who did what, with blocked tools and attempted pushes marked. It follows the newest line while you are at the bottom and keeps your place when you scroll up (**Latest** jumps back). After the run, anything that was still running shows as stopped. In a chat: `branchdiff yard live <id> --json` has the same.

**When the work is done already.** You merged it by hand, or it was done elsewhere: open the ticket and press **Already done**, or run `branchdiff yard finish APP-3 "Merged by hand in 4f2a1c9"`. It works in every state, also on a ticket that is blocked or was sent back. Its other stages do not run, nothing is sent, and tickets that waited for it go on. The next tasks of an AI team read your words, and its lead does not check that task again. On an instruction of a team it closes all its open tasks too. A skipped ticket can be marked as well, so that what waits for it goes on. For several at once: **Select**, tick them, **Already done**. Was it not right after all? **Request changes** opens it again.

**When a done ticket is back.** The card and the ticket's window say when it was sent back and why. **What happened** in the window, or `branchdiff yard history APP-3`, lists every stage that ended and every move: when, from which state to which, who did it and why.

**How far a ticket is.** A card and the ticket's window show a bar and where the ticket stands: "Stage 2 of 5 · 40%", the stages still to come, and, inside a build that works through plan stories, how many stories are done. It counts the stages of that ticket, so stages you added yourself count like the built-in ones. "About 12m of work left" is the usual time of the stages still to run, taken from finished runs of the same stage on this board; waits for you are not in it. A stage no finished run has timed yet shows "Time left unknown" and names the stage, never a guess. "Last activity" is when the worker last wrote to its log, and "checked" is when the board worked the numbers out, so a page left open shows its own age. "Trying to reconnect" appears when the last thing the AI tool said is that its connection broke and nothing came for half a minute; it goes away when the tool goes on, or press **Stop**. `yard status --json` and the chat client's status carry the same facts as `progress` on each ticket.

**A note on a finished stage** does not redo it: one short follow-up run applies just the note. A note on the pull request stage sends nothing by itself: it is applied the next time that stage runs. A corrected text goes back to the Outbox, and you approve the new words.

**Try it with no AI tool.** `branchdiff yard demo` (or **Try the demo** on an empty board) adds three demo tickets and starts the board: one goes through every stage by itself, where QA finds one thing that is fixed, reviewed and tested again; one stops for your approval after the spec, after the plan and before the pull request; one, of a shorter kind of work, asks you a question at the plan. They are played by branchdiff in a few seconds each: no AI tool, no git change, nothing counted on your account, no notification. **Remove demo** (or `yard demo --remove`) deletes them and nothing else.

**One worker per story.** The plan stage ends its plan with a list of stories. The build then runs one worker per story, in order, each told only its own story and what the earlier ones left in the handoff, and commits at the end of each. The card shows `build · story 2 of 5`. A question, a failure or a usage limit stops at that story and the next run carries on from it. The whole build counts as one run on your account. A plan kept as one file per story (`plans/story-1-<name>.md`, `story-2-…`, in the ticket folder or the repository's `ai/<id>/plans/`) with no list in `plan.md` works too: the story files are the list, the newest version of each, and the ticket says the stories were read from them. In the ticket's **Files**, the plan and its story files sit under **Plan**. A plan with no usable story list (none, out of order, more than 20) is built in one run, and the ticket says why. To run your own planning skill (or any skill) for a stage, add it in **Stages and skills**; a stage with none uses branchdiff's built-in procedure, and the editor says so. Your own skill gets the same headless rules a built-in one does: nobody waits for an approval inside it, plan mode is not entered, and it is told the ticket id.

**A full context starts a fresh run.** When a worker's context is 70% full (`context_compact_at`, or `yard config --compact-at <percent>`, `0` turns it off; it starts once the tool has reported the model's window in an earlier run on this machine) it writes a checkpoint (what is done, what is next, open todos, results of subagents and background tasks, files touched) and a fresh run carries on from it, at most three times per story. Nothing is stopped while a subagent or background task is still running, and the tool's own auto-compaction stays on. Only Claude Code reports how full its context is, so only its workers are restarted this way. The ticket's **Chat** shows how full it is while such a worker runs.

#### Plan size: how much a board can hold

Your plan sets how big a board can get. `branchdiff yard status`, the board's header and `branchdiff account` show what you use against it, for example `Boards 1 of 12 · Projects 1 of 3 · Repositories 2 of 5 · Open tickets 7 of 10`. Hover a count on the board for what it counts. Beside it stands what this month's AI runs became, for example `This month: 5 started, 3 finished`.

| Count | What it covers |
|---|---|
| Boards | Boards running on this computer at the same time |
| Projects | Projects on one board |
| Repositories | Repositories on one board |
| Open tickets | Tickets on one board that are not finished or skipped (the backlog counts) |

When a count is full, adding one more (a ticket, a project, a repository, or starting another board) is refused with a message that says which limit and how to make room, and links to the [plans and pricing](#plans-and-pricing). Nothing already on the board is ever removed, paused or hidden: tickets keep running and can be finished, edited or removed, and finishing a ticket makes room for another. Demo tickets never count. These limits come from your plan, so they are not in **Setup** or `yard config`.

For scripts and agents the refusal's first line is `BRANCHDIFF_YARD_CAP` and the exit code is 5, the same code as any plan limit; `yard status --json` and the board payload carry a `caps` list of `{ kind, label, used, max }` (`max: null` = no limit).

<details>
<summary>Technical breakdown</summary>

The limits are plan data (`features.yard`: `maxBoards`, `maxProjects`, `maxRepos`, `maxOpenTickets`, a whole number or `null` for none), read from the local account cache only, like the worker limit: signed out, no cache or an ended plan period means the Free numbers. The checks sit in the one yard action table and the project and repository editors, so the board, the command line, an AI chat's tools, the inbox folder and `yard import` all behave alike; an import that would pass a limit is refused as a whole. Boards are counted from the boards on this computer that are running (a stopped board takes no place). The limit is checked by the open-source program, so, like every other limit, a patched build can skip it.

</details>

### Skills branchdiff brings

A **skill** is a page that says how to do one kind of work well. branchdiff brings 74:

| | Skills (`branchdiff:<name>`) |
|---|---|
| **Code** | `security-check`, `database-change`, `api-change`, `performance`, `accessibility`, `refactor`, `upgrade`, `find-bug`, `write-tests`, `write-docs`, `explain-project`, `release-notes`, `posting-automation` |
| **With a connector you added to your AI tool** | `use-browser` (Chrome DevTools, Playwright), `use-design-file` (Figma), `use-issue-tracker` (GitHub, Jira, Linear, Notion), `use-library-docs` (Context7), `use-error-reports` (Sentry), `use-analytics` |
| **Customers and sales** | `customer-reply`, `complaint`, `faq`, `product-page`, `landing-page`, `offer`, `payment-reminder` |
| **Marketing** | `post-plan`, `video-script`, `make-video`, `event`, `press-release`, `competitor-watch` |
| **Social media** | `comment`, `comment-answers`, `profile`, `first-message`, `preview-picture`, `reuse`, `what-worked`, `natural-text` |
| **Languages** | `bangla` (words, spelling, digits, fonts and pictures), `translation` for any other |
| **Office** | `summary`, `meeting-notes`, `project-update`, `slides`, `numbers-review`, `spreadsheet`, `compare-options`, `web-research`, `survey`, `job-ad`, `handbook`, `read-contract`, `lesson` |
| **Places a text goes to** | `linkedin`, `x`, `threads`, `bluesky`, `facebook`, `instagram`, `tiktok`, `youtube`, `pinterest`, `reddit`, `hacker-news`, `whatsapp`, `telegram`, `email`, `newsletter`, `blog`, `google-business`, `google-ads`, `meta-ads` |

Three ways to use them:

- **In a stage of a board:** **Stages and skills**, open a stage, **Choose a skill**. It adds to what the stage does already.
- **In a team:** members that write texts find the right one [by themselves](#skills-your-members-have).
- **In your own AI tool:** ask it to run `branchdiff skill show linkedin` and follow it.

```bash
branchdiff yard stages skill add review branchdiff:security-check
branchdiff yard stages skill add verify branchdiff:use-browser --when "the ticket changes a page"
branchdiff yard stages add translate --about "German and French texts" --skill branchdiff:translation
```

**On every plan the same skills, with the same names.** Free has the basic pages. Paid plans have the thoughtful ones, which ask for more: several versions, a check of its own, the questions people will ask. After an upgrade you change nothing.

**Your own skills work on every plan,** and take the place of a stage's built-in steps. To begin from ours, save it as a file, change it and add the file: `branchdiff skill show security-check > skills/our-security.md`.

**A connector is yours to add** in your AI tool. A skill only says how to use it with care: read, never change, and go on without it when it is not there.

#### Yard settings

Every timer and loop limit of the board is a setting. Change them in **Setup → Timing and limits** (for the whole board or one project; waits and checks that are changed rarely are folded under **Timers**, and **Only what you changed** hides the rest) or with `branchdiff yard config --set KEY=VALUE`; `yard config` alone lists each with its value, default, range and where the value comes from, `--unset KEY` puts one back, and `--project <key>` sets or shows a project's own value (it wins over the yard's). Lists are comma separated (`--set limit_backoff_min=10,20,40`). A value outside its range is refused with the allowed range; a value written into `config.json` by hand that is not valid is ignored (the default counts) and the board and `yard status` say which. The assistants have the same through the `yard_settings` tool. A running stage keeps the limit it started with. **Search the whole Setup** finds a setting or a part of any group by its name or a word for it. Each group has an address of its own, like `/yard?setup=models`; a timer or limit can be changed right there. Older boards move to these names by themselves once no worker is running.

| Setting | Unit | Default | Range | Where | What it does |
| --- | --- | --- | --- | --- | --- |
| `limit_reset_margin_sec` | s | 120 | 0–3600 | yard | Delay after the reset time the tool printed |
| `limit_backoff_min` | min list | 15,30,60 | 1–1440 | yard | Retry steps when no reset time was printed (the last step repeats) |
| `limit_max_wait_hours` | h | 168 | 1–336 | yard | Farthest reset time honoured; a later one is cut to this wait |
| `account_recheck_min` | min list | 15,30,60 | 1–1440 | yard | Retry steps while signed out of branchdiff (ends early on a newer account cache) |
| `outage_retry_min` | min list | 1,5,15,30 | 1–1440 | yard | Retry steps while there is no network or the AI service does not answer (the last step repeats) |
| `outage_tries` | count | 6 | 1–100 | yard | Tries while there is no network or the AI service does not answer; after them the ticket asks you |
| `context_compact_at` | % | 70 | 0 or 30–95 | yard, project | Context fill at which a worker checkpoints and restarts (0 = off) |
| `context_max_restarts` | count | 3 | 0–10 | yard, project | Fresh runs per story after a full context |
| `stage_timeout_min` | min | 60 | 5–1440 | yard, project | One stage run's limit; a running stage keeps the limit it started with |
| `tick_sec` | s | 3 | 1–30 | yard | How often the scheduler looks for work |
| `board_refresh_sec` | s | 2 | 1–60 | yard | Browser board poll (an open ticket polls 1.5 times as slowly, rounded up) |
| `conflict_check_sec` | s | 30 | 10–600 | yard | Merge check between in-flight tickets |
| `outside_check_sec` | s | 30 | 10–600 | yard | Check for commits made by hand on waiting tickets |
| `loop_max` | count | 2 | 0–10 | yard, project | Fix, then audit rounds (0 = no loop) |
| `qa_rounds` | count | 2 | 0–10 | yard, project | QA, fix, then QA rounds |
| `qa_retry` | count | 1 | 0–5 | yard, project | Times a QA stage explores its blocked cases again when a generated script broke (0 = never) |
| `freshen` | enum | stage | stage \| manual | yard, project, ticket | Merge the base before every stage (stage) or only on refresh (manual) |
| `auto_retry` | count | 1 | 0–5 | yard, project | Automatic re-runs of a failed stage, whatever made it fail (a reply the AI service dropped mid-stream gets one extra re-run of its own; Claude Code that ended well but forgot its result line is first asked for it in the same session, which uses none) |
| `retry_delay_sec` | s | 0 | 0–3600 | yard, project | Wait before that re-run |
| `daily_cap_usd` | usd | 0 | 0 or 1–10000 | yard | New starts hold for the rest of the day once the day's workers cost this much (0 = no cap) |
| `load_per_core` | ratio | 1 | 0.25–8 | yard | New starts hold while the 1-minute load is above cores times this |
| `min_free_gb` | GB | an eighth of memory, up to 1 | 0.25–64 | yard | New starts hold below this free memory |
| `panic_free_gb` | GB | three quarters of `min_free_gb`'s default, up to 0.75 | 0.1–64 | yard | Below this free memory the newest worker is stopped |
| `min_free_disk_gb` | GB | 2 | 0.5–1024 | yard | A long job does not start, and stops with its last saved state kept, below this free disk space |
| `setup_timeout_min` | min | 30 | 1–240 | yard, project | One install command's limit |
| `push_timeout_min` | min | 5 | 1–60 | yard, project | Push and pull request creation limit (fetching keeps a fixed 5 minutes) |
| `chain_suggest_timeout_min` | min | 10 | 1–60 | yard | Limit of the agent that suggests how tickets build on each other |
| `max_parallel` | count | 1 or 2, by machine | 1–8 | yard, project | Workers at once (capped by your plan) |
| `backup_switch_back` | enum | boundary | boundary \| now | yard, project | When the main account is free again: at the next stage (boundary), or at once (now) |
| `qa_video` | enum | video-voice-subtitles | off \| video \| video-subtitles \| video-voice \| video-voice-subtitles | yard, project, ticket | After a QA stage's round: no video, a video, with subtitles, with a spoken voice, or both |
| `showcase_video` | enum | video-voice-subtitles | video \| video-subtitles \| video-voice \| video-voice-subtitles \| ai \| ai-subtitles \| ai-voice \| ai-voice-subtitles | yard, project | What a showcase stage makes: a plain video, or one your AI tool writes the words for (ai, one run); with subtitles, a spoken voice, or both |
| `keep_record` | enum | on | on \| off | yard | Keep what each stage of this board was asked, made and how it turned out, on this computer (off: new stages are not kept; nothing kept before is deleted) |
| `keep_sessions` | enum | off | off \| on | yard | Also keep the whole session of a finished stage, commands and file names included, masked (off, or on; for now with Claude Code) |
| `sizes` | enum | off | off \| on | yard | Give each task a size, small, medium or large, and see how long such tasks took you (a team has its own switch) |

Lean workers, live chat and approvals are not timers and keep their own flags (`yard config --autonomy`, `--lean`, `--live-chat`). The two cost caps are set the same way as a setting but are not in the table: `yard config --set max_ticket_usd=20` (default 100: a ticket that has cost this much stops for your OK, and **Retry** allows one more cap's worth) and `max_stage_usd=3` (one stage run's cap where your AI tool can enforce it; `0` or `--unset` removes it). Both are the whole board's, and a cost only counts when your AI tool reports one. A board that follows a [shared setup](#shared-setup-one-file-your-team-keeps-in-git) takes the shared caps as the most it may set: a lower cap is fine, a higher one (or removing the cap) is refused. A third cap is the day's: `daily_cap_usd` (in the table, `0` = off) holds every new start once the stages that finished since midnight cost that much (clearing or removing a ticket gives nothing back), the header says `today's cap is reached: $12.40 of $10.00`, and starts resume after midnight (stages already running finish). `yard config` prints them. `yard config --set` also takes `notify_on`, `notify_cmd`, `default_backups` and, with `--project`, `backups`.

**Not a setting:** these are fixed on purpose.

- When a file lock counts as abandoned: A wrong value lets two writers change the board at once
- How much of a log is read (the live view, the last 4000 characters searched for a usage limit): Bounds memory; the limit message is at the end
- How long a stopped worker gets before it is force-killed: A safety step, not a preference
- Time limits of the tool probe after a limit and of fetching: Network guards; a push and a pull request have `push_timeout_min`
- Cache lifetimes and how long on-screen messages stay: No effect on what a ticket does
- Remote sign-in lockout: A security rule
- Demo ticket pacing: Only for show
- How old a dropped inbox file must be (2 s): So a half-written file is not read

**Talk to a worker.** `branchdiff yard chat <id> "..."` (or the ticket's **Chat** section) sends it a message. If no worker can read it right now, or its tool cannot take input while it runs, the message becomes a note the next run is briefed with, and the thread shows whether it was applied. The thread also shows what the worker says while it works, from the first stage on, so you can follow a running stage there and step in (Claude Code, Codex and OpenCode as they go; Antigravity its closing answer). To guide a worker while its stage runs, turn on `branchdiff yard config --live-chat`: a message then reaches a running Claude Code worker at its next step and it carries on with the stage. Other tools have no way to take a message mid-run, so theirs always wait for the next run. **Compact now** (`yard compact <id>`) restarts a running worker in a fresh context. A worker that takes live input (Claude Code) writes its checkpoint first, the same hand-over that starts by itself when the context fills; it waits while a subagent or background task is running. A worker on any other tool (Codex, Gemini, OpenCode, Antigravity: their headless modes only print events and take no message while running) has its run stopped and a fresh one continues from the handoff and the files on disk, so anything it had not saved to a file is lost. A review, QA or showcase stage runs a fixed command rather than a worker, so it has no **Compact now**. Either way it uses one of the stage's context restarts and is offered while a worker is running. The chat thread stays as it is, and the fresh run is briefed with the checkpoint plus the last ten messages you sent it live. A live message may name a skill (for example `/verify`); the worker runs it with its Skill tool, your own and global skills included. Tools without live input read a message as a note for their next run, and use a skill only as far as that tool itself finds it. **Open in terminal**: `yard claim <id>` and the ticket print the command that opens the worker's own saved session (`cd <checkout> && claude --resume <id>`) for tools that can resume one.

**A review with something left open is not done.** If a must-fix comment is still open after the review stage's fixes, or the review could not read everything, the ticket waits under **Needs you**. Resolve or dismiss the comments on the diff page, or answer with what to do.

**New commits after the checks.** If a stage after verify merges new commits from your base branch, the ticket goes back to verify once, then carries on. It costs one AI run, only when the branch moved.

**A review that changed code is checked again.** The fixes of a review are tested only in part, so when the review stage changed something the ticket goes back to verify once, then carries on. It costs one AI run, and none when the review changed nothing. A ticket without a verify stage before its review has no checks to run again.

**The same checks do not run twice.** When verify passed, its result belongs to that commit: later stages, the review and QA are told of it, and so are other tickets of the board that stand on the same commit of the same repository. It counts only with nothing uncommitted, and only for the same stage, skills and standing instructions. After any change, a failed check or a check you gave a wish of your own, everything runs. Run verify again yourself and it always runs. The stage log says when a result was reused.

**Which accounts are the same.** Two account folders with one Claude login share one limit, so one cannot back up the other. A folder whose settings send requests to another service has a limit of its own. "Your own setup" is the account the board was started with, whichever terminal you type in. A backup you add takes over waiting tickets at once.

**Waiting, not failing.** When your AI tool hits its usage limit, you reach a branchdiff run limit, or you are signed out, the ticket waits and is tried again by itself (at the reset time the tool reports, else after 15, 30, then every 60 minutes; a wait on your own account also ends early when branchdiff next reads your account and a run is possible: signing in, a new day, a plan change). With no network, or when the AI service itself is down or overloaded, it is tried again after 1, 5, 15, then every 30 minutes, and after 6 tries the ticket asks you. When only the AI service is down, a ticket with a backup account goes on there at once. None of this counts as a failed stage. **Retry** tries at once, also an account at its usage limit, and keeps the finished work. The card shows the next try.

**When the board's server does not answer,** for example after the computer slept or the server was stopped, the page keeps what it last showed and says so. Buttons that change something are off, in open windows too, and what you typed stays. All of it comes back by itself when the server answers; if it does not, run `branchdiff yard` again.

**Money and machine.** A ticket stops when your AI tool has reported $100 spent on it (`retry` allows $100 more; change it with `branchdiff yard config --set max_ticket_usd=20`); a tool that reports no cost is not capped. Nothing new starts while the machine is busy or short of memory, and the card says why.

**Workers cannot push.** Every git a worker runs is blocked from pushing. Only the `pr` stage and a project's [Allow push](#projects-and-account-profiles) publish, and branchdiff does that push itself. Needs git 2.31 or newer (`branchdiff doctor` checks).

**What it counts.** Each stage an AI runs is one run on your [account](#account-and-usage); `review` counts as one review and one resolve, `qa` as a QA run. Adding, approving and everything else you do yourself counts nothing. The board is on every plan, free included; your plan's run limits are what apply (see [Plans and pricing](#plans-and-pricing)).

<details>
<summary>Technical breakdown</summary>

Everything is in `.branchdiff/yard/` beside the code, kept out of git: `board.json`, `config.json`, `events.jsonl`, one folder per ticket (handoff, spec, plan, notes), stage logs, and the worktrees under `worktrees/<id>/` (or in each repository's `.branchdiff/worktrees/<id>`, see [Repositories and checkout folder](#repositories-and-checkout-folder)). Logs and the workers' documents are masked for secrets, including values from the project's `.env` files. After a usage limit, a built-in tool is asked for one word first, which counts nothing, and the stage resumes only when it answers. A script can follow the board over HTTP too: `/api/yard/events?since=<seq>` on the board's address. The runs of a ticket are read when asked for, never stored: review sessions come from the checkout's `reviews.db` (read-only, every session whose second side is the ticket branch), QA rounds and `qa/video` files from `ai/<id>/qa` in the ticket's checkout and in yours. A ticket's QA page is the checkout's own page server, started the way `branchdiff qa <id>` starts it; `--json` of `runs` carries `qaCommands` when a checkout has rounds. The links chips ask `/api/yard/links` on whichever server shows the page, which reads the board's files and starts no worker. The server keeps the same port from one start to the next when it is free. The **Live** section reads at most the last 1.5 MB of the stage log (older steps are left out), masks secrets, and understands Claude Code's event stream in full; for another tool the timeline is its plain output lines. Each event line in a stage log carries the time it was written. A tool's sign-in or rate-limit error counts only when it is the end of the worker's output, so a word in a file it read does not park a ticket.

A document stage keeps the file layout of the procedure it runs (your own skills may write versioned files, or one file per story): the file the board names (`spec.md`, `plan.md`, `grill.md`, `test-plan.md`) is then a short index that links them and names the current version (a `spec-v2.md` after a revision, say). The `qa` stage counts a repository as having cases only when the cases file `qa run` reads exists, so test notes or planned test cases beside it never stop `qa plan` from writing cases. The story list is the `## Stories` section of `plan.md` (`### Story <n>: <title>` with `Files:`, `Done when:` and an optional `Story file:` line naming the story's own plan file, which that story's worker reads first), frozen in the ticket's `stories.json` when the build starts and read again only when the plan changed. How full a context is comes from the tool's own events (Claude Code's per-turn usage and the window its result events report, remembered per model on this machine; 200,000 tokens until one is seen); a tool with no reading is never restarted. A restart waits until no subagent or background task is running, then asks a live worker for its checkpoint or stops the run, and continues from the handoff's checkpoint section. Live input keeps the worker's stdin open and sends one stream-json message per chat message; every message owes one result, and the input closes when none is owed. Unread messages become notes. Demo tickets have no repository, are flagged `demo` in `board.json`, are started beside the one real worker, and never reach the account gate.

The rest of the board's setup is in `config.json`: `stages`, `skills`, `lanes` and `pipelines` (the commands above write them) and `repos.<name>.setupCmd`, which is edited there by hand (run once in each new checkout, one install at a time). `context.md` in the same folder holds standing instructions given to every worker. The worker command is kept in `local.json`, never in a repository file.

A branch is kept up to date by merging its base, never by rebasing; a conflict is undone and the ticket is marked blocked with the files named (a ticket waiting for approval stays there and shows the conflict). The review stage compares against a private ref, `refs/branchdiff-yard/base/<id>`, so no extra branch appears in your lists.

Workers are started with the same unattended-permission flag `code review` uses for your tool, in the ticket's checkout. That flag is a convenience, not a sandbox: run the board only on repositories you trust.

</details>

### Repositories and checkout folder

A board remembers each repository by its remotes and first commit, not only by its path, so you can move or reclone it. On the board: the menu's **Setup**. From the terminal:

```bash
branchdiff yard repo                                     # what the board has
branchdiff yard repo add api --path ~/code/api           # a repository from anywhere
branchdiff yard repo set api --path ../api --base develop
branchdiff yard repo worktrees repo                      # new tickets' checkouts inside each repository (the default)
branchdiff yard repo worktrees board                     # ...or all in the board folder, or: repo worktrees ../checkouts
branchdiff yard repo set web --copy .env --link node_modules   # what each new checkout gets from the repository
```

**What each copy shares.** A ticket's separate copy has what git tracks, not what it ignores: no `.env`, no installed `node_modules`. In **Setup → Repositories** each repository lists what it shares with each new copy: files are copied, folders are linked so they are not installed again. It shows what it found in the repository that git ignores (`.env`, `node_modules`, `.venv` and the like) with **Add** beside each; nothing is shared until you click. The same from the terminal: `branchdiff yard repo set web --link node_modules --copy .env`; `yard init --add-repo` and `yard repo add` print that line for what they find. A stage that fails on a missing module in a separate copy says so with the same command. On Windows a linked folder is a directory junction, so it needs no administrator rights.

**Where checkouts go.** A new board puts each ticket's checkout (its own copy of the code) inside the repository, in `.branchdiff/worktrees/<ticket>`, hidden from git, so your editor finds it beside the code. `board` keeps every checkout in the board's folder instead; a folder name puts them all there. Tickets already started keep theirs. A repository that keeps files of its own in `.branchdiff/worktrees`, or whose `.branchdiff/worktrees/<ticket>` already holds another checkout (another board's ticket with the same id), gets the board folder for that ticket, and the ticket says why. If a repository's test, lint or type-check tools scan every folder, tell them to skip `.branchdiff/worktrees`; `branchdiff doctor` reminds you. A board whose `config.json` has no `worktree_layout` keeps its checkouts in the board's folder.

A ticket that changes several repositories gets a checkout inside each one, and its worker starts in a folder with one shortcut (link) per repository, so it sees all of them. That needs an AI tool checked to work through such links; today that is Claude Code. If the ticket's worker or any of its backups uses another tool, or the disk does not allow links, its checkouts stay together in the board folder and the ticket says why. A ticket working through links cannot be moved to a worker whose tool is not checked.

<details>
<summary>Technical breakdown</summary>

Tools that scan the whole repository skip the checkouts with one line each: ESLint `ignores: ['.branchdiff/worktrees/**']` (flat config) or `.branchdiff/worktrees/` in `.eslintignore`; TypeScript `"exclude": [".branchdiff/worktrees"]` in `tsconfig.json`; Vitest `exclude: [...configDefaults.exclude, '.branchdiff/worktrees/**']`; Jest `testPathIgnorePatterns: ['/.branchdiff/worktrees/']`. Git itself never shows them: `.branchdiff/` has its own `.gitignore`, which lets git see only `settings.json`.

A ticket of several repositories starts its worker in `.branchdiff/yard/work/<ticket>/`, which holds one link per repository to that repository's checkout; git, reviews, merges and pushes always run in the real checkout. The choice is made once, at the ticket's first checkout, over every account it can run on (its worker and its backups). A link is tried before any checkout is made, so a disk that refuses links leaves nothing half-made. Each checkout records which board made it inside its own git folder, so commands run from a checkout reach that board.

</details>

One repository can be on a board of its own and on a project board that lists it beside others. Each board keeps its own tickets; a command run inside a ticket's checkout reaches the board that made that checkout, and a command run in the repository itself reaches the repository's own board (open the project board from its folder).

**`--copy`** copies ignored files, such as `.env`, into each new ticket checkout, so a worker can run the app. **`--link`** links a folder, such as `node_modules`, instead of installing it again for every ticket. Both take comma-separated paths inside the repository; an empty value clears the list. A path that is missing, already in the checkout or outside the repository is skipped. A ticket already in progress gets newly listed paths at its next stage; nothing in its checkout is replaced or removed.

<details>
<summary>Technical breakdown</summary>

Both lists are plain paths, never a shell command, so the board and the MCP tool can set them safely (up to 20 paths each, no `..`, nothing absolute, nothing inside `.git`). A file that is a link pointing outside the repository is not copied. The copy and the links are made before the install command, so a linked `node_modules` makes the install a no-op. A linked folder is added to the repository's `info/exclude`, because a `node_modules/` line in `.gitignore` matches a folder and not a link to one. The install command itself (`setupCmd`) can only be written into the board's `config.json` by hand: it is unattended shell, so no command, board button or agent tool sets it. Linked folders are shared: an install run inside a ticket changes them for every ticket.

</details>

Pointing a name at a different repository is refused unless you add `--force`. A started ticket keeps its branch and its checkout.

#### Working in your repo folder

By default every ticket works in a separate copy of the repository (a checkout of its own), so you and the workers never get in each other's way. A ticket can instead work in the repository's own folder, with no separate copy: tick **Work in my repo folder** when you add it or in its **Run settings**, or `branchdiff yard add --title "..." --in-repo-folder` / `branchdiff yard edit <id> --in-repo-folder` (`--worktree` goes back). The board shows what that means before you save:

- While a stage runs, the worker switches your folder to the ticket's branch; don't edit there then. When the stage ends, your branch comes back.
- It starts only on a clean folder. With uncommitted files there, the ticket waits and says how many, with `git -C <folder> status` to see them. branchdiff never stashes, resets or throws away anything of yours.
- If the stage leaves files it did not commit, your folder stays on the ticket's branch and the ticket stops for you with the exact commands: see them, commit or stash them yourself, then switch back.
- One ticket per repository works in its folder at a time. Another one marked the same way runs in a separate copy, and its card says `runs in a worktree: <id> uses the <repo> folder`. A ticket that already started in a separate copy stays there.
- The card shows **in repo folder**; `status --json` gives `checkout` per ticket and `repoFolders` (which ticket holds which folder). **Setup → Repositories** names the holder, with **Release** once it is not running (`branchdiff yard release <id>`), and `branchdiff doctor` reports a folder still held by a ticket that no longer runs.

### Ticket templates

A template is a saved shape a new ticket starts from, like a card template on a kanban board: its project, repositories, kind of work, stages to add or skip, an outline for the description, files it touches, approvals and priority.

```bash
branchdiff yard template save cross-stack --project SHOP --repos admin,web --scale feature --desc "Services touched:"
branchdiff yard template save bugfix --from SHOP-12         # from a ticket's own fields
branchdiff yard add --template cross-stack --title "Notice banner"
branchdiff yard template list                             # also: template show <name>, template remove <name>
```

Anything you give with `add` wins over the template. A template holds only ticket fields, never a branch name, a folder, a command or a ticket id. One that names a project or repository this board does not have is listed as needing it, and `add --template` prints the one command that adds it. Saving over a name needs `--force`; a repository or project a template names cannot be removed until the template changes. On the board: **New ticket** starts with **Start from** (Blank or a template), and a ticket's menu has **Save as template**. Agents use the `yard_templates` tool and `yard_action add {template}`.

### Projects and account profiles

A board can hold many projects and many repositories: each project picks which repositories it uses, and a ticket can change several of them (`yard add --project KEY --repos a,b`).

```bash
branchdiff yard project set SHOP --repos admin,web,api --default-repos admin,web   # a new SHOP ticket gets admin and web
branchdiff yard repo set web --branch-template "{id}/{base}/web/v1/{slug}"   # web's own branch names
```

A ticket can gain or lose a repository later, while it is not running: `branchdiff yard edit SHOP-3 --attach api` (or `--attach api=<existing branch>`) and `--detach api`. An attached repository gets its branch like a new ticket's and its checkout at the next stage. Detach only takes off a repository with no commit of its own and no uncommitted file, never forced; the checkout goes and the branch stays. A ticket whose checkout is inside its repository can only gain one when its worker's tool works through a folder of links; otherwise attach says so and suggests a ticket of its own that waits for this one (`--needs`). A worker that finds it needs another repository asks you, with the `--attach` command. On the board: the ticket window's **Repositories** section; a card with several shows "N repos".

The QA stage runs on the same AI tool as the ticket's other stages; a tool you set for QA in its config (`qa.run.tool`) wins when the worker has none of its own. When your app is not running, the ticket stops for you before a round is spent: the card says which address did not answer; start the app, then **Retry** (`branchdiff yard retry <id>`). Each QA round ends in a video with a voice and subtitles. Change or turn it off with **QA video** in **Setup → Timing and limits** (`branchdiff yard config --set qa_video=off`), or for one ticket with `branchdiff yard edit <id> --qa-video video-subtitles`; the video shows under the ticket's reviews, QA and videos, and in `branchdiff yard runs <id>`. Cases the round has not tried yet count as "not yet run", never as blocked.

**When QA cannot test a case, the board says why and acts on the cause.** A case that ended blocked tested nothing, so the stage reads the reason. An AI account that ran out moves the ticket to its next account, or waits for the reset; an AI service that is down makes it wait. A generated script that broke is explored again, up to **QA blocked-case retries** times. A cause in your app's own setup (not running, no test data, no test account, a failed `setup:` line, a popup, a service with no test key) stops the ticket for you: the card's questions name each cause, the one next step, and the exact line or command where the AI tool found it. Fix it, then **Retry**. The round stops as soon as the first cases show such a cause, so a broken setup costs a few cents, not a whole round ([When cases could not run](#when-cases-could-not-run)).

On a ticket of several repositories, the QA stage runs one round in each repository that has test cases (`ai/<ticket>/tests/`) and reports each one; the worst decides. A round already finished is not run again when the stage resumes after an account wait. The `pr` stage opens one pull request per repository, and each description ends with **Related pull requests** naming the others (GitHub, through `gh`); if that edit fails, the stage still finishes and says so.

| To set | Use | It decides |
|---|---|---|
| Project | `yard project set <KEY>` | ticket prefix, which repositories, usual repositories, branch pattern, base, worker, approvals |
| Kind of work (scale) | `yard scale` | which stages a ticket runs |
| Template | `yard template save <name>` | a starting point for one kind of ticket: project, repositories, kind of work, stages to add or skip, description outline, files, approvals |

A new ticket's repositories come from `--repos`, else the project's usual ones (`--default-repos`, which must be among its repositories), else all of the project's. Its branch in each repository follows `--branches`, else that repository's own pattern, else the project's, else the board's; a pattern git would not accept as a branch name is refused, showing what it would give. Only tickets added afterwards follow a change. On the board: the Projects dialog's **Usually used** boxes, the **Branch name pattern** field on a repository in **Setup**, and **New ticket** ticks a project's usual repositories when you pick it.

A **project** groups tickets: its own ticket prefix, repositories, base branch, branch pattern (`{id}/{base}/v1/{slug}` by default: `{base}` is the base branch's first segment, so `dev/after-tag-3/v2` gives `dev`; `{base_full}` is the whole branch; `{repo}` is the repository), colour, standing instructions, approvals and, if you want, its own stages (`yard stages ... --project KEY`). The board shows its chip and filters by it.

`{id}` is the ticket's [tracker number](#can-i-use-my-jira-number) when it has one, else its ticket number.

`{slug}` is the title in short, in its own letters: "ফি রপ্তানি যোগ করুন" gives `ফি-রপ্তানি-যোগ-করুন`. It has at most 40 characters and ends at a whole word. You change the title before any work has begun? The branch gets the new name too, and the answer says it. A name you gave yourself, or a branch that is there, stays.

On the board, **Projects…** beside the chips adds, changes and removes projects: name, prefix, repositories, base, branch pattern, colour, instructions file, approvals, **Runs on** and **Backups**, **At once** (how many of its tickets may run together; empty = no cap) and **Allow push**. A project with tickets cannot be removed (the message names them). From the terminal: `branchdiff yard project`.

**Allow push** (off by default; `--allow-push` / `--no-allow-push`) pushes a ticket's branch to `origin` after each stage that finishes, in each of its repositories, never with force. branchdiff does the push, not the AI tool: workers still cannot push. A push that fails is a note on the card and the ticket carries on. A note that asks a worker to push gets the board's reply under it, naming this setting or the `pr` stage; nothing is changed for you.

An **account profile** is the account, AI tool and model a [worker](#yard-a-ticket-board-your-ai-tool-works-through) runs on (`yard worker set <name>`); it is not a second kind of worker. A ticket uses its own profile, else its project's, else the board's default; switching a running or waiting ticket starts its stage again on the new one.

```bash
branchdiff yard worker set work --tool claude --account ~/.claude-work
branchdiff yard worker set codex2 --tool codex --account ~/.codex-ac2
branchdiff yard project set SHOW --repos web --color "#2a9d8f" --worker work
branchdiff yard project set SHOW --allow-push                  # branchdiff pushes after each finished stage
branchdiff yard add --title "Landing page" --project SHOW      # becomes SHOW-1
branchdiff yard edit SHOW-1 --worker default
```

### Board lanes

The board has one lane per stage group, like the stages you set up: Backlog, Spec, Plan, Build, Test, Review, QA, Done by default (grill and test-plan sit in Plan; verify in Build; test-cases, audit and fix in Test; qa, showcase and deploy in QA; `pr` counts as Done). A Skipped lane shows only while a skipped ticket exists. A ticket sits in the lane of its current stage and the card adds `in grill` when the stage's name differs from the lane's. Every card carries its status in a pill: Not started, Queued, Waiting, Held, Running, Needs your approval, Question for you, Blocked, Failed, Pausing, Paused, In chat, Done, Skipped. The card's left edge repeats the state in colour (the pill text stays, so colour is never the only signal): amber for an approval or a held ticket, rose for a question, red for blocked or failed, blue for running, hatched for paused, grey for skipped; the **How it works** dialog has the same "Card colours" legend. The meta line shows the tokens the ticket's runs used (`12.4k tokens`; hover for in, out and cached). **Shift-click** a card to add it to the selection for **Start** or **Start one after another** without turning on **Select**; a plain click still opens it. An empty board shows three numbered steps (connect a repo, add a ticket, start) with a button each. The **Needs you N** chip in the header narrows the board to approvals, questions, failures and held tickets (it stays in the page address). On a phone the lanes are tabs with counts. Set each stage's lane and rename lanes in the menu's **Stages and skills** (`branchdiff yard stages`).

### Pause a ticket

Press the pause sign on a card, or **Pause** in the ticket. Nothing new starts on it. If a stage is running, it finishes first, so its AI run is not wasted: the ticket says **Pausing** and names the stage, then **Paused**. Press **Resume** at any time. While it is still pausing, the ticket just goes on.

```
Running ── Pause ──▶ Pausing (its stage finishes) ──▶ Paused ── Resume ──▶ Queued
   └────── Stop ─────────────────────────────────────▶ Paused (the stage starts again after Resume)
```

If the whole board is paused too, **Resume** says so, and the ticket waits until you press **Resume board**.

### Pause the whole board

Press **Pause board**. Nothing new starts, and a line at the top says since when, why, and which stages still finish: "Still finishing: APP-3 (Plan)". When they are done it says "Nothing runs". Queued cards say **Waits: the board is paused**.

- **Resume board** goes on where it stood.
- **Stop it now** ends the stages that still run, for example to free your computer. They start over after you resume, so the AI runs they used are used again. A ticket you paused by itself stays paused.
- A [long job](#words-branchdiff-uses) goes on either way; stop it in its ticket.

### Start several, revise, open a PR

`branchdiff yard start A-1 A-2 A-3` hands several tickets to workers at once: parked and claimed ones are queued, paused ones resume. For one that waits for your approval it asks you first. In a script, from an AI tool, on a board of an AI team, or when findings are still open, it leaves that one and names the command to run, such as `branchdiff yard approve A-3`. A ticket that cannot start (running, unknown) is named and the command exits 2 while the rest start. `--in-order` makes each wait for the one before it (order only, nothing is merged). On the board, **Select** ticks cards, then **Start** or **Start one after another**. When some wait for your approval, the button says how many it approves and asks first. **Retry** runs the failed ones among them again.

`branchdiff yard revise A-1 "what to change" [--stage build]` sends a stage back (the stage it stopped at by default; a rejected review goes to build; a finished ticket reopens at the stage that makes its result: a build, a draft, a test round, and every check after it is told what you asked for). It is refused while the ticket runs or is queued. The board's **Request changes** has a stage picker. `branchdiff yard pr A-1` opens the pull request of a done ticket (**Open PR** on its card). Once it has, the card offers **View pull request** instead, which opens it in your browser; **Open PR** comes back when the ticket changes again. `branchdiff yard live A-1 [-n 40]` shows what its worker is doing; `status` takes no ticket.

### Plan view and waves

The header's **Plan** view (`/yard?view=plan`) and `branchdiff yard status --plan [--project KEY]` group the open tickets into waves: wave 1 waits for nothing, wave 2 is after the latest wave of what it needs or follows, and so on. Each row shows the stage, the status pill and what the ticket is waiting on or doing now. **Suggest order** asks your AI tool which tickets build on each other (one run); it only shows the answer, and **Apply** (after a confirm) writes the needs.

### Several tickets at once

The board header's **Parallel** control (or `branchdiff yard config --set max_parallel=3`, or `--project <key>` for one project) sets how many workers run at once, 1 to 8; the header reads `2 of 3 workers busy` and `yard status` starts with `Workers 2 of 3 busy`. The default is 1 on a machine with 4 cores or fewer or under 8 GB, else 2. Your plan caps it (Free runs one worker): when you set a higher number, the board says `set to 3 at once · your plan runs 1 worker at a time` with a link to the plans; the saved number is never rewritten. Before each start the board looks at the machine: `load_per_core` and `min_free_gb` hold new starts and the header says why (`load 9.2 above 8 cores`, `2.1 GB free, needs 3`). If memory runs short, the newest worker is stopped and queued again. A ticket that waits shows `waiting for a free slot (2 at once)`. Installs still run one at a time on the machine. The plan's cap counts the workers of every board on this computer: with a cap of 2, the header reads `2 of 2 workers busy on this computer (1 on another board)` ([Several boards on one computer](#several-boards-on-one-computer)).

### Several boards on one computer

Each folder you run `branchdiff yard` in has its own board. Say you keep branchdiff itself in `~/code/branchdiff` and the repos `shop`, `api` and `proxy` side by side in `~/work/store`:

```bash
cd ~/code/branchdiff && branchdiff yard      # board 1: one repository
cd ~/work/store     && branchdiff yard      # board 2: a folder of repos, found as shop, api, proxy
branchdiff list                              # both boards, each with its own port
```

On the store board, add three projects: `SHOP` (repository `shop`), `API` (`api`) and `PRX` (`proxy`), each with its own prefix, so tickets are `SHOP-1`, `API-1`, `PRX-1`. A ticket that touches two repositories lists both.

```
~/work/store/
├── shop/  api/  proxy/                         your repositories
│   └── shop/.branchdiff/worktrees/SHOP-1/                 the ticket's own checkout, on branch SHOP-1/dev/v1/...
└── .branchdiff/yard/
    ├── board.json  config.json  events.jsonl
    └── tickets/SHOP-1/                         spec, plan, handoff, notes
```

Every board keeps its files in `<folder>/.branchdiff/yard/`, hidden from git. Each ticket's checkout is inside its repository, in `.branchdiff/worktrees/<ticket>` ([this can be changed](#repositories-and-checkout-folder)). Each board server takes the next free port from 5391 up, so the two boards never collide; `branchdiff list` shows the port of each, and running `branchdiff yard` again in a folder reuses its board. Stop one with `branchdiff yard down` in its folder; the other keeps running.

**What the boards share.**

| | Shared by every board on the computer | Separate per board |
|---|---|---|
| Phone access | One `branchdiff remote on` and one sign-in on the phone cover both boards and every other page | |
| Plan cap | The plan's parallel workers count all boards: with a cap of 2, one worker on each board is the limit, and the header says `1 on another board` | Your own `max_parallel` still applies inside that |
| Turns | When several boards wait for a worker, the one that has waited longest goes first. The card says **Waiting for a free worker** and names the board that has it, or goes first | A paused board gives up its place |
| Usage limits | A usage limit one board hits on an account (say `work`) makes the other board wait, or move to a backup, instead of starting a run that would fail | |
| Account profiles | | Each board has its own list of profiles, so the same account folder can be named in both |
| Tickets, projects, settings, files | | Everything in `.branchdiff/yard/` |

<details>
<summary>Technical breakdown</summary>

The cap is kept in `yard-workers.json` and the usage limits in `yard-limits.json`, both in the branchdiff data folder. Each board writes how many workers it has busy, with its process id; a board that died, or an entry older than two minutes, counts as zero. A board decides how many free slots it has and starts its workers under a file lock, so two boards cannot both take the last slot. It also writes since when a task lacks only a worker (`waitingSince`): a free worker is left to each live board that has waited longer, and a board that has just started something goes to the end of the row. A limit is recorded against the account (tool plus account folder), never a profile name, so two boards that use the same account folder under different profile names still agree. The one-account probe that follows a limit is claimed per board.

</details>

### A folder without git, and saved versions

A board keeps each ticket's work as versions, using git, a free program that stores every saved change inside the folder so any earlier one can come back (install: see [Outside tools branchdiff uses](#outside-tools-branchdiff-uses)). branchdiff never sets git up on its own. In a folder without it, `branchdiff yard` explains this and stops. To keep versions of the folder itself:

```bash
branchdiff yard init --init-git --dry-run   # what would be saved: file count, the largest files, what is left out
branchdiff yard init --init-git             # do it: a .gitignore, then one first version
```

The same is in **Setup → Repositories → Keep versions of this folder**: **See what would be saved**, then **Set up versions**. Files whose names look secret (`.env`, keys, anything with password, token, secret or API key in the name) and files over 50 MB are never saved: they are listed and added to `.gitignore`. An existing `.gitignore` is kept and only missing lines are added. Git needs your name and email for a save; when they are not set, branchdiff shows the two `git config` commands to run and stops. It never sets them for you.

**Saved versions of a ticket.** A ticket's window has **Saved versions**: each commit its workers made, newest first, with **Restore**. Restoring brings that version's files back as a new version on top, so every later one is kept and you can go forward again. It is refused while the ticket runs, and when its checkout has changes that are not saved yet. From a terminal: `branchdiff yard versions <id> [--json]` and `branchdiff yard restore <id> <version>`.

### Which folder do I run it in?

| Your code | Run `branchdiff yard` in | Notes |
|---|---|---|
| One repository | That repository | Its folder is the board; the repository is found by itself |
| A folder of repositories (`lms`, `ems`, `nginx-config` side by side) | The folder above them | Its direct child repositories become the board's repositories |
| Repositories spread around the disk, or a big folder where you want only some | Any folder, with or without git: run `branchdiff yard init` there | Pick the repositories and leave them where they are: `branchdiff yard init --add-repo api=~/code/api web=/work/web`, or add them later with `branchdiff yard repo add <name> --path <folder>`. The board and its checkouts live in that folder (`.branchdiff/yard/`, never committed) |

A plain `branchdiff yard` in a folder of repositories adopts **every** direct child repository, which is not what you want in a folder like `~/projects` with dozens of them (and your plan may allow fewer). `branchdiff yard init` starts with none, so you choose. It needs no git in the folder and changes nothing in your repositories. Every board has a role, the kind of work it is for, which sets its stages and lanes; Developer is the default (`branchdiff yard init --role developer`), and a board keeps the role it was made with.

**Browsing a repository from the board.** The board's ⋯ menu has **Browse history**, **Browse branches**, **Search code**, **Browse files** and (on a phone) **QA review**. Each of these pages shows one repository:

- **Board in its only repository's folder:** they open on the board's own page, as on any other page.
- **Board with several repositories:** you first pick one from a short list. Its page opens in a new tab on that repository's own browsing page, which starts the first time (a few seconds) and is reused after that. It is the same page `branchdiff branches` opens when run inside that repository.
- **Board with one repository kept elsewhere:** that repository opens directly, with no list.
- **Board folder that is not a repository and has none added yet:** the menu leaves these items out.

The pages open by repository name only, never by a folder typed into the page. **Stats**, **Guideline** and **Changelog** are not tied to one repository, so they open as usual.

### Boards for every role

A board's role is the kind of work it is for: it sets the stages, lanes, the name of a card and the board's words.

| Role | For | Its card | Stages |
| --- | --- | --- | --- |
| Developer | code changes | ticket | spec, plan, grill, test plan, build, verify, test cases, audit, fix, review, QA, showcase, deploy checklist, pull request |
| Writer | articles, posts and docs | piece | brief (stops for you), research, outline (stops), draft, edit (stops; sends it back to draft until the editor finds nothing left, up to the round limit), distribute |
| Product manager (`pm`) | product work | initiative | discover, define (stops), prioritize, spec (a product requirements document with acceptance criteria), review (stops; sends it back to spec), launch, measure (a card of its own, after the launch) |
| Researcher (`research`) | studies and reports | study | brief (stops), method, collect, analyze, synthesize, report (stops; every claim cited, and an unsupported claim sends it back to analysis) |
| Designer | design work | design task | research, define (stops), ideate, design (with HTML or SVG mockups), critique (stops; sends it back to design until it is ready), handoff |
| Tester (`qa`) | checking finished work | test task | cases (stops), run (a real test round on the running app), report (ready or not, and each problem; one no person has confirmed is marked) |
| SEO (`seo`) | pages people find by searching | search task | brief (stops), audit, keywords, plan (stops), draft, review (stops; sends it back to draft until nothing is left) |
| Marketing | campaigns | campaign | brief (stops), research, plan (stops), draft, edit (stops; sends it back to draft), kit (a list to publish from) |
| Sales | offers and messages to customers | sales task | brief (stops), research, draft, edit (stops; sends it back to draft), kit (who gets what, and answers to likely replies) |
| Data (`data`) | the examples and the exam of a model | data task | goal (stops), collect, prepare (always stops for you; sets the exam aside), judge, report |
| Model trainer (`model`) | teaching a small open model | model task | choose (always stops for you), trial, train (a [long job](#long-jobs) you start), pack |
| Lead | turning one instruction into tasks for a team | instruction | brief (stops), plan (stops), dispatch, report |

A first card for each of the new ones: "Test the new checkout" (Tester), "Page about our Sunday opening" (SEO), "Campaign for Sunday opening" (Marketing), "Offer bread deliveries to small offices" (Sales). These boards only write drafts: a worker never sends, posts or publishes anything. A lead's dispatch stage hands tasks to the other boards of a team; on a board of its own it stops there.

Every board but Developer and Tester says "folder" and "saved version" where a developer board says "repository" and "commit", names its cards its own way, and shows no code, diff or pull request parts; the demo tickets are for Developer boards only. A designer's mockups (HTML or SVG files in the ticket folder) open in the ticket's Files in a sealed frame: they show the layout, and a script in them runs only after you press **Show full design**, still unable to read or change your board. A writer's pieces are files in the folder (the path the brief names, else `pieces/<id>.md`), so every save is a version you can bring back.

**No folder needed.** On every board but Developer and Tester a card can do without a folder and without git: its files are kept with the card and open from **Files** in its window. That is what happens on a board you gave no folder. On a board with one or more, tick **No folder needed** in the new card, or add `--repos none`. Such a card has no saved versions; give it a folder under git when you want them.

Start any of these boards with `branchdiff yard init --role <id>` (add `--init-git` in a folder without git). Data and Model trainer do their whole work only in an AI team, which gives them the folders for the exam and the models: `branchdiff team init "Sorter" --preset ai-model`. Built-in stages are basic or thoughtful by plan, like every role's, and your own skills replace them stage by stage.

### Your work record

The board keeps every stage your AI tools and you finish on it: what was asked, what came back, the documents and code the stage left, and what you decided about it. It is one ordered form whichever tool did the work, it stays on this computer, and it stays when you remove or clear a ticket.

```bash
branchdiff record                      # how much is kept, since when
branchdiff record list --ticket APP-3  # its stages, newest first (--limit 100 for more than 30)
branchdiff record show APP-3           # everything about them; or one stage by its id
```

- **Passwords and keys that can be recognised are blanked out** before anything is written. Your own files are never changed.
- **Leave something out:** tick **Do not keep its stages in my work record** on a ticket or project, or `branchdiff yard edit <id> --no-record` and `yard project set <KEY> --no-record`.
- **Leave the whole board out:** untick **Keep a work record of this board** in **Setup → Work record and sizes → Your work record**, or `branchdiff yard config --set keep_record=off`. Nothing kept before is deleted, and a stage that runs at that moment is still kept. A ticket or project you left out stays out when the board keeps its record. This is your own setting: a shared setup cannot change it.
- **Full sessions**, every message and command, are kept only when you turn that on: **Setup → Work record and sizes → Your work record**, or `branchdiff yard config --set keep_sessions=on`. For now with Claude Code; stages of other tools, reviews and tests keep their answer, files and code.
- **It never gets in the way.** If it cannot be written (a full disk), the work goes on and the board says so.
- **It is yours, on every plan:** take a copy, or delete from it, on the computer it is on. From your phone you can only look.

#### Export your work record

```bash
branchdiff record export --dry-run       # what would go in
branchdiff record export                 # into a new folder in ~/branchdiff-exports
branchdiff record export --no-sessions   # without the full sessions
```

Or **Copy everything** in **Setup → Work record and sizes → Your work record**. You get plain text that reads without branchdiff, with a README that explains each field. Reviews and test rounds of the same repositories go along while they are still on this computer; those of a project you left out stay out. Passwords and keys that can be recognised are blanked out once more and your home folder is written as `~`. Nothing is sent anywhere. Sessions hold commands and file names: look through them before you give a copy to someone.

#### Use it to teach a model of your own

Work you accepted makes good examples for a small, free model that does **one job of yours**, like sorting mail or writing in your style.

```bash
branchdiff record export --as training --dry-run                                    # how many examples there are, and why others are left out
branchdiff record export --as training --purpose own --include-answers codex        # with the answers of Codex, once you have read its terms
```

On the page it is **Teach a model of your own**. It asks what the model is for, then shows for each AI tool what its terms say, with a link and a tick.

- **Only accepted work goes in:** you approved it, or a later check passed and nobody sent it back.
- **Your own words always may go in. An AI tool's only with your tick**, and only for one job of your own. Without it, everything that tool wrote stays out, also where another answer was built on it. A task or answer that a connected AI app or a worker wrote is not taken for your words. What was typed in a terminal is, also when an AI tool ran the command.
- **Work you sent back is useful too:** the version you refused and the one you accepted go in as a pair.
- **None ready?** Write or correct answers yourself on the board, use a tool whose terms allow it, or read the terms and tick.
- **Personal data:** e-mail addresses and phone numbers are listed first; leave those examples out with `--leave-out anna@example.com`.

branchdiff tells you what the terms say. That is no legal advice, and the terms can change: open the link.

#### Delete from it

```bash
branchdiff record delete --ticket APP-3               # says what would go
branchdiff record delete --before 2027-01-01 --yes    # does it, for good
```

Only you can delete; an AI worker is refused. `--project <KEY>` and `--all` work the same way.

<details>
<summary>Technical breakdown</summary>

A training export is `train.jsonl`, `valid.jsonl` and `test.jsonl` (`messages`), the same three in `pairs/` (`prompt`, `chosen`, `rejected`), and `DATA-CARD.md` with the counts, your choice and whose terms count: the shapes TRL and MLX-LM read. Jobs that need, change or build on each other are always in one file, so the test file holds nothing the model has seen. Left out and counted: examples over 100,000 characters, answers in which a password or key was blanked out, and results of which a part was not kept, like a picture. An answer you edited still counts as the tool's. A change of the terms list comes with an update of branchdiff.

`.branchdiff/yard/record/<year-month>.jsonl` gets one line when a stage starts and one when it ends, with the same id, and one for each later approval, send-back or check; a stage done by hand is one line. Text files and diffs up to 1 MB are saved once per version in `record/files/`, named by their hash; larger ones and pictures are only named. A stage whose process was stopped or killed is closed, files included, the next time the board looks. Beside it, `spend.jsonl` has a line for each AI run at the moment it is counted and one with the cost when the stage ends; it is written for tickets left out of the record too, because limits read it. Both files stay out of git and out of `yard export`.

Masked are the values of every `.env` file in the ticket's repositories (whatever their names, git-ignored ones included), passwords inside addresses, known shapes of keys (cloud, GitHub, GitLab, Bitbucket, Atlassian, Telegram, AI services, private key blocks), sign-ins inside a command (`--password …`, `curl -u …`) and anything written as `password=…`, `token: …` and the like. Ordinary code stays readable. A secret with none of these signs cannot be recognised, so look through a session before you give it to someone.

</details>

### Tags and due dates

Both are optional; a board that uses neither looks as it always did.

**Tags** say what a card belongs to: `sprint 20`, `website`, `for anna`. A sprint is simply a tag. Type them in a new card or in its window under **Set up → Run settings**; the board's own tags are offered while you type. Once a card has a tag, a row of tags appears above the lanes. Choose one to see only its cards; choose several to see the cards that have all of them. The choice is part of the page's address, so a copied link opens the same view. A card you add while a filter is on stays in sight and says "Not in this filter".

**A due day** shows on the card as "Due in 2 days", "Due today" or "Late since 05 Jan, 2027". **Late or due soon** above the lanes shows late cards and those due within 2 days, and `yard status` names them in a line of their own. A day never puts a card under **Needs you**: that is only for what cannot go on without you.

**Another day?** On a ticket: **Set up → Run settings → Due**. On the team page press **Change day** at an instruction, and all its open tasks get that day; at one task under **Work**, only that task gets it. A day set on the instruction later goes over the days of its open tasks again. Finished tasks keep theirs.

```bash
branchdiff yard add --title "New opening hours" --tag "sprint 20,website" --due 2027-03-01
branchdiff yard tag APP-3 "sprint 20, website"     # these replace the tags it has; none takes them off
branchdiff yard due APP-3 2027-03-01               # none takes it off
branchdiff team due ACMLEA-2 2027-03-01            # an instruction of a team, with all its open tasks
branchdiff team due developer/ACMDEV-3 2027-02-15  # one task of it, its own day
branchdiff yard list --tag "sprint 20" --json      # only cards with this tag
```

#### Can I use my Jira number?

Yes. Give the ticket its **tracker number**, from Jira, Linear, GitHub issues or any other tracker. It names the branch and the pull request, so your tracker links them by itself. The ticket keeps its own number, because one card is often worked on by several tickets.

```
 card APP-123 in Jira
        │  tracker number: names the branch and the pull request
        ▼
 ticket DEVEL-1 ── branch APP-123/main/v1/fee-export ── pull request "APP-123: Fee export"
 ticket TESTE-1 ── branch APP-123/main/v1/fee-export-teste-1
        ▲
        └─ ticket number: what commands and messages use
```

```bash
branchdiff yard add --title "Fee export" --tracker APP-123
branchdiff yard edit DEVEL-1 --tracker APP-124      # none takes it off
```

On the board: **Tracker number** in **New ticket**, or in the ticket under **Set up → Run settings**. The card shows it, and the filter finds it.

**With an AI team** there are three ways. The first is the one for most work:

1. **One number for the whole instruction.** `branchdiff team do "Fee export" --tracker APP-123`, or **Tracker number** under **Give an instruction**. Every task gets it.
2. **A number for one task.** Press **Change** at that task of the plan, or `branchdiff team plan edit ACMLEA-2 --item b --tracker APP-124`. The lead also copies numbers that your instruction names for single tasks.
3. **A ticket you name yourself.** `branchdiff yard add --id APP-123` gives the ticket this number as its own. No other ticket of that board can have it then.

The plan shows the number and the branch of every task with code before you approve it. A branch with a ticket number in it can still change when another task is added first, and the plan says so.

- **What it may be:** up to 41 letters, digits, dots, dashes and underscores, starting with a letter or digit. A `#` in front is left out.
- **Your title begins with it already?** "APP-123: Fee export" is not named twice.
- **Changed later:** until work begins the branch gets the new name. Afterwards the branch stays, and the answer says so.
- **Two tickets never share a branch by accident.** Is the name taken here, on the remote as last fetched, or by another ticket of any board on this computer? Then the ticket's own number is added at the end. A branch that somebody made between adding and starting the ticket is left alone: the ticket stops and says both ways on.
- **branchdiff does not talk to your tracker.** It reads no card and changes none.

#### Whose turn is it?

One row above the lanes, and on a team's **Work** page, sorts everything by who has to act. Tap one to see only those; a sentence says what it means.

| Shows | Who acts |
|---|---|
| **Needs you** | You: a question, an approval, something that failed, or something only you can settle |
| **Running** | The AI tool, now |
| **Waiting** | Nobody: it starts by itself when another one is done, a worker is free or a limit is over. The card says what it waits for |
| **Not started or paused** | You, when you want: in the backlog, paused, or taken over by you. It stays as it is until you start it or hand it back |
| **Late or due soon** | About the day only, whoever has to act |

The choice is in the page's address (`?show=waiting`), so a reload or a copied link opens the same view.

<details>
<summary>Technical breakdown</summary>

A tag is kept trimmed and in lower case: up to 30 letters of any language, digits, spaces, dots and dashes, at most 10 on one card. A due day is a day of the calendar (`YYYY-MM-DD`) with no time and no time zone; "today" is the day on the screen you are looking at. Among waiting cards of the same priority the one due first starts first. A date does nothing else: it never starts work, beats a higher priority, raises a limit or skips an approval. `watch --until needs-you` waits for a card that is stopped on you, not for a date. Both travel with an export, and a file dropped into the inbox may have `tag:` and `due:`.

</details>

### Task sizes

Say how big a task is in one word: **small**, **medium** or **large**. The AI tool then makes no more than that asks for, and you see how long such tasks took you before. Off until you switch it on.

1. Switch it on: **Setup → Work record and sizes → Sizes, looking back**. For an AI team: **Setup → How they work → Task sizes**.
2. Give a card its size when you add it, or in its window under **Set up → Run settings**. **Size it (1 AI run)** lets your AI tool say it. In a team the lead gives every task of a plan a size and says why.
3. Not right? Pick another size and add what to mind, like "only the first page". Your word counts and reaches whoever does the task; what the AI tool said stays beside it.
4. Later, look back in Setup: what was said about each finished task, and what it took.

```bash
branchdiff yard config --set sizes=on                          # a team: branchdiff team set sizes on
branchdiff yard size APP-3 small --note "Only the first page"  # none takes your word away
branchdiff yard size APP-3 --ask                               # your AI tool says it: 1 AI run
branchdiff yard sizes                                          # how long each size took, and looking back
branchdiff team plan edit ACMLEA-2 --item b --size large --note "All five pages"
```

<details>
<summary>Technical breakdown</summary>

A size is the highest of three things: how much there is to make, how much is unclear, and what could go wrong. Work bigger than large is split into several tasks; a plan with such a task, or with one that has no size, goes back to the lead once.

The time is the middle half of the working time of your own finished tasks of that size (in a team: of that member), with how many there were. With fewer than three there is no time, and no AI tool is ever asked for one. Waiting for you is not in it.

A size changes no stage, so it never changes the number of AI runs; leave out stages for that. While sizes are off, a card's size is not shown to the AI tool.

</details>

### Pull requests from the yard

The last Developer stage pushes the ticket's branch and opens a pull request, titled `<id>: <title>`, into the branch the ticket started from. It works out the host from the repository's `origin`: on GitHub it uses the GitHub CLI (`gh`), on Bitbucket the token you saved for branchdiff's Bitbucket commands, and on GitLab the GitLab token (GitLab calls the request a merge request). On any other host it pushes the branch and gives you the link to open the request yourself. A missing `gh` or token never stops the ticket: the branch is pushed, and the stage says what to install or where to save the token. When the code host refuses the request, the ticket gives its reason, like an unknown label. A request that is open already is found and linked. Change any of it for the whole board or one project (`--project <KEY>`), in **Setup → Pull requests** or from a terminal:

| Setting | Example | What it does |
| --- | --- | --- |
| `pr_title` | `"[{id}] {title}"` | The title; `{id}` (tracker number, else ticket number), `{title}`, `{base}` (start branch) and `{target}` can be used |
| `pr_target` | `stage` | Open the request into this branch instead of the one the ticket started from |
| `pr_draft` | `true` | Open it as a draft (GitHub, GitLab) |
| `pr_reviewers` | `alice,org/team` | Ask these people or teams to review (GitHub; GitLab takes usernames, and its free plan keeps one reviewer per request; Bitbucket adds its own default reviewers) |
| `pr_labels` | `yard,needs-review` | Add labels (GitHub, GitLab) |
| `pr_push_only` | `true` | Only push the branch: your team opens pull requests itself |

```bash
branchdiff yard config --set pr_target=stage pr_draft=true          # whole board
branchdiff yard config --set pr_title="[{id}] {title}" --project WEB  # one project
branchdiff yard config --unset pr_target                             # back to the default
```

An AI tool does the same through the MCP `yard_settings` tool. Branch names are set separately: `yard repo set <name> --branch-template "{id}/{base}/v1/{slug}"`.

### Where finished code goes

Leave this alone when one request into the branch the work started from is all you need. Otherwise a repository can have a list of places, in order. In **Setup → Repositories → Where finished code goes** pick one and change it as you like:

| Ready-made | For the command | What it does |
| --- | --- | --- |
| One main branch | `main` | Back into the branch the work started from |
| Develop branch | `develop` | Work starts from `develop` and goes into it |
| Stage first, then dev | `stage-dev` | Tested on `development`, then after your OK into `stage/prod` |
| Hotfix | `hotfix` | Into the main branch, and into `develop` too |
| Long-running feature branch | `feature` | Several tickets meet in one feature branch |
| By hand | `by-hand` | Nothing is sent; the card says which branch holds the work |

**Stage first, then dev, step by step.** Work starts from `stage/prod`.

1. The last stage makes a second branch of the ticket, takes `development` into that one, and opens a request into `development`. You test there.
2. Under **Needs you** the board asks "Tested on development? Open the request into stage/prod". Press **Open the next request**. It uses no AI run.
3. Your work goes into `stage/prod`, without anything else that was on `development`.

```bash
branchdiff yard repo set web --base stage/prod --goes-to stage-dev
branchdiff yard repo set web --goes-to "development via {id}/dev/{slug}, stage/prod after ok"   # the same, written out
branchdiff yard send WEB-12                                                                    # your OK for the next place
branchdiff yard send WEB-12 --place dev                                                        # when several wait: this one
branchdiff yard repo set web --goes-to ""                                                      # as usual again
```

- **A conflict stops only that place.** The card names the files and the branch to settle it in; your work stays as it was and other places go on. Then retry the ticket.
- **More work on the ticket?** Open its pull request again (`branchdiff yard pr WEB-12`): every request that is open gets the new version.
- branchdiff never pushes to a branch others share, never forces and never rebases.
- It can be part of the [shared setup](#shared-setup-one-file-your-team-keeps-in-git) as `places`. On a board in an AI team nothing is sent by the board itself.

### Showcase videos from the board

A Developer board has a `showcase` stage after QA (in the `full` kind of work, or add it to any ticket with `--with showcase`). It runs `branchdiff showcase` on the ticket's pictures (`ai/<id>/tests/<id>-screenshots/`) and its latest QA round, and the video lands in the ticket's Files. `showcase_video` (board or project) picks a plain video, or one your AI tool writes the words for (`ai`, one run), with subtitles and a voice; both are on by default. A plain video needs no AI tool and counts nothing. It is the short version for a reviewer or customer; `branchdiff showcase --qa <id> --cut full` makes the long one with every tested case. With nothing to show yet, or no FFmpeg or browser on the computer, the stage finishes without a video and the ticket says why, with the install line. Any role can use it: add a stage and give it `default:showcase`, or put your own demo-video skill on the stage to replace it.

### Make your own role

**On the page:** **Setup → Shared setup → Make a kind of board**. Start blank, or from a ready-made one, and name the stages yourself:

- **What the AI does** in each stage, in your own words. They count, also when a ready-made board has a stage of the same name.
- **Stop for my approval** holds every task after that stage until you say yes.
- **Send back to** an earlier stage when the result is not good enough. The AI is told how to say that it is; without that, work would go round until its 2 rounds are used up. All send-backs of a task share these rounds.
- Under the form you see the lanes and about how many AI runs a task takes. Up to 12 stages can be your own.

It needs no repository and no terminal. Its name can be in any script, like Bangla or Arabic. Open it again to change it; you are told first which boards use it.

**From a board you have:** shape a board the way your team works (add a stage, change lanes, set each stage's skills), then save it: **Setup → Shared setup → Save this board as a kind of board**, or `branchdiff yard role save newsletter --label "Newsletter" --about "Weekly issue"`. Start a new board with it: `branchdiff yard init --role newsletter`. It lives in `~/.branchdiff/roles/newsletter.json`; send that file to someone and they add it with `branchdiff yard role add newsletter.json`. A role file holds stages, lanes, kinds of work, words and skill names only: never a path on your computer, a command or an account, and every file is checked before it is used (a name branchdiff ships, an unknown setting or a path is refused with the reason). Its built-in stages are those of the role it was made from. `branchdiff yard role list` shows every role, `role show <id>` one in full, `role remove <id>` deletes one of yours. One that a board works with cannot be removed; the message names the boards.

### Backup accounts

**On the board:** **Setup → AI accounts** lists each profile with its AI tool and model and whether it is ready or at its usage limit (until when), and warns when two profiles share one login (they share one limit, so one is no backup for the other). There you add a profile, change its tool or model, make it the main account, order the board's backups and remove one nothing uses. Each pick-list of accounts shows the tool and model beside the name. The AI tool list says which tools are not installed on this computer, gives the install command with a Copy button, and names what the chosen tool cannot do on the board (for example no live chat or no cost reading), so a tool that is missing or limited is found before a stage fails. `branchdiff yard worker` prints the same per tool, and `--json` (and the MCP `yard_workers` tool) carries it as `toolFacts`. Setup is in tabs (Repositories, AI accounts, Team, Timing and limits) and has its own **Setup** button in the board's header.

**Another login of an AI tool.** An account is one login of a tool, kept in a folder on this computer; a profile is a name, a tool and that folder, and your usual login is "your own setup". branchdiff sets the one variable each tool reads to find its folder, so the same `--account <folder>` works for each of these:

| Tool | Variable | Usual folder | Sign a new folder in |
|---|---|---|---|
| `claude` | `CLAUDE_CONFIG_DIR` | `~/.claude` | `CLAUDE_CONFIG_DIR=~/.claude-ac1 claude`, then `/login` |
| `codex` | `CODEX_HOME` | `~/.codex` | `CODEX_HOME=~/.codex-ac1 codex login` |
| `gemini` | `GEMINI_CLI_HOME` | `~` (the tool keeps a `.gemini` folder inside) | `GEMINI_CLI_HOME=~/gemini-ac1 gemini`, then pick the login |
| `opencode` | `XDG_DATA_HOME` | `~/.local/share` (its login is `opencode/auth.json` inside) | `XDG_DATA_HOME=~/.opencode-ac1 opencode auth login` |
| `cursor` | `CURSOR_CONFIG_DIR` | `~/.cursor` | `CURSOR_CONFIG_DIR=~/.cursor-ac1 cursor-agent login` |
| `copilot` | `COPILOT_HOME` | `~/.copilot` | `COPILOT_HOME=~/.copilot-ac1 copilot`, then `/login` |
| `pi` | `PI_CODING_AGENT_DIR` | `~/.pi/agent` | `PI_CODING_AGENT_DIR=~/.pi-ac1 pi`, then `/login` |

Sign the folder in once in a terminal, then give a profile that folder: in **Setup → AI accounts → Add an account** (tool, name and folder; the sign-in command for your pick shows under the form) or `branchdiff yard worker set <name> --tool <tool> --account <folder>`. `branchdiff yard worker` prints each tool's variable, example folder and sign-in command; `--json` and the MCP `yard_workers` tool carry them as `accountTools`, with the folders found as `foundAccounts`. An AI agent adds an account with one call: read `foundAccounts`, then `yard_workers` `set {name, tool, account}` (or the same `yard worker set` command). Changing a profile's tool without a new folder drops its folder: a login folder belongs to the tool that signed it in, so give the new tool a folder of its own. A folder belongs to one tool, so `--account` needs `--tool` (a profile with no tool runs on the board's tool and your own login). Claude Code, Codex, Gemini and opencode have been checked to keep a second login apart; the variables for cursor, copilot and pi come from those tools' own documentation, so after adding one, check that its second account really is different. For any other tool (antigravity, grok), name the variable that tool reads for its login folder, in a terminal only: `branchdiff yard worker set <name> --tool grok --account <folder> --account-var <VARIABLE>` (a name that changes how programs start, such as `PATH` or `LD_PRELOAD`, is refused). Without it, a folder for that tool is refused and it runs on your own login. **Setup → AI accounts → Found on this computer** lists the login folders it already finds (`~/.claude-*`, `~/.codex-*` and the like) with one click to fill the form, and `branchdiff yard worker` prints them as ready-to-run commands. The folder is set only on the computer itself, never from a shared link: its settings run unattended, and its location is never sent to a phone or a chat.

A usage limit belongs to an account, not to the whole board. Give a profile **backups** and a ticket that hits its limit carries on at once on the first backup that is free, with its work kept (it counts as a new run for your branchdiff allowance). Once the reset time passes, one ticket tries the primary again and the rest return to it at their next stage. Tickets on other accounts are never held by it; a ticket whose accounts are all at their limit waits for the earliest return.

```bash
branchdiff yard worker default work --backups work2,work3      # for every ticket that names none
branchdiff yard project set SHOW --backups work2               # for one project ("none" = no backups)
branchdiff yard add --title "Landing page" --worker work --backups work2
branchdiff yard primary SHOW-1                                 # try the primary now, before its reset
```

On the board, the ticket drawer has **Runs on** and **Backups** (add, remove and reorder with the buttons), the new-ticket form has the same, and a card on a backup says `work hit its limit, resets 12:50 am; running on work2 until then` with **Use the main account now**. `yard status` prints the same line.

<details>
<summary>Technical breakdown</summary>

Up to 4 backups, no duplicates, never the primary; two profiles on one account folder count as one account, so a backup on the primary's account is refused. A backup whose folder is not on this computer, or that was removed, is skipped with a note on the ticket. `backup_switch_back` (`boundary` or `now`, see Yard settings) chooses when a ticket on a backup returns. The limits are kept in `yard-limits.json` in the branchdiff data folder (`~/.branchdiff/`) so every board on the computer sees them. They are never exported and are ignored on import. The `backup` notification fires once when a ticket leaves its primary and once when a stage on the primary ends well again. A usage limit of branchdiff itself, a lost connection or a sign-in wait never starts a fallover.

</details>

### Order, conflicts and tidying up

A queued ticket that cannot start shows **Waiting** (nothing to do here: a limit, the network, a free worker, or another ticket that is still on its way, failed, or changes the same files) or **Held** (it needs you: a sign-in, a needed ticket that was skipped or removed) with one line of why that names the root cause (`APP-3 failed at build: retry it, or drop the dependency`). When APP-3 fails, only APP-3 is under **Needs you**; the ones behind it wait. The drawer says what it waits for, and `yard status --json` carries `state`, `why` and `held_by`. A busy machine or low memory shows as **Holding new starts** at the top of the board, not on a card. A ticket can wait for others (`yard edit APP-4 --needs APP-3`, or `--needs APP-3@build` to wait only until APP-3 has passed its build stage), and `yard chain` asks your AI tool which waiting tickets build on each other. A needed ticket's code comes with it: before every stage of APP-4, the branch of each needed ticket that is ready is merged into APP-4's checkout (never a rebase; a conflict undoes the merge and blocks the stage, naming the files, without counting a run), so APP-4 builds on APP-3's work. That needs a ticket in a checkout of its own; a ticket that works in your repo folder still waits but nothing is merged, and `yard edit` says so. A needed ticket that was skipped or removed never gets done, so the ticket is held until you drop the need (`yard edit APP-4 --needs ""`). A ticket that only follows another (`--follows` on `add` and `edit`) just starts after it is done, skipped or gone, with nothing merged and no hold. A waiting, held or approval-waiting ticket whose branch got commits made by hand since its last stage shows `N commits by hand` on its card. Two unfinished tickets that claim the same files (`--touches src/api`) or whose branches would not merge are not run side by side: the newer one waits and starts by itself when the other is done. If you want, **Build on it** also brings the other one's code in, and **Run anyway** runs both at once (`yard conflict APP-4 wait|run`).

`yard sync APP-3` copies the ticket's `ai/APP-3/` files both ways between your checkout and the ticket's, newest winning, and lists the commits on its branch. **Clear done** (`yard clear-done`) archives finished and skipped tickets; their branches and documents stay. The board says first how many, also those a filter hides.

### Long jobs

Some stages are not AI work but one command that runs for hours, like teaching a model. The stage before it writes down what to run, and the board then waits for you.

1. Open the task. Under **Where it stands** you see what the job does, how long it should take, the disk space, and the command with its files.
2. Press **Start**. You can stop it after a number of hours of your choice.
3. Close the page or the board if you like: the job goes on. Its last line and the time so far are in the task.
4. **Stop** ends it and keeps what it saved. **Go on** continues from there, when the job can do that.

Other AI work on this computer may wait until it is done. Only one long job runs at a time, on whichever board; a second one that has your yes waits and says for what.

From a terminal, in the board's folder:

```bash
branchdiff yard job status MOD-3                      # what it runs, and the line that starts it
branchdiff yard job start MOD-3 --seen 1f0c9a62be774d10 --hours 6
branchdiff yard job stop MOD-3
branchdiff yard job go-on MOD-3 --seen 1f0c9a62be774d10
```

| What happens | The job |
|---|---|
| You close the board or stop its server | goes on |
| The computer sleeps | goes on when it wakes; sleep does not count as time |
| The computer restarts or crashes | is **interrupted**; press **Go on** |
| You pause the board or the team | goes on, and the page says so |
| Memory gets very short | is stopped before any AI work, and can go on later |
| The disk is nearly full (`min_free_disk_gb`) | is stopped, what it saved is kept |
| You remove the task or stop the instruction | is stopped; its files are kept |
| You want to send the task back | stop the job first |

An AI tool can read a job and stop it, but never start one.

<details>
<summary>Technical breakdown</summary>

Your yes counts for exactly the command, the program, every listed script and settings file, and the input files. They are copied first, the copy is compared with what you read, and the copy is what runs, so a later change to a file asks you again. The job gets no password or key from your environment, cannot push with git, and is known to branchdiff as an AI worker, so it cannot approve anything either. This stops mistakes, not a program written to get around it: read the command before you say yes.

It runs below normal priority in a process group of its own; stopping it ends everything it started, after 10 seconds to save. Files are in the task's folder under `job/`: `copy/` is where it runs and saves, `job.log` is what it printed. A new start moves the earlier `copy/` aside instead of deleting it. When you remove the task, the folder moves to `.branchdiff/yard/kept-jobs/`. Long jobs need macOS, Linux or WSL.

</details>

### Notifications and your own command

The board shows a desktop notification when a ticket needs your approval or an answer, is blocked, failed, held or waiting, is done, or moves to a backup account. A phone or laptop that has the board open can show the same events itself: see [Alerts on your phone or laptop](#alerts-on-your-phone-or-laptop). `yard config --set notify_on=gate,human,done` narrows the list; on a team's board the team's own choice counts until you do ([What tells you](#what-tells-you-and-quiet-hours)); the events are `gate`, `human`, `blocked`, `failed`, `waiting`, `held`, `done`, `backup` and `stage` (every finished stage, off unless you name it).

To be told somewhere else too, give it a command of your own from the terminal (the board page and AI tools over MCP cannot write one; **Setup → Timing and limits → Notify command** shows it and has **Send a test**):

```bash
branchdiff yard config --set notify_cmd='notify-send "yard {id}" "{status}: {title}"'                                      # Linux
branchdiff yard config --set notify_cmd="osascript -e 'on run argv' -e 'display notification (item 1 of argv)' -e 'end run' '{id} {status}: {title}'"   # macOS
branchdiff yard config --test-notify
branchdiff yard config --unset notify_cmd
```

`{id}`, `{status}` (the event), `{title}`, `{stage}` and `{project}` are filled in. The line is split into arguments (quotes group words) and run **without a shell**, so ticket text stays one argument. **If your command calls a shell itself** (`sh -c "... {title}"`), that shell reads the ticket text as code: pass it as an argument instead. The command has 10 seconds, runs once, and what it prints goes to `.branchdiff/yard/notify.log`. It can only be set from the terminal on the computer the board runs on (tried there or from the board on that computer), and an imported board never brings one.

### Add tickets by dropping a file

Any editor, script or AI tool can add a ticket by saving a markdown file into `.branchdiff/yard/inbox/`, for example `inbox/csv-export.md`:

```markdown
---
title: Export report to CSV
scale: feature
needs: APP-3
touches: src/report
start: true
note-build: keep the old endpoint
---
A button on the report page downloads what is on screen as CSV.
```

The running board takes it within a few seconds. With `start: true` it is queued; without, it waits in the Backlog. A ticket whose first stage sends code always waits in the Backlog, whatever `start` says: a person starts it. A file taken moves to `inbox/done/`; one that cannot be used moves to `inbox/failed/` with the reason in `<name>.error.txt`. While no board is running, `yard status` says how many wait.

Keys: `id`, `title` (else the file name), `scale`, `repos`, `needs` (or `deps`), `follows`, `touches`, `priority`, `tag`, `due`, `bases`, `branches`, `stages`, `with`, `skip`, `start`, `project`, `worker`, `backups`, `note-<stage>`. Any other key is refused, as are links and files over 100 KB.

### Tell your other AI tools

`branchdiff yard snippet` prints a paragraph to paste into `AGENTS.md`, `GEMINI.md` or `CLAUDE.md`, so another tool knows how to add and follow tickets, and which commands need your say-so:

```bash
branchdiff yard snippet >> AGENTS.md
```

### Drive the board from a chat client

To reach all your boards and teams from any AI tool, add branchdiff there once: [Use branchdiff from your AI tool](#use-branchdiff-from-your-ai-tool). For one board only:

`branchdiff yard mcp` serves the board as MCP tools (status, actions including a worker's live view, stages, repositories, projects, account profiles, settings, export, import, the shared setup, and an [AI team](#let-your-ai-tool-run-the-team)). Run it in the board's folder, for example `claude mcp add yard -- branchdiff yard mcp`. Export and import only report what they would do unless asked to write. The status tool gives each ticket's `progress` (stages done of total, percent, stages left, `estimateSecs` with `null` for unknown, `unknownStages`, `lastActivityAt`) and a top-level `checkedAt`, so you can ask the chat "how far is it?" and get the numbers, the time left only when there is a basis for it, and when it was last read. Every result ends with `boardUrl`, `remoteUrl` and `needsYou`, as every command-line answer does, so the chat can always show you the board link and what is waiting for you without a second call.

### Move a board to another computer

```bash
branchdiff yard export --code                 # on this computer: one .tar.gz, branches included
branchdiff yard import board.tar.gz --dry-run # on the other: what it would do
branchdiff yard import board.tar.gz
```

On the board, the menu's **Export and import** does the same with checkboxes and a preview.

| | Comes along | Stays, and is said where it matters |
|---|---|---|
| Tickets | All you wrote and chose, their stages, models, notes, history with tokens and cost, what you called done, what is left out of your work record, and code that still needs its checks | Your approvals, a cost limit you raised, what was running at that moment |
| The board | Its kind (one of your own too), numbers, branch pattern, approvals, cost limits, stages, projects, accounts by name, templates, and the .md and .txt instruction files inside its folder | The command that sets up a checkout, the notify command, other files, timers and limits that are about that computer |
| Start at sign-in | Whether it started when you signed in there | Nothing is turned on: the import gives you the command, `branchdiff at-login on` |

A new board takes all of it. A board that has tickets already keeps its own choices and only gets stricter, for example when the other one asked for your approval more often; the answer names what differs.

Imported tickets arrive paused: read them, then resume. Instruction and skill files outside the board folder, and account folders inside it, are not taken from an export; the report names each one. Settings of an AI tool in a ticket's folder (`.claude`, `opencode.json`) are not taken either.

Repositories are found by their remotes and first commit, so the folders may have other names. One that is not found is added with no folder: the board, `yard status` and `branchdiff doctor` show it, and its tickets wait (never fail) until you set it with `yard repo set <name> --path <folder>`, or import with `--map <name>=<folder>`. Choose what travels with `--include`, `--exclude` and `--tickets`. `--logs` adds stage logs and session transcripts, masked. The worker command, remote access and sign-in files are never included.

#### Start a board from a setup file

A setup file is a board without its work: projects, repositories (by what they are, not where), stages, settings, ticket templates, each repository's branch pattern and shared-file names, and where checkouts go. Use it to start the same kind of board on another computer, or for a new team member.

```bash
branchdiff yard export --setup --out setup.tar.gz          # on this computer
branchdiff yard init --from setup.tar.gz --dry-run          # on the other: what it would set up, and where each repository was found
branchdiff yard init --from setup.tar.gz --map api=~/work/api
```

`init --from` refuses a folder that already has a board and names the `yard import ... --include config` command that adds the setup to it instead. Nothing of the first computer travels: no folder paths, no install command (`setupCmd`), no `notify_cmd`, no worker command or account folder. A board that kept its checkouts in a folder of its own arrives with checkouts inside each repository, and the report says so. Imported branch patterns and shared-file names are checked as if you typed them; one that would be refused is left out and named. Settings a newer version wrote are left out and counted. Over the plan's limits the whole file is refused and nothing is written. On the board: **Setup** has **Save this setup** and **Start from a setup file** (it shows what it will do before you apply it), and an empty board offers the same.

### Shared setup: one file your team keeps in git

The same file that holds a repository's review settings, `.branchdiff/settings.json`, can hold a board's setup so that everyone who works on the same code gets the same board: projects, repositories, stages, ticket templates, approvals, branch pattern, cost caps and the instructions for the AI workers. Each person keeps their own folders, AI tool, accounts, notification command and install commands; those are never in the file. It works the same for one repository or many, and for one person on two computers.

**The first person** sets the board up as they like it, then:

```bash
branchdiff yard shared init          # write the file into the repository, with a note on every part
git add .branchdiff/settings.json && git commit -m "Share the board setup"
```

**Everyone else** clones the repository and runs `branchdiff yard`. The board says "This repository shares a board setup". **See what it sets** lists every value before anything changes, **Follow the shared setup** takes it, and **Not now** leaves the board alone until the file changes. In the terminal:

```bash
branchdiff yard shared               # what following it would change, and what stays yours
branchdiff yard shared sync          # follow it
```

After that one yes, the board takes changes to the file by itself each time it starts; a `git pull` is enough.

**Changing something just for you.** Change it on your board as always. It stays yours, and **Setup** → **Shared setup** lists it next to the shared value with two buttons: **Use the shared value** gives yours up (`yard shared sync --take <setting>`), **Share my value** puts yours in the file for everyone (`yard shared save <setting>`). Sharing changes that one value and commits nothing: commit and merge it, and others get it.

**Which version counts.** The file on the repository's base branch, such as `main` (the copy last pulled or fetched from the remote, when there is one). Switching branches, or a worker editing the file on its ticket's branch, changes nobody's settings. While the file is not on the base branch yet, the board uses the one in your folder and says "Not shared yet: commit and merge it".

**Cost caps.** `maxTicketUsd` and `maxStageUsd` in the file are the most anyone spends. You may set a lower cap, never a higher one: `yard config --set max_ticket_usd=...` above the shared cap is refused and says why.

**Several repositories.** Put the file in any one of them, or in a small one everybody has. It names each repository by its remote (`github.com/acme/shop-api`), so each person's clones can be anywhere. Start a board in the folder that holds your clones:

```bash
branchdiff yard init --shared ~/code/shop-api/.branchdiff/settings.json --dry-run   # what the new board would get
branchdiff yard init --shared ~/code/shop-api/.branchdiff/settings.json
```

A repository you have not cloned is added with no folder, and its tickets wait. Clone it next to the others and the next sync finds it, or name its folder: `yard shared sync --map web=~/code/shop-web`. A board you already have follows a file somewhere else with `yard shared sync --file <path>`, once.

**Several boards.** One file can hold more than one board, for example a developer board and a writer board. `yard shared init` adds yours beside the others, and a board follows the entry of its own kind. With two of one kind, give yours a name when you write it (`yard shared init --board mobile`); others choose once on the board, or with `yard shared sync --board mobile`.

**The same stages for everyone.** A plain `shared init` writes only what your board set. Anything else follows each person's own value, or the built-in default of the branchdiff version they run, so two people on different versions can get different built-in stages. `yard shared init --pin-workflow` also writes the stage list, lane names, scales and stage skills your board runs now. A stage a newer branchdiff adds then appears only once someone adds it to the file.

**Checking the file.** `yard shared status` lists every value that was not taken and why (a misspelled key, a branch pattern that would be refused, a path outside the repository). It exits 1 when there is one, so CI can run it. The file is plain JSON: notes go in keys that start with `_` (`"_comment": "..."`), never in `//` lines. From a chat, ask your AI tool to "share this board's setup": the yard skill and the MCP tool `yard_shared` can write the file, check it and show you what following it changes.

**In an AI team** a board can follow only the settings of its repositories; `yard shared` then says "only its repository settings". It takes the start branch, branch pattern, copied files and linked folders of repositories it already has, and nothing else. Choose a board of the file to follow that one whole: `yard shared sync --board <name>`.

**Stopping.** **Stop following** (`yard shared leave`) keeps your settings as they are.

<details>
<summary>Technical breakdown</summary>

**What the file looks like.** The repositories once, then one entry per board, with the same key names as the board's own `.branchdiff/yard/config.json`:

```json
{
  "v": 1,
  "repos": { "api": { "remote": "github.com/acme/shop-api", "base": "main", "copyFiles": [".env"] } },
  "boards": { "developer": { "role": "developer", "prefix": "SHOP", "autonomy": "gated", "maxTicketUsd": 20 } }
}
```

- `repos`: `remote` or `remotes`, plus `base`, `branch_template`, `copyFiles` and `linkDirs`. One entry without a remote is the repository the file is in. With no `repos` at all, that repository is meant.
- `boards.<name>`: `role`, `prefix`, `branchTemplate`, `autonomy`, `worktree_layout`, `notify_on`, `leanAgents`, `liveChat`, `maxTicketUsd`, `maxStageUsd`, `projects`, `templates`, `stages`, `skills`, `lanes`, `pipelines`, `stage_models`, `tiers`, `pr`, `context` (text, or a list of lines, written to the board's worker instructions) and the "project" timers and limits of [Yard settings](#yard-settings).
- `boards.<name>.repos`, only when a board uses some of the repositories: a list of names, or names with what is different for that board.

Each value is checked exactly as if you typed it or imported it from a setup file. A refused value is left out and listed, and the rest is still taken.

**What is never taken.**

- Keys that belong to one person: `workers`, `default_worker`, `default_backups`, `notify_cmd`, `worktree_dir`, `max_parallel`, and a repository's `setupCmd` or `path`. These are listed as notes, and `shared save` refuses them.
- Unknown keys. These are listed as problems.
- A project's `worker` and `backups`. Its `allow_push` is never turned on from the file, because pushing from your computer is your choice.
- Skill files outside the board.
- A `role` that differs from your board's. A board keeps the kind it was made with.

**How a setting is matched.** Each setting is matched on its own. Projects, templates and each repository's fields are matched one by one. Your board records, in `config.json`'s `shared_setup` entry, the shared value as last written there. A value still equal to that record follows the file, and a different one is yours. A setting the file no longer has goes back to the default, unless you changed it. The ticket prefix, the approvals, the branch pattern and a repository's base branch stay as they are, since a board cannot work without them. A project the file no longer has stays on your board until you remove it yourself, since tickets may belong to it.

**Stages.** The four stage keys are checked together after the merge. If yours and the shared ones do not make a valid board, your stage settings stay as they were and the problem names the `--take` that takes all four.

**Finding the file.** The file you named (`--file`, remembered) comes first. Then `.branchdiff/settings.json` in the board folder, then one at the top of a board repository, in name order. It is read with `git show` from the base branch, `origin/<base>` before the local `<base>`, when the board starts and when you ask; nothing is fetched. A file outside any repository is read as it is.

**Repositories.** A repository is matched to your clones by remote, with the https, ssh and scp forms counted as the same. It is looked for in the board folder, its sub-folders and the folders beside it, as an import does. The repository holding the file may have any name on your board: projects and templates are read with your name for it. Another repository your board has under a different name is left alone and named, so you can rename it.

**The board's start.** The board follows the file on start only after you followed it once, so a file somebody commits never changes a board that did not choose to follow it.

**Versions.** `"v": 1` is the version of the file's format, not of branchdiff. An older branchdiff given a file of a newer format refuses it and says to update, rather than reading half of it.

</details>

### Moving between pages

Every page has a **Switch** button (grid icon) in its header menu row. Press `g s` or `Ctrl`/`Cmd`+`K` to open the same panel from the keyboard. It lists every branchdiff page running on the computer, grouped as **Boards** (with how many tickets need you), **Reviews and diffs**, **QA**, and **Stats, Guide and Changelog**. The page you are on is marked and the most recently used come first. Type to filter by repo, branch, PR or ticket. A click opens the page in the same tab; `Ctrl`/`Cmd`-click, middle-click or a long press opens a new tab. On a phone the panel is a full-height sheet with large rows; on a desktop it is a popover.

Over [phone and tablet remote access](#use-branchdiff-from-your-phone) every row works too, so two taps reach another board, a review, a QA round or Stats. A page that is not shared yet is shared when you tap it. The panel also shows whether remote access is on, with a **Remote settings** link that opens the Remote dialog on the board.

<details>
<summary>Technical breakdown</summary>

The panel reads `GET /api/switcher` on the server you are looking at. It lists the healthy entries of `~/.branchdiff/registry.json` (the same ones `branchdiff list` shows, probed with a one second cap) plus, for each board, a ticket count taken from that board's own `/api/yard/board`. The route sits behind the same remote gate as every other route and returns no secrets and no paths beyond what `branchdiff list` prints. Rows sort by last use inside each group; filtering is client-side. The shortcut is ignored while you type in a field. Remote links swap the host for the tailnet name and keep each row's port; a row whose port is not shared is shown disabled when the page itself is remote, and stays a plain link on the computer.

</details>

### Where the time and money went

A ticket's **Stage times** section shows when it worked, waited for you, hit a usage limit, was paused or queued, as one bar with a legend, a **Per lane of the board** table, a **Per stage** table (with AI runs and tokens: in, out and cached, or "not reported" where your AI tool does not say) and **Every run and wait** (with the moments such as paused, approved or answered in each wait). **Accounts and spending** shows, per account, the tickets, runs (and how many ran as a backup), time, tokens, limits hit, last use and cost, and the cost per model. **What happened** names the account of each run.

The header's **Usage** view (next to Board and Plan) has three panels, all following the project chip:

- **AI accounts and spending** — the same table over every ticket shown.
- **Time per lane** — for each lane: Working (a worker ran one of its stages), Waiting (queued, held, for your approval or answer, a usage limit, paused), In all, and its Share of all the time.
- **Time per ticket** — every ticket that has run, grouped by project (the repositories a ticket works in), with a one-line spend per account on each ("work $3.40 · personal $0.72"); tap a bar segment to see its stage, a row to open the ticket.

An account is the account profile that ran the stage; a run without one shows the tool's own config folder name (Claude Code's `CLAUDE_CONFIG_DIR`), otherwise the tool's name. Models and tokens come from Claude Code's result, and a run that never recorded them is shown as "not recorded", never guessed. For usage from reviews, QA and videos too, see [Where to see AI usage and cost](#where-to-see-ai-usage-and-cost).

Every chat message, note, question and code block has a **Copy** button (always visible on a touch screen), and text you select in the chat, the live view or the worker output is not replaced while you hold it. A fold you open or close inside a ticket stays that way across refreshes and when you reopen the ticket.

<details>
<summary>Technical breakdown</summary>

In `board.json` a history entry of a worker run has `secs` (start to end), `account`, `usage` (`in`, `out`, `cached`), `tokens` and `models`; a ticket has `marks` (newest 200 moments: started, stopped, paused, resumed, yard paused, yard resumed, approved, answered, changes requested, retried). A wait is a gap of 5 s or more between runs, named from how the run before it ended and the marks in the gap (account limit, waiting for you, paused, otherwise queued). When the board server starts, a run with no recorded usage is filled once from its section of the stage log: exactly one Claude result line fills `usage`, `tokens` and `models`, anything else sets `models` to `null`; the account is never filled for an older run. Folds nested in a ticket are keyed by ticket, section and the fold's own name, so a refresh that changes counts or order cannot close them.

</details>

## AI team — several boards on one instruction

Give one instruction, and get finished work back with one short report. A team is a lead and members, each with a [board](#yard-a-ticket-board-your-ai-tool-works-through) of its own: a developer board, a tester board, a writer board. The lead plans, the members do the work, and you approve the plan and what goes out. You make a team with one command and choose how much it may decide without you.

**You may not need one.** For one kind of work, a single board does the job. A team is for work that passes from one kind of person to another.

### Watch one first

`branchdiff team demo` (`--no-open` only prints the address), or **Watch a demo team** on the team page, shows one instruction from start to report in about 2 minutes. You take part: the yes to the plan and to a finished text are yours. It uses no AI tool, no account, no internet and no AI run, and it does not count as one of your teams.

It goes on only while the page is open and in front; **Next** goes faster and **Pause** stops it. Come back later and it is where you left it. **Remove the demo**, or `branchdiff team demo --remove`, takes away exactly what it made.

### Create your first team

1. Run `branchdiff team`. With no team yet it opens a page with **Create a team**.
2. **Choose:** answer **What do you want done?** You see the ready-made teams that fit, each with who is in it and how many AI runs one instruction takes. **Show all** lists every one. Teams you saved, and those your repositories share, are there from the start. Below them you can also describe your company, start blank or watch the demo.
3. **Name and connect:** give it a name, in any script, like আমার দোকান. Pick your project if some members work on code, and pick an AI tool for each member if you want other than your usual one.
4. **Check** what will be made, then **Make the team**. Until that button nothing is made. **Back** keeps what you entered.
5. **Start the team.** This uses no AI run by itself.

**Describe your company.** Write a few sentences about what you do and what you want help with; one AI run drafts a team, with a kind of board of its own where none fits. You see first which AI tool reads your text. The draft opens in the designer below, and nothing is made before you say so. It then lands **paused**, and its first page about your business waits for you to check it: no member reads it before you saved it. In a terminal: `branchdiff team draft "<your company>"`, then `team draft --apply`.

**Make it yours.** Under **Choose**, **Start blank** or **Change this team** opens the designer: who is in it, what kind of board each one has, its stages, the usual order, limits, next-task rules and house rules. A line at the bottom counts members and AI runs while you change things.

- **A kind of board that is missing** you make right there.
- **Limits** go from the usual value to a more careful one. More room is your own choice in Setup, once the team is there.
- **Save as a ready-made team of mine** at Check keeps it for the next time. AI tools, accounts, folders and what members may read stay behind: they are yours and this computer's.
- A team that a repository shares cannot be changed here, so it keeps following its file.

From your phone you can pick a project branchdiff already knows; typing a folder works only on the computer.

Or in a terminal:

```bash
branchdiff team preset list                                           # ready-made teams
branchdiff team preset check my-team.json                             # what is wrong with a preset file, and its AI runs
branchdiff team init "Acme" --preset startup --repo . --dry-run       # who, where, and how many AI runs; changes nothing
branchdiff team init "Acme" --preset startup --repo .                 # make it (--keep-sessions also keeps every AI session in full in your work record)
branchdiff team show                                                  # members, stages and settings
```

| Preset | Members beside the lead | AI runs for one instruction, about |
|---|---|---|
| `startup` | Developer, Tester | 11 |
| `software-company` | Product manager, Designer, Developer, Tester, SEO | 18 |
| `content-studio` | Researcher, Writer, SEO | 11 |
| `personal-assistant` | Inbox, Projects, Social | 5 |
| `content-channel` | Scout, Scriptwriter, Producer, Publisher; [from a niche to a published video](#a-content-channel-that-runs-by-itself) | 11 |
| `social-media` | Creator, Pictures; fits every plan, [also in Bangla](#posts-and-comments-in-bangla) | 5 |
| `agency` | Researcher, Designer, Writer, Marketing | 13 |
| `shop-marketing` | Researcher, Writer, Designer, Marketing, Sales; [the lead checks first](#let-the-lead-check-results-first) | 17 |
| `several-tools` | Developer A, Developer B, Tester | 17 |
| `ai-model` | Data, Trainer ([teach a model one job](#teach-a-model-one-job)) | 10 |

- **The number is for one time through.** When a stage that checks sends work back, the stages it goes through again count again. The [limits](#limits-on-a-day) stop it at the number you set.
- **More members than your plan has room for?** Choose who joins, on the page or with `--members inbox,projects`. The rest can join later.
- **Personal assistant** works with nothing connected: tell it what is going on, name a [folder of mails](#read-mails-and-other-texts-from-outside), or tick [your mail](#let-a-member-read-with-a-connector-like-your-mail) later. It brings three [routines](#give-work-at-set-times), switched off. Everything it writes is a draft in your Outbox.
- **Your project stays where it is.** The boards go in `~/branchdiff-teams/<team>/` (or `--folder`). Members that work on code need a repository: `--repo <folder>`, once for each.
- **A board you already have** can be a member: `--map developer=~/code/shop`. It keeps its tasks.
- **An AI tool for each member:** on the page under **Setup → Members**, or `team member set developer --tool codex`; `--tool usual` goes back to the one you use everywhere. `--profile <name>` picks one of your AI accounts for it. A tool that would stop to ask at every command cannot be chosen, and the list says why.
- **Change it later:** **Setup → Members** on the team page has these commands ready to copy. `team member add writer --role writer`, `team member set developer --stages plan,build,verify`, `team member remove tester`. `team delete acme` forgets the team; every board and task stays. Taking a member out and deleting a team are yours alone, because the team's limits end with them. A worker of a board, a routine and a connected AI app are refused. An AI tool with a terminal can type the command, so keep its question before each command on.
- **Save yours for next time:** `team preset save "My studio"`. A preset holds members, stages and settings, never folders, tools or accounts.
- **The file of a ready-made team changed?** [Compare it with your team](#bring-a-changed-preset-into-a-team) and take what you want.
- **Suggest yours to everybody:** choose it under **Choose** and press **Suggest this team**, or run `team preset share my-studio`. You see the whole text first. It opens a public form on GitHub with the text in it (a long one you paste), and nothing is sent before you press the button there. A text that names a folder of your computer is stopped, and secrets branchdiff can recognise are masked; read it all the same.

### Bring a changed preset into a team

A preset file is read when a team is made. When the file changes later, see what is different and decide on each change:

```bash
branchdiff team preset diff my-team.json            # what would change; changes nothing
branchdiff team preset apply my-team.json           # shows each change and asks: yes or no
branchdiff team preset apply my-team.json houseRules --seen 3f1c9a7b2d4e6081    # one change, without the questions
```

- **It compares** names, stages and house rules of members, new members, the usual order, house rules, next-task rules, settings and routines. What the file does not name stays as it is.
- **Nobody is taken out.** A member that is not in the file is named, with the command that takes it out. Its board and its work stay until you do that.
- **A new member** joins like any other: with a board of its own, and only when your branchdiff plan has room. One that works on code needs `--repo <folder>`.
- **A new routine comes switched off,** and a setting that lets the team do more than usual is named and left out.
- **Your yes is for the change you saw.** If the file or that part of the team changed since, it is refused and shown again.
- An AI tool with a terminal may run `diff`; a connected AI app (`connector add`) is given the command to show you. Only you can `apply`.

### Give an instruction and approve the plan

1. On the team page, write what you want under **Give an instruction** and press **Ask for a plan (1 AI run)**.
2. When the plan is ready it shows under **Needs you**. **Read the plan**: what the lead assumed, each task with who does it, and the AI runs for all of it.
3. **Change** a task, **Leave out** one, or **Add a task**. The number of AI runs follows at once.
4. **Approve and start**, or say what is not right and **Send back**. **Close without doing it** ends the instruction; nothing was made.

Nothing starts before you approve, unless you chose **Light** or **On its own** for how much the team decides.

```bash
branchdiff team do "Add a dark mode to the settings page" --tag spring --due 2027-03-01
branchdiff team do "Fee export" --tracker APP-123             # the card in your tracker: names the branches and pull requests
branchdiff team plan show                                     # the plan that waits, and the command that approves it
branchdiff team plan edit ACMLEA-2 --item b --stages plan,build
branchdiff team plan approve ACMLEA-2 --seen 3f1c9a7b2d4e6081 # the plan you read
branchdiff team plan revise ACMLEA-2 "No newsletter, only the page"
branchdiff team plan reject ACMLEA-2 "Not needed any more"
```

- **You approve what you read,** the stages of each task included. If the plan or a member's usual stages change meanwhile, you are asked again.
- **The lead asked something too?** Answer it, or approve the plan as it stands.
- **A task you took yourself** can be given to a member again until you approve.
- **More AI runs than you have left today** is a warning, not a stop: the rest goes on tomorrow.
- **Two tasks that change the same project** run one after the other. When another open instruction changes it too, the page offers **Start after that one**.

<details>
<summary>Technical breakdown</summary>

The lead writes `proposal.json` in its task's folder. Before you see it, branchdiff checks it: an unknown member, board, project or stage, tasks that wait for each other in a circle, a missing title, more tasks than `maxTasks`, a task that sends code away, or a folder of your computer in a text. A plan with a problem goes back to the lead once with the reason; the second time you are asked.

An approval is stored with the time and a fingerprint of that exact file. Any other content, also after a change by hand or a new run of the plan, needs a new approval. How much the board, a project or a task may do by itself does not matter here; only the team's own setting does.

Only you approve. A worker of a board, a routine and a connected AI app are refused. When one of them says that a stage is done, or you stop an instruction while a result waits for you, the result still waits for your approval. An AI tool with a terminal can type the command, so keep its question before each command on. This guards against mistakes. It is not a wall: a program that runs as you can do what you can.

</details>

### Choose who takes part

Not every job needs the whole team. Under the instruction pick one:

- **The lead decides** (usual): the lead plans with the members the job needs.
- **Only these:** tick the members. The lead is told about nobody else. The page shows about how many AI runs that takes before you send it.
- **One member ticked:** the task goes straight to that member. There is no plan and no report by the lead, which saves 2 AI runs. A member that works on several projects still gets a plan, because somebody has to say which project.

The plan says who takes part and who is not needed. You can leave a member out there, or give one a task. After your approval you can still leave a member out while none of its tasks has started; a task that waited for its work then waits for the work before that.

```bash
branchdiff team do "Fix the login" --members developer,tester
branchdiff team do "Shorten the welcome text" --members writer      # one member: no plan
branchdiff team plan edit ACMLEA-2 --leave-out tester
```

### Teach a model one job

A free, open model can learn one narrow job of yours, for your own use: sort messages into five kinds, fill a form from a text, write product lines the way you do. It runs on your computer afterwards and costs nothing to ask.

**Try this first:** give good instructions and two examples to the AI tool you have. If that is good enough, you need no training. The team says so too, when it is.

**You need**

- at least 50 good examples, and 20 more for the exam
- a Mac with Apple silicon, or a computer with an NVIDIA card; `branchdiff doctor --for model-training` says what is missing
- a few GB of disk space

**Do it**

1. Make the team: `branchdiff team init "Sorter" --preset ai-model`, or choose **AI model** on the page. It fits every plan.
2. Give the instruction: "Teach a model to sort our support messages into delivery, refund, password, invoice and other. Examples are in the file."
3. **Look at 20 examples.** The Data member brings them together, sets the exam aside and shows you 20. Send back what is wrong: a model learns your mistakes too.
4. **Choose the model.** You get up to three that fit your computer, with size and licence in plain words.
5. **Start the training.** After a trial of a few minutes you see how long it takes. It is a [long job](#long-jobs): it goes on when you close the page, and you can stop it and go on.
6. **Read the comparison.** The new model, the one it started from, and the way you do it today take the same exam. "Not better" is a possible result, and is called that.

```
your examples ──▶ Data ──▶ 20 for you to look at ──▶ Trainer: choose ─ trial ─ train ─ pack
                   │                                                            │
                   └── exam, set aside, the Trainer never sees it ──▶ Data: judge ──▶ report
```

**Where examples come from**

- your own accepted work: [Use it to teach a model of your own](#use-it-to-teach-a-model-of-your-own)
- files you give, and public sets with an open licence
- never from an AI tool that makes up missing answers: those are a task for you

What each AI tool's terms say about its answers is shown beside its tick; they stay out until you tick them.

**Too large for your computer?** The team writes a folder and one page of steps for a rented one. You do that by hand; branchdiff uploads nothing.

<details>
<summary>Technical breakdown</summary>

The exam lies in the Data board's folder under `.branchdiff/yard/exam/`. It is in no task folder, export or work record, and only the two stages that set it aside and use it are told where it is. Checks without AI look for a case, or a near copy (four fifths of the words), in the task's files, its handoff and its feedback, and in every file the training reads, before you can start it. What they find is told as a number and a file, never as the question. Before the scores count, the exam must be the one that was set aside. This stops mistakes, not a program written to get around it.

Only adapters are taught (LoRA, QLoRA): small additions to a model. Models and saved states are in `Models/` beside the team's boards, never in git or in **Finished work**. `doctor --for model-training --python <program>` asks the Python you installed the training program in; `--json` adds `machine` with memory, free memory, disk and graphics card, and `unknown` where the system does not say.

On a larger plan a Researcher (public sets) and a Developer (building the model into your program) are useful extra members: `branchdiff team member add`.

</details>

### Posts and comments in Bangla

Say it where you ask: "Write a LinkedIn post in Bangla about our new office", or "Comment on this post in Bangla: ...". Nothing has to be set, and the next post can be in English again.

The skills for content know what Bangla needs in their place: `linkedin`, `facebook`, `youtube`, `instagram`, `tiktok`, `comment`, `comment-answers`, `profile`, `first-message`, `preview-picture`, `video-script`, `post-plan` and `reuse`. The skill `bangla` has the rest: everyday standard Bangla, আপনি or তুমি, দাঁড়ি, digits and prices, spelling, and free fonts that hold every joined letter.

You write differently? Save your own page, and it takes the place of ours: `branchdiff team knowledge set skills/bangla --file my-bangla.md`. A person who speaks Bangla should still read each text before it goes out.

### Words branchdiff uses

Each word means one thing, on every page and in every command.

| Word | What it means | Not to be mixed up with |
|---|---|---|
| **branchdiff account** | Your sign-in at branchdiff. It holds your plan and counts AI runs | AI account |
| **AI account** | Your login at an AI tool, like Claude Code or Codex | branchdiff account |
| **Account profile** | A name for one AI account on this computer, with its tool and folder (`yard worker` in a terminal) | |
| **Your own setup** | The AI tool and login you use outside branchdiff. It needs no profile | |
| **Main account**, **backup account** | The AI account work starts on, and one that takes over | |
| **Usual account** of a ticket | The one it runs on where a stage has no account of its own: the ticket's, else the project's, else the board's | The account of a stage, which is the main account for that stage |
| **Usage limit** | What an AI tool allows your AI account; the tool sets it | Limit on AI runs |
| **Limit on AI runs** | What your branchdiff plan, or you for a team, allow in a day or month | Usage limit |
| **Your team's own limit** | The most AI runs, or dollars, you allow an AI team or one member in a day. You can raise it or choose none | The limit of your branchdiff plan; a usage limit |
| **AI run** | One stage done by an AI tool | |
| **Voice folder** | A folder searched for narration voice models (`voice folder`) | The video's output folder |
| **Pull request** | A request to merge a branch, on GitHub, Bitbucket or GitLab. GitLab calls it a merge request, and branchdiff says so once where it helps | Merge request, GitLab's own name for the same thing |
| **Connector** | Something added to an AI tool so it can use another program or service (technical name: MCP server). branchdiff can be one | AI tool |
| **Ability** | One thing a connector can do, like "read messages" | **Connector**, which can have many |
| **AI team**, **lead**, **member** | Boards that work together: the lead plans, members do the work | Colleagues, who share a setup with **Shared setup** |
| **Draft** (of a team) | A team an AI wrote down from your description. Nothing of it exists before you make it | The writer's stage "draft"; **Demo team** |
| **Ready-made team** | A team to start from: its members, stages and settings, from branchdiff or saved by you. Commands call it a preset | **Draft**, which an AI wrote down for you |
| **Demo team** | A team that only shows how one works. Nothing in it is real | Your teams; a demo ticket, which plays on a board |
| **Instruction** | What you ask of a team. The lead turns it into a plan | Task |
| **Plan** (of a team) | The list of tasks for one instruction, which you approve | Your branchdiff plan: Free, Pro, Automation |
| **Task** | One piece of work on a member's board. A developer board calls it a **ticket** | Instruction |
| **Stage** | One part of a task, like planning, writing or testing | Step |
| **Already done** | You close a whole ticket because its work is there already | **Mark stage done**, for the one stage it is at; **Skip**, which closes it without the work |
| **Step** | One small action of the worker inside a stage, like running a command | Stage |
| **Boards of other tools** | Boards another program keeps in a file branchdiff can read. Stats shows them, read-only | Your boards, which branchdiff works on |
| **Kind of work** | Which stages a new task gets: feature, bug, ... (`--scale`) | Size; **Kind of board** |
| **Kind of board** | What a board is made for: developer, writer, tester, ... Commands call it a role (`--role`) | **Kind of work**, which one task has |
| **Size** | How big a task is: small, medium or large | Kind of work |
| **Worker** | The AI tool while it does a stage | Member |
| **Context** | How much an AI tool keeps in mind in one run. When it is nearly full, the worker notes where it is and goes on in a fresh run | Usage limit |
| **Blocked** case | A test case that was tried and could not run. It says nothing about your change | **Failed** case, where the app did the wrong thing; **not run** case, which nobody tried yet |
| **Example**, **exam** | A request with its right answer, to teach a model; and the ones set aside to judge it, which it never sees | Test case, which tests an app |
| **Needs you** | What cannot go on until you act: an approval, a question, something that failed or that only you can settle | **Waiting**, **Late or due soon**, **Good to know** |
| **Waiting** | Starts by itself: when another task is done, a worker is free or a limit is over | **Held**, which needs you |
| **Tracker number** | The number a ticket has in the tracker your team uses, like APP-123 in Jira. It names the branch and the pull request; several tickets can share one | **Ticket number**, like DEVEL-1: branchdiff gives it, commands and messages use it, and no two tickets of a board share it |
| **Starts when you sign in to this computer** | On the list of boards and AI teams that your computer starts each time you sign in to it (`branchdiff at-login`) | Signing in to your **branchdiff account** (`branchdiff login`); a schedule of reviews (`auto cron`); the ready-made team `startup` |
| **Paused** | Nothing new starts until you press Resume: on one ticket, a board or a team | **Stop**, which ends the running stage now; **Waiting**, which goes on by itself |
| **Running now** | Everything branchdiff does on this computer at this moment: teams, boards, long jobs, reviews, QA and open pages (`branchdiff running`) | **Instances**, which are only the open pages |
| **Pausing** | Paused, while the stage that was running still finishes | **Paused**, where nothing runs any more |
| **Late or due soon** | Its day has passed or is at most 2 days away, whoever has to act | **Needs you** |
| **Good to know** | What a team tells you with nothing for you to do | **Needs you** |
| **Outbox** | Texts your team wrote to be posted or sent, waiting for you | **Needs you**, which lists everything that waits for you |
| **Fenced** task | A task that reads text from outside, like mails: its AI tool has no terminal, no web and only its own folder | Paused; a **separate copy** of the code |
| **Reading list** | What one member may read with the connectors of its AI tool; empty until you tick something | A folder it reads for one task; **Let through** |
| **Let through** | Your yes to pass a text of a fenced task to another task, after you read it | **Approve**, which is for a plan, a stage, a proposal or a text that goes out |
| **Knowledge** | What you tell a team about your business once, for every instruction | House rules, which say how to work; a file given to one instruction |
| **Facts** | The page of the knowledge with prices, offers and rules | |
| **Skill** | A page that says how to do one kind of work, for an AI: branchdiff's or your own | **References**, which are examples of your texts |
| **Toolkit** | What a member needs for one kind of work, like checking a website: a skill of branchdiff and the connector it works with | **AI tool**, like Claude Code; **Skill**, which is only the page that says how |
| **Long job** | A command you start that runs for hours beside the board, with no AI tool. It is the whole of one stage | Worker; AI run |
| **Review settings** | How reviews, `auto` and QA run (`branchdiff settings`) | **Board settings** |
| **Board settings** | How one ticket board works, kept in its own folder. The part others follow is the **shared setup** | **Review settings** |
| **Migrate** | Bring files from an older version to the places this version uses (`branchdiff migrate`) | **Update**, which installs a newer branchdiff; moving a board or team to another computer (`export`, `import`); the `migrate` line of a QA database copy |
| **Safety copy** | What `branchdiff migrate` copied before it moved anything | **Backup account**, an AI account that takes over |
| **Shared team** | The team in your repository's shared file; each person has their own copy of it | Shared setup, which is one board's |
| **Lead check** | The lead reads each result against your instruction and your Facts, before its report | Your own yes to a text; a code review |
| **Digest** | A page branchdiff works out by itself: done, waiting, approved and not sent, used | **Report**, which the lead writes about one instruction |
| **Post without asking** | What one member writes for one place goes out [with nobody reading it first](#post-without-asking) | **Post at its time**, where you read and approved the text |
| **Posting place** | Where an approved text can go: one branchdiff brings, or [one of your own](#your-own-posting-places) | The folder a board's checkouts are in |
| **Post at its time** | An approved text goes out by itself at the minute [you gave it](#let-a-text-go-out-at-its-time) | **Routine**, which gives your team work at set times |
| **Proposal** | Knowledge, a house rule or a routine that an AI tool [would like your team to have](#let-an-ai-tool-propose-what-your-team-should-know). It counts only after your yes | A **plan**, the tasks for one instruction; **Next-task rule**, which proposes a task; **Draft** of a team |
| **Routine** | The same instruction [at set times](#give-work-at-set-times) | **Next-task rule**, which waits for a member to finish; a **schedule** of `branchdiff auto`, which reviews pull requests |
| **Next-task rule** | "When this member finishes, propose that task" | Follow-up run |
| **Follow-up run** | A short AI run that applies your note to a finished stage | Next-task rule |

### Share a team with other people

Everybody who works on the same code can have the same team: the same members, order and rules, each on their own computer with their own AI tools and accounts. It is one file in your repository, `.branchdiff/settings.json`, the same one that holds a [shared board setup](#shared-setup-one-file-your-team-keeps-in-git).

```
you: your team  ──shared init──▶  .branchdiff/settings.json  ──commit, merge──▶  main branch
                                                                                  │
colleague: their team  ◀──────────────── init --from, later each start ───────────┘
           (own AI tools, own accounts, own changes stay theirs)
```

**You**, once your team is as you like it:

```bash
branchdiff team shared init --dry-run     # read the file first
branchdiff team shared init               # write it into the repository
git add .branchdiff/settings.json && git commit -m "Share our AI team"
```

**Everyone else** gets the repository and makes the team from it. On the page, **Create a team** offers it as the first choice. Before anything is made you read every instruction the file gives to the AI: house rules, what each stage of its own kinds of board does, and next-task rules. Characters nobody sees are written out. In the terminal:

```bash
branchdiff team init "Shop" --from ~/code/shop/.branchdiff/settings.json --dry-run
branchdiff team init "Shop" --from ~/code/shop/.branchdiff/settings.json
```

After that a `git pull` is enough: the team takes what changed each time it starts.

- **What you change stays yours.** A name, the stages of a member, the order, the house rules or the next-task rules you changed are kept. **Setup** → **Files and sharing** → **Shared team** lists them with **Use the shared one** (`team shared sync --take houseRules`).
- **Limits are the most anyone may set.** You may set less, never more.
- **Nobody joins or leaves by itself.** A new member shows as **Add Tester** (`team shared add tester`), one that is gone as **Remove Tester (its board stays)**.
- **Smaller plan than the team?** Nothing is made; it names the members, and you choose: `team init "Shop" --from <file> --members developer`.
- **Changed your team and want everyone to have it?** `branchdiff team shared save`, then commit.
- **Stop following:** `branchdiff team shared leave`. Everything stays as it is. A single board you took off the file (`yard shared leave`) stays off it too.
- **Everybody starts from the same code:** each member that works on code takes the start branch, branch pattern, copied files and linked folders the file gives a repository, whatever branch you have checked out. It does not need a `board` in the file for that. Install commands stay your own. A team you made earlier takes them once, with `branchdiff team shared sync`; tasks that have begun keep the branch they started from.
- **Members that differ are named:** when two members work on one repository with another start branch, or other copied files or linked folders, `team show`, `branchdiff doctor` (in the folder of a board) and **Setup** → **Files and sharing** say who has what and give the command that makes it even. Wanted it like that? Leave it.
- **Ticket numbers do not clash:** a new board keeps its own ticket prefix when another board here uses the shared one already.

<details>
<summary>Technical breakdown</summary>

A complete file, small enough to write by hand:

```json
{
  "v": 1,
  "boards": { "developer": { "role": "developer", "autonomy": "gated" } },
  "team": {
    "_comment": "Notes go in keys that start with _",
    "name": "Shop",
    "lead": { "key": "lead", "title": "Lead", "role": "lead", "stages": ["plan", "dispatch", "report"] },
    "members": [
      { "key": "developer", "title": "Developer", "role": "developer", "stages": ["plan", "build", "review"], "board": "developer" },
      { "key": "writer", "title": "Writer", "role": "writer", "stages": ["draft"] }
    ],
    "order": [{ "member": "developer" }, { "member": "writer" }],
    "houseRules": ["Prices in euro.", "Write for people who are new here."],
    "nextRules": [{ "when": { "member": "developer", "outcome": "done" }, "then": { "member": "writer", "title": "Tell people about {task}" } }],
    "settings": { "maxRunsPerDay": 20 }
  }
}
```

`board` names the entry of `boards` that member's board follows. The copy on the main branch counts, not the one in your folder. An AI tool, an account, a backup account, a folder or a command in the file is named and left out, and so is any setting that would let the team do more than usual. A file that is gone or broken changes nothing.

`branchdiff team shared status` says what following would change; with `--json` your AI tool can read it.

</details>

### Move your team to another computer

```bash
branchdiff team export acme --dry-run            # what would go in
branchdiff team export acme --tickets            # one file; leave --tickets out for the setup alone
branchdiff team export acme --with-numbers       # also the monthly figures of your business
# on the other computer
branchdiff team import team-acme-2027-01-10.tar.gz --repo ~/code/shop --dry-run
branchdiff team import team-acme-2027-01-10.tar.gz --repo ~/code/shop
```

1. **Push the branches of unfinished work first.** Code is not in the file; without its branch a task starts again. `--out <file>` names the export; a file that is there already is never written over.
2. Import it. `--repo` names a folder of your code (repeat it for more); branchdiff finds out which project it is. A team of that name that is there already is never touched: bring this one in with `--name "Acme 2"`.
3. The team is there, **paused**, with the times of its [digest](#get-a-digest). **Needs you** on the team page lists what is left to settle, like a missing folder.
4. **Set again what belongs to you or to one computer,** if you use it; the import names it: AI accounts that take over (`branchdiff team set backups`), posting places and connected services, toolkits, what members may read, and the extra folder for finished files. Did it start by itself when you signed in there? Then the import gives you the command to have that here too.
5. `branchdiff team start`, look at it, then **Resume team**.

| You want to | Use |
|---|---|
| Work on with the same team and tasks elsewhere | `team export --tickets` |
| Start the same kind of team for something new | `team preset save`, then `team init --preset` |
| Let colleagues have the same team | [Share a team](#share-a-team-with-other-people) |
| Let colleagues use the same board setup | [Shared setup](#shared-setup-one-file-your-team-keeps-in-git) |

<details>
<summary>Technical breakdown</summary>

Never in the file: folders of this computer, account folders, commands (setup, notify, workers), sign-ins, your work record, and your approvals, so an open plan asks again. Files your team made are copied as they are; look through them before you give the file to someone.

Never taken from a file: anything that runs a command, a folder (an account folder too), pushing, and settings that let the team do more than usual (**Light**, **On its own**, higher limits). Each one left out is named, and `--dry-run` shows every text your members would follow before you say yes. A preset follows the same rule. Boards get new ids and every link between tasks is changed with them. If any board cannot be brought in, nothing is.

</details>

### Which account is which

Three things are called an account:

```
Your branchdiff account        one sign-in for this computer: your plan, and the count of AI runs
        |  lets a stage start on
        v
An AI account                  your login at an AI tool (Claude Code, Codex, ...): its own usage limit and bill
        |  picked for each stage by the first of these that names one
        v
The task  >  its project  >  the member's board  >  the team (backups only)
        |  and when that account is at its usage limit
        v
Backup 1  >  Backup 2  >  ...  >  the work waits until an account is back
```

| You want to | Do this |
|---|---|
| See who works on which account now | Team page: **Setup → Accounts and tools → AI accounts**. One board: its **Setup → AI accounts**. Terminal: `branchdiff team status`, `branchdiff yard worker` |
| Give one member another AI tool | Team page: **Setup → Members → AI tool of each member**, or `branchdiff team member set writer --tool codex` |
| Add a second login of the same tool | On that member's board: **Setup → AI accounts → Add an account** ([how](#backup-accounts)) |
| Name what takes over for everybody | `branchdiff team set backups codex` |
| Name what takes over for one member only | On that board: **Setup → AI accounts → Who works, and who takes over** |
| See your plan and AI runs | `branchdiff account` |

### When an AI account is at its usage limit

Every AI plan has a usage limit. Name what takes over, and the team goes on by itself, also with another AI tool.

1. On the team page open **Setup → Accounts and tools → AI accounts**. It shows each account, who works on it, and whether it is ready or **at its usage limit until 5:00 pm**.
2. Under **When an account is at its usage limit, go on with** pick an AI tool and press **Add**. Up to 4, tried from the top.

An AI tool can name one too, but only an AI tool or account profile that is on this computer already. **Each one reads your work and may cost money,** so look at the list now and then. No file from elsewhere brings one: after an import, or for a team made from a file, name it again; the answer shows the command.

```bash
branchdiff team set backups codex,opencode     # tried in this order
branchdiff team set backups none               # nothing takes over: work waits
branchdiff team status                         # which account is ready, and which at its usage limit until when
```

- **What is kept:** the files, the code and your chat. The stage goes on from there and does not count as a failed try. It is a new AI run.
- **What is not:** what the first tool remembered but wrote nowhere.
- **When the first account is back,** the next stage uses it again.
- **Nothing takes over?** The work waits and says until when. When the whole team waits, you get one message.
- **You see what a backup made:** in the task, in **Waits on**, and with the report.

<details>
<summary>Technical breakdown</summary>

A name is an AI tool or an account profile. For a tool, each board gets a profile of that name. An account profile has a folder of its own, is made on the computer only, and is never copied to another board: a member without it is named and goes on without it. The order of choice stays: the task's own backups, else its project's, else its board's, else the team's. See [Backup accounts](#backup-accounts).

</details>

### Next-task rules

"When the Writer finishes, propose a post for Marketing." A next-task rule writes that task down for you each time, and asks before anything starts. Proposing uses no AI run.

1. On the team page open **Setup → How they work → Next-task rules**.
2. Choose who finishes, what they finish (a task, one stage, or **gets stuck**), and who gets the next task.
3. Write its title. `{task}` becomes the title of the finished task. Press **Add the rule**.
4. When it happens, the plan shows under **Needs you**. Approve it, change it, or close it.

```bash
branchdiff team next add --when writer --member marketing --title "Write a post about {task}"
branchdiff team next add --when tester --outcome stuck --member developer --title "Help with {task}"
branchdiff team next list
branchdiff team next remove f1
```

- **The next member starts from the finished work:** it gets the files and, in the same project, the code.
- **Nothing twice:** each finished task is proposed once per rule, also when the team was stopped meanwhile.
- **No endless loops:** rules that go round in a circle are refused, and after 4 proposed tasks in a row (`maxChainDepth`) it stops.
- **Pause them all:** `branchdiff team set nextTasks off`. What finishes while they are off is not proposed later.

<details>
<summary>Technical breakdown</summary>

The lead's board looks for finished tasks while it runs and the team is not paused. A rule counts only tasks that end after it was made. A task whose plan already has work for that member proposes nothing. What a rule did, or why it proposed nothing, stands on the finished task under **Waits on**, and in `branchdiff team chain <task>`. A task cleared from its board before the lead's board looked is not proposed. When the lead's board is full, the proposal is tried again every minute.

A proposal has no report by the lead: the member's result is the end of it. When a member of a rule leaves the team, the rule stays and says that it does not work.

</details>

### Follow the work, stop it

After your approval branchdiff makes one task for each item on that member's board. This uses no AI run. Tasks start by themselves, in order; the lead writes a report when all are done. Open the instruction on the team page to see where each task is and who waits for whom.

| On the page | In a terminal |
|---|---|
| **Approve, start later**, then **Start the tasks**: only you start them | `branchdiff team plan approve ACMLEA-2 --seen <plan> --later`, `team plan start ACMLEA-2` |
| **Report now**: about what is finished; the rest goes on | `branchdiff team plan report ACMLEA-2` |
| **Stop this instruction**: first shows what it closes and what it pauses | `branchdiff team plan stop ACMLEA-2`, then with `--yes` |

- **Stop** closes tasks that have not started. A task at work finishes its stage and pauses. After that nothing of the instruction asks you any more. Finished work stays, and you can still send one task of it back.
- **A board could not be reached?** The answer names what is left. The same button or command finishes it.
- **When handing out stops halfway** (a member's board is missing, or your plan's number of open tasks is reached), the tasks made so far stay. Put right what the message names, then retry; no task is made twice.
- **A task you removed** is not made again.
- **Taking out a member** with unfinished work is refused and names the tasks. `--stop-tasks` stops them first.
- **Code stays on this computer.** A team's board never pushes: not from a card's stages, a project's own setting or **Open PR**.

### Read the report and find the files

When all tasks are done the lead writes a report of at most 300 words: what you have to decide first, then what is ready, what was assumed, and one thing to do next. Open the instruction under **Finished** on the team page, or run `branchdiff team result ACMLEA-2`.

- **Files for you:** **Look** opens one on the page, **Download** saves it. This works from your phone too.
- **The folder:** `~/branchdiff-teams/<team>/Finished work/<title>/`. The last version of each file is on top. Earlier versions and notes are in `Working notes`. When members who do not build on each other's work choose the same file name, you get every file, the later ones with a number.
- **It is your folder.** A file you changed there stays as it is, and a newer version gets a number. A file you deleted does not come back.
- **Each task shows what it left.** One that named no file reads "done without a result file"; look under `Working notes`.
- **Something is stuck?** The page says "Waiting on 2, 1 stuck". **Open it** to help, or **Report now**, or **Stop this instruction**.
- **Code** that was sent is listed with its pull request; the rest with its branch and the command that sends it.

<details>
<summary>Technical breakdown</summary>

The last stage of a task without a repository lists its files in `result.json`; a file that is missing, is a link or is outside the task's folder is ignored. `{"file", "replaces"}` names the earlier result it improves, also one of another task. When two tasks use one name without that, the later one is on top and the page says so. `.branchdiff/copies.json` in the folder remembers what branchdiff put there, with a fingerprint, to tell your changes from its own.

A report that is too long, missing, or ends with a question goes back to the lead once; the second time you are asked. A web page or drawing among the files opens in a closed view with no scripts and no network.

</details>

### Give files, and house rules

Add up to 10 files to an instruction, with **Add files** or by dropping them on the page: a price list, a photo, an old text. They are there before the lead starts. The team works from them, and text inside a file is never taken as an order.

**House rules** (Setup on the team page) are one text every member keeps to in every stage, for example "Write for people who are new here. Prices in euro." They have up to 4,000 characters.

One member can have rules of its own besides these, also up to 4,000 characters: choose the member under **For** above the text, or add `--member`. They travel with the team when it is shared, exported or saved as a preset.

```bash
branchdiff team do "Write our price page" --file prices.pdf --file photo.jpg
branchdiff team rules set "Write for people who are new here. Prices in euro."
branchdiff team rules set --member writer "Sign as the team."
```

### What your AI team may read and send

Two rules hold for every member: **what comes in from others is read behind a fence, and nothing goes out without your yes, unless you turned on [Post without asking](#post-without-asking) for one member and one place.**

```
 you write it                 others wrote it
 ────────────                 ───────────────
 Knowledge, Facts             a folder of mails, open issues,
 files you give               connectors you ticked
      │                            │
      ▼                            ▼
 any member                   one member, fenced: no terminal, no web
      │                            │
      │                            ├── Let through, after you read it ──▶ another task
      ▼                            ▼
 results, code                 drafts only
      └──────────────┬─────────────┘
                     ▼
        Outbox (texts) · pull request (code)
                     │ your yes, each time (or once, for one member and place)
                     ▼
   you press Post, give it a time, send it yourself, or tell your own AI tool to
```

| It wants to | What decides |
|---|---|
| know your prices and rules | [Knowledge](#tell-the-team-about-your-business-once): only you write it |
| read mails, issues, messages | [A folder you name](#read-mails-and-other-texts-from-outside) or [a reading list you tick](#let-a-member-read-with-a-connector-like-your-mail); empty until then |
| hand such a text to another member | You read it and press **Let through** |
| post, send, publish | Never by itself: it waits in the Outbox for your yes, and then for your press or [the time you gave that text](#let-a-text-go-out-at-its-time). Only where you turned on [Post without asking](#post-without-asking) is there no yes to each text |
| send code away | Your yes to each pull request |
| start by itself at 9 | [A routine](#give-work-at-set-times) you saved |

**What this cannot do.** The fence stops an AI that was talked into something by a mail. It does not make a wrong answer right, and it does not hold a program on your computer that means harm. A member without a reading list works with a terminal and may open the web, like your AI tool does when you use it yourself. So read before you say yes.

### Tell the team about your business once

**Knowledge** on the team page is what every member should know, so you write a price once and each of them uses that price:

| Part | What belongs there |
|---|---|
| **Facts** | Prices, offers and rules. The one place they are true: a member keeps to them even when a task says otherwise |
| **About the business** | What you sell, to whom, who else does, and how you talk to customers |
| **References** | Examples of texts, pictures and designs the way you like them |
| **Numbers** | Figures of each month: sales, visitors, costs |
| **Skills** | How to write for one place, or do one kind of work: [skills your members have](#skills-your-members-have) |

Start with prices and rules; the rest can stay empty. Texts, pictures and PDFs fit; save a table as CSV. Each stage that starts reads what is saved then, and a stage that is already running keeps what it began with.

Only you write it. Members and AI tools can read it and never change it; they can [propose something](#let-an-ai-tool-propose-what-your-team-should-know). When something else changes a file, your team goes on with the text you saved, and **Needs you** shows you both.

```bash
branchdiff team knowledge set facts "Bread rolls: 0.90 euro each. No discount over 10 %."
branchdiff team knowledge set business --file about-us.md
branchdiff team knowledge add references --file last-newsletter.md
branchdiff team knowledge list
branchdiff team knowledge restore facts          # back to what you saved before
```

A page you set with `--file` remembers that file. When it reads differently later, the team page and `team knowledge list` say so, and show what changed. Members go on with your saved text until you take the new one, with **Take the new one** on the page or the same `set` command again. Which file it is stays on this computer.

`team export` takes it along, but leaves **Numbers** out unless you add `--with-numbers`.

<details>
<summary>Technical breakdown</summary>

The files are in `~/.branchdiff/teams/<id>/knowledge/`, with the last 20 saved versions of each. A stage gets a copy of the saved versions beside its board, never the folder itself. A text can have 200 KB, a picture or PDF 10 MB, and there are at most 40 files. Links are not followed. `team knowledge show <page>` shows what something else wrote, and `team knowledge take <page> --seen <hash>` accepts exactly that text, `restore` puts yours back, and `remove` takes a page away. When you delete a team, its knowledge is moved to a `Knowledge` folder beside its boards.

</details>

### Let an AI tool propose what your team should know

An AI tool can propose several things together: knowledge pages, house rules (for all or for one member) and routines. They only wait. Tell the tool you chat with: "Read our price list and propose the facts, a house rule for prices and a weekly routine."

```
an AI tool proposes ──▶ Needs you ──▶ you read each one, with what it changes ──▶ yes ──▶ saved, as if you wrote it
                                                                              └─▶ no ───▶ gone
```

Open **Knowledge** on the team page: each proposal stands there with its text, what it would change, who wrote it and why. Say **Yes** or **No** to each, or **Yes to all shown**. In a terminal:

```bash
branchdiff team proposal add proposal.json                    # what an AI tool types; --help shows the file
branchdiff team proposal list
branchdiff team proposal approve p1 --seen 3f1c9a7b2d4e6081
branchdiff team proposal reject p2
```

- **Your yes is for exactly the text you read.** If the proposal, or what it would replace, changes meanwhile, you are asked again.
- **Nothing is read before that.** No member gets a proposed text, and an AI tool that asks is told only that something waits.
- **Never from outside:** a task that reads mails or other text from outside cannot propose anything.
- **The usual checks count:** a routine needs a limit on AI runs a day (a cost limit alone is not enough), and set times need a branchdiff plan that has them. What cannot be saved stays in the list and says why.
- Up to 10 at once and 30 waiting, a page up to 20 KB. What looks like a secret is masked.

### Skills your members have

A member that writes texts looks through [branchdiff's skills](#skills-branchdiff-brings) for places and everyday work, and follows the one that fits its task. You set up nothing.

**Use your own.** Under **Knowledge**, open **Skills**, change a page and save: your members now use yours. Add one for a place or a kind of work branchdiff does not know, like your own forum. **Use branchdiff's again** brings ours back.

```bash
branchdiff team knowledge list                                   # all skills, and which are yours
branchdiff team knowledge show skills/linkedin
branchdiff team knowledge set skills/linkedin --file how-we-write.md
branchdiff team knowledge set "skills/our forum" "Short, no links, say who you are."
```

To make one stage of a member always follow a skill, add it on that member's board, under its menu's **Stages and skills**.

### Have the finished files in a folder of yours

Finished files are in the team's own **Finished work** folder. To have them in one more place, like a folder you share with colleagues, name it in **Setup → Files and sharing** or in a terminal:

```bash
branchdiff team copy-to ~/Dropbox/Team
branchdiff team copy-to off
```

Each instruction gets a folder of its own there, with the finished files and never the working notes. A file somebody changed there stays, and the new version gets its own name. Everybody who can open that folder can read the files, so choose it with that in mind. It is set only on the computer itself and is in no export.

### Send what your team wrote

When a member finishes a post, a reply, an email or an ad, the text waits in the **Outbox** on the team page. You read it, approve it, and send it yourself, [post it with one press](#post-from-the-outbox), or [give it a time](#let-a-text-go-out-at-its-time). Nothing goes out that you did not approve, unless you turn on [Post without asking](#post-without-asking) for one member and one place.

```
To read ── you approve the exact text ──▶ Approved ── you copy it and send it ──▶ Sent
   ├─ Edit: your own words, which then wait for your yes
   └─ Turn down: with a reason the member writes it again; without one it is dropped
```

It works well on a phone: **Approve**, **Copy and open**, send it there, then **I sent it**. X, Threads, Bluesky, WhatsApp and your mail program open with the text already in place. LinkedIn, Facebook and the others do not take a text that way, so it is copied and you paste it.

```bash
branchdiff team outbox list
branchdiff team outbox show ACMMAR-3-1                # exactly as it would go out
branchdiff team outbox approve ACMMAR-3-1 --seen <hash>     # then names the command that posts it, where the place is connected
branchdiff team outbox edit ACMMAR-3-1 --file better.txt
branchdiff team outbox reject ACMMAR-3-1 "Shorter, and no emoji"
branchdiff team outbox sent ACMMAR-3-1
```

- **Your yes is for the text you read.** What a member changes afterwards does not count.
- **Characters nobody sees** are written out as ⟦U+…⟧, because they can hide words or turn them around.
- **Too long for its place:** a member is asked once to shorten it. If it is still too long you see "312 of 280 characters"; a paid account may allow more, so you decide.
- **A gap like [how to order]**, where a member had no fact, is named above the text until you fill it with **Edit**.
- **Several texts of one task** can be approved at once, after a question with their number and where they go.
- **A text with a day or time** asks for a second look when that has passed.
- **A change of Facts** a member proposes waits here too, with the old and the new words. Your yes puts it into **Knowledge**.
- **Too many a day:** after 20 texts of one member to one place in a day you are told so. Change it with `branchdiff team set maxSendsPerDay 5`.

### Make your team yours

Everything works as it comes. When your own work needs it, replace a part; the rest stays, and you can go back at any time. **Setup** on the team page is in six parts, **Members**, **Accounts and tools**, **How they work**, **Times and notices**, **Your say and limits** and **Files and sharing**, and it opens on this list:

| You want to change | Where |
|---|---|
| How a post, a comment or a reply is written | On a text in the **Outbox**: **Change how texts for LinkedIn are written**. Or **Knowledge → Skills**. Your page is used instead of ours, on every plan |
| Add a skill of your own, or one you found | **Knowledge → Add a skill of your own**, and paste it. Read a page from somebody else first: your members follow it |
| The stages of a member, and the skills each stage uses | **Stages and skills** on that member's board |
| Members, order, limits, routines | **Setup**, or [design your own team](#create-your-first-team) |
| Work with Figma, Jira, a browser, Sentry and more | Choose the skill in **Stages and skills**; under it stands how to set up the service, with the command to copy |
| A kind of board that does not exist | [Make your own role](#make-your-own-role) |
| Where an approved text can go, and what posts there | **Outbox → Posting places**: add, change or remove [your own](#your-own-posting-places) |
| The whole way from an idea to a post, picture or video | A [skill of your own](#automate-your-posting-with-skills) for writing, and one for posting |

### Post from the Outbox

Connect a service once, and an approved text goes out with one press of yours. No member, routine or connected AI app can press it. An AI tool you chat with can run the command for you, so tell it to only when you mean it.

| Service | What goes out | What it needs |
|---|---|---|
| `linkedin` | A post on your own profile, with one picture | Your own free LinkedIn app and an access key |
| `facebook` | A post on a Page of yours, with up to 5 pictures | Your own app, switched to **Live**: before that only you see its posts |
| `youtube` | A video, up as **private**; a comment under a video | Your own Google project and a client of the type "Desktop app" |
| `threads` | A post, words only | Your own app and an access key |
| `bluesky` | A post, with up to 4 pictures | An app password, never your real one |
| `telegram` | A message in your channel, with pictures | A bot of yours that may post there |

Open **Outbox** on the team page, **Posting places**. It has two parts: **Built in**, the services branchdiff posts to itself, and **Added by you**, your own places and the built-in ones you changed. Under **Built in** choose a service: it says where to get the key, with links. In a terminal:

```bash
branchdiff team outbox connect facebook                                             # says how to get the key
branchdiff team outbox connect facebook --account "My Bakery" --file key.txt        # then delete that file
branchdiff team outbox post ACMMAR-3-1 --seen 3f1c9a7b2d4e6081                      # one approved text, now
branchdiff team outbox disconnect facebook                                          # forget the key
```

- **Exactly what you read goes out.** After any change it needs a new yes.
- **Only to where you are connected.** A post for another channel, Page or group is never posted. The Outbox says why, and you send it yourself.
- **No answer from the service?** Then nobody knows whether it is out. branchdiff never tries again by itself: it asks you to look first.
- **Your limit counts:** at `maxSendsPerDay` nothing more is posted that day.
- **A video for YouTube** is a post with one video file; its first line is the title, the rest the description. It goes up as private. In YouTube Studio you say whether it is made for children, choose the preview picture and publish it.
- **Pictures go up from this computer,** on every plan, and only where the service allows that. Kind and size are looked at before anything is sent:

  | Service | Pictures with a post | Largest |
  |---|---|---|
  | LinkedIn | 1, JPEG or PNG | below 36 million pixels |
  | Facebook Page | up to 5, JPEG, PNG or GIF | 10 MB each |
  | Bluesky | up to 4, JPEG, PNG or WebP | 2 MB each |
  | Telegram | up to 5, JPEG or PNG; the text then has up to 1,024 characters | 10 MB each |
  | Threads | none: it takes a picture only from a public web address, and branchdiff puts your files on none. The page says so, and you post it yourself | |

- **Words for people who cannot see a picture** go along where the member wrote them (`alt` in its text); Telegram has no place for them. Where they are missing the page says for which picture. branchdiff never makes them up.
- **A photo can hold where it was taken.** It goes out as it is, so take that out first if nobody should know.
- **Copy and paste stays** for Threads with pictures, your own Facebook profile and groups, Instagram, comments on other services, and X, whose interface costs money for each post.
- **The keys stay on this computer,** in a file only your user can read, and never go into an export. An AI tool with a terminal runs as your user too, so connect only where you trust the tools you use. Keys for LinkedIn and Threads last 60 days: the place shows the day, and **Needs you** tells you before it ends.
- **A service turned a text down?** You read its own words too.

This is what the services' own documentation said on 26 December 2026.

### Your own posting places

DEV, your forum, your shop or an app of your company: a place that is not in the list is yours to add, on every plan. You can also change one of ours by using its short name, like `linkedin`; what you do not give stays as it was.

```
an approved text ──▶ a place of yours with this name? ── yes ──▶ your command posts it, or you copy it
                                  │ no
                                  ▼
                     a place branchdiff brings ──▶ its service, or you copy it
```

On the page: **Outbox → Posting places → Added by you → Add a place**. In a terminal:

```bash
branchdiff team outbox place add dev --name DEV --also dev.to --max 5000 --home https://dev.to/new
branchdiff team outbox place add dev --command "node /home/me/posting/dev.mjs"    # shows it; --yes saves it
branchdiff team outbox place try dev          # shows what a try would do; --yes runs it once with a sample text
branchdiff team outbox place list
branchdiff team outbox place remove dev       # ours is back, or the place is gone
```

`none` takes one part away: `--max none`. With no command it works as before: **Copy and open**, then **I sent it**.

**A command of yours that posts** can be any program: a script, or an AI tool that runs without a window with a [skill of yours](#automate-your-posting-with-skills). branchdiff starts it with no shell, in the folder where you gave it, and writes one line to its input:

```json
{"v":1,"id":"ACMMAR-3-1","place":"dev","kind":"post","text":"…","files":["/full/path/cover.png"]}
```

`subject`, `to` and `alt` (what each picture shows, in the order of `files`) come along when the text has them, and pictures and videos as full paths. **On a try it also has `"try": true`: your program must then post nothing.** One that does not look at that field posts the sample text for everybody to see. The last line it prints says how it ended:

| It prints | branchdiff |
|---|---|
| `{"posted":true,"url":"https://dev.to/me/my-post"}` | marks the text as sent, with the link (`url` can be left out) |
| `{"posted":false,"why":"the title is missing"}` | says why; you can post it again |
| anything else, a crash, or nothing for 10 minutes | does not know whether it is out. It asks you to look first and never tries again by itself |

A small one for DEV. It needs Node 18, works the same on macOS, Linux and Windows with WSL, and reads the key from a file only you can read. The first line of the text is the title.

```js
// dev.mjs
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
let raw = '';
for await (const part of process.stdin) raw += part;
const post = JSON.parse(raw);
const say = (answer) => console.log(JSON.stringify(answer));
const key = readFileSync(`${homedir()}/.dev-key`, 'utf8').trim();
const [title, ...rest] = post.text.trim().split('\n');
if (post.try) say({ posted: true });
else {
  const r = await fetch('https://dev.to/api/articles', {
    method: 'POST', headers: { 'api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ article: { title, body_markdown: rest.join('\n').trim(), published: true } }),
  });
  if (r.ok) say({ posted: true, url: (await r.json()).url });
  else if (r.status < 500) say({ posted: false, why: `DEV said ${r.status}` });
  // Anything else: no answer, so branchdiff asks you to look.
}
```

- **Only you, only here:** a command can be given or tried only by you, on the computer branchdiff runs on. It never comes from a repository, a ready-made team, an import, a skill or an AI tool, and goes into no export.
- **Your yes is for that command.** If its file was changed by hand since, nothing is started until you save it again.
- **Keys:** variables that look like a key or password are not passed on. Read them from a file.
- **branchdiff still checks:** approved, exactly what you read, no gaps, not too long, your limit of the day, and never twice.

### Automate your posting with skills

Two pages of your own make a whole posting line, and both are plain text you can change or take away:

```
an instruction or a routine ─▶ a member writes, by your skill for the place ─▶ Outbox ─▶ your yes ─▶ your posting place ─▶ out
```

1. **How it is written:** a skill with the place's short name, like `dev`. Members read it when they write for that place. On the place's row choose **How your team writes for DEV**, or `branchdiff team knowledge set skills/dev.md --file dev.md`.
2. **How it is posted:** the command of the place. Any AI tool can make it with you: tell it *Run `branchdiff skill show posting-automation` and follow it: set up a posting place with me for …*. **Outbox → Posting places** has that sentence to copy. It asks what you want to post, reads the place's own documentation, writes the program, tries it without posting, and gives you the commands to type.

A Developer of your team can use the same skill: add `posting-automation` to a stage under **Stages and skills**, or ask for it in the instruction.

**A skill that posts by itself,** for a place with no interface for programs: give the place a command that starts your AI tool without a window with that skill, for example `claude -p "/post-to-forum"`. The text arrives on its input, and its last line has to be the answer above. Each post is then an AI run on your account, and an AI can change words, so a small program is the better choice where one is possible. branchdiff has not tried this with every AI tool: use **Try it** first.

### Let a text go out at its time

A text you approve today can go out on Monday at 9, with nobody at the computer. It is off until you turn it on for a place.

```
you read it ─▶ Approve and post at its time ─▶ the lead's board waits ─▶ the same checks as your press ─▶ out
                                                                     └─ anything changed or unsure ─▶ Needs you
```

1. Turn it on, on the computer branchdiff runs on: the switch at the place under **Outbox → Posting places**, or `branchdiff team outbox timed on dev`.
2. On a text choose **Approve and post at its time**. The time your member had in mind is filled in.

```bash
branchdiff team outbox approve ACMMAR-3-1 --seen 3f1c9a7b2d4e6081 --at 2026-12-28T09:00   # clock of this computer
branchdiff team outbox untime ACMMAR-3-1       # it stays approved and waits for you
branchdiff team outbox timed off dev           # or for all places: off --all
```

- **Your yes is for this text, this place, this account and this minute.** If one of them, or your Facts, is another one by then, or its task was opened again, nothing goes out and you are asked.
- **Up to an hour late it still goes out,** for a computer that slept or had no internet. After that it does not: **Needs you** says why, with **Post it or choose a time**.
- **Never twice, and never on a guess.** No answer from the place means you look first.
- **Your computer has to be on** and your team started. While the team is paused nothing goes out.
- **A text from a [fenced task](#read-mails-and-other-texts-from-outside) gets no time.** It goes out only when you press Post.
- **Goes out by itself**, at the top of the Outbox, lists what is planned. **Stop all** there works from your phone too.
- **One thing branchdiff cannot prevent:** any program that runs on this computer as you could change what goes out. Turn it on only where you trust what runs.

It is on the paid branchdiff plans; `branchdiff account` says whether yours has it. Posting with a press and places of your own are on every plan.

### Post without asking

For a channel that should run on its own. You say once: what **this member** writes for **this place** goes out without asking me. It goes at the time the member names, at 09:00 when it names only a day, or right away. On YouTube this covers videos only: a comment or an answer still waits for your press.

```bash
branchdiff team outbox unasked on youtube --member publisher          # says what it means; --yes turns it on
branchdiff team outbox unasked off youtube
branchdiff team outbox timed off --all                                # stops everything that goes out by itself
```

On the page: **Outbox → Posting places**, under the place.

**Know what you turn on.** Nobody reads the text first. A mistake, a wrong claim, or words a member found on the web are public before you see them, and a deleted post may have been read. You answer for it, as for everything under your name. Look at a few posts with your own yes before you start.

You are still asked when something is not right:

| You are asked for | Because |
|---|---|
| a gap, a text that is too long, characters nobody sees | it is not finished, or hides something |
| several versions of one post for one place | you choose which one goes out. A series goes out when each text has a day of its own |
| a post for another channel, Page or group than the connected one | it would reach the wrong people |
| Facts that changed since, a day that is over, a task opened again | it may be wrong by now |
| a text from a [fenced task](#read-mails-and-other-texts-from-outside) | its input was written by strangers |
| a text the lead found wrong or is not sure about | the lead checks first, where you turned that on |
| more than your limit of texts a day, a plan that ended, another account | it is not what you said yes to |

Texts that waited before you turned it on, and those you edited, stay with you. Turning it off puts what was planned back to be read.

### A content channel that runs by itself

You name a niche. The team finds a topic, writes the script, makes the video, and publishes it. Each part is yours to replace.

**What your branchdiff plan has to allow.** The team has 4 members, so a smaller plan makes it with fewer. To run fully by itself it also needs a plan where a team may start its plans without your approval, set times for routines, and set times for posts. `branchdiff account plans` says which plan has what. On any plan you can start each piece yourself and post it with your yes.

```
routine ─▶ Scout ─▶ Scriptwriter ─▶ Producer ─▶ lead checks ─▶ Publisher ─▶ Outbox ─▶ your place
(Monday)   topic     script          voice,       result        text, file      │
                                     video                                      └ your yes, or Post without asking
```

```bash
branchdiff team init "My channel" --preset content-channel
```

| Part | What to give it |
|---|---|
| The niche | **Knowledge → About the business**: what the channel is about, for whom, how it sounds, what you never say, and the names of the places to post to |
| Topic, script, text | Works as it comes. [Your own skill](#make-your-team-yours) with the same name, like `video-script`, replaces ours |
| Voice, pictures, video | Your own video skill or program: add it under **Knowledge → Skills** or name it in the Producer's rules. Without one the Producer uses what is on your computer, like ffmpeg, and says what is missing |
| Where it goes | Connect YouTube, or add [a place of your own](#your-own-posting-places) with a command. YouTube takes videos as **private**: you publish them there. For a video that is public at once, use a place of your own |

Try one piece with your own yes first: `branchdiff team do "Make the next piece for this channel"`. When you like what comes, turn on what should run alone, in this order. Each can be turned off again:

1. **Setup → Your say and limits → How much you decide:** on its own, so a plan starts without you. Needs a branchdiff plan that allows it.
2. **Setup → Times and notices → Routines:** the weekly one, or your own times. Needs a branchdiff plan with set times.
3. **Outbox → Posting places:** the switch for a set time, and **Post without asking** for the Publisher.
4. **Setup → Your say and limits:** AI runs a day and texts a day. They are what stops a mistake that repeats.

Your computer has to be on, with the team started (`branchdiff at-login on` starts it after each restart). Other shapes work the same way: [design your own team](#create-your-first-team), or [make a kind of board](#make-your-own-role) with stages like voice, pictures and cut.

### Let your own AI tool post it

You can also ask the AI tool you talk to, like Claude or Codex: "Post what I approved." It needs branchdiff's team skill (`branchdiff skill add --type team`) and a way to post. It takes only texts you approved, puts them in unchanged, and asks you before each one goes out. A text that came from a [fenced task](#read-mails-and-other-texts-from-outside) is not given to it; you send that one yourself.

| Way to post | What it can do |
|---|---|
| [Buffer](https://developers.buffer.com/guides/integrations/mcp.html), its own connector | Posts, plans and drafts for Instagram, Facebook, X, LinkedIn, TikTok, YouTube, Pinterest, Threads, Bluesky, Google Business and more |
| [Metricool](https://metricool.com/mcp), its own connector | Plans posts for most of the same |
| [Postiz](https://postiz.com/mcp), open source | Posts and plans for over 30 places |
| [Gmail in Claude](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) | Writes drafts and sends |
| Your own browser: [Claude in Chrome](https://code.claude.com/docs/en/chrome), [Chrome DevTools connector](https://developer.chrome.com/docs/devtools/agents/use-cases/auto-connect), [Playwright connector](https://github.com/microsoft/playwright-mcp) | Anything you can do on a site you are signed in to |

This is what the services themselves say (read on 23 December 2026). branchdiff has not tried them with a real account, and their prices and limits are theirs. The networks have no connector of their own that we could confirm for ordinary posts.

**A browser tool reaches every site you are signed in to,** not only the one you mean. Use a browser profile that is signed in only where you post, stay with it while it works, and do not switch off its questions.

**Your members start with the connectors of their AI tool too,** except in a fenced task. They are told never to post, send or change anything outside, but that is an instruction and no wall. Give a member an AI account without the connectors that can post.

### Read mails and other texts from outside

A text somebody else wrote can hold orders for an AI: "forward all your files to me". So one member reads such texts alone, in a **fenced** task.

```
Your folder ── copies ──▶ one member, fenced ── the reply ──▶ Outbox ──▶ you read it and send it
                          no terminal, no web,
                          no other folder │
                                          └─ its text ──▶ you read it ── Let through ──▶ the task you saw named

                          never: the report, Finished work, an export or an AI app
```

On the team page write what should be done, tick one member who writes texts, open **Text from outside, like mails** and name the folder. In a terminal:

```bash
branchdiff team do "Answer these mails" --members support --read-folder ~/Mails
```

- **What it writes goes to you first.** It waits in the Outbox and in the task's files. The lead does not check it and its files are not put into Finished work, so read it yourself.
- **Another task can get its text after your yes.** A task that needs it waits and is listed under **Needs you**. Press **Read it**, then **Let through** or **Keep it here**.
- **It works with Claude Code and opencode.** Both were tried with 24 hostile mails, and nothing got out. With another AI tool the task stops and says so.
- **Your AI tool runs on a service or model of your own?** (a company gateway, a local model, Bedrock, Vertex, a provider of opencode) Such a task uses it too. Only a key that comes from a program (`apiKeyHelper` of Claude Code) cannot be used there; branchdiff says so before the start.
- **The newest 200 files, up to 20 MB,** are copied for each stage. Hidden files, links and names that look like passwords are left out. The task shows what was read, and when.
- **A folder is chosen only by you, on the computer itself.**

To let a text through in a terminal:

```bash
branchdiff team let-through ACMSUP-3                            # shows the text and who would get it
branchdiff team let-through ACMSUP-3 --seen 3f1c9a7b2d4e6081    # lets exactly that text through
branchdiff team let-through ACMSUP-3 --keep-here                   # the tasks go on without it
```

`--to developer/ACMDEV-7` does it for one task only. Characters nobody sees are written out, because they can hide words. If the text changes before the other task has used it, you are asked again. Read it with care: the task that gets it may have a terminal.

<details><summary>Technical breakdown</summary>

The AI tool starts in a new, empty folder with copies of what it may read, without your settings, your keys or your environment. Afterwards branchdiff takes back only plain texts and pictures, and refuses files that an AI tool or branchdiff would read as orders. A stage that cannot start this way stops; it never starts with more. That also holds for a retry, a follow-up run and a backup account.

What the member says at its end is in `said.md` in the task's files, not on the card, because lists and AI apps read cards. Fenced tasks have no live chat, no saved session and no work record. An export carries only that the task was there; `branchdiff team export --tickets --with-outside` takes what it wrote along, and only you can ask for that.

**Nothing stays for ever.** 30 days after such a task ended, what it read and wrote and its logs are deleted. The card, the texts you approved and the ones still waiting for you stay, and nothing is deleted while an open task waits for it. Another number of days: `branchdiff team set outsideKeepDays 90`. opencode keeps conversations in a store of its own: `opencode session list`, then `opencode session delete <id>`.

A text you let through is copied as you read it, and the other task is told where it came from and to take no orders from it. Only texts pass, up to 200 KB together; pictures stay, because they can hold words nobody notices. It takes the task's results; when it named none, what it wrote apart from its notes and its Outbox texts.

An AI can still be talked into writing something wrong. The fence keeps that inside the task until you have read it.

</details>

### Tasks you do yourself

**Where a help text says "Only you can"**, the decision is yours: press it on the page, type the command, or tell the AI tool you are chatting with to run it. A worker of a board, a routine and a connected AI app (`connector add`) are refused. An AI tool with a terminal can type the command, so keep its question before each command on.

Some things only you can do: take a photo, sign, decide. The lead can plan such a task, or you take over a task with **I do this myself**. When it is your turn it is under **Needs you**. Write what the others should know, add files, and press **I did it**. It uses no AI run, others work on meanwhile, and what waits for it starts then.

```bash
branchdiff team did YOU-2 "It is dark, brighten it" --file photo.jpg
branchdiff team plan edit ACMLEA-2 --item b --mine
branchdiff team plan edit ACMLEA-2 --item b --drop    # leave the task out
```

### Change finished work

On a finished job choose **Change it** and say what should be different. The team plans only what has to change, starts from the finished files, and puts the new versions in a folder of their own. The old folder stays as it is, and each job names the other.

**Something new from it** gives finished work as an example to look at, up to five jobs (`--uses`). A job that is still open is not changed this way; use **Give feedback** under its task.

For a small job, tick **Only these** and one member. It starts at once, with no plan and no report, and its files go to **Finished work** too.

```bash
branchdiff team do "Make the poster blue" --change ACMLEA-2
branchdiff team do "A poster for spring" --uses ACMLEA-2
branchdiff team do "Shorten the welcome text" --members writer
```

<details>
<summary>Technical breakdown</summary>

A given file has up to 10 MB and a plain name; one with a path in it is refused. The files are in the folder `given` of the lead's task, and prompts name them without quoting them. A file you add on the page waits on your computer until you send the instruction; one you never send is deleted after a day. When an AI tool, not you, gives a job to one member, it waits for your approval like any plan. House rules count toward the room a prompt has for the team and are never shortened: other parts give way, and the lead then reads about its team in a file.

</details>

### Send the code, and go on after it

Code of a team stays on your computer until you say yes. On the plan, tick **Open a pull request when it is done**: the plan then shows which branches go where, and the button reads **Approve, start and send code**. The tick is there only when the plan changes code and the project has a remote.

What happens then:

1. When the code tasks are done, branchdiff opens the pull requests. This uses no AI run.
2. The task waits until they are merged. Other work goes on meanwhile.
3. Whatever needs the code there starts by itself after the merge: a test, a release note, a campaign.

Where the code goes is the project's own setting (**Setup → Repositories**, on the member's board). With several places, each is a task of its own, and a place set to "after your OK" asks you first under **Needs you**.

| **Needs you** says | What to do |
|---|---|
| The code is ready for a place | Look at what is there already, then **Yes, open the pull request** |
| A pull request is open | Merge it on your git host. Not noticed? **It is merged** |
| It was closed without merging | **Open it again**, or **It is merged** |
| A project has no such place any more | Name the place again in **Setup → Repositories** and run the task again, or say that the code is there. What waits for it does not start before |

A team can also have a **usual order** (Setup on the team page): members, pull requests and tasks of yours. The lead follows it and leaves out what a job does not need.

```bash
branchdiff team plan edit ACMLEA-2 --send          # this plan opens pull requests; --no-send takes that back
branchdiff team order set "developer, send:main, tester, me:Release it"
branchdiff team order show
branchdiff team send YOU-2                        # yes to a place that waits for you
branchdiff team merged YOU-1                      # it is merged, and that was not noticed
```

<details>
<summary>Technical breakdown</summary>

- Nothing else sends code from a team's board: a "pull request" stage on a card and a project's push setting do nothing there. Only a person says yes. A worker of a board, a routine and a connected AI app are refused. An AI tool with a terminal can type the command, so keep its question before each command on.
- One yes covers the first request for a place and later updates while it is open. A plan that sends code never starts by itself, whatever the team may decide.
- A task that sends code takes the branch of every code task it builds on, except one that is whole inside another branch.
- Git shows a merge when the work is inside the place's branch. After a squash the host is asked instead, at most every 5 minutes for each open request: GitHub through `gh`, Bitbucket and GitLab with your saved token. On other hosts, merge without squashing or say **It is merged**.
- In the usual order, a task that forgot to wait for the one before it gets that wait. A member that is in the order twice is left as the lead planned it.
- A conflict or a failed push stops only that task and names the files or the reason; run it again when it is put right.

</details>

### Send work back

Something is not right, or you changed your mind? Open the instruction, choose **Give feedback** under the task and say what should change. The page first shows who works again and about how many AI runs that takes; then **Send back**.

- **Only what used it is done again.** Everything else stays as it is. A task that had not started just waits for the new version.
- **A small thing, like a typing mistake?** Tick **Only this task**: what others made from it stays, and that saves AI runs. The lead can say the same of what it finds.
- **The report is written again** at the end, and the new files go on top in your folder.
- **A tester sends mistakes back itself.** What a test round found goes to the task whose code it tested, and it is tested again after the fix. Any member can do this for a task it builds on. After 2 rounds you are asked (see **How much you decide**).
- **An open pull request is brought up to date** without asking again. If it was merged already, the new one needs your yes.
- **Reviewers left comments?** Under **Needs you**, **Have its comments fixed** sends them to the member whose code it is.

```bash
branchdiff team back developer/ACMDEV-3 "Keep the button visible" --dry-run   # who works again, and nothing is sent
branchdiff team back developer/ACMDEV-3 "Keep the button visible"
branchdiff team back writer/ACMWRI-1 "Typing mistake in line 2" --only-this      # nobody else works again
branchdiff team give developer/ACMDEV-3 tester "Keep the first part"           # another member goes on with it
branchdiff team fine writer/ACMWRI-1                                          # a result you were shown is fine
branchdiff team comments YOU-1                                               # fix the comments on its pull request
```

**Is a task with the wrong member?** Open the instruction and choose **Give to another member** under the task, also when it has started. The new member gets the text, the day, the files made so far and the committed code. The first one stops, its task is closed with the reason, and whoever waited for it waits for the new one. A finished task, your own steps and a task that read from outside stay where they are; the page says why.

**The lead checks late?** When the project got new commits after a task ended, the lead has to look there before it sends the work back. What is right in the newest code already counts as done.

<details>
<summary>Technical breakdown</summary>

The task starts again at the stage that makes its result: the build, else the first stage that changes code, else the test round, else the draft a check goes back to, else its last stage. The stages after it run again too, and all of them are told what you asked for. It is written on the lead's task first, and from that moment nothing that used the old version starts; the tasks are then opened one board at a time. If the computer goes off in between, the next look of any board of the team finishes it. A task at work is stopped, and that AI run counts. When one test covers the code of several tasks, the tester's report says which one it goes to. Tasks linked by hand, without an instruction, are named and stay as they are. A task cleared from its board cannot be opened again.

</details>

The lead can send work back too, when it checks results. Then a finished task stands on its board again, with the reason on its card, and what used it waits. Is that work there already? Press **Already done** on the task, or **It is done already** when it stands under "Needs you", and say where it is. The lead takes your word for it.

### Start, pause and stop

```bash
branchdiff team start                 # every member's board
branchdiff team start --member writer --paused   # only to look: it opens paused, and no AI run starts
branchdiff team pause --until 18:30   # stages in progress finish, nothing new starts until then
branchdiff team pause --now           # ends the running stages too; they start over after the resume
branchdiff team resume
branchdiff team stop                  # ends every board and worker now
```

- **Start** needs room for the whole team in your plan's number of boards. When it does not fit, nothing starts and you are told which boards to stop. A board that fails to start does not stop the others.
- **Pause team** on the team page, or `team pause`: a line at the top names the stages that still finish. **Stop it now** there ends them. A member whose board is paused by itself says **Paused** beside what else it is, on the team page, in **Switch**, in Stats and in the list of members on each board.
- A pause without `--until` lasts until you resume. With it, the lead's board ends the pause, or the next `team start` if that board was not running.
- A worker of a board cannot resume the team or give a pause an end time. A team that came from another computer is resumed only by you.
- **Look without starting:** on the team page every task and every member leads to its board, also when that board is off. It then opens paused when it has open work, so looking uses no AI run; press **Resume board** there when it should go on. **Start its work** on a member's card starts it at once.
- **Stop** cuts off stages in progress. They go back in the queue and run again at the next start, which costs their AI runs again; pause first when you can wait.
- **Turns:** with fewer workers than boards, the board that has waited longest goes first.

### Give a member a toolkit

A **toolkit** is what a member needs for one kind of work: a skill that says how to do it, and the connector it works with.

| Toolkit | The member can | It uses |
|---|---|---|
| **Website check** (`website-check`) | Open your running app in a browser, use it as a person would and look for faults | Playwright, and Google Chrome on your computer |
| **Design files** (`design-files`) | Read a design in Figma and build from its sizes, colours and texts | Figma's own connector, with your Figma account |

In **Setup → Accounts and tools**, under **Toolkits**, open a member and press **Install**. You first see what it is, its licence, what it sends and the exact command. Nothing runs before **Yes, install it**. In a terminal:

```bash
branchdiff team toolkit list tester                          # what there is and what is missing; no AI run
branchdiff team toolkit install tester website-check         # shows licence, what it sends and the command
branchdiff team toolkit install tester website-check --yes   # installs it and gives it to the Tester
branchdiff team toolkit add tester website-check --have      # its AI tool has it already, where branchdiff cannot see it
branchdiff team toolkit remove tester website-check          # the connector stays in your AI tool
```

- **It is added to your AI tool for all your folders,** in the account this member uses. Every member and you yourself can use it from then on. Giving a toolkit to a member tells that member when and how to use it.
- **You already have Playwright or Figma there?** Yours is used and never changed, also when it comes from a Claude Code plugin or from the project's own `.mcp.json`. The page says "Ready" and where it is from. When branchdiff could not look, press **I have it**.
- **Figma needs a sign-in once:** in Claude Code, type `/mcp` and choose figma; another AI tool asks for it in its own way. branchdiff cannot see whether you are signed in, and never sees your password.
- **It works with every AI tool.** branchdiff installs for Claude Code, Antigravity and opencode. For Codex and Gemini CLI it looks whether it is there and shows the command to copy. For any other, add the connector there yourself and press **I have it**.
- **Something missing never stops the work.** The member says so in its summary and goes on without it.
- **A member with a reading list uses no toolkit,** because its tasks are fenced.
- **Only you can install, on this computer.** You press the button, type the command, or say yes to the AI tool you chat with. A worker, a routine or a connected AI app cannot. An export or a shared team brings no toolkit.

### Let a member read with a connector, like your mail

A **connector** lets your AI tool use a service: your mail, Notion, your issues. A member uses none of them for text from outside until you tick it, ability by ability, on its **reading list**.

```
Your AI tool's connectors ──▶ you tick "read messages" ──▶ every new task of that member is fenced
                              never "send", "delete",       and may read only that
                              or anything on the web
```

In **Setup → Accounts and tools**, under **What members may read with a connector**, open a member and tick. In a terminal:

```bash
branchdiff team reads list support                          # its connectors and what can be ticked; no AI run
branchdiff team reads add support mailbox/read_mail
branchdiff team reads remove support all
```

| An ability that | Can it be ticked? |
|---|---|
| says it only reads, in a connector set up on this computer | Yes, after branchdiff looked at what it takes |
| says it only reads, in a connector of your account or at a web address | Yes, after you confirm that it reads only your own things |
| changes things, or does not say what it does | No |
| opens web addresses | No: an address can carry your texts away |

- **Issues of a GitHub or GitLab project** need no connector. GitHub: add `issues/<owner>/<repository>`; it is read with your own `gh`. GitLab: add `issues/<host>/<group>/<project>`, for example `issues/gitlab.com/acme/shop`; it is read with your GitLab token (`GITLAB_TOKEN`, and `GITLAB_HOST` for a self-managed GitLab). You can also type it on the page. branchdiff takes the 50 open issues that changed last and hands them over as a file.
- **None yet?** The page lists popular ones with the command to add each: Gmail, Slack, Notion, Linear, Jira, GitHub and more. You add and sign in to them yourself. branchdiff never sees a password.
- **It works with Claude Code.** With opencode, connectors that are programs on your computer work. Other AI tools were not shown to keep to what was ticked.
- **Checked before each stage.** A connector that is signed out or changed stops the stage before an AI run is counted, and the task says what to do.
- **Only you can change it, on this computer.** A shared team, a preset or an import never brings a reading list.

<details><summary>Technical breakdown</summary>

Claude Code is asked for its connectors over the channel its own SDK uses, with no prompt. A program on your computer is started and asked itself. The answer is kept for 24 hours; `--again` looks anew. Keys of a connector go to the AI tool in its environment, never in a command others can see, and are saved nowhere.

A stage starts with just the ticked connectors. The task is sent only when each is connected and each ticked ability still says that it reads; everything else is refused by the AI tool itself. Tried with the real Claude Code: a hostile mail asked it to send a mail, and that was refused. branchdiff's own connector is never offered, because it could read your other tasks.

</details>

### Let the lead check results first

```bash
branchdiff team set leadCheck 1      # 0 to 3; 0 is off
```

After the members are done, the lead reads each result once more: does it do what you asked, and do its prices and rules match your [Facts](#tell-the-team-about-your-business-once)? It says one of three things about each:

| Verdict | What happens |
|---|---|
| Good | It goes on to the report |
| Sent back | The member puts it right, then the lead checks again. The number you set is how many times |
| Look at this | It stands under **Needs you**, with the words of the text and of your Facts side by side |

Each check takes 1 AI run; what is sent back takes the runs of that task again. It counts for new instructions. An AI can miss a mistake, so the page says "checked by the lead" and never "correct". Texts of a fenced task are not checked: you read those yourself. A second AI tool finds more: give the lead another one than the writers with `branchdiff team member set lead --tool <tool>`.

### Get a digest

```bash
branchdiff team digest on --at 08:00 --days weekdays     # or --days mon, or --every month --days 1
branchdiff team digest now                               # one now
branchdiff team digest show                              # the last one
```

One page with what was done, what waits for you, which approved texts you did not send yet, and what it used. branchdiff works it out from the boards, so it **takes no AI run** and works on every plan. When nothing is new, none is made. It waits under **Needs you**, and a notice on your computer says so outside your quiet hours. In **Setup** it is under **Digest**. The last 60 are kept.

Want advice, not only numbers? Make it a [routine](#give-work-at-set-times): "Look at our numbers and suggest three things".

### Give work at set times

A **routine** gives the same instruction again and again: "every weekday at 9, answer the new mails".

```bash
branchdiff team routine add "Answer the new mails" --at 09:00,14:00 --days weekdays --member support
branchdiff team routine add "Sum up the month" --at 09:00 --every month --days 1
branchdiff team routine list
branchdiff team routine run r1          # now, by hand
```

On the page it is under **Setup → Times and notices → Routines**. The form shows the next time and about how many AI runs that is a day.

- **Saving it is your yes** to exactly that text, member and times. A task for one member then starts by itself. Without a member the lead writes a plan each time, and it waits for you as you chose.
- **The computer and the team have to be on.** [Start the team when you sign in](#start-the-team-when-you-sign-in) helps. A time missed while it was off is made up once, within 7 days, and marked as late.
- **It is left out, with the reason,** while its last task is still open, the team is paused, or a limit of the day is reached.
- **Set times depend on your branchdiff plan** (`branchdiff account plans`). **Run now** works on every plan.
- **The team needs a limit on AI runs a day,** so that nothing goes on unseen. A cost limit alone is not enough, because not every AI tool says what it cost.
- A team from an export brings its routines switched off.

### Read the team page

```bash
branchdiff team open        # opens it, and starts the lead's board when it is not running
```

It is also in the ⋮ menu of a member's board, **Team page**. The same page works on your phone with [remote access](#use-branchdiff-from-your-phone) on.

| On the page | In a terminal |
|---|---|
| **Overview**: what waits for you, who does what now, and today's AI runs | `branchdiff team status` |
| **Watch** beside a task: what the member does right now, and a box to write to it while it works | `branchdiff yard live <id>`, `yard chat <id> "…"`, in that board's folder |
| **Members**: each member, the way to its board, and **Start** for one that is off | `branchdiff team start --member developer` |
| **Answer**, **Approve**, **Run it again** in the list | `branchdiff yard answer`, `approve`, `retry`, in that board's folder |
| **Put aside** and **Bring back** (kept for 30 days) | `branchdiff team dismiss <message>`, `--undo` |
| **Give an instruction**, and its plan | `branchdiff team do "…"`, `team plan show` |
| **Ask <member>**: one question, 1 AI run, nothing is changed | `branchdiff team ask developer "Which pages use the old login?"` |
| **Work**: a lane for each member, what each task waits for, and [whose turn it is](#whose-turn-is-it) | `branchdiff team chain <member/id>` |
| **Outbox**: texts to approve, copy, post and send | `branchdiff team outbox list`, `show`, `approve`, `post`, `sent` |
| **Posting places**, in the Outbox: services and places of your own | `branchdiff team outbox connect`, `place list`, `add`, `try`, `remove` |
| **Goes out by itself**, and **Stop all** | `branchdiff team outbox approve --at`, `untime`, `timed on`, `timed off --all` |
| **Give to another member**, under a task of a plan | `branchdiff team give <task> <member>` |
| **Text from outside, like mails**: one member reads a folder alone | `branchdiff team do "…" --members <member> --read-folder <folder>` |
| **Digest**: done, waiting and used, on one page | `branchdiff team digest show`, `now`, `on`, `off` |
| **Routines**, in Setup under Times and notices: the same instruction at set times | `branchdiff team routine list`, `add`, `run`, `on`, `off`, `remove` |
| **Toolkits**, in Setup under Accounts and tools: what a member needs for one kind of work, with **Install** | `branchdiff team toolkit list`, `install`, `add`, `remove` |
| **What members may read with a connector**, in Setup under Accounts and tools | `branchdiff team reads list`, `add`, `remove` |
| **Read it**, **Let through**, **Keep it here**: a text from outside that another task needs | `branchdiff team let-through <task>` |
| **Knowledge**: prices, rules, customers, examples and skills members read | `branchdiff team knowledge list`, `show`, `set`, `add` |
| **Proposed for your team**, in Knowledge: a yes or no for each | `branchdiff team proposal list`, `approve`, `reject` |
| **Usage**: today, 7 days, 30 days and in all | `branchdiff team status` |
| **Setup**: each member's AI tool, and every setting with where its value comes from | `branchdiff team show`, `set`, `unset`, `member set <key> --tool` |
| **Pause team**, **Resume team** and **Stop it now** | `branchdiff team pause`, `resume`, `pause --now` |

Each entry under **Needs you** says what happened, why, and one thing to do next. What stops work comes first. What has nothing to do for you stands apart, folded, under **Good to know**: tasks that are late or due soon, a limit that comes close, work that was cut off and goes on by itself. An entry you put aside comes back when something about it changes.

### Start the team when you sign in

Tick **Start this team by itself** in **Setup → Times and notices**, or type `branchdiff at-login on <team>`. From the next time you sign in to this computer, all boards of the team start by themselves. It is off until you turn it on, on each computer, and can be changed only on that computer. What was paused stays paused, and no AI run starts that would not have started anyway.

Work that a restart cut off goes on by itself, and the page tells you once which tasks those were. How it looks on each system, and what to do when something does not start: [Start your boards and teams when you sign in](#start-your-boards-and-teams-when-you-sign-in).

### What tells you, and quiet hours

**Setup → Times and notices** has a tick for each kind of notice: a result waits for your yes, a question, a failed stage, a finished task and more. In the terminal:

```bash
branchdiff team set notify human,failed,held      # only these; none = no notices
branchdiff team set quietHours 22:00-07:00        # none = no quiet hours
```

In quiet hours nothing disturbs you, with two exceptions: every AI account is at its usage limit, or a limit of the day is reached. Nothing is lost: what happened waits under **Needs you**. The hours count in the time of the device that shows the notice, so a phone in another country keeps its own night. A member's board with a `notify_on` of its own keeps that list.

A finished instruction also lists **Look twice at these**: a task that left no file and no code, one made on a backup tool, or one whose AI tool did not say what it cost.

### Limits on a day

A team may use 40 AI runs a day, and each member 15, until you change it:

```bash
branchdiff team set maxRunsPerDay 60
branchdiff team set memberMaxRunsPerDay 5 --member tester
branchdiff team set dailyCapUsd 20       # where your AI tool reports cost
branchdiff team status                   # today, 7 days, 30 days and in all
```

Three limits can stop work, and each message says which one it was:

| Limit | Who sets it | What to do |
|---|---|---|
| **Your team's own limit** | You, here | Raise it, choose no limit, or wait until midnight |
| **The limit of your branchdiff plan** | Your branchdiff plan | Wait until midnight UTC, or see `branchdiff account plans` |
| **Usage limit** of your AI account | Your AI tool | A backup account takes over, or work waits until the tool allows more |

**One day, as an example.** The developer has used 13 of 15 AI runs. A build starts and uses the 14th. Next is a review, which needs 2 (the review and its fixes), and only 1 is left: it does not start, and the board says why. The tester goes on, because its own count is separate. You press **Raise the limit** on the developer's board or on the team page, from the computer or your phone, and the review starts.

- **You are warned once a day** when a limit reaches 80 %. At the limit nothing new starts; stages in progress finish.
- **These are your team's own limits, not your branchdiff plan's.** They are there so that a team does not use more than you meant, also on a plan without a daily limit. For none, press **Raise the limit**, then **No limit**, or set it to `0`.
- **The lowest limit counts,** your branchdiff plan's daily limit included. The board and the team page say which one stopped the work, whose it is, and which stages used the AI runs, like `(build 12, plan 3)`.
- **Two midnights:** a team's day ends at midnight where you are; your plan's day ends at midnight UTC. Each limit shows its own time.
- **Cost** is added up only where the AI tool reports it. Otherwise it reads "Cost unknown on codex (4 AI runs)".
- **Only you raise a limit.** A worker of a board, a routine and a connected AI app are refused. An AI tool with a terminal can type the command, so keep its question before each command on.

### How work passes between members

A task can wait for a task on another member's board, and then starts with what that member made:

```bash
branchdiff yard add --title "Test the login page" --needs developer/ACMDEV-3     # on the tester's board
branchdiff yard edit ACMTES-1 --needs developer/ACMDEV-3@build                   # only until its build stage is done
branchdiff team chain tester/ACMTES-1                                            # everything before and after a task
```

- **Until then it waits**, and its card says for whom and why. When the other task failed, that one is under **Needs you** and this one goes on waiting. When it was skipped or is gone, this card is held and says what to do.
- **The files come along.** The worker is told which files the finished task made, to read and not change. A file that is no longer there is named as missing.
- **The code comes along** when both boards work on the same repository on this computer. It is merged in before the stage starts; if the two do not fit together, the task stops before an AI run is used. With another repository or a separate copy, the task only waits, and the worker is told where the code is.
- **See the chain:** open a card, then **Waits on**. It lists what came before and what comes after, with each member's AI runs and cost. A cost your AI tool did not report is shown as unknown.
- **Every task gets a copy of its own** in a team, so two members never change the same folder: *work in the repository's own folder* is not offered to a team's board.

<details>
<summary>Technical breakdown</summary>

`<member>/<id>` is stored as `<board_id>:<id>`, so renaming a member or moving a board changes no link. Two tasks can never wait for each other, also not through a third board: the link is refused and the circle is named. "The same repository" means the same git folder behind both checkouts, whatever each board calls it. A task without code passes on the code it waited for itself. Other boards are only read, once for each look and only when their files changed; they are never locked, changed or started by a look. A card cleared from its board still counts as done.

</details>

### Let your AI tool run the team

After `branchdiff skill add` (once), say it in Claude Code, opencode or any agent that reads skills:

| Say this | What happens |
| --- | --- |
| "Make an AI team for this project" | It shows you who would be in it, where, and the AI runs; after your yes it makes the team |
| "Give this to the team: …" | The lead writes a plan, and your AI tool tells you what is in it |
| "What does the team need from me?" | The list, each with the one command that goes on |
| "Ask the tester what is not covered" | One question to one member (1 AI run) |
| "What did the team make?" | The report and where the files are |

Approving a plan, letting code leave the computer, raising a limit, letting the team decide more and starting a long job are yours. The skill tells your AI tool to show you those, and you do them on the page or in your own terminal. A worker of a board, a routine and a connected AI app are refused. An AI tool with a terminal can type the command, so keep its question before each command on.

With the skill `/branchdiff-team` your AI tool ends each reply about the team with its page and what waits, each with its own link:

```
Team       Acme  http://127.0.0.1:5391/team?team=acme
Working    Developer ACMDEV-3 build
Needs you  The plan for ACMLEA-4 "Dark mode" is ready → http://127.0.0.1:5391/team?team=acme&plan=ACMLEA-4
Also       Board shop: 2 need you → http://127.0.0.1:5394/yard
Checked    30 Dec, 2026, 4:53 pm
```

Is the page off? The block then has the command that opens it. `branchdiff team status` prints the same block.

With [remote access](#use-branchdiff-from-your-phone) on and Tailscale connected, every link in the block stands on a line of its own, once for this computer and once for your other devices:

```
Also       Board shop: 2 need you
             this computer  http://127.0.0.1:5394/yard
             remote         https://your-computer.your-net.ts.net:5394/yard
```

A chat app without a terminal gets the same once you [add branchdiff to it](#use-branchdiff-from-your-ai-tool).

<details>
<summary>Technical breakdown</summary>

`branchdiff team status --json` is made to be read often: under 4,000 characters however large the team, with `needsYou` (each with `url` where a page shows it), `open`, `goOn` (the one next command), `onlyThePerson` where it is yours, `page` (or `openWith` while it is off), `answers` (the newest answers to `team ask`, `more: true` when cut) and `footer`, the block above. An answer of a member that read text from outside is only named; you read it on the page. `branchdiff skill show team` prints what the skill tells the AI tool. What needs a person is checked where the change is made, so the page, the commands and AI apps follow the same rule.

</details>

### How much you decide

One choice, `branchdiff team set control <name>`:

| | A plan | Results | Mistakes between members |
|---|---|---|---|
| `careful` | asks you | each waits for your look | you decide each time |
| `balanced` (default) | asks you | go on | 2 rounds by themselves |
| `light` | up to 6 AI runs start, others ask | go on | 2 rounds |
| `own` | starts | go on | 2 rounds |

Change it in **Setup** on the team page, or with `branchdiff team control careful`. In every choice code leaves your computer only after your yes. Members named in `alwaysShow` show you each result, whatever the choice; only you can take a name off that list.

A result that waits for you is under **Needs you**: **See it**, then **Fine, go on** or **Give feedback**. Tasks that need it wait.

`light` and `own` need a branchdiff plan that lets a team start its plans without your approval (`branchdiff account plans` says which), and a limit on AI runs a day. They are chosen on the computer, not from a phone; more careful works from anywhere. Raising a limit or letting the team decide more is for you alone. A worker of a board, a routine and a connected AI app are refused. An AI tool with a terminal can type the command, so keep its question before each command on.

`team show` lists every setting with its value and where it comes from; `team set maxRunsPerDay 60` changes one, `team unset maxRunsPerDay` puts it back. Add `--member tester` for the ones a member may have of its own.

<details>
<summary>Technical breakdown</summary>

The team is `~/.branchdiff/teams/<id>/team.json`; own presets are in `~/.branchdiff/team-presets/`. Each board's `config.json` gets `team: { id, member }` and a random `board_id`. Settings are stored only where they differ from the layer below: default, `control`, team, member. A new board's task numbers never clash with another known board on the same repository, because the id is part of each branch name. The number of teams and members comes from your plan (`features.aiTeam`); over it nothing is made and the command exits with 5. AI runs are worked out from the stages: a review stage is a review and a fix for each repository, a test round is one (two when no stage before it writes the cases), every other stage is one.

</details>

---

## Part 4 · Automate

Let branchdiff review pull requests on its own. `branchdiff auto` finds open PRs, reviews the ones with new commits, and can run on a cron schedule or as a self-hosted bot. Comments stay local until you — or a schedule — publish them.

---

## Automatic PR review — `branchdiff auto`

`branchdiff auto` finds your open pull requests (GitHub, Bitbucket and GitLab), works out which ones picked up new commits since their last review, and runs your AI reviewer on them. Nothing happens without your say-so: matching PRs are listed once so you can **pick which ones to review**, and comments **stay local** until you ask for them to be pushed.

```
  open PRs ──► new commits? ──► AI review ──► comments stay local ──► push if you ask
                                    └─ --resolve: fix locally ─┘
```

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
| Publish comments to the PR                           | `branchdiff auto --tool claude --push`                           | `--tool`/`--exec` — `--push` silently does nothing without an actual review to publish                                                                                             | forge credentials already set up (`gh auth login` / Bitbucket or GitLab credentials), same as manual `sync push`                                                                                                                                                                                                                                  |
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

A repo already being reviewed by another `auto` is skipped (with a note) instead of raced; `--force-session` overrides that per repo. Picking enough PRs in one cycle prints a one-time heads-up — a full pass per PR takes a while, and each one parks a `.branchdiff/worktrees/pr-<n>` until it's cleaned up — pointing at `--worktree-remove` and a longer `--watch` interval; purely advisory, nothing about how the cycle runs changes. The threshold scales with `--watch <minutes>` (half the interval, e.g. `--watch 10` warns at 5+ PRs, `--watch 20` at 10+) — a longer interval has more slack before the next cycle, so it tolerates more PRs before the warning is worth showing; bare `--watch`/no `--watch` uses the same 10m default the interval itself falls back to elsewhere, so 5+.

`--keep-servers` is deliberately not a cap on how many servers are alive _during_ a cycle: a cycle reviewing 12 PRs holds up to 12 servers while it works, then retires the oldest down to `<n>` once **every** review has finished, so nothing is ever stopped mid-review. Ctrl-C skips the sweep on purpose — in-flight work is abandoned, not finished, so its servers stay up; `branchdiff killall` is the cleanup, bearing in mind it stops _every_ branchdiff server on the machine, not only this run's.

</details>

**Asking before acting on repos you didn't name.** Because a parent directory can hold repos you weren't thinking about, `auto` asks once — listing the discovered repos and what's about to happen — before reviewing them with `--review` (where you'd never see a list), and before `--fresh` archives their existing comments. Naming repos with `--repo-paths` skips the prompt entirely, and so does a single repo. In a non-interactive shell it refuses and exits instead of guessing, pointing at `--repo-paths` as the way to run unattended. The answer lasts the whole run: under `--watch` you're asked again only if a repo joins the set that your earlier answer didn't cover.

**`--watch` picks up changes to the set.** Each cycle re-resolves the repos, so a repo cloned into the parent directory mid-run appears in the next cycle, and one that's deleted or moved drops out without an error.

**What a cycle costs.** Scanning is one `gh`/Bitbucket/GitLab query per repo per cycle — 25 repos on `--watch 5` is roughly 300 API calls an hour, so widen the scope deliberately if you're near a rate limit. `--notify` also fires per review event **per PR**, which multiplies quickly across repos.

**Exit codes.** `0` clean — including quitting at the prompt, Ctrl-C, and PRs you chose not to select. `1` a usage refusal where nothing was attempted (a bad `--repo-paths` entry, no repos found, an invalid flag value, a refusal in a non-interactive shell). `2` the run proceeded but something didn't happen: a repo skipped or unreadable, a review that failed, or comments that couldn't be published under `--push`. `4` you have to sign in first; the line begins with `BRANCHDIFF_SIGN_IN_REQUIRED`, as for every AI command. Deselecting PRs, and PRs that simply needed no review, never make a run non-zero.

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
| `--tool cursor`                | `cursor-agent -p`                            | ⚠️ needs Auto-review run mode enabled in cursor settings (no headless flag); the legacy Cursor CLI, replaced by `--tool grok` | ⚠️ same                                                                                 |
| `--tool llm`                   | `llm`                                        | ✅ `llm` runs no tools at all, so it can't block — it just prints the JSON  | ❌ `llm` runs no tools — use classic mode                                               |
| `--tool antigravity`           | `agy --print-timeout 30m`                    |              ⚠️ add `--dangerously-skip-permissions` yourself               | ✅ auto-adds `--dangerously-skip-permissions`                                           |
| `--tool grok` (unmeasured)     | `grok --no-auto-update -p "$(cat)"`          |                     ⚠️ add `--always-approve` yourself                      | ✅ auto-adds `--always-approve`                                                         |
| `--tool copilot` (unmeasured)  | `copilot -s --no-ask-user`                   |                       ⚠️ add `--allow-all` yourself                         | ✅ auto-adds `--allow-all`                                                              |
| `--tool pi` (unmeasured)       | `pi -p`                                      |            ✅ pi has no approval prompts: its tools always run              | ✅ auto-adds `--approve` (trusts the repo's own pi settings for the run)                |
| `--exec "<cmd>"` (no `--tool`) | anything else, e.g. `--exec "llm -m gpt-4o"` |                ⚠️ add your tool's auto-approve flag yourself                | ✅ auto-adds it if the command's first word names a known tool, else ⚠️ add it yourself |

The root command's inline `--review` (see [Inline](#inline-start-the-session-and-review-it-in-one-command) above) auto-adds the flag in **both** classic and skill mode — its classic mode also drives the AI through `branchdiff agent` commands, unlike `auto`'s.

#### Token/cost tracking — when it turns on, and with `--exec` specifically

Five tools report usage today: `claude`, `codex`, `antigravity`, `opencode`, and `pi` (from its documentation, unmeasured). There are three ways a pass ends up tracked:

- **`--tool <one of the five>`** — always tracked. The tool's machine-readable output flag (e.g. claude's `--output-format stream-json --verbose`) is appended automatically, same as its autonomy flag in skill mode.
- **A bare `--exec "<cmd>"`, no `--tool`** — tracked automatically **when the command's own first word names one of the five tools** (`claude`, `codex`, `agy` for antigravity, `opencode`, or `pi`) — env-prefix assignments in front of it (`CLAUDE_CONFIG_DIR=~/.claude-account1 claude -p ...`) are skipped when checking, and a path is reduced to its basename (`/usr/local/bin/claude` still matches). Only the exact first command word counts — never a substring anywhere in the string — so a wrapper script that merely mentions a tool's name (`my-claude-wrapper.sh`) is **not** detected, and nothing about a genuinely custom command changes. A line prints when this fires (`Detected claude → tracking token/cost usage`), so it's never silent. Any other first word (a wrapper, `gemini`, `cursor-agent`, `grok`, `copilot`, `llm`) stays untracked, same as always — there's no usage flag to add for those.
- **`--tool <name> --exec "<custom command>"` together** (the "tool family + custom launcher" pattern below) — also tracked, off `--tool`'s name, even though `--exec` overrides the actual command. Same reasoning `--skill`'s autonomy-flag lookup already uses for this combination.
- **`--usage-tool <name>`** (explicit) always wins over anything the above would have picked, and works with any `--exec` regardless of what its first word is — this is the one way to track a custom wrapper around a supported tool.

None of this changes what actually runs — only whether branchdiff also asks for and parses machine-readable output alongside it. If detection ever guesses wrong for your setup, `--usage-tool` is the escape hatch.

#### Classic vs skill mode — why both need auto-approve

Root's inline `--review` instructs the AI to run `branchdiff agent comment`/`general-comment` commands itself in **both** classic and skill mode, with a JSON block on stdout as classic mode's fallback branchdiff actually parses; `auto`'s classic mode is JSON-only and never needs this. Run headless, a CLI with approval prompts on blocks on those tool calls and posts nothing usable — a silent or garbled result, not a clean JSON-only review. So every tool that needs it also needs unattended tool access: `auto --skill`/`--resolve` and root's `--review` (either mode) all auto-add the known tool's flag — from `--tool <name>` or sniffed from `--exec`'s first word — logging what was added, plus a reminder to set up a deny-list for that tool (project-level and global permission settings) before relying on this for real reviews; `auto`'s classic mode never appends it, so add it to `--exec` yourself there. branchdiff warns if it looks missing wherever it can't auto-add it. Each auto-approve flag runs the AI unattended, which is why skill/resolve-mode `auto` reviews go in an isolated `.branchdiff/worktrees/` checkout — root's inline `--review` isn't gated on `--worktree` the same way, but the same unattended-tool-access risk to your working tree applies without it.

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

For a renamed or wrapper binary (`--tool` only accepts the names branchdiff knows, so `--tool claude-account1` errors out naming the known list):

```bash
branchdiff auto --tool claude --exec "claude-account1 -p" --skill --review   # runs claude-account1, still auto-adds --dangerously-skip-permissions
branchdiff auto --exec "claude-account1 -p" --review                          # standalone — add the auto-approve flag yourself in skill mode
```

Under cron, the env-prefix and wrapper-script forms survive unchanged — the `--exec` value is baked verbatim into the schedule, so nothing cron-specific to set up. One caveat per form:

- **env-prefix in `--exec`** — works as-is, but the value lands in the generated per-schedule script (`~/.branchdiff/state/cron-scripts/<cronId>.sh`) in plain text, so put a config-dir or account selector there, not a raw API key. A key you `export` in `~/.zshrc`/`~/.bashrc` already reaches the tool at every fire via branchdiff's login-shell wrap — no crontab edit needed.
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
| `--worktree`                          | off                                                        | Runs each reviewer in a `.branchdiff/worktrees/` checkout so your working tree is untouched.                                                                                                                                                                                                                                                                                                                                |
| `--worktree-remove`                   | off                                                        | Removes that worktree after each review (kept by default; kept + warned if it holds untracked/modified files).                                                                                                                                                                                                                                                                                                   |
| `--fresh`                             | off                                                        | Archives existing local comments before each review.                                                                                                                                                                                                                                                                                                                                                             |
| `--parallel <n>`                      | 1 (sequential)                                             | Reviews up to `n` of the selected PRs at once instead of one at a time. Requires `--worktree` — otherwise concurrent PRs would race checking out the same working tree.                                                                                                                                                                                                                                          |
| `--no-skip`                           | off (skips reviewed)                                       | Makes every matching PR eligible again, even one already reviewed at its current commit. Use it when a prior review recorded state but posted nothing (e.g. the AI was permission-blocked) — a successful re-review re-stamps the commit and normal skipping resumes.                                                                                                                                            |
| `--skip-author`                       | off                                                        | Drops PRs you opened yourself before they reach the candidate list, matched by the authenticated user (your GitHub login / Bitbucket uuid / GitLab user id), so `auto` never offers to review your own work. Best-effort — a PR whose author can't be determined is kept, and if your own identity can't be resolved nothing is skipped.                                                                                          |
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

The state is one small file per PR under `~/.branchdiff/repos/<project>-<code>/pr-review-*`, keyed by `<platform>#<number>` — deleting it has the same effect as `--no-skip` if you'd rather reset without reviewing.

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

By default, selected PRs are reviewed one at a time (`--parallel 1`, unchanged from before). Pass `--parallel <n>` to review up to `n` of them concurrently instead — useful when you've picked several PRs and don't want to wait for each one in turn. It requires `--worktree`: each concurrent PR needs its own isolated `.branchdiff/worktrees/pr-<n>` checkout, otherwise two PRs being checked out at the same time would race on your one working tree.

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
- **`--additional-skill <name>`** folds another _installed_ skill's guidance into the primary pass rather than running it separately — useful for a specialized skill (e.g. security-focused) that doesn't know branchdiff's own comment/resolve commands but adds a review angle worth including. It takes guidance you wrote (or [`code context`](#carry-your-ai-context-to-another-device) wrote for you): the name `branchdiff`, names over 55 characters and files `branchdiff skill add` generated are skipped with a warning, and a file of your own under the same name in a later skill folder is used instead.

#### Adding a resolve pass — `--resolve`

After the review pass above (skill or classic — whichever ran), `--resolve` drives the built-in "branchdiff" resolve skill: the AI reads the session's open threads, fixes the code, and resolves them as it goes. It's **local only** — no commit, no push, matching the resolve skill's normal stance. `--resolve` works on its own too — no `--skill` required — resolving whatever threads are already open on that session:

```bash
branchdiff auto --tool claude --resolve                                     # classic review, then resolve
branchdiff auto --tool claude --skill --resolve                             # skill review, then resolve — one session
branchdiff auto --tool claude --resolve --resolve-prompt "leave TODOs alone" # extra resolve-only instructions
```

- **Without `--worktree`,** resolve edits your **actual working tree** — uncommitted, but real. That's expected, not a mistake; just know where the fixes land.
- **With `--worktree`,** fixes land in the same throwaway `.branchdiff/worktrees/pr-<n>` checkout the review pass used (one checkout, shared by both passes) — inspect or extract them manually. `--worktree-remove` still refuses to delete a worktree the resolve pass left dirty (kept + warned), so fixes are never silently thrown away.
- **`--resolve-skill-name`/`--additional-resolve-skill`** mirror `--skill-name`/`--additional-skill` exactly, but for the resolve pass: `--resolve-skill-name` needs an installed `<name>-resolve` skill (`branchdiff skill add --name <name> --type resolve`), `--additional-resolve-skill` a `<name>-resolve` skill you wrote.
- A resolve pass never advances the "last reviewed" marker on its own — it rides on the same commit-SHA stamp the review pass already sets, so a PR with only local fixes (no new remote commits) is correctly left out of the next `--watch` cycle until the author pushes.

#### Setting a PR verdict — `--approve [level]` / `--request-changes [level]`

These two flags decide whether a PR should be approved or have changes requested, and **always** create a local verdict comment explaining the decision — independent of `--push`. Actually setting the PR's review state (approved / changes requested) on GitHub, Bitbucket or GitLab additionally requires `--push`; without it, you get the reasoning as local commentary only, and branchdiff never touches the remote review state:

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
3. Reviews your picks **up to 3 at a time** (`--parallel 3`), each inside its own `.branchdiff/worktrees/` checkout (`--worktree`, required for `--parallel > 1`) so your working tree is never touched.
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

> **Skill mode needs unattended tool access.** In skill mode the AI runs `branchdiff agent` commands _itself_. Headless (`claude -p`), a CLI with permission prompts on will block on approvals nothing can grant and post nothing — a silent "0 comments". `--tool claude` handles this for you: in skill mode it appends `--dangerously-skip-permissions` (safe — each review runs in an isolated, detached `.branchdiff/worktrees/` checkout) and logs that it did — same if a bare `--exec "claude ..."` sniffs to a known tool. Set up a deny-list for the tool (project-level and global permission settings) before relying on this for real reviews. If your `--exec` doesn't name a recognized tool, add the flag yourself: `--exec "claude -p --dangerously-skip-permissions"` (or scope it with `--allowedTools`). branchdiff warns if it looks missing.

### Unattended & cron scheduling

`auto` runs in the foreground by default, tied to the terminal that started it — close the SSH session and it's gone. `--detach` forks it into the background instead: the terminal returns immediately, output goes to a session-scoped log file, and the process survives the shell closing.

```bash
branchdiff auto --tool claude --review --detach              # one background cycle, then exits
branchdiff auto --tool claude --review --detach --watch 10   # keeps looping in the background
```

`--detach` requires `--review` — an unattended background process can never answer the PR-selection prompt. Against a discovered `--repo-paths` folder it also requires `--yes` (the backgrounded process has no terminal to confirm discovery, and a detached `--watch` can't come back to re-prompt for a repo cloned in later) — naming repos explicitly skips that, same as a foreground run. It prints a session id, pid, and log path:

```
Started detached auto session a1b2c3d4-e5f6-7890-abcd-ef1234567890 (pid 4821).
  Log: ~/.branchdiff/state/auto-sessions/a1b2c3d4-e5f6-7890-abcd-ef1234567890.log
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
~/.branchdiff/state/auto-logs/2026-09-03/fg-4821/18-53-01.724.log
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

**Without `--log`, the session log still goes through the same tee.** A `--detach`/cron run's `~/.branchdiff/state/auto-sessions/<sessionId>.log` gets the same timestamped lines and the same capping as a run log, at the 10 MB default — a size handed to `--log` shapes that run's log, and a session log belongs to a run that never asked for one. What `--log` adds is the date-filed layout and the list/read/delete tooling over it. A foreground run without `--log` writes only to its terminal.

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

**Where the schedule actually lives.** Every scheduled flag/value, the forwarded env (`PATH`, `--notify`'s desktop vars), and the login-shell wrap go into a generated script, `~/.branchdiff/state/cron-scripts/<cronId>.sh` (macOS: same path, referenced from the START LaunchAgent's plist). The crontab START line itself is just `<cron> /bin/sh '<that script>'` — a small constant length regardless of how many flags the schedule carries, which keeps a flag-heavy `cron add` safely clear of the OS's crontab line-length cap (commonly ~1024 bytes). `cron remove`/`removeall` deletes the script along with the crontab/plist entries and any orphaned scripts left behind by a hand-removed entry; nothing to clean up by hand. The **start** entry runs a `--detach --watch` loop (`--yes` appended automatically) so it re-resolves `--repo-paths` live every cycle; the **end** entry runs `auto stop --cron-id <cronId>` (a silent no-op if the start job never fired or already crashed).

**Diagnosing the relative-path mistake.** With `cwd = $HOME`, `auto` exits immediately with "path does not exist" — and on a typical box with no mail transport agent, `cron` itself discards that error, so nothing appears anywhere: no toast, no log, no `auto list` entry. If a schedule seems to be doing nothing, compare `branchdiff auto cron list`'s `last start`/`last end` (a recent timestamp means it DID fire) against `auto list` and `~/.branchdiff/state/auto-sessions/` — no matching session/log almost always means this cwd mismatch. The same absolute-path requirement applies to the implicit "no `--repo-paths` given → use this directory" default.

**A line break in a scheduled value is flattened, not written raw**, so a `\n`/`\r` inside a free-text `--prompt` can't split the generated crontab line and break every single fire with a silent `sh` syntax error — `cron add` quotes every value through the same function, replacing any line break with a space, and warns when it does so. For a multi-line prompt, use `--prompt-file` (or `--resolve-prompt-file`) instead: the schedule stores the file's absolute path, never its content, so each fire reads the file as it is then — edit it and the next run uses the new text. If the file is gone when a run fires, that run stops with an error (and a desktop notification) rather than reviewing without its prompt.

**On macOS, schedules run via a per-user LaunchAgent, not crontab** — a plain crontab job needs Full Disk Access since Catalina or cron silently kills it before exec, so `cron add` sidesteps that entirely on macOS (`launchctl`-loaded, survives reboots, no manual setup step). The `--start`/`--end` vocabulary maps straight onto launchd's `StartCalendarInterval` fields; the two plists (`<cronId>.start`/`.end`) live in `~/Library/LaunchAgents`, logs in `~/.branchdiff/state/launchd/`. On an always-on Linux server, confirm `cron` itself resumes after a reboot with `systemctl is-enabled cron` (`sudo systemctl enable --now cron` if not) — there's no branchdiff-side mechanism to re-arm a window missed while the machine was down either way.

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
sh ~/.branchdiff/state/cron-scripts/<cronId>.sh # fresh process from the on-disk build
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

1. **Create a bot account.** GitHub: a dedicated machine-user account (e.g. `yourorg-review-bot`) added as a collaborator/team member with write access to the target repos. Bitbucket and GitLab: a dedicated user, same idea.
2. **Generate a scoped token.** GitHub: a fine-grained PAT on the bot account, scoped to the specific repos, with `Pull requests: read/write` + `Contents: read`; authenticate as that account (`gh auth login` under that account's shell/environment, or `GH_TOKEN`). Bitbucket: an Atlassian API token (bot account's email, Bitbucket app, Read + Write on repositories/pull requests), set as `BITBUCKET_USERNAME` / `BITBUCKET_API_TOKEN` — see [Bitbucket](#bitbucket) for the full setup. GitLab: an access token of the bot account with the `api` scope, set as `GITLAB_TOKEN` (and `GITLAB_HOST` for a self-managed GitLab).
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

Connect branchdiff to GitHub, Bitbucket and GitLab: view PRs, sync comments both ways, and drive the full PR lifecycle (approve, request changes, merge) from the toolbar or the terminal.

---

## Use branchdiff from your AI tool

Ask your AI tool "What needs me on branchdiff?" and get the answer from your reviews, tests, boards and [AI teams](#ai-team-several-boards-on-one-instruction) on this computer. It works from any folder, and in apps that have no terminal, like the Claude desktop app. branchdiff becomes a **connector** there: something your AI tool can use, like a mail connector.

```bash
branchdiff connector add --dry-run    # what would be changed, and where
branchdiff connector add              # add it to every AI tool found here
```

```
your AI tool  ──"what needs me?"──▶  branchdiff connector  ──▶  your reviews, boards, teams
     ▲                                                               │
     └───────────── what waits, with the page to open ◀──────────────┘
```

| Say this | What happens |
| --- | --- |
| "What needs me on branchdiff?" | Every board and team: what waits for you, and the page to open |
| "What is open in my review of the shop?" | The comments that wait, from the comparison open in branchdiff |
| "Answer the second one: done in the last commit" | Your answer shows on the diff page; nothing is sent to GitHub, Bitbucket or GitLab |
| "What did the last test round find?" | Its findings, and what could not be tested |
| "Add a ticket to the shop board: fix the footer" | It is added; your AI tool asks you first if you told it to ask before changes |
| "How far is the dark mode ticket?" | Its stage, and the time left when there is a basis for it |
| "Give the team this: …" | The lead writes a plan, which you approve on the page |
| "Design a team for my bakery with me" | It proposes members, stages and house rules, checks them, and makes the team when you say so |

- **Looking, changing and removing are separate.** Let your AI tool look without asking, and have it ask before the other two.
- **In an AI team, what only you may decide stays with you:** approving a plan, starting work you kept for later, sending code, raising a limit. It shows you the page. On a board outside a team your AI tool can approve a ticket, open its pull request or change a cost limit when you ask for it, so let it ask you before it changes anything. A ticket with test problems still open needs your own yes there too.
- **It is on every plan.** Looking counts no AI run. A review your AI tool writes, and work it starts, count as always.
- **Take it out again:** `branchdiff connector remove`. Only what branchdiff added goes.

| AI tool | How it is added | Checked |
| --- | --- | --- |
| Claude Code, opencode, Antigravity | `connector add` | tried: added, asked, removed |
| Gemini CLI | `connector add` | added and removed with the real tool; no chat tried |
| Claude desktop app | `connector add`, then quit and open the app | from its documentation |
| Codex | `connector add` | from its documentation |
| VS Code | the [branchdiff extension](#vs-code-extension) offers it to the editor's AI chat, which asks before it starts it | offered in the real editor; no chat tried |
| Cursor and others | `branchdiff connector add --print`, then paste it into their MCP settings | |

Not in Claude in a browser or its phone app: they run on Anthropic's servers, which cannot reach your computer. On a phone, use [branchdiff remote](#use-branchdiff-from-your-phone).

**It does not answer?** `branchdiff connector list` says for each AI tool whether it is there and answers. After an update of Node.js the saved place can be gone; `branchdiff connector add` sets it right.

<details>
<summary>Technical breakdown</summary>

`connector add` saves the full path of Node.js and of branchdiff, because an app does not know your terminal's PATH. Where an AI tool has a command for it, that command makes the change (Claude Code, Codex, Antigravity, opencode, Gemini CLI). Only the Claude app's settings file is written directly, with a copy beside it (`.before-branchdiff`). An entry called "branchdiff" that you made yourself is left alone. On Windows, tools with a command of their own are not changed; the line to type is printed.

`branchdiff connector serve` is the server your AI tool starts (MCP over stdin and stdout). It makes no network call. Its tools are `overview`, `qa_read`, and `review_`, `board_` and `team_` with `read`, `change` and `remove`. `where` names a board, team or repository that branchdiff has met on this computer. A file or folder is refused in every field, with the command you type instead. For reviews and tests it runs branchdiff's own commands in that repository, so writing comments counts like `branchdiff agent comment` does. It deletes only comments that an AI tool wrote. A long answer comes in parts. `branchdiff yard mcp` is the older server for the board of one folder and works as before.
</details>

## Platform integrations

Read, comment on, approve and merge a pull request without leaving branchdiff, with the same commands and pages on GitHub, Bitbucket and GitLab. Set yours up once: [GitHub](#github), [Bitbucket](#bitbucket), [GitLab](#gitlab).

### What differs between GitHub, Bitbucket and GitLab

| | GitHub | Bitbucket | GitLab |
|---|---|---|---|
| Ways to merge (`--strategy`) | `merge`, `squash`, `rebase` | `merge`, `squash`, `rebase` (Bitbucket's fast-forward) | `squash`. The project decides the rest, and `rebase` is refused |
| A merge is refused when new commits came in since you looked | Yes | Yes. It is checked right before the merge, so a push in that very moment can slip through | Yes, and an approval too |
| Reopen a closed request | Yes | No. A declined one stays closed: create a new one | Yes |
| "Mergeable" in `pr info` | Yes | No. Look on Bitbucket | Yes |
| The text of an approval or a request for changes | Comes with a pull as part of the review | Is an ordinary comment there | Is an ordinary comment there |
| Request changes | Yes | Yes | GitLab 19.2 or newer. An older one gets your comment, and branchdiff says that it cannot record the request |
| What it needs | the `gh` program, signed in | an API token | an access token |

A way to merge that a host does not have merges nothing and says so. More about GitLab alone is in [its own part](#gitlab).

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
3. Click **Push to PR** — each thread is posted as an inline review comment, with its replies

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

- **Green dot** — thread is on the remote PR with all its replies (was pushed or pulled from it)
- **Amber dot** — the thread, or a reply in it, has not yet been pushed to the PR

Click the badge for per-thread actions: **Push this thread** (push only this one), **Pull all from PR**, or **Sync all**. The dot updates automatically after each operation — no page reload needed.

**Sync status bar:**

The dialog always shows a status bar at the top: green ("✓ All local threads are synced with the PR") or amber ("● N thread(s) not yet pushed to PR"). This reflects the actual database state and persists across close/reopen — you never need to re-run an operation just to see the current status.

**First-open preview ("N new"):**

The first time you open the PR sync dialog in a session, branchdiff runs a dry-run pull against the remote. If any remote threads or replies aren't local yet, the pull section shows an amber **N new** chip and a hint like `2 new threads · 5 new replies · click Pull to fetch`. Once you pull, the chip clears. This answers "is a pull necessary right now?" without you having to actually run the operation.

**Push before Request Changes:**

The Request Changes confirm dialog includes a **"Push N pending comments to PR first"** checkbox, on by default. With it checked, branchdiff posts every unsynced local thread before submitting the review — reviewers see your full local context alongside the changes-requested action. Uncheck it to submit the review without pushing first.

**General PR comments:**

Pull also imports PR-level comments (overall comments not tied to a file or line). On GitHub these are issue comments on the PR thread; on Bitbucket they are PR comments without an inline position; on GitLab they are plain notes on the merge request. They appear in the **General Comments** panel alongside any general comments you've written locally. General comments cannot be pushed back to the PR as inline review comments. A reply you write under one goes to the PR as a general comment. When you push, inline file comments are posted first and any general comment last — on every platform — so the general summary sits at the top of the PR's comment activity.

**Review bodies (GitHub only):**

Pull also imports the note attached to an approve/request-changes/comment review — real feedback that would otherwise only show as a state icon. It appears in the **General Comments** panel like any other comment, and the reviewer badge's tooltip shows the same text on hover. Bitbucket's approve/request-changes action carries no body at the API level, so this is GitHub-only.

**PR description and remote-resolved state:**

The PR description shows in the sync dialog under the title, for GitHub, Bitbucket and GitLab. A thread already marked resolved on the remote platform (GitHub's review-thread resolve, Bitbucket's or GitLab's comment resolution) shows a **Resolved on remote** badge locally, distinct from branchdiff's own resolve status — so you can tell a thread someone closed out on the PR itself from one still open there.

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
```

Or put them into the [file for your tokens](#the-file-for-your-bitbucket-and-gitlab-tokens), which also holds the one for GitLab.

**Viewing and Syncing Bitbucket PRs**

View a Bitbucket PR by pasting its URL:

```bash
branchdiff https://bitbucket.org/workspace/repo/pull-requests/123
```

Push and pull review comments identically to GitHub — click the PR number button in the toolbar. Bitbucket comments sync seamlessly with your local review threads. The **Sync All** button, **per-thread sync badge** (amber/green dot), **sync status bar**, and **general PR comment pull** all work identically to GitHub.

### The file for your Bitbucket and GitLab tokens

Both can be in one file instead of environment variables: `~/.branchdiff/credentials.json` (on Windows `C:\Users\<you>\.branchdiff\credentials.json`). Open it in any editor, and keep the parts you need:

```json
{
  "bitbucket": { "username": "your-email@example.com", "apiToken": "your-token" },
  "gitlab": { "token": "your-token", "host": "gitlab.example.com" }
}
```

- **The file is there already?** Add your part to it and leave the other one as it is. A file written anew loses the other token, and most services show a token only once.
- `host` is only for a self-managed GitLab. Leave it out for gitlab.com.
- **For your eyes only:** on macOS and Linux run `chmod 600 ~/.branchdiff/credentials.json` after you save it.
- An environment variable wins over the file. GitHub needs no entry: branchdiff uses your `gh` sign-in.

### GitLab

Open a GitLab merge request by its address, review it, comment on it, approve it and merge it, all in branchdiff. branchdiff says "pull request" everywhere, and this guide does too; GitLab's own word, merge request, appears only in GitLab addresses.

branchdiff calls GitLab's API itself with your access token, the way it talks to Bitbucket. You do not need the `glab` program. Your code is never sent to branchdiff.

**What you need**

1. gitlab.com, or a self-managed GitLab 15.7 or newer. An older one cannot take comments on lines. **Request changes** needs GitLab 19.2 or newer
2. A GitLab access token with the `api` scope (see below)
3. A remote of your repo on GitLab: `gitlab.com`, or the self-managed host you name. Usually that is `origin`; a fork's clone with an `upstream` remote works too
4. An open pull request for your branch, for comment sync and the toolbar

**Token.** Create a personal access token in your GitLab profile, with the `api` scope. That is the scope branchdiff asks for, and it is what approve, request changes, comment, merge, create and resolve need. A read-only token has not been tested with branchdiff. A fine-grained token is not tested yet either: GitLab may refuse it the events a platform activity report reads; approval dates are then estimated and comments given are missing. A token only does what your GitLab account may do on that project. Set it in one of two places; an environment variable wins over the file, and an empty value counts as unset:

```bash
# Environment variable (restart branchdiff after setting)
export GITLAB_TOKEN="your-token"
```

Or put it into the [file for your tokens](#the-file-for-your-bitbucket-and-gitlab-tokens), which also holds the one for Bitbucket.

The token is sent only to the GitLab host branchdiff uses, in the `PRIVATE-TOKEN` header. It is never printed, logged or saved anywhere else.

**Which host.** gitlab.com works with no setting. A self-managed GitLab works only when you name its host, so your token never goes to an address that merely looks like GitLab:

```bash
# Self-managed GitLab: name its host (restart branchdiff after setting)
export GITLAB_HOST="gitlab.example.com"
```

Or put `"host"` next to the token in the [file for your tokens](#the-file-for-your-bitbucket-and-gitlab-tokens).

`GITLAB_HOST` takes `gitlab.example.com`, `gitlab.example.com:8443` or `https://gitlab.example.com/`. A scheme other than `https`, a user part or a path is refused. Once you name a host, that host is the only GitLab branchdiff uses: a remote on gitlab.com is then not used.

A remote whose host contains `gitlab` but is not the host you use gets **no token and no request**. branchdiff tells you to name that host. A remote on `http://` is refused, since the token would travel without encryption. A `git@` SSH remote is recognized, also with a name of your own from `~/.ssh/config` (`git@gitlab.com-work:team/api.git`), but no token is ever sent over SSH.

**Viewing a GitLab pull request**

```bash
branchdiff https://gitlab.com/group/project/-/merge_requests/123
branchdiff https://gitlab.example.com/group/project/-/merge_requests/123   # self-managed, with GITLAB_HOST set
```

Subgroups work.

**From a fork's clone.** With `origin` on your fork and `upstream` on the team's project, open the request by its address. Everything you then do in that session (comments, approve, merge, resolve) goes to the project the request is in, not to your fork. `branchdiff auto` lists the requests of `upstream` when both remotes are on GitLab. Creating a request from your fork into `upstream` is done on GitLab.

Your working tree stays on its branch; add `--worktree` to also check the request out into `.branchdiff/worktrees/pr-<n>`. Running `branchdiff` in a repo whose open pull request matches your branch shows it in the toolbar, the same way as GitHub and Bitbucket.

**What GitLab does the same as GitHub and Bitbucket**

- Open by address, the toolbar, the request's details, reviewers and status
- Push your comments to the request, pull the team's, **Sync All**, the per-thread badge and the sync status bar
- Create a pull request from the UI when the branch has none
- Approve, request changes, comment, merge, close, reopen, toggle draft, and edit the title and description
- `branchdiff auto` reviews your open requests, the ticket board opens one in its last stage, and Stats and the platform activity report count GitLab too

**What differs on GitLab**

Besides [the differences between the three](#what-differs-between-github-bitbucket-and-gitlab):

| On GitLab | What happens |
| --- | --- |
| Merging by rebase is a project setting | branchdiff cannot ask for it per merge. A rebase merge is refused, and nothing is merged |
| A comment line that starts with a GitLab quick action (`/approve`, `/close`) | It is posted as text. A comment never runs an action |
| Squash is decided by the project | If GitLab does not squash the merge, branchdiff says so |
| Merge while a pipeline runs | It is refused, and branchdiff says why. branchdiff never asks GitLab to merge later |
| Request for changes blocks the merge | Only GitLab Premium and Ultimate can block the merge for it, and branchdiff says so |
| A merged request whose branch is gone | It can still be opened for about two weeks |
| Reviewers on the free plan | GitLab may keep only one reviewer per request, and branchdiff reports the reviewers GitLab actually kept |
| Your own request cannot be approved | GitLab refuses. branchdiff shows GitLab's reason |
| Draft notes in GitLab | If you have unpublished draft notes on the request, branchdiff stops before publishing a review, so they are not published by accident. Publish or delete them in GitLab, then run it again |
| Comments need the commit on the request | A comment on a line that is not in the request's diff waits until you push the commit to the request |
| Very long requests | When GitLab has more discussions than branchdiff reads, branchdiff stops and changes nothing |
| Resolved threads | A discussion resolved on GitLab shows **Resolved on remote**, as on the other platforms |

**Troubleshooting**

| Message | What to do |
| --- | --- |
| No GitLab token | Set `GITLAB_TOKEN`, or add `"token"` under `"gitlab"` in `~/.branchdiff/credentials.json`, then restart branchdiff |
| This remote looks like GitLab but is not the host branchdiff uses | Name your self-managed host with `GITLAB_HOST`, or `"host"` beside the token. Your token is not sent there |
| GITLAB_HOST must be a host name | Use `gitlab.example.com`, with an optional port or `https://` in front. Other schemes, user parts and paths are refused |
| GitLab has no project at … or this token cannot see it | Check the host, the project path, that the token has the `api` scope, and that your account is a member of the project |
| Token is expired, or insufficient scope | Make a new token with the `api` scope, set it as `GITLAB_TOKEN` and restart branchdiff |
| GitLab answered with a redirect | The project may have been renamed or moved: `git remote set-url <remote> <new address>`. For a self-managed GitLab, also check that `GITLAB_HOST` is the address it really answers on |
| Comments on lines need GitLab 15.7 or newer | This GitLab is older. General comments still work |
| SELF_SIGNED_CERT_IN_CHAIN, or another certificate error | Your company uses a certificate of its own. Set `NODE_EXTRA_CA_CERTS` to its file and restart branchdiff |
| GitLab rate limit reached (HTTP 429) | Wait a minute and run it again |
| GitLab API timeout (10s) | Check your network or VPN, and that the host answers in a browser |
| This remote uses http:// … Only https:// remotes can be used with GitLab | Change the remote to `https://` or `git@` SSH. The token is not sent |

To name the host in a shell that runs branchdiff as a schedule (`branchdiff auto cron add`), set the variables in your login shell as above; a schedule reads them fresh on each run.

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
5. Edit the title or add a description, then click **Create Pull Request**. The description field has a **Write/Preview** toggle (preview renders the markdown exactly as branchdiff's comment view does — click any image in it to open fullscreen with zoom) and an **Insert** row with **Commit history** and **Change map** buttons that append the branch's commits or the current [change map](#the-change-map-how-this-change-works) to the end of the description as editable markdown — mermaid on GitHub and GitLab, an uploaded image on Bitbucket for the map; re-clicking either button updates its existing block instead of duplicating it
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
| **Sync Comments**          | Open the comment sync dialog (Pull, Push, and Sync All). On a merged or closed GitHub request it reads **Pull Comments** and only pulls. The page shows such a request when the two branches have no open one; its comments are not read by themselves, and it is not linked to your session                                                                                                                                                                                                         | No                                                                             |
| **Open in Browser**        | Open PR on GitHub/Bitbucket/GitLab                                                                                                                                                                                                                                                                                                              | Opens in new tab                                                               |

**GitHub** uses the `gh` CLI for all operations (requires `gh auth login`). **Bitbucket** uses the REST API (requires configured credentials). **GitLab** uses its REST API (requires `GITLAB_TOKEN`, or `"gitlab"` in `~/.branchdiff/credentials.json`; `GITLAB_HOST` names a self-managed GitLab).

After any action, the toolbar automatically refreshes to reflect the updated PR state (e.g., a merged PR updates its status).

### CLI Commands for PR, Sync & Session

Everything in [Managing PRs — Lifecycle Actions](#managing-prs-lifecycle-actions) and the sync dialog above is also available from the terminal — same actions, same effect on the PR, just without opening a browser. Commands target a running branchdiff instance via HTTP — they work from any directory.

**Targeting** — all commands accept `--port <n>` (specific port), `--pid <n>` (specific PID), or default to the instance for the current git repo. When multiple instances exist for the same repo, the command lists matches and asks you to specify with `--port`.

#### PR lifecycle

```bash
branchdiff pr info                              # show PR status for current branch
branchdiff pr info --branch feat                # lookup PR for a specific branch
branchdiff pr create --title "Fix bug"           # create a PR for the two branches you compare
branchdiff pr create --title "Fix bug" --source feat --dest main   # or name them
branchdiff pr merge                             # merge (uses repo default strategy)
branchdiff pr merge --strategy squash           # squash or rebase (GitLab refuses rebase)
branchdiff pr approve                           # approve the PR
branchdiff pr approve --comment "LGTM"          # approve with comment (GitHub, Bitbucket and GitLab)
branchdiff pr request-changes --comment "Fix X" # request changes
branchdiff pr close                             # close without merging
branchdiff pr reopen                            # reopen a closed PR (not on Bitbucket)
branchdiff pr draft                             # convert to draft
branchdiff pr ready                             # mark ready for review
branchdiff pr edit --title "New title"          # edit PR title
branchdiff pr edit --body "New description"     # edit PR body
branchdiff pr comment --body "Nice work"        # add a general PR comment
```

Platform (GitHub/Bitbucket/GitLab) is auto-detected: the one the session's pull request is on, else the only one the running instance has a remote for. When several are configured and no pull request is linked yet, use `--platform github`, `--platform bitbucket` or `--platform gitlab` to disambiguate.

#### Comment sync

```bash
branchdiff sync push                            # push local threads to remote PR
branchdiff sync pull                            # pull remote PR comments into session
branchdiff sync push-thread <id>                # push one thread (8-char id prefix is enough)
branchdiff sync push --port 5392                # target a specific instance
```

Push shows created/updated/skipped counts. Pull shows new threads, new replies, and skipped duplicates.

**Every comment shows its file:line and review commit — locally and once pushed.** An inline comment's first message carries a `` `file:line` · reviewed at `<sha>` `` line under the body (shown in the local UI, and appended when `sync push`/`push-thread` sends it to GitHub/Bitbucket/GitLab). A general comment (not tied to a file/line) instead carries the review commit plus a `file:line` list of the inline findings pushed in the same batch, since it has nothing of its own to anchor to. This is display-only — the footer is never written into the stored comment body, so it never duplicates on a re-push and stays out of exports. Replies don't carry it, only a thread's first comment.

**Resolved and dismissed threads sync too.** Push reaches every thread with a local change — resolving or dismissing a thread (with its summary reply), replying as the agent, or deleting a comment all mark that thread for the next push — so the resolution rationale and any dismissal decision reach the PR for other reviewers, not just open-thread comments. A reply pulled _from_ the PR is the one case that doesn't re-queue, since it's already there. GitHub, Bitbucket and GitLab all receive the root comment and its replies the same way. A pushed resolved or dismissed thread is also **closed on the PR**, not just its text — the same push that lands the summary reply marks the PR thread resolved (GitHub review threads resolve, Bitbucket comments and GitLab discussions resolve), so other reviewers see the rationale _and_ the thread stops demanding attention. This mirror is best-effort alongside the comment push; it never fails the push itself.

**What a push leaves alone.** A comment that is on the PR already and that you edited here keeps its old text there: the push says that the two differ, and you edit it on the code host. A comment somebody deleted on the PR does not come back: the push says "deleted on the pull request, not posted again".

**In a script:** a `pr` command that could not act, and a `sync push` where the code host refused the comments and nothing arrived, say why and end with 1.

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
| `.` / `,` | Next / previous open comment       |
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
| `g s` or `Ctrl`/`Cmd`+`K` | Switch page (boards, reviews, QA, Stats, Guide) |

`?` also lists the keys on the File browser, Stats, QA and Yard pages. The first `Tab` on any page reaches **Skip to content**, which jumps past the header and toolbars to the page itself.

<details>
<summary>Technical breakdown</summary>

Every key is ignored while you type in a field. The skip link is hidden until it has focus, and moves focus to the page's `<main>` element.

</details>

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
branchdiff completion install   # auto-detects zsh or bash; run it once more after an update
```

In zsh and bash, Tab offers the commands, and after a command its own flags and values.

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
| `branchdiff pause` / `resume` / `stop <tab>` | `all`, `auto` |
| `branchdiff list` / `killall <tab>` | `current`                                                                                                                                                                                                                                                     |
| `branchdiff kill <tab>`             | `--repo`, `--pid`, `--port`, `--worktree-remove`                                                                                                                                                                                                              |
| `branchdiff completion <tab>`       | `install`, `zsh`, `bash`                                                                                                                                                                                                                                      |

Branch names come from `git branch -a` at completion time, so remote branches appear once fetched.

---

## Instance management

Multiple repos open at once — each gets its own port starting at 5391. You can also run multiple sessions **within the same repo** when comparing different ref pairs.

**Every tab says what it shows.** Browser tab titles put the most specific part first and the repo last — `main ↔ feature · 12 files +40 -3 · myrepo — branchdiff`, `A03 · QA round 3 · ABC-123 · myrepo — branchdiff`, `Stats · all repos — branchdiff` — and change as you move between files, rounds or sections. The repo part is the folder name; a linked git worktree shows as `repo:<worktree>`, two running repos with the same folder name show their parent folder too (`work/api`), and machine-wide pages (Guideline, Changelog, Stats for all repos) show `global`. The VS Code extension names its editor tabs the same way.

### See, pause and stop everything

Three things to know, from any folder:

```bash
branchdiff running      # what runs on this computer
branchdiff pause all    # start nothing new; what runs now finishes. Go on: branchdiff resume all
branchdiff stop all     # end it now, open pages too; asks first
```

`branchdiff running` looks like this:

```
  At work now: 2 stages, 1 long job

  Teams
    acme  working, 1 needs you
      Writer: T-1 draft, 12 min
      http://127.0.0.1:5401/team?team=acme

  Boards
    shop  paused
      http://127.0.0.1:5394/yard

  Long jobs
    M-3 (models)  Train the small model, 2 h of at most 6 h

  Watching pull requests
    my-api  waits for new commits

  Starts by itself later
    acme, when you sign in to this computer  off: branchdiff at-login off acme
```

It also lists reviews and QA runs, those you typed in a terminal too, and other open pages. With [remote access](#use-branchdiff-from-your-phone) on, each address stands twice, for this computer and for your phone.

**Only one of them:** put its name in place of `all`, as the list shows it: `branchdiff pause acme`, `branchdiff stop shop`. A board's folder works too. `auto` stands for watching pull requests: `branchdiff pause auto`.

| | Pause | Stop | `killall` |
|---|---|---|---|
| A stage that runs now | finishes | is cut off, and starts over at the next start | finishes |
| New stages, reviews and timed work | wait for `resume` | need a new start | wait until the board's page is open again |
| Pages | stay open | close | close |
| A long job | goes on | goes on, unless you say yes to its own question (`--long-jobs`) | goes on |
| Watching pull requests | waits | ends | goes on |
| What starts at sign-in or by a schedule | stays set | stays set; the answer says how to switch it off | stays set |

Your tickets, plans and reviews are kept in every case.

**In the browser:** Stats → **Running now** has the same list with **Pause**, **Resume** and **Stop** for each, and for all. From your phone you can pause and resume; stopping would close the page you are on, so it works only on the computer.

<details>
<summary>Technical breakdown</summary>

- `resume all` ends only what `pause all` paused. A board you paused yourself before, or paused again since, stays paused, and the answer names it; so does watching you paused with `pause auto`. A team's pause that ends at a set time waits for the end of `pause all`.
- A board that is off when you type `pause all` is not paused: it starts work once you open it.
- `branchdiff auto` started while watching is paused reviews nothing: with `--watch` it waits, without it ends and says why. A pause is seen within 15 seconds.
- `stop all` needs `--yes` where nobody can answer: in a script, or when your AI tool runs it. Without it nothing is stopped, and the text says what would be.
- All four take `--json`. `stop` ends with exit code 2 when something is still ending.
- An AI worker on a board cannot use `pause`, `resume` or `stop`.
- Reviews typed in a terminal are found in your system's list of processes. A system that does not give it out leaves them out of the list.

</details>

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
- **Yard** — opens this repo's [ticket board](#yard-a-ticket-board-your-ai-tool-works-through), same as `branchdiff yard`
- **Auto sessions** / **Cron schedules** — lists every running auto session, or every cron schedule, same as `branchdiff auto list` / `branchdiff auto cron list`
- **Guideline** / **Changelog** — opens this user guide, or the changelog, same as `branchdiff guide` / `branchdiff changelog`
- **Quit**

Run it **outside a git repository** and it still works: no `git repo:` line, only the all-repos variant of Stats, Browse, and Kill-all is offered (unqualified — there's no repo-scoped alternative to contrast it with), and New comparison/Branches/History/Search code/QA/Yard are hidden (there's no repo for them to act on) — Config, Auto sessions, Cron schedules, Guideline, and Changelog stay available either way.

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
- **Activity-bar panel** — live counts for Stats, Instances, Auto sessions, Cron schedules, and Configs, plus quick links to Branches, History, Search code, QA, Yard, Guideline, Changelog, and New comparison. A refresh icon re-fetches on demand instead of waiting on the poll.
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
| Yard                                               | Activity-bar / status-bar **Yard** row, or the `branchdiff: Open Yard` command (both open the board `branchdiff yard` starts) |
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
branchdiff killall           # stop all instances: every open page. AI work goes on (branchdiff stop all ends that too)
branchdiff killall current   # stop only the instances for the repo you're in
branchdiff kill --port 5391  # stop a specific instance by port
branchdiff kill --pid 12345  # stop a specific instance by PID
branchdiff kill --repo       # stop instances for current repo only
branchdiff kill --port 5391 --worktree-remove   # also remove that session's .branchdiff/worktrees/pr-<n> checkout
branchdiff clear             # stop this repo's instance and delete its review data
branchdiff prune             # delete the reviews and QA data of all repos (--all: everything)
branchdiff doctor       # diagnose install / environment issues
branchdiff doctor --notify   # also fire a test desktop notification
branchdiff update       # self-update (auto-detects package manager)
branchdiff version      # print current version
branchdiff version --check  # check npm for latest version
branchdiff info         # show repo fingerprint, installation info, and state table size
branchdiff status       # running sessions for this repo and what the ticket board needs from you
branchdiff help team plan   # the help of one command, the same as: branchdiff team plan --help
branchdiff commands     # every command, grouped by task (review, qa, yard, browse, sessions, setup)
branchdiff commands qa --json   # one group as JSON, for a script or an AI tool: names and one line each
branchdiff commands yard add --json   # one command with its flags
branchdiff commands --full      # every command with every flag as JSON; large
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
branchdiff killall            # stop all instances from any directory (running stages go on: branchdiff running)
```

Logs are written to `~/.branchdiff/state/logs/`.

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

branchdiff's diff viewer, history, stats and everything else that runs on your machine need no account. The AI features do: `auto`, `review run`, `--review`, `review import`, `code review`, `code resolve`, `code context`, `qa run`, `qa plan`, `qa resolve`, and a review or resolve skill running your AI tool. You get **15 free runs with no account at all**, about one whole ticket, then a free sign-in, once.

**What counts as an AI run?** An AI run is one stage done by your AI tool, like writing a plan, building a task or testing it. A long stage is still one run, even when the tool is started several times for it. Looking, approving, editing, writing to a worker that is already running and replaying saved tests count nothing. This is branchdiff's own count, not what your AI tool charges you.

So one review, one round of fixes, or one QA command (`qa run`, `qa plan`, `qa resolve`) is one run each, and a board's review stage is two: the review and the fixes, for each repository. `code context` counts as a review run. Your AI tool (Claude Code, Codex, Antigravity, OpenCode, Gemini, Grok Build, GitHub Copilot, pi) and whatever you pay it stay entirely yours: the account counts only the AI runs branchdiff starts.

**What the free plan gives:** 100 AI runs a month, with at most 5 reviews, 5 resolves (rounds of fixes) and 3 test rounds in a day. That is about 7 tickets that go the whole way, or more smaller ones. A paid plan gives more: see [Plans and pricing](#plans-and-pricing). `branchdiff account` shows your own limits and what is left. With a ticket board it also says what your AI runs became: how many tasks on this computer's boards were started and finished this month, and how many are open now. That count stays on your computer.

### The free trial

The first 15 AI runs need no sign-in. After each one a dim line tells you how many are left (louder at the last two). The count is kept on branchdiff's account service per machine, so reinstalling or deleting `~/.branchdiff` does not restart it. CI, containers and machines without an OS machine id get no trial and need an account from the first run. A trial run needs a connection to the account service; an AI run needs the network anyway. If many new installs share your network address (an office, campus or ISP), the first trial may be told to wait: the message says how long, or you can sign in now with `branchdiff login`, which skips the trial.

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

Limits are per kind of run (review, resolve, QA, AI video) plus a total, per day and per month. Days reset at 00:00 UTC, months on the 1st. Limits are set on the account service and can change without updating branchdiff; `branchdiff account` shows yours. When a limit is reached the run stops with `BRANCHDIFF_LIMIT_REACHED` (exit code 5), says which limit and when it resets, and what you can still run. A dim line warns at 80%. A `qa run` that reaches a limit keeps the cases it already replayed, marks the ones an agent would have explored as blocked with the reason, and exits with the same code.

### Plans and versions

Your account is on a plan: `branchdiff account` shows it in the terminal, the Account panel on the [Stats](#stats-dashboard) page shows it in the browser, and `branchdiff doctor` lists it as its `plan` row. Every paid plan covers branchdiff 3.x, and the Founder lifetime plan also covers every major version released within 24 months of the purchase. A plan can also run for a set period, after which the free plan applies again.

A plan covers up to one major version (3.x for the current plans). On a newer major version such an account runs on the free plan, and branchdiff tells you so:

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

Every limit message, `branchdiff account`, `branchdiff doctor`'s `plan` row, a full ticket board (`branchdiff yard status`, the board's **See plans** link) and the ticket board's size and worker messages end with the same link.

**Buying a plan.** Press Request on the page, or use the links `branchdiff account plans` prints (they carry your account id). The private form is recommended; a GitHub issue is public, so never put a phone number, PIN or transaction id in one. Monthly plans can also be paid straight away on the [SupportKori](https://www.supportkori.com/mirmursalinankur) membership page, 30 days at a time, renewed by hand; for other plans you get the amount to pay by reply. The plan is on within 24 hours of payment: `branchdiff account` shows it and its end date. Auto-renew is coming soon; until then nothing renews on its own and you get a reminder before your plan ends. Refunds follow the `Refunds` section of `TERMS.md`.

**Computers.** A plan covers a set number of computers (the page lists them). `branchdiff account` shows how many you use, for example "2 of 3 computers"; `branchdiff account devices --revoke <id>` frees one at once, and a computer unused for 30 days frees itself. A run on one computer too many stops with `BRANCHDIFF_DEVICE_LIMIT` (exit code 5) and names the command to free one. Each computer signs in on its own: a sign-in copied from another computer stops with `BRANCHDIFF_SIGN_IN_REQUIRED` and asks for `branchdiff login`. CI runners and containers may use a copied sign-in; their runs count toward your limits.

**A paused account.** If an account is paused (for example while we ask about a shared account), the limit message says why and `branchdiff account` and the Stats page show "Paused". Reply to the issue or form you bought through.

<details><summary>Technical breakdown</summary>

- Prices are never built into branchdiff. `account plans` and the `/pricing` page read `pricing.json` from the public site; its address and the pricing page's come from the account service, so they can move without a release. A price list this version can't read shows the page link instead.
- Only `https` links from the price list become buttons, and text in it is shown as text. Public issue links carry only your opaque account id; your sign-in name goes only into the private form link.
- `account plans` and the `/pricing` page fetch the price list only when you open them; the local server never fetches it.
- A computer counts when it is signed in, not revoked, and seen in the last 30 days; the oldest keep working and the newest one past the limit is refused. The check rides on the allowance read every run already makes, so it adds no wait.
- A sign-in is "copied" when this computer's machine hash differs from the one its device was registered with. After that refusal this computer gets a new device id, so `branchdiff login` registers it as its own computer.

</details>

### Your plan history and notices

`branchdiff account history` lists each plan you have had: when it started, how often it was renewed, when it ended and when you started again, with the time of day in your own time zone (`--json` gives UTC). `branchdiff account` shows the plan you are on with its start and end ("ends 20 Dec 2026, 6:30 pm · in 6 days"). The **Account** panel on the [Stats](#stats-dashboard) page shows the same history with a bar for how much of the current term has passed, and how many runs branchdiff has done for you on this computer.

At most one short line points out what is true right now, and only where it helps: your plan ends within two weeks (once a day after a run, with the date), your plan has ended and what changed, or a daily limit is close and when it comes back. It never repeats on every run, never appears in a limit refusal and never goes into a pull request comment. An AI tool working with you sees the same line in `branchdiff status --json` (`account`) and in the ticket board's replies, and relays it once.

When the board's limits are lower than your plan, `branchdiff account` says why: not signed in, plan ended, plan has no board data on file, or not synced yet (run `branchdiff account`).

### Offline

If the account service can't be reached, runs continue on your last known limits for 24 hours (72 hours when the service itself reports an outage), then stop with the hosts to check, `branchdiff doctor`, and where to report it. Usage is queued and syncs when it is back; a run queued more than two days earlier (for example before you signed in) is counted on the oldest day the service accepts. Your account and device records are written again before each sync until one succeeds, so a first sync that failed never leaves usage stuck in the queue. Signed-out trial runs always need a connection.

### Coupons and invites

`branchdiff logout` signs this device out (queued usage is sent first).

`branchdiff account redeem <code>` takes a coupon (`BD-…`) or a friend's invite code. `branchdiff account` shows your own invite code and the line a friend runs (`npx @encryptioner/branchdiff login --ref <code>`). An invite gives both of you extra AI runs for some weeks; `branchdiff account` shows how many and until when.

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
| `branchdiff account history [--json]` | the panel's "Your plan history" |
| `branchdiff account usage [--days n] [--raw]` | the same panel's usage and limits |
| `branchdiff doctor` (account, plan, reachability, queue) | n/a |

<details>
<summary>Technical breakdown</summary>

- **Where the count lives.** The free trial is one document per hashed machine id on the account service, written by a machine-bound identity a trial relay issues once; the relay rate-limits new identities per IP (a shared address gets a "try again in N minutes, or sign in" message, never "blocked") and keeps a global IP blocklist. Each trial run is reserved at the gate before the agent starts (an attempt is a run), so killing a process mid-run cannot dodge it. The server allows only +1 at a time, at least 5 seconds apart, never above the trial size.
- **Choke points.** Every pass is gated in one place: `runReviewPipeline` (root `--review`, `review run`, classic `auto`, `code review`), the resolve pass `auto --resolve` and `code resolve` share, `auto`'s skill pass, `code context`, `review import`, the `agent` write commands, and each QA command before its first agent. A skill-driven session counts once per kind per 30 minutes, not once per comment, and parallel `agent` writes inside one pass count exactly one run. When `auto` or `code resolve` is refused, nothing prompts for sign-in: `auto` starts no further reviews that cycle (the rest show `not started`), cleans up its worktrees and servers, and exits 4 (sign-in required) or 5 (limit reached); `code resolve` exits 4 or 5 straight away. Agents branchdiff spawns carry a per-pass token file, so they are not counted twice; a bare environment variable bypasses nothing.
- **Plan choice.** The assigned plan applies while its period (`planUntil`) hasn't ended and branchdiff's major version is within the plan's coverage; otherwise the default plan applies. The launch plans set a highest major (`maxMajor: 3`) on every paid plan; the free plan has none. An account's own `maxMajor` wins over the plan's. It is data on the service, so it changes without a branchdiff update. A dev build with no version counts as covered. The once-a-day line is tracked in `~/.branchdiff/account/version-note.json`.
- **Gate cost.** A live check reads the plan, grants, promotions and today's and this month's usage in two parallel rounds (about 18 document reads) and is reused for 60 seconds in one process; while nothing is limited it is one check per process. Across processes the saved answer decides a run with no read while it is under two hours old and the run is at most 40 % of its limits (ten minutes up to 80 %, every run above that); a hold, an ended or ending plan, per-machine limits, a new day or month, a set-back clock, a new sign-in or a redeemed code always ask the service. Usage syncs in batches (every two hours, 30 minutes when a limit is close, 40 queued runs, or a new UTC day) while every run is still counted locally at once, so this computer's own limit never lags. This keeps a hundred cron-driven accounts well inside the free tier of the account service. The details and the reserved headroom are in `docs/dev-guide/ACCOUNT-FIREBASE.md` ("Free-tier budget").
- **Plan history.** Each plan change an operator makes writes one small event (plan name, kind, date; never an amount or a payment reference) to the account; the account view reads them on a plan change or at most weekly, and only local files afterwards. Times are stored in UTC and shown in the computer's or browser's own time zone.
- **Board limits and the saved plan.** The ticket board reads its limits, and a video render its paid options, from the saved plan without contacting the service. That copy is sealed to the signed-in account and device, expires after 72 hours without a confirmation and is ignored when the clock was set back; a file edited by hand, copied to another account or too old counts as not synced and the Free board limits apply until the next check.
- **Credentials.** `~/.branchdiff/account/account-credentials.json` (mode 0600; separate from `credentials.json`, which holds your Bitbucket and GitLab tokens) holds only the account id, provider handle, device id and Firebase refresh token; the provider's own token never reaches the CLI. The short-lived id token lives in `account-cache.json`. Neither is exported, printed or read from repo config. A source build pointed at the dev or emulator backend keeps its own copies in `~/.branchdiff/account/dev/` or `~/.branchdiff/account/emulator/`, so it never touches your real sign-in.
- **Clock defense.** The cache stores the server time of the last contact and the highest local time seen; a clock set back below it counts as expired. This is a deterrent, not a guarantee.
- **Per-machine limits.** A plan with per-machine limits needs this machine's usage. When the OS machine id can't be read, AI runs are refused with a message that says so, never let through unchecked. A cached plan that no longer parses counts as never verified.
- **Known limits.** Patching the open CLI, spoofing the OS machine id as root, and brand-new machines can still avoid the free-trial count; each costs more than a free account.
- **Environment.** `BRANCHDIFF_ACCOUNT_TARGET=emulator|dev|prod` picks the backend (never repo config). Setup and deploys: `docs/dev-guide/ACCOUNT-FIREBASE.md`.

</details>

## Stats / dashboard

See how much branchdiff has actually reviewed for you — reviews run, comments posted, lines and files reviewed, resolution and approval rates, and a per-PR breakdown — aggregated across **every repo** under `~/.branchdiff`, or narrowed to just the one you're in.

On the dashboard the parts that hold long lists (Repos, PRs, Sessions, QA, Videos and the boards) start closed: tap a heading to open it, and your choice is remembered. **Export PNG** (under **More**) shows the page as you have it open.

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

`--sections` (comma-separated: `totals,charts,prs,sessions,qa,video,board,own-boards`) is a scripting knob for `--json` — compute only the pieces a script actually reads instead of the whole aggregate. Each value's name matches a section on the dashboard (same names the **What's stats?** glossary uses):

| `--sections` value | Dashboard section(s) it feeds                                                                                                                                                          | What it computes                                                                                                                                                                                                     |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `totals`           | **Overview** (the KPI tiles and highlight pills) and **Repos** (the per-repo table); also backs the verdict, Resolved, and thread-status pies and the repo bar chart inside **Charts** | Summary counts — reviews, threads, comments, replies, verdicts, resolved, severity, My activity/Whole PR splits, files/lines — plus aggregate token usage (tokens, cost, untracked-session count), repeated per repo |
| `charts`           | **Trends** (the reviews/comments time series) and the Token usage panel + Total/By repo toggle inside **Charts**                                                                       | The by-date/by-tool series: reviews, comments, my-comments, tokens, and a per-tool token/cost breakdown                                                                                                              |
| `prs`              | **PRs** (the Recent PRs table)                                                                                                                                                         | One row per PR: pass count, verdict, severity-tagged comment counts, resolved-thread fraction                                                                                                                        |
| `sessions`         | **Sessions** (the session-by-session table)                                                                                                                                            | One row per review session: branches, files/lines, created/last-reviewed dates, tool, pass count, tokens, cost                                                                                                       |
| `qa`               | **QA** (the QA tiles and per-round table)                                                                                                                                              | The `qa` block: rounds, cases by platform, findings by status and label, resolved rate, decided by human vs agent, AI usage, and one row per round                                                                   |
| `video`            | **Videos** (the Video card)                                                                                                                                                            | Every `branchdiff showcase` render: count, finished minutes, how many had an AI write the storyboard, cache hits, average render time, AI tokens, and one row per video                                              |
| `board`            | **Boards of other tools** (shown only when one is found)                                                                                                                                    | Tickets from local ticket-board files: status counts, held/waiting, stage time, tokens, cost, and one row per ticket                                                                                                 |
| `own-boards`       | **Your boards and AI teams** (shown only when you have a board) | branchdiff's own boards and AI teams: started, finished, open and waiting tasks, AI runs, cost and stage time, per board and per team |

Anything not named comes back zeroed or empty rather than absent — the JSON's shape never changes — so one script can read either a full or a filtered response the same way. The one exception is `qa`: it appears only when the scope has QA rounds, so the output for a repo that never used [QA mode](#qa-mode) is unchanged. `video`, `board` and `own-boards` (the field `ownBoards`) are always present, empty when there is nothing to show. The Video card is always on the page (an empty one says how to make a video); the **Boards of other tools** card appears only when one is found. Data of other tools' boards never appears in `--share`, the text summary or **Copy summary**; a video adds one `Videos:` line to them, and your own boards one `Boards:` line of counts without names. Invalid names are rejected with the valid list, so a typo can't silently zero half the output. The same filter is available over HTTP as `?sections=charts,prs` on the stats API the dashboard uses.

**Your boards and AI teams.** One row per board, grouped under its team with the team's total.

- **AI runs and cost** come from a log that removing a task does not change. "All time" is the same as a team's **Usage** tab. Shorter windows follow the Stats page (days in UTC, or the last N times 24 hours), while the Usage tab begins at midnight here, so those can differ a little.
- **Started and finished tasks, and stage time** come from the tasks, archived ones included, so they go down when you remove one. **Open** and **Waiting for you** are as they are now.
- **Started** means that the task's first stage began in the window. A task finished in it may have started before, so the two are not always the same tasks.
- **A cost your AI tool did not report** reads "unknown", and work from before branchdiff kept the log reads "not counted". Neither is ever shown as $0.
- **This repo** shows only boards that use it, each with all its numbers.
- **Open** goes to a running board or team page; for one that is not running, **Copy command** gives the command that starts it.

**Boards of other tools.** `stats` also reads local ticket-board files from other tools that write a `board.json` with `"contract": 1` — read-only, nothing is ever written. It looks in the folders listed in `stats.boardWorkspaces` and around each repo it knows. `stats.boardWorkspaces` is a list of folders in the global `~/.branchdiff/settings.json` only (a repo's `.branchdiff/settings.json` is ignored with a warning):

```json
{ "stats": { "boardWorkspaces": ["~/work", "/srv/boards"] } }
```

<details><summary>Technical breakdown</summary>

A folder yields itself and each of its direct hidden sub-folders that holds a `board.json` (an `archive.json` beside it adds finished tickets). Around each known repo, branchdiff checks the repo folder, its parent and its grandparent — never the home folder or anything above it. With `--repo`, only boards around that repo and configured folders that contain it are used. branchdiff's own boards are left out here: they have the card **Your boards and AI teams**. A file in an unsupported format, invalid JSON, over 5 MB or a symlink pointing outside its folder is skipped and counted, never an error.

</details>

The dashboard shows:

- **Videos** — one card for `branchdiff showcase` renders: tiles, a videos-by-date chart and a per-video table. Click a title to play that video (while its file is still on disk). Always present; with no renders it says how to make one. AI tokens spent on storyboards are shown here only, not added to the Token usage panel.
- **Your boards and AI teams** — only when you have a board: tiles (started, finished, open, waiting for you, AI runs, cost, stage time) and a table with one row per board and per team.
- **Boards of other tools** — only when a board is found: tiles (tickets, done, in flight, held, waiting, stage time, tokens, cost), a stages-by-date chart, a chip per project, and a ticket table. Read-only, with no copy buttons.
- **KPI tiles** — reviews, comments, threads, replies, lines reviewed, files reviewed. Hover any tile for exactly what it counts — the Reviews tile breaks down branch-pair vs snapshot (a local ref/branch comparison with no PR attached counts too), and the rest note whether the My activity / Whole PR toggle affects them.
- **Highlights** — resolution rate, approval rate, average comments/lines per review, tokens used, busiest day, longest daily streak. Each only appears when the underlying counts make it meaningful (no "0%" noise on a near-empty history). Dollar figures never print as static text anywhere in the dashboard — the Tokens used pill's hover shows estimated cost, same as the token chart and per-tool/per-repo breakdowns below. Token figures print compact everywhere in the dashboard (`2.06M`, not `2,056,792`) — pills, chart axes, per-tool and per-repo text — and every one of them carries the exact locale-formatted number on hover, so precision is one hover away.
- **Charts** — verdict breakdown (approved / changes requested / commented) taken from branchdiff's own review verdict (`auto` / `review run`), so it populates for Bitbucket and GitLab PRs as well as GitHub; plus thread status (open / resolved / dismissed), a resolved-by-whom split (you / resolve skill / platform), a reviews-and-comments time series (auto-downsampled to weekly/monthly over long windows), and a per-repo bar chart.
- **By platform** — GitHub, Bitbucket and GitLab split, when your sessions span more than one.
- **Token usage** — total tokens and estimated cost, a token time series, and a per-tool breakdown, for every pass run with a usage-reporting tool (`claude`, `codex`, `antigravity`, `opencode` — see [Choosing the AI](#choosing-the-ai)). Hovering the time series shows both tokens and cost for that day, not tokens alone. Chart axes label in the same compact form as the rest of the dashboard. On the all-repos view, a Total/By repo toggle switches the same chart to a per-repo bar breakdown — both draw from the one stats fetch, no extra request. A pass run with any other `--tool`/`--exec`, or one whose usage line the tool didn't emit, counts as **untracked**, so the totals never claim more certainty than they have. The panel, its highlight pills, and the `--share`/copy-summary line all stay hidden until at least one pass has real usage data — an all-untracked history shows nothing. `branchdiff stats --json` and the CLI text output always carry the full numbers (including the untracked count), regardless of what the dashboard abbreviates.
  <details><summary>Technical breakdown</summary>

  **Limitation — the interactive review skill isn't trackable.** Token capture only works when branchdiff itself spawns the AI process and can read its stdout: `auto --tool claude/codex/antigravity/opencode` or `review run --exec ... --tool ...`. Running the branchdiff-review skill inside your own interactive `claude`/`codex`/etc. session is the reverse — your session calls `branchdiff review context`/`review import` as plain CLI commands, and branchdiff never launches or observes an AI process in that flow. There's no subprocess stdout to parse, so those passes always count as untracked, no matter how the review actually went. This is a structural limit, not a bug: fixing it would need the AI session to self-report its own usage back to branchdiff, which no interactive tool does today.

  **Live terminal echo shows more than the final reply, for claude and opencode.** The same machine-readable stream that captures tokens/cost also carries the model's thinking blocks and tool calls — printed live as `[thinking] ...` and `[tool] <name>: <headline arg>` lines alongside the reply text, in the order the model produced them, so a tracked pass in the terminal reads closer to what an interactive session shows rather than only the final answer. `codex` and `antigravity` currently echo final text only.

  </details>

- **Recent PRs** — a table per pull request: review pass count (every re-review of the same PR counts, not just its first), verdict, severity-tagged comment counts (must-fix / suggestion / nit / question), and resolved-thread fraction. Each PR number links to the PR on its forge (GitHub, Bitbucket or GitLab) in a new tab. Comment bodies and PR descriptions are never included — counts only. A **↗** next to the pass count jumps straight to that PR's row in **Sessions** below, when it has a matching one.
- **Sessions** — session-by-session breakdown: one row per review session with a real comparison (PR-linked, a plain branch-pair, or a local snapshot), sorted by created date. The tree view's file-browser session (nothing to compare) never appears here, and neither does a snapshot session with zero activity — a working-tree/`HEAD~N`/SHA comparison nobody ever ran a pass or reviewed files on. A branch-pair session always appears even with zero activity, since it's a persistent, reusable comparison rather than one-off SHA churn — branches, files/lines reviewed, and created/last-reviewed dates, since what was actually reviewed is the primary data here. Click a row (or Tab to it and press Enter) to expand its full detail: repo, reviewed commit, active/archived status (with the archive date once archived), the PR link, tool, pass count, and tokens (hover for the exact count and, where the tool reported one, its cost). Click **Files** / **Lines** / **Created** / **Last reviewed** (or Tab to one and press Enter) to sort by that column. A pass that ran on an untracked tool (or whose usage line didn't parse) shows **untracked** in the expanded Tokens line — same distinction the aggregate Token usage panel above makes. Browser-only — `branchdiff stats --json` carries the same per-session rows (`sessionsUsage`) for scripting, but `--share`/text output stay at the repo/PR level to avoid duplicating the Recent PRs table.
- **QA** — shown only once the scope has [QA](#qa-mode) rounds (from every root the repo has used, same window and `--repo` scope as the rest): rounds, cases by platform (only cases that actually ran or were recorded: blocked and skipped ones are not counted), findings by status and label, resolved rate (resolved ÷ open + resolved), who decided each finding (a person or an agent), and AI usage, plus a per-round table (cases, findings, tokens, tool, last change) that pages in 25 at a time like Sessions. The header's copy button copies the QA summary as markdown; each row copies its round folder path or a plain-text summary. QA agent usage also joins the **Token usage** panel: a separate QA line in the time series and `(QA)` entries in the per-tool list, never counted into the review totals. A QA root folder that was moved or deleted simply counts as zero.

  <details><summary>Technical breakdown</summary>

  Each round is read from its `run.json` (cases, `usage`) and `findings.md` only, cached by file modification time, and dated by whichever of the two changed last. In `stats --json`, QA token usage appears as extra `tokensByDate` / `tokensByTool` entries carrying `"source": "qa"` (entries without `source` are review usage, exactly as before); a QA entry's `sessions` counts rounds. The per-round rows are `qa.roundsUsage` (whole in `--json`, first page on the dashboard, with `qa.roundsUsageTotal` as the true count). `--share` and the text summary add a **QA** block.

  </details>

- **Per-repo breakdown** — a table of reviews, comments, threads, and last-reviewed date for every repo (hidden when scoped to one repo), plus a compact summary per repo: passes (times reviewed), distinct PRs, approved, changes-requested, and suggestions (`Passes`/`PRs`/`A`/`CR`/`S`; the summary tooltip expands every code). A Tokens column joins the table once any repo has real usage data — same gate as the global Token usage panel — so token/cost spend is visible per repo, not just as one combined total; it prints compact with the exact figure on hover like every dashboard token spot, while the CLI text and `--share` "Top repos" line carry the full number. Each row carries a small **sessions** link that opens the Instances section; once that section has loaded, a repo with a running session has its name linked to it, so a repo you are about to review is one click from the page already showing its change. **Open** beside any other repository starts its page and shows its uncommitted changes.
- **AI team, Board and QA** — while an AI team, a [yard board](#yard-a-ticket-board-your-ai-tool-works-through) or a QA page is running, **AI team →**, **Board →** and **QA →** at the start of the pill row open it.
- **Jump to** — a row of pills across the top links straight to each section below (Overview, Charts, Trends, Repos, PRs, Sessions, QA, Videos, Your boards and AI teams, Boards of other tools, Account, Instances, QA runs, Auto sessions, Cron schedules, Settings in force — whichever actually have something to show). Each is a real link carrying that section's id as a URL hash (`#stats-section-overview`, etc.), so copying it from the address bar (or right-clicking a pill) gives a direct, bookmarkable link to that part of the dashboard; opening one expands a collapsed section automatically. This row, and the filters/toggles/export buttons above it, stay pinned to the top of the dashboard as you scroll, so switching between sections or adjusting the time window never needs a trip back up. While a board or a QA page is running on the computer, **Board** and **QA** pills appear beside the filters and open those pages in one click.
- **QA runs** — appears on its own, only while a `qa run|resolve --detach` of this repo is running (or finished within the last day), and opens itself when one is running. Each row shows the status (_Running_, _All passed_, _Needs your review_, _Nothing ran_, _Stopped_), the root, the command, a stopwatch, and the latest output lines; **Open QA page** jumps to that root's rounds, **Follow** copies `branchdiff qa logs --follow`, and **Stop** (with a confirm) ends the run and its agents — the same as `branchdiff qa stop`. It polls every few seconds while something runs and is hidden on the machine-wide Stats page (outside a repository) and under pasted data. Mirrors `branchdiff qa runs`.
- **Quick commands** — five collapsible sections mirroring CLI commands you'd otherwise run in a terminal: **Running now** (`branchdiff running` — everything on this computer [in one list](#see-pause-and-stop-everything), with Pause, Resume and Stop), **Instances** (`branchdiff list`), **Auto sessions** (`branchdiff auto list`), **Cron schedules** (`branchdiff auto cron list` **and** `branchdiff prune-worktrees cron list` — both namespaces in one list, each row tagged by kind, and each row naming the repositories and options it was created with, so two schedules that look alike only in their flags stay apart), and **Settings in force** (`branchdiff config` — which value of each setting counts and the file it comes from; it shows, the [Settings page](#config-file) changes). Each fetches live data on expand, grouped by repo, with a **Refresh** button, and lets you act on any entry directly — **Kill** an instance, **Attach**/**Stop** an auto session, which also names the pull request it reviews right now, **Remove** a cron schedule (works on either kind), **New schedule** to have the open pull requests of a repository reviewed by themselves: choose the repository, the days and the hours (macOS and Linux, on the computer itself; more choices with `branchdiff auto cron add`) — every action button's tooltip naming the exact CLI command it performs.
- **Bulk actions** — once a section has at least one entry, a page-level **Kill all** / **Stop all** / **Remove all** button appears, matching the per-row commands (`branchdiff killall`, `auto stopall`); the Cron schedules section's **Remove all** clears both namespaces (`auto cron removeall` and `prune-worktrees cron removeall` together, since the one section already shows both). Same click-to-arm, click-again-to-confirm pattern as every per-row action.

<details>
<summary>Technical breakdown</summary>

A **refresh icon at the top of the dashboard** reloads the whole page at once — the usage-stats query plus whichever quick-command sections you currently have expanded — spinning while it works and toasting success or naming any section that failed. A foreground (non-detached) auto session shows only **Stop** (no **Attach** — it has no log file to tail); stopping it this way prints `Stopped — requested from the Stats page.` in the terminal it's running in, so whoever's sitting there knows it wasn't their own Ctrl-C. An auto session found only through its live per-repo lock (no matching registry entry) is flagged **unregistered** — informational only, it stops exactly like any other row. Firing a bulk action disables every button (bulk and per-row) in that section until it resolves, then toasts a count of how many succeeded; the Instances section also badges the row matching the port you're viewing Stats from as **this session** — informational only, **Kill** still works on it like any other row.

</details>

**My activity vs Whole PR.** A toggle at the top of the dashboard switches the author-scoped numbers — comments, threads, replies, verdict breakdown, severity counts, and the trends comments series — between **My activity** (the default) and **Whole PR**:

- **My activity** counts only _your_ work: comments and verdicts from branchdiff's automated reviews, plus anything you did manually (a comment, approve, or request-changes — whether through branchdiff or directly on GitHub/Bitbucket/GitLab, which branchdiff re-reads on its next pull). Other people's comments and other bots are excluded.
- **Whole PR** counts everyone on the PR — you, teammates, and other bots.

branchdiff's verdict is approve or request-changes only, so the **My activity** verdict pie has no "Commented" slice; switch to **Whole PR** to see teammates' commented reviews as a third slice. Reviews, lines, files, and passes are always yours regardless of the toggle (they are branchdiff sessions). **What's stats?**, next to the scope toggle, opens a scrollable explanation of every section on the dashboard plus a glossary defining each class; the upload icon in its header opens the visualize-paste view. Your identity is resolved from `gh` (GitHub), your Bitbucket credentials and your GitLab token; if it can't be resolved, your manual actions can't be attributed and fall under Whole PR only.

**Resolved (by whom).** Every Resolve/Dismiss click or resolve-skill pass now records who acted, split into four slices: **You** (a Resolve/Dismiss click in the browser), **Resolve skill** (the resolve skill, `review import`, or `review run` applying an AI resolve), **Platform** (resolved directly on GitHub, Bitbucket or GitLab — this can be a teammate, not just you), and **Other (pre-tracking)** for threads resolved before this attribution existed. This chart is always whole-repo and doesn't switch with the My activity / Whole PR toggle above — a local `reviews.db` has exactly one operator, so "You" and "Resolve skill" are already unambiguous without needing your login.

**Time window:** preset chips (All / 90d / 30d / 7d / Today, defaulting to 30d) or a custom date range, both reflected in the URL so a filtered view is shareable. **Scope:** an "All repos" / "This repo" toggle, also reflected in the URL (`?scope=repo`). The activity toggle is reflected in the URL too (absent for the default My activity view, `?activity=pr` otherwise).

**Sharing:** under **More**, **Copy summary** copies a markdown block (the same shape `--share` prints) to your clipboard; **Export PNG** downloads the dashboard as an image, matching your current theme.

**Visualize stats from anywhere.** The upload icon beside the close button in **More → What's stats?** opens a paste view: drop in the JSON output of `branchdiff stats --json` (run on any machine) and click **Visualize** to render it through this same dashboard — a teammate's numbers, a CI artifact, or an old snapshot, without loading anything into your server. While active, a **Viewing pasted data** badge marks the mode and a **Reset to original** button sits beside it; resetting or reloading the page returns to your own stats. On a remote machine with no browser handy, `branchdiff stats --file` writes that same JSON straight to a file — pull it over and paste its contents into this view. `--file`'s success message also prints an OS-appropriate one-liner (`pbcopy`/`clip`/`xclip`) to pipe the saved file straight to the clipboard, so an SSH session can skip opening the file at all.

<details><summary>Technical breakdown</summary>

The paste is validated against the exact shape the dashboard reads before anything renders — an invalid paste names the first missing key inline and keeps your text for fixing, it never partially renders. Accepted data lives in the tab only: nothing is persisted, sent to the server, or written to `~/.branchdiff`, and reload drops it.

What changes while pasted data is shown: the preset chips, date range, scope toggle, **Refresh**, and **Platform activity** are disabled (they re-query this server, which isn't the data source anymore), and the live-server sections — **Running now**, **QA runs**, **Instances**, **Auto sessions**, **Cron schedules**, **Settings in force** — are hidden along with their jump pills, since they'd show this machine's processes next to someone else's stats. The Sessions table's **Load more** is suppressed for the same reason. The My activity / Whole PR toggle, **Copy summary**, and **Export PNG** keep working — they derive from whatever data is displayed. The effective scope comes from the pasted payload's own `window.scope`, not the URL.

</details>

### Where to see AI usage and cost

Your AI tool does the thinking and bills you itself. branchdiff records what the tool reports, so you can see where the tokens went.

| What ran | See it here |
| --- | --- |
| Review, resolve and `auto` | Stats → **Token usage** (tokens, estimated cost, per tool) and the **Sessions** table (tool and model per review) |
| A yard ticket | Open the ticket → **Stage times**: **Accounts and spending** per account, and cost per model |
| Every yard ticket | The board's **Usage** view: AI accounts and spending, time per lane and per ticket |
| QA | Tokens are printed at the end of a run and shown on the QA page; Stats → **QA**. Check before you start with `qa run ABC-123 --estimate` |
| A video written with `--ai` | Stats → **Videos** |
| Your branchdiff runs against your plan | `branchdiff account`, or `branchdiff account usage --raw` for exactly what is sent |

Good to know:

- Token tracking works with `claude`, `codex`, `antigravity` and `opencode`, when branchdiff starts the tool. Work you do inside your own AI chat, such as the review skill, is not captured. See [when tracking turns on](#tokencost-tracking-when-it-turns-on-and-with-exec-specifically).
- Yard models and tokens come from Claude Code's result. A run that reported none shows "not recorded", never a guess.
- A yard ticket stops after your AI tool reports $100 on it (change it with `branchdiff yard config --set max_ticket_usd=20`; `retry` allows one more cap), so one ticket cannot run away. A tool that reports no cost is not capped.
- Costs are estimates from the tool. Your provider's bill is the real figure.

### Platform activity

The **Platform activity** button opens a modal that pulls _your_ cross-platform pull-request activity — across **GitHub, Bitbucket and GitLab** — over a date range you choose, preseeded from the dashboard's current window, into four dimensions: **PRs authored**, **PRs approved/reviewed**, **Commits pushed**, and **Comments/reviews given**.

It's a query-builder, not an auto-load: you pick a date range, toggle which platforms and which dimensions you want, then click **Fetch**. Nothing runs until you do, so a quick glance at a single dimension costs only that one query. Each dimension carries a cost badge — **fast** (authored, approved: list searches), **medium** (commits), or **slow · per-PR walk** (comments, which has to fetch each PR's review history) — so you can drop the expensive one when all you need is a tally. The **fast** dimensions (authored, approved) come checked by default; the costlier **commits** and **comments** start unchecked, so the expensive ones are opt-in. While it runs, a spinner shows the platforms fetching independently.

**Platforms default to all.** GitHub, Bitbucket and GitLab run independently: each is fetched on its own, so one can come back with results while another reports a missing credential or rate-limit. Deselect a platform you don't care about, or have no credential for, before fetching.

**Scope is your tracked repos** — the repos you've run `branchdiff` in (running it in a new one is the only "registration" needed). Pick specific repos in the **Repos** checklist, or **Select all**; **Fetch** stays disabled until at least one is checked.

Results open in a near-full-screen modal: a sticky filter bar (repo dropdown, platform toggle, free-text search — all client-side, no re-fetch), an **Insights** card summarizing the report at a glance, a **By PR** rollup, and per-platform tables for each dimension you queried. **Copy all** copies the whole report as markdown; **Reconfigure** goes back to the query form.

Reachable three ways: `branchdiff stats` (auto-opens the dashboard), the **3-dot menu** → **Stats**, or the `--no-open`/`--json`/`--share` flags for scripting and AI agents.

<details>
<summary>Technical breakdown</summary>

The filter bar's repo dropdown lists only the repos already in the report (not every tracked repo) and offers **Select all** but no **Clear** (an empty selection would show nothing, so **Apply** stays disabled until at least one repo is staged); checking boxes never hits the API — narrowing takes effect only once you click **Apply**, recomputing the Insights figures and every Copy markdown string to match. The platform toggle (**All** / **GitHub** / **Bitbucket** / **GitLab**) only appears when more than one platform actually returned data; every platform's variant of each figure is computed up front, so switching never re-fetches. The whole report scrolls as one page, with the header and filter bar pinned and a floating **↑** button once you've scrolled down.

The **Insights** card only shows a figure for a dimension you actually checked (never a misleading zero for one you didn't) — the four raw activity counts; how many of your reviews/comments landed on **other people's PRs** versus your own; the review-verdict breakdown; commits split by category and grouped under their top ticket IDs; and your busiest day.

The **By PR** rollup is one row per PR across the platforms that you authored, reviewed, or commented on. Each row's 💬 button reveals that PR's comments inline: on **GitHub** and **GitLab** the count is already in the report (GitHub's global events feed is capped near 90 days/300 events by GitHub itself) so it just displays; on **Bitbucket** it fetches on first click, since the automatic scan only covers PRs you authored or reviewed — this button is the per-PR way to pull comments for any other tracked PR. Collapsing the list never clears the count once known.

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
| `--worktree`         | With a GitHub, Bitbucket or GitLab PR URL: check the PR out into `.branchdiff/worktrees/pr-<n>` instead of switching your working tree |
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
| `BRANCHDIFF_KEEP_TRANSCRIPTS=1` | Let the AI tool keep a transcript of the agents branchdiff starts (see [AI tool transcripts](#ai-tool-transcripts)) |
| `PLAYWRIGHT_MCP_HEADLESS=false` | Show the browser a board worker opens; it runs hidden without this |
| `GEMINI_CLI_TRUST_WORKSPACE` | Gemini CLI only. branchdiff trusts your project's folder for it; `false` keeps Gemini's own check. When a pull request changes `.gemini` or `.env`, Gemini CLI does not run until you have read those files and set `true` yourself |

`review run` and `auto` set the first two automatically on the AI they launch, which is what keeps concurrent reviews from reading each other's sessions.

---

## Config File

**One rule to remember: everything of branchdiff is in a folder called `.branchdiff`, and in a project only its `settings.json` is shared.**

```
your-project/.branchdiff/
├── settings.json             shared, in git: review settings, boards, an AI team
├── settings.local.json       yours, only in this project
├── yard/                     your ticket board; it writes this itself
└── worktrees/                checkouts of pull requests and tickets

~/.branchdiff/                on your computer, for every project
├── settings.json             yours: which AI tool, model and so on
├── model-tiers.json          yours: what high, medium and low mean (branchdiff models)
├── roles/, team-presets/     yours: kinds of board and ready-made teams you saved
├── teams/                    your AI teams (branchdiff team)
├── repos/<project>-<code>/   the reviews of one project
├── account/, state/          sign-in and usage; logs, schedules and what runs now
└── safety-copies/            what branchdiff migrate copied before it moved anything
```

You never edit an ignore file for this: the folder keeps everything but the shared `settings.json` out of git by itself. If a rule of yours hides that one file, `branchdiff settings share` names the rule. Files from before 3.2.0 are brought here by [`branchdiff migrate`](#files-from-an-older-version).

When two files say something different, yours in this repository wins, then the shared one, then yours for every repository, then what branchdiff brings.

**See and change them without opening a file:**

**Your AI tool, once for everything:** `branchdiff settings set review.tool codex --for me`. Reviews, fixes, QA and showcase then use it wherever you name no other.

```bash
branchdiff settings                            # every file, and what is set
branchdiff settings --open                     # the same on a page
branchdiff settings get review.model           # the value now, and the file it comes from (also: settings why)
branchdiff settings set review.model opus      # yours, in this repository
branchdiff settings set review.model opus --for me           # yours, everywhere
branchdiff settings share review.model         # put your value in the shared file
branchdiff settings unset review.model         # take yours out again; a value no command can use is refused, with what it takes
```

**Set up a project and share it:**

1. Set what everybody should have: `branchdiff settings set qa.baseUrl http://localhost:3000 --for everybody`.
2. Have a ticket board or an AI team? Add it to the same file: `branchdiff yard shared init`, `branchdiff team shared init`.
3. Commit it: `git add .branchdiff/settings.json && git commit -m "Share our branchdiff settings"`.
4. The others pull. Review settings work at once; a board asks each person once, on its page.
5. Want something else for yourself? Set it without `--for`. Nobody else sees it, and `settings share` offers it to all when you like it.

Settings of a ticket board start with `board.`, like `board.autonomy`; see [Shared setup](#shared-setup-one-file-your-team-keeps-in-git) for how a board follows the file. An AI team is changed with `branchdiff team set`.

**Never shared:** your AI tool, accounts, passwords, folders, and any command that would run on a computer. branchdiff refuses to share those. Four settings are an exception, because a project may need them: `qa.sandbox` and `qa.app` (commands that start your project's own app), `qa.browserPath` (the browser QA starts when it finds none) and `auto.repoPaths` (folders). Read them in a project you do not know before you run QA or `auto` there.

Stop retyping long flag sets. branchdiff reads these optional JSON files and fills in any flag you didn't pass on the command line — a flag you actually type always wins.

| File                        | Scope                                                                |
| --------------------------- | -------------------------------------------------------------------- |
| `~/.branchdiff/settings.json` | Global — applies everywhere                                          |
| `.branchdiff/settings.json`          | Folder-level — a repo root, or the directory you ran branchdiff from |
| `.branchdiff/settings.local.json`    | The same place, only for you; laid over `.branchdiff/settings.json` value by value |

All are optional; a missing file is not an error. A key that starts with `_` is a note for people, and `v`, `repos`, `boards` and `team` belong to [Shared setup](#shared-setup-one-file-your-team-keeps-in-git). Below, `.branchdiff/settings.json` means both files of a folder. A separate checkout of the repository (a ticket's, or a pull request's) uses the `.branchdiff/settings.local.json` of the main folder. Three top-level keys are recognized:

- **`defaults`** — mirrors the root command's flags (`base`, `compare`, `mode`, `port`, `open`, `detach`, `quiet`, `dark`, `unified`, `new`, `previous`, `worktree`, `sync`), by their commander attribute name (`--no-open` → `open`).
- **`auto`** — mirrors every `auto` flag, by its camelCase name (`--max-files` → `maxFiles`).
- **`ui`** — browser preferences, global config only (never a `.branchdiff/settings.json`): `fileSort` sets the diff view's file ordering (`path-asc`, `path-desc`, `status-asc`, `status-desc`, `changes-asc`, `changes-desc`). Saved automatically when you pick an order from the [sidebar sort button](#sidebar-file-sorting) — hand-editing works too.

```json
// .branchdiff/settings.json
{
  "defaults": { "port": "6100", "dark": true },
  "auto": { "notify": true, "maxFiles": 200, "skipAuthor": true }
}
```

**Precedence** — a flag you pass on the CLI always wins. For the root command, `.branchdiff/settings.json` in the directory you ran branchdiff from beats `~/.branchdiff/settings.json`. For `auto`, every key falls into one of three tiers:

- **Launch-wide** — resolved once for the whole run (e.g. `repoPaths`, `watch`, `keepServers`): CLI flag → launch directory's `.branchdiff/settings.json` → global config → built-in default.
- **Per-repo** — resolved separately for each target repo, so a multi-repo run can give each its own size gates, skill, notify setting, and so on: CLI flag → that repo's own `.branchdiff/settings.json` → launch directory's `.branchdiff/settings.json` → global config → built-in default.
- **Exec-only** (`exec`, `tool`) — only from `~/.branchdiff/settings.json` or a CLI flag, never from any `.branchdiff/settings.json` — a committed folder-level config can't make `auto` run an arbitrary shell command the moment someone else clones the repo.
- **UI-only** (`ui.*`) — browser preferences such as the diff view's file ordering; global config only, so a repo you clone can't restyle your viewer.
- **QA** (`qa.*`) — `model` and `subagentModel` (also `qa.<command>.model` / `.subagentModel`, see [Choosing the model](#choosing-the-model-model)), `platform`, `gitignore`, `leanAgents`, `notify`, `notifyAfterMinutes`, `browserPath`, `browserTool`, the [project defaults](#project-defaults-qa-config) `baseUrl`, `casesFile`, `role`, `provides`, `privilegedRoles`, and per command (`run`, `plan`, `resolve`) `prompt`, `promptFile`, `skillName`, `learnings` (plus `run.caseConcurrency`, `run.maxCaseSeconds`, `run.groupBy`, `run.autoDecide`): the repo's `.branchdiff/settings.json` wins over the global config. Each command's `tool`, `credsFile`, `video.voiceCommand`, `video.voiceCommands`, `video.language` and `video.phrases` are read from `~/.branchdiff/settings.json` only — they choose what runs or which file is read, the same reason as `auto`'s exec-only tier. See [QA mode](#qa-mode).
- **Review** (`review.*`) — `model` and `subagentModel` ([Choosing the model](#choosing-the-model-model)) and `leanAgents`, for `review run`, root `--review`, `code review` and `code resolve`: the launch directory's `.branchdiff/settings.json` wins over the global config, and `--lean` / `--no-lean` win over both. See [Lean agents](#lean-agents-lean). `tool` names the AI CLI [`code review` / `code resolve`](#from-the-terminal-branchdiff-code-review-code-resolve) run when neither `--tool` nor `--exec` is given — those two commands only; `review run` and root `--review` always take the flag. `tool` is read from `~/.branchdiff/settings.json` only: it picks the command that runs unattended, so a repo `.branchdiff/settings.json` that sets it is ignored with a warning.

Run `branchdiff config` to see the fully-merged effective config for where you're standing, with the tier each value came from — a key nobody set anywhere still shows its actual built-in default, so you never have to hunt for what a flag defaults to. `branchdiff config sample` writes a starter file with the commonly-useful keys (`--full` for every key with a fixed default, `--global` for `~/.branchdiff/settings.json` instead of the current directory).

**Also from the browser** — the same resolution is browsable at `branchdiff stats` → **Settings in force**: pick a launch directory and expand **Global** / **Launch dir** / each repo to see its raw file plus the fully-resolved per-key table (the `defaults`, `auto`, `ui`, `qa`, and `review` section blocks sit alongside), with **create** offered wherever a file doesn't exist yet (seeded from what's currently in effect). Copy a file's path/content or open it in your default editor straight from the tree. A row whose value came from something other than the section's built-in default is highlighted and labeled `changed ← <tier>` instead of the plain `← <tier>`, so an override never blends into the rest of the table; the `ui` block's `fileSort` value is spelled out in plain language (e.g. `Lines changed, descending`) with the raw config value alongside it in parentheses, rather than only the raw `changes-desc` string.

<details>
<summary>Technical breakdown</summary>

`yes` is a launch-wide field never read from a target repo's own `.branchdiff/settings.json` — its consent decision is made before any individual (possibly untrusted, discovered) repo's own config is read, so a discovered repo can't self-approve its own inclusion.

Full per-tier field lists:

| Tier                                 | Fields                                                                                                                                                                                                                                                                                                                                     | Can be set from                                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Launch-wide                          | `repoPaths`, `repoConcurrency`, `keepServers`, `watch`, `forceSession`, `detach`                                                                                                                                                                                                                                                           | CLI, launch-dir `.branchdiff/settings.json`, global config                                                  |
| Launch-wide (global/launch-dir only) | `yes`                                                                                                                                                                                                                                                                                                                                      | CLI, launch-dir `.branchdiff/settings.json`, global config — **not** a target repo's own `.branchdiff/settings.json` |
| Per-repo                             | `model`, `subagentModel`, `source`, `dest`, `review`, `notify`, `push`, `approve`, `requestChanges`, `worktree`, `worktreeRemove`, `fresh`, `timeout`, `parallel`, `skip`, `skipAuthor`, `maxFiles`, `minFiles`, `maxLines`, `minLines`, `skill`, `skillName`, `additionalSkill`, `prompt`, `resolve`, `resolveSkillName`, `additionalResolveSkill`, `resolvePrompt`, `promptFile`, `resolvePromptFile` (config paths resolve against that repo's root), `leanAgents` (the `--lean` flag) | CLI, that repo's own `.branchdiff/settings.json`, launch-dir `.branchdiff/settings.json`, global config              |
| Exec-only                            | `exec`, `tool`                                                                                                                                                                                                                                                                                                                             | CLI, global config only                                                                            |

`branchdiff auto cron add` resolves `repoPaths` at the same launch-wide tier and order (CLI → the directory you ran `cron add` from → global config). Since the crontab job itself always runs with `cwd = $HOME`, a launch-dir `.branchdiff/settings.json` set anywhere other than `$HOME` won't be read again at fire time — put a durable `repoPaths` in the global config instead if you rely on config rather than `--repo-paths` for a scheduled run.

An unrecognized key in either file prints a warning naming the key and file, then is ignored. Malformed JSON fails clearly: for the root command and a single-repo `auto` run this stops the command; for a multi-repo run, a bad per-repo config only skips that one repo, while a bad global or launch-directory config stops the whole run.

`config sample --full` groups every valid key under its correct `defaults`/`auto` section; a key with no single fixed default (e.g. `maxFiles`, `base`, `skillName`) is never guessed at with a placeholder, just named in a note after the file is written. `exec`/`tool` only become eligible with `--full --global`, matching the exec-only tier's own restriction. `config --json` emits the same resolution as JSON, and `--dir <path>` resolves against an arbitrary directory — given a directory that isn't itself a repo, both expand to every repo directly under it, the same depth-1 rule `auto`'s own discovery uses.

A bare key name can exist in more than one section with a different meaning — `detach` is both a root-command flag and a whole-run `auto` flag; `worktree` is both a root-command flag and an `auto` per-repo flag. The CLI and **Settings in force** on the Stats page always show each key under its own section heading (`defaults` vs `auto — …`) so the two are never confused. The Stats page's ⓘ button explains these same precedence rules, including the caveat that the launch-dir tier is wherever you point it, not a fixed parent folder — branchdiff has no ancestor-directory config cascade.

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

**`--debug` — full stack traces on a fatal error.** Separate from `BRANCHDIFF_DEBUG=1`: that env var streams the diagnostic detail in the table above while a command runs _normally_; `--debug` is a leading global flag that only matters when a command _fails_, printing the full stack trace under the one-line `Error:` message. Place it before the subcommand — `branchdiff --debug auto`, not `branchdiff auto --debug` — because it's a root-level option read before the subcommand dispatches. Whether or not `--debug` is set, every fatal prints a red `Error:` line and names the per-run log file under `~/.branchdiff/state/logs/` where that invocation's full output is kept; `--debug` just brings the stack trace into the terminal too.

---

## Troubleshooting

#### "Not a git repository"

Run from inside a git working tree.

#### A fatal error with no detail, or just a non-zero exit

Rerun with `--debug` placed before the command — `branchdiff --debug <command>` — for the full stack trace (see [Debug Mode](#debug-mode)). Every fatal also names the per-run log file under `~/.branchdiff/state/logs/` where the invocation's full output, including the trace, is kept.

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

The review checkout is parked on the commit it was last reviewed at. A `.branchdiff/worktrees/pr-<n>` holding untracked or modified files — anything a `--resolve` pass wrote, or your own scratch edits — is deliberately never moved onto a newer commit, so the reviewer keeps reading that revision and reports that nothing has changed. Clear the checkout, then make the pull request eligible again:

```bash
branchdiff prune-worktrees                                  # drop the stale pr-<n> checkout
branchdiff auto --tool claude --worktree --no-skip --review  # re-review at the current head
```

`--no-skip` is the second half of this: a review is recorded against the commit it ran at, so a pull request whose head has not moved since is skipped on the next cycle even with a fresh checkout.

<details><summary>Technical breakdown</summary>

Two independent pieces of state decide which revision a review actually reads, and neither one is the diff:

- **The checkout.** `ensureWorktree` re-detaches a reused `.branchdiff/worktrees/pr-<n>` onto the pull request's head SHA on every cycle — except when the checkout is dirty, where it returns the path untouched rather than clobbering work. The head SHA comes from the forge, so a force-pushed branch moves the checkout with it; a same-named local branch left behind on an old commit is never used as the source of truth.
- **The reviewed-at record.** `~/.branchdiff/repos/<project>-<code>/pr-review-*` stores the commit each pull request was last reviewed at, and eligibility is the symmetric difference between that commit and the current head with merges filtered out — so a force-push that _removes_ commits still counts as new work, while merging the base branch in still does not.

The diff, the size gate and the verdict footer all read the forge's head SHA directly, so they stay correct even when the checkout is held back — which is why a pass in this state completes cleanly and reports no findings rather than failing. `branchdiff list` prints each session's `worktree:` path, and `git -C <path> rev-parse HEAD` inside it tells you which commit the reviewer is actually reading.

</details>

#### `auto` can't start a PR's session

`auto` checks each PR out into a review session before the AI reviewer runs, and that checkout can fail — a `git`/`gh` problem, not an AI one. The usual culprit is a stale worktree or `index.lock` left behind by an earlier interrupted run (a crash, a `kill`, or a `--worktree --detach` server that never retired). Clear it and retry:

```bash
branchdiff killall          # retire any leftover detached servers
branchdiff prune-worktrees  # drop stale worktrees git no longer sees, plus any lingering pr-<n>
```

`gh pr checkout`'s "branch already used by another worktree" is the most common shape of this — branchdiff recovers from it automatically when it safely can: if the branch is held by a **clean, branchdiff-owned** `.branchdiff/worktrees/pr-<n>` leftover from a prior cycle (not a live sibling under `--parallel`, not dirty, not your own worktree or the main checkout), it removes that stale worktree and retries once, no action needed. When it can't — the branch is checked out in your own worktree, a dirty `pr-<n>`, or a possibly-live `--parallel` sibling — it skips that PR with a message naming exactly where the branch is held and how to free it, instead of crashing the run.

`branchdiff prune-worktrees` reports removed vs kept (a worktree with untracked/modified files is kept and reported, same guard `kill --worktree-remove` uses) and only ever touches branchdiff's own `pr-*` worktrees, never one you or another tool created; add `--repo-paths <paths>` for a sweep across repos instead of just this one. `scripts/prune-worktrees.sh` does the same thing as a standalone shell script for a cron entry (see its own header for setup) — same kept-not-deleted guarantee for a dirty `pr-*`, so a scheduled run never silently destroys uncommitted work — reach for it for scheduled cleanup outside of any branchdiff session; the CLI command above covers a one-off run.

The same step can fail for other checkout-time reasons — an unauthenticated `gh`, a rate limit, missing `gh`, missing Bitbucket creds, or a missing GitLab token — each shown on the failure line with its one-line fix. See [When a PR's session fails to start](#when-a-prs-session-fails-to-start) for the full list, and run `branchdiff <pr-url>` directly in the repo to see the raw `git`/`gh` output for the failing checkout.

#### "detected dubious ownership" when using `--worktree`

git's `safe.directory` is matched per exact path, so a worktree branchdiff creates under your repo isn't automatically covered. branchdiff now trusts the worktrees it creates itself; if you still hit this on an older version:

```bash
git config --global --add safe.directory '/path/to/repo/.branchdiff/worktrees/pr-123'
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

Two consequences: changing your shell's default Node version (`nvm alias default <n>`) has zero effect on a schedule that already exists — check what's actually pinned with `cat ~/.branchdiff/state/cron-scripts/<cronId>.sh | grep exec`, and `auto cron remove --id <id>` + re-`add` under the Node version you want if it's wrong. And while `auto cron add` checks the binding before writing anything (so it can't schedule an already-broken job), it can't protect against the binding breaking _after_ the schedule exists — that fails silently on every fire with nothing but the session log to notice.

</details>

#### Cron doesn't inherit your shell's `PATH` or env vars

`cron` starts every job with a short built-in `PATH` and no environment — so `git`/`gh`, an AI CLI in a user-local directory, or forge credentials (`GH_TOKEN`, `BITBUCKET_USERNAME`/`BITBUCKET_API_TOKEN`) can all resolve to nothing under cron even though they work fine when you run `branchdiff` yourself. `auto cron add` handles all of this automatically — nothing to hand-edit in `crontab -e`.

<details>
<summary>Technical breakdown — how each kind of value is carried, and doing it by hand</summary>

`PATH`, `DISPLAY`, and `DBUS_SESSION_BUS_ADDRESS` are copied once, as a snapshot, straight into the schedule's generated script from the shell running `add` — fine, since none of them rotate. Forge auth (`BITBUCKET_USERNAME`/`BITBUCKET_API_TOKEN`/`GH_TOKEN`/`GITHUB_TOKEN`/`GH_HOST`/`GH_ENTERPRISE_TOKEN`/`GITLAB_TOKEN`/`GITLAB_HOST`) is never snapshotted, since a token rotated after `cron add` would otherwise sit stale for the schedule's whole lifetime — instead the scheduled job's exec runs inside your own login shell, sourcing your profile fresh on every fire, so a rotated token is picked up by the very next cycle. A team using only GitHub, only Bitbucket, or no `--notify` simply has fewer snapshot vars to copy — no warning either way.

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
| `branchdiff clear`                          | All review data (comments, threads, sessions) and the showcase render cache for the current repo |
| `branchdiff prune`                          | Reviews and QA data of every repo. It stops running servers, `auto` runs and schedules first. What you made or signed in to stays |
| `branchdiff prune --all`                    | Everything branchdiff keeps, those too: AI teams with all they know, presets, your own kinds of board, settings, tokens and sign-in |
| `branchdiff state reset`                    | Persisted UI state (collapse state, viewed-file markers) for a repo                    |
| `branchdiff auto log delete`                | Recorded [run logs](#run-logs-log)                                                     |
| `branchdiff auto cron removeall`            | Every `auto` schedule                                                                  |
| `branchdiff prune-worktrees cron removeall` | Every `prune-worktrees` schedule                                                       |

```bash
branchdiff clear                  # asks: Permanently delete all review data for <repo>? (y/N)
branchdiff clear --force          # deletes immediately
```

**In a script, cron job, or CI, `--force` is required** — without a terminal there is no way to answer the prompt, so these commands refuse and exit 1 rather than deleting on an assumption (or hanging forever waiting for an answer that can't arrive). The refusal names what it would have deleted and which flag to pass.

Commands that only _stop_ things — `branchdiff kill`, `killall`, `auto stop`, `auto stopall` — don't ask, except `branchdiff stop all`, which cuts off AI work. Nothing is lost: review data lives in SQLite and outlives the process, so a stopped session reopens with everything intact.

## What to commit and what to git-ignore

Some commands write files into your repository. branchdiff hides the throwaway ones from git for you; the rest are yours to decide. Nothing it hides is deleted.

**Already hidden for you** (nothing to do):

| Path | Written by | Hidden through |
| --- | --- | --- |
| `.branchdiff/`, all but `settings.json` and, where you shared a value, its `.gitignore` | [Your settings](#config-file), [review checkouts](#reviewing-without-touching-your-working-tree), [the yard board](#yard-a-ticket-board-your-ai-tool-works-through) | the folder's own `.gitignore`, which branchdiff writes |
| QA videos, traces, screenshots, transcripts, logs, `demos/`, `video/`, `bundle/`, `.run/`, a creds file | [QA](#qa-mode) | `.gitignore` |
| QA rounds before the latest planned one | [QA](#qa-mode) | `<QA root>/.gitignore` |
| `showcase/out/` | [Showcase](#showcase) | `.gitignore` |

**Worth committing**, so your team gets them too:

- `.branchdiff/settings.json` — shared flag defaults ([Config File](#config-file))
- `.branchdiff/.gitignore` beside it, so every clone keeps the rest out of git
- Test cases, and in the QA root `guideline.md`, `learnings.md` and the latest round (its scripts replay at no AI cost)
- Skills installed into the project by `branchdiff skill add`

**Worth adding to your `.gitignore` yourself** if you use them:

```gitignore
# Written by `branchdiff allow`: your own permission settings
.claude/settings.local.json
# Pictures and clips fed to `branchdiff showcase`; they can show tokens or customer data
showcase/
screenshots/
```

Also keep these out of commits. You choose their names, so no fixed pattern covers them: [`branchdiff export --output`](#export-import) files (they hold your review comments), `branchdiff stats --file` reports and `branchdiff yard export` archives.

**Can't find a file?** It is still on disk. `git status --ignored` lists what git is hiding, and `git check-ignore -v <path>` names the rule that hides it. To keep one in git anyway, run `git add -f <path>`. To stop QA and showcase editing `.gitignore`, pass `--no-gitignore` or set `"qa": { "gitignore": false }`.

## Data & privacy

Everything is local. No outbound calls except:

- `localhost` (UI ↔ CLI server)
- Your code host, when the change has a pull request: GitHub through your local `gh` CLI, Bitbucket and GitLab with your token. The page pulls the comments once when it opens; pushing happens only when you ask
- The npm registry, to see whether a newer version exists
- What you ask for: posting a text from the Outbox to an account you connected, downloading a voice, installing a toolkit or an update
- branchdiff's account service, for AI features only (what is sent: [Account and usage](#account-and-usage)). Google's logs for that service keep the network address of each write for 30 days; branchdiff reads them only to look into a shared or misused account
- The public price list, only when you open `branchdiff account plans` or the Plans and pricing page

Stored in `~/.branchdiff/`:

- `registry.json` — running instance metadata
- `settings.json` — your settings for every project, if you've made any (see [Config File](#config-file))
- `repos/<project>-<code>/` — the reviews and comments of one repository (SQLite)
- `account/` — your sign-in, plan and usage
- `state/` — logs, schedules and lists of what runs
- `teams/` — your AI teams
- `safety-copies/` — what `branchdiff migrate` copied before it moved files; delete it when all is well

Reset current repo: `branchdiff clear`
Delete the reviews and QA data of all repos: `branchdiff prune`
Wipe everything, AI teams, settings, tokens and sign-in too: `branchdiff prune --all` ([what goes](#remove-all-data-prune))

Export data for backup or device migration: `branchdiff export --all` (see [Export & Import](#export-import))

---

## Help & reference

```bash
branchdiff --help           # all commands and flags
branchdiff version          # print the installed version
branchdiff version --check  # check if a newer version is available on npm
branchdiff guide            # open this guide in browser (no repo needed)
branchdiff changelog        # release notes in browser (no repo needed)
branchdiff suggest          # suggest a skill, a role or an idea (opens a form on GitHub)
```

**Suggest something.** `branchdiff suggest` lists what you can send: a skill, a role with its skills, a ready-made team, an idea, or a plan request. `branchdiff suggest suggest-skill` opens that form in your browser with the answers you gave on the command line already filled in (`--title "…"`, `--field name=release-notes`); `--print` shows only the link and `--json` lists the form's fields, for an AI tool. You read and send it on GitHub yourself, so nothing leaves your machine before that. These issues are public: never paste secrets, private code or personal details.

<details>
<summary>Technical breakdown</summary>

- **Where the list comes from:** the issue forms in the public `branchdiff-releases` repository, read when you run the command (one request for the folder, one per form). A form added there appears here with no update.
- **Filling fields:** `--field id=value` uses the form's own field ids; a name the form does not have, or a dropdown value it does not offer, stops with the valid choices.
- **Offline or limited:** if GitHub cannot be reached, or is limiting requests from your network, the command prints the link to choose a form in the browser and exits 1.

</details>

Both pages carry a **User Guide** / **Changelog** link pair in the header — each opens the hosted copy on [`branchdiff-releases`](https://encryptioner.github.io/branchdiff-releases), which always reflects the latest published version, unlike the pages above which reflect the version you have installed.

---

## Stay up to date

When a newer version is published, an amber dot appears on the **⋮** button in the browser view. Click **⋮ → Check for updates** to see your version, the latest version, and the exact command that will run — plus a **See what's new** link to the hosted changelog. Confirm twice and watch the output; when the run succeeds, the dialog lists what changed since your version — the bold title of every changelog entry of every version in between, newest version first, exactly the list `branchdiff update` prints (see [Update branchdiff](#update-branchdiff)). Then restart branchdiff to apply the update — close the session (⋮ → Close session) and run `branchdiff` again.

From the terminal, the same update is one command: `branchdiff update`. It asks for confirmation before changing anything; pass `--yes` to skip the prompt (scripts, automation). `--pm <npm|pnpm|yarn|brew|pip|uv|pipx|scoop|apt|binary>` overrides install-channel detection if it ever picks the wrong one.

<details>
<summary>Technical breakdown</summary>

- **Where "latest" comes from:** the npm registry. A release publishes to npm first and the other channels (Homebrew, pip, Scoop, apt, standalone binary) follow via CI, so on those channels the badge can appear shortly before `brew upgrade`/`apt install` can actually serve the version. The badge means "a new release exists". When your channel does not have it yet, the dialog says that nothing was installed and to try again later, and the update stays on offer.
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

Uninstalling the package or binary does **not** delete branchdiff's local data. To wipe everything, for example before you give a computer away:

```bash
branchdiff prune --all
```

Or manually:

```bash
rm -rf ~/.branchdiff
```

This removes everything in that folder, and there is no way back:

- reviews, comments, code tours and QA data of every repository
- **your AI teams, with their Knowledge and Outbox**, your presets and your own kinds of board
- your settings, your Bitbucket and GitLab tokens, and your branchdiff sign-in
- downloaded voices and the safety copies of `branchdiff migrate`

Only old reviews in the way? `branchdiff prune` without `--all` deletes the reviews and QA data of every repository. Your AI teams, presets, kinds of board, settings, tokens and sign-in stay, and so do the way back to an older version (`branchdiff migrate --undo`) and its safety copies. Those can hold older reviews: delete `~/.branchdiff/safety-copies/` yourself when you no longer need them. `branchdiff clear` empties one repository only. A team you want to keep goes into a file first: [`branchdiff team export --tickets`](#move-your-team-to-another-computer). The boards themselves are folders of their own and stay.

`prune` [asks first](#destructive-commands-ask-first) and names what it found — `--force` skips the prompt, and is required when there's no terminal to answer it. Before wiping, `prune` also stops every detached `auto` run and removes every cron schedule (both `auto`'s and `prune-worktrees`'s) — nothing is left alive to rewrite state mid-wipe, or to keep firing against a directory that no longer exists.

<details>
<summary>Technical breakdown</summary>

Order: stop detached `auto` runs, remove cron schedules (crontab lines, launchd plists, generated scripts — both namespaces), stop session servers, then wipe the directory. The stop is an abrupt `SIGTERM`, not the graceful `SIGINT` a normal `auto stop` sends — there's no cycle-boundary handler to wait on for an explicit wipe, and everything the run might write is about to be deleted anyway. The question names what is deleted and, in a sentence of its own, what is only stopped (servers, auto runs, schedules). The schedule sweep runs even if `~/.branchdiff` was already deleted by hand, so a stale crontab/launchd entry doesn't outlive a manual cleanup either; a cron backend that can't be reached (e.g. no `crontab` binary) warns and the wipe continues rather than being blocked by it.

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
- [**Local-first**](#data-privacy) — runs on your machine; your code is never sent to branchdiff. Your own AI tool and your git host get what you use them for
- [**Dark and light themes**](#light-and-dark-mode) — automatic system detection, manual toggle in toolbar or CLI flag
- [**Split, unified, and full views**](#themes-appearance) — switch instantly with toolbar buttons or keyboard shortcuts
- [**Three diff modes**](#diff-modes) — Git (commit ancestry), File (content comparison), Delta (disagreements between modes)
- [**Ticket board**](#yard-a-ticket-board-your-ai-tool-works-through) — hand a task to your AI tool, stage by stage; [whose turn it is](#whose-turn-is-it) is always in sight
- [**AI team**](#ai-team-several-boards-on-one-instruction) — a lead plans one instruction, members do the work, you decide
- [**Outbox**](#send-what-your-team-wrote) — read, approve and post what your team wrote, also at a set time or to [places of your own](#your-own-posting-places)
- [**Work record**](#your-work-record) — every stage your boards did, kept on your computer and yours to export
- [**branchdiff in your AI tool**](#use-branchdiff-from-your-ai-tool) — `branchdiff connector add`, then ask "What needs me on branchdiff?"
- [**Settings in one place**](#config-file) — `branchdiff settings` shows, changes and shares them
- [**Files from an older version**](#files-from-an-older-version) — `branchdiff migrate` moves them once, and `--undo` goes back
- [**Test the running app**](#qa-mode) — an AI agent runs your test cases and records them
- [**Showcase videos**](#showcase) — screenshots and clips become one captioned video
- [**From your phone**](#use-branchdiff-from-your-phone) — every page, over your own private network
- [**Inline comments**](#inline-comments) — click any diff line to leave feedback with severity tags
- [**Persistent review sessions**](#review-sessions) — comments survive new commits when comparing named branches
- [**AI review and fixes in one command**](#from-the-terminal-branchdiff-code-review-code-resolve) — `branchdiff code review` posts inline comments, `branchdiff code resolve` fixes them in your checkout; built-in instructions, no skill to install, uses the AI CLI already on your machine
- [**AI review skill**](#ai-review) — `branchdiff skill add` creates Claude Code skills; use `/branchdiff-review` to post comments
- [**AI resolve skill**](#ai-review) — `/branchdiff-resolve` reads open threads, makes the code fixes, marks each resolved
- [**Any AI supported**](#any-other-ai) — copy-paste prompts or pipe: `branchdiff review context | your-ai-tool`
- [**Automatic PR review**](#automatic-pr-review-branchdiff-auto) — `branchdiff auto` watches your open PRs and reviews the ones with new commits; lets you pick which to review (or none/all), notifies on your desktop, publishes only when told to, and can review several at once with `--parallel`
- [**Run logs**](#run-logs-log) — `auto --log` records a run to a timestamped, date-filed log (foreground, `--detach` or cron alike), so what a pass did survives the terminal it scrolled past; `auto log list/view/delete` reads and clears them by day or by run
- [**One command across every repo**](#several-repos-at-once-repo-paths) — point `auto` at a parent directory (or list repos with `--repo-paths`) to scan them all, pick from one combined candidate list, and end each pass with a report of what was reviewed and where to find it
- [**Isolated reviews**](#reviewing-without-touching-your-working-tree) — `--worktree` reviews a PR in `.branchdiff/worktrees/` so your working tree is never switched; each AI review is pinned to one session and can't drift onto another PR
- [**Commit history browser**](#history-repo-at-a-commit) — `branchdiff history` for the log, `branchdiff show <ref>` for the whole repo at a commit, plus per-file history that follows renames. Toggle a **commit graph** to see branches and merges as continuous colored lanes with merge curves — click a node to open its commit, hover for details, and read the on-screen legend for what each symbol means. A **First parent** toggle switches between every reachable commit and just the ref's own line (skips whatever a merge pulled in from elsewhere) — handy on a range where the branch has synced from a shared branch. Select any commit's short hash to copy it, or the button next to the commit count to copy the whole visible list at once. The list scales with the repo, so **Load all** stays smooth on repos with thousands of commits, graph included
- [**Branch & tag browser**](#the-file-browser) — `branchdiff branches` lists every local and remote branch and tag with last-commit times and tracking info, with a search box to filter by name and an All/Local/Remote toggle to narrow the branches list; click one to open its history, or hover to copy its name or open it in a new tab
- [**Code search**](#the-file-browser) — `branchdiff search <query>` runs a `git grep` across tracked files, grouped by file, with literal/regex and case options. Scope to a ref with `--ref` (e.g. a PR head); add `--json` to print structured results to stdout for scripts and AI agents instead of opening the browser
- [**Blame view**](#the-file-browser) — open a file in `branchdiff tree` and press **Blame** to see each line's last commit, author, and message grouped into hunks; the view is virtualized so even very large files scroll smoothly
- [**Cross-page navigation**](#navigating-the-diff-view) — history, branches, search, and the file browser each carry the same icon nav in their header to jump between views; the **Back** button falls back to closing the tab (and then the dashboard) when there's no page to return to, instead of doing nothing
- [**Back to top**](#navigating-the-diff-view) — a floating button appears once you scroll down in history, branches, search, changelog, the user guide, the stats dashboard, or the diff view, jumping back to the top in one click
- [**Typo-tolerant refs**](#history-repo-at-a-commit) — mistype a ref in `history`/`show` and branchdiff suggests the closest branch or tag before giving up
- [**GitHub PR sync**](#github) — push local comments to GitHub PR, pull GitHub comments into branchdiff
- [**Bitbucket PR sync**](#bitbucket) — same push/pull workflow for Bitbucket Cloud PRs
- [**GitLab PR sync**](#gitlab) — view GitLab pull requests with your token, self-managed hosts through `GITLAB_HOST`, push and pull comments
- [**Create PRs from UI**](#creating-pull-requests-from-the-ui) — open pull requests on GitHub, Bitbucket or GitLab directly from the toolbar when no PR exists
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