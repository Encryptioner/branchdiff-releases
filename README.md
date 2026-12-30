# branchdiff

### Create the difference.

**Take a task from idea to merged pull request. Your AI tool does the work; you see every change, test it for real, and decide what ships.**

- **Hand over a task:** a board your AI tool works through stage by stage, for code, product work, research, design or writing, asking when it is unsure.
- **Trust what you merge:** review comments on the exact lines, and your running app tested and recorded.
- **Show that it works:** a narrated video of the change for your team or client, then the pull request.

**Start where you are.** Each of these works on its own, with nothing before it:

| You want to | Type |
| --- | --- |
| See a change and comment on it | `branchdiff` |
| Let your AI tool review it, then fix it | `branchdiff code review` |
| Test the running app | `branchdiff qa` |
| Show it in a video | `branchdiff showcase` |
| Review every open pull request | `branchdiff auto` |
| Hand over a task and get it back done | `branchdiff yard` |
| Give one instruction to a whole team | `branchdiff team` |

**[Get started](#start-in-a-minute)** · **[Watch it work](https://www.youtube.com/watch?v=ROqkR8IsvM4)** · **[Read the guide](https://encryptioner.github.io/branchdiff-releases/guideline.html)** · Free to start, [see pricing](https://encryptioner.github.io/branchdiff-releases/pricing.html)

*Your code stays yours: it is never sent to branchdiff. AI features use your own AI tool and a free branchdiff account with 100 AI runs a month. macOS · Linux · Windows · npm · pip · brew · apt · scoop.*

- [![website](https://img.shields.io/badge/website-branchdiff-blue.svg)](https://encryptioner.github.io/branchdiff-releases/)
- [![license](https://img.shields.io/npm/l/@encryptioner%2Fbranchdiff.svg)](https://github.com/Encryptioner/branchdiff-releases/blob/master/LICENSE.md)
- [![changelog](https://img.shields.io/badge/changelog-view-blue.svg)](https://encryptioner.github.io/branchdiff-releases/changelog.html)
- [![github](https://img.shields.io/badge/github-Encryptioner-181717?logo=github)](https://github.com/Encryptioner/branchdiff-releases)
- [![npm](https://img.shields.io/npm/v/@encryptioner%2Fbranchdiff.svg)](https://www.npmjs.com/package/@encryptioner/branchdiff)
- [![pypi](https://img.shields.io/pypi/v/branchdiff.svg)](https://pypi.org/project/branchdiff/)
- [![SupportKori](https://img.shields.io/badge/SupportKori-☕-FFDD00?style=flat-square)](https://www.supportkori.com/mirmursalinankur)

> ⭐ **Enjoying branchdiff?** Star the repo — [github.com/Encryptioner/branchdiff-releases](https://github.com/Encryptioner/branchdiff-releases) — it helps others find it.

## Start in a minute

**Just want to look?** `npx @encryptioner/branchdiff team demo` plays a small AI team at work in 2 minutes (macOS, Linux and WSL). No AI tool, no account and no repository; one click removes it.

```bash
npm install -g @encryptioner/branchdiff@latest   # or pip, brew, a standalone binary: see Install
cd your-repo
branchdiff                  # your changes in the browser, with comments that last
branchdiff code review      # your AI tool reviews them; `code resolve` fixes what it found
branchdiff yard             # a ticket board: hand a task to your AI tool, stage by stage
branchdiff team             # a lead and members that work on one instruction together
```

A ticket with all its stages ends in a pull request, opened without asking. To be asked first: `branchdiff yard config --autonomy gated`.

No account is needed to read and comment on a diff. AI features run through the AI tool already on your computer (Claude Code, Codex, Gemini CLI, opencode, Antigravity, Cursor, Grok Build, GitHub Copilot CLI or pi) and a free branchdiff account. The first 15 AI runs need no account: about one whole ticket. The free plan gives 100 AI runs a month, with at most 5 reviews, 5 resolves (rounds of fixes) and 3 test rounds in a day; [paid plans](https://encryptioner.github.io/branchdiff-releases/pricing.html) give more.

## What you get

| | |
|---|---|
| **Hand over a task** | The [yard board](https://encryptioner.github.io/branchdiff-releases/guideline.html#yard-a-ticket-board-your-ai-tool-works-through): queue tickets, your AI tool specs, plans and builds each in its own checkout, and asks when unsure. Workers cannot push. |
| **Give one instruction to a team** | [`branchdiff team`](https://encryptioner.github.io/branchdiff-releases/guideline.html#ai-team-several-boards-on-one-instruction): a lead plans, members do the work on boards of their own, you approve the plan and get one report with the files. Two members on the free plan. |
| **Keep what your AI tools did** | The [work record](https://encryptioner.github.io/branchdiff-releases/guideline.html#your-work-record) holds every stage of your boards in one form, whichever AI tool did it: what was asked, what came back and what you decided. It stays on your computer and is yours to export. |
| **See any change** | Working tree, commits, branches, tags or a GitHub / Bitbucket / GitLab PR, split, unified or full-file, with inline comments that survive new commits. |
| **Review and fix with any AI** | `branchdiff code review` / `code resolve`, or `/branchdiff-review` and `/branchdiff-resolve` in any agent that reads skills. Comments sync to the pull request. |
| **Test the running app** | [QA mode](https://encryptioner.github.io/branchdiff-releases/guideline.html#qa-mode): an AI agent writes and runs your manual test cases (web, command-line, HTTP API), records them and files what fails; you decide what is real. |
| **Show it** | [`branchdiff showcase`](https://encryptioner.github.io/branchdiff-releases/guideline.html#showcase): screenshots, clips and a QA round become one captioned, optionally narrated video. A plain render needs no AI and no account. |
| **Automate PR review** | `branchdiff auto` reviews your open pull requests across every repo, on a schedule if you like. |

Prefer a menu to flags? `branchdiff view` is a full-screen terminal picker for all of it. Prefer the editor? The VS Code extension embeds the same UI.

---

## One board, many kinds of work

The ticket board is not only for code. Start it with a **role** and it gets that work's own stages, its own words and its own approval points: you decide at the outline, the report or the design, not only at the pull request.

| You start | You hand over | You get back |
|---|---|---|
| `branchdiff yard` (developer) | a ticket | a reviewed, QA-tested branch and a pull request, with a demo video |
| `branchdiff yard init --role pm` | an initiative | the work taken from discovery to a launch plan; measuring is a card of its own afterwards |
| `branchdiff yard init --role research` | a study | a report that cites every claim |
| `branchdiff yard init --role designer` | a design task | mockups you can open safely in the card's files |
| `branchdiff yard init --role writer` | an article, post or doc | brief, research, outline, draft and edit, then the posts that share it |
| `branchdiff yard init --role qa` | a test task | test cases, a real test round and a report that says if it is ready |
| `--role seo`, `marketing`, `sales` | a page, a campaign, an offer | texts ready for you to publish; nothing is sent by itself |

Your own team works differently? Shape a board, save it as a role in **Setup**, and share the file with a colleague ([how](https://encryptioner.github.io/branchdiff-releases/guideline.html#yard-a-ticket-board-your-ai-tool-works-through)).

---

**Jump to:**
- [Start in a minute](#start-in-a-minute)
- [What you get](#what-you-get)
- [One board, many kinds of work](#one-board-many-kinds-of-work)
- [Install](#install)
- [Common tasks](#common-tasks)
- [AI Review](#ai-review)
- [Usage Guide](#usage-guide)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Why branchdiff?](#why-branchdiff)
- [Features](#features)
- [Guideline](#guideline)
- [Changelog](#changelog)
- [License](#license)
- [Support](#support)
- [Acknowledgments](#acknowledgments)

---

## How your work flows

```
  FROM A TASK                         FROM CODE YOU HAVE
  branchdiff yard                     branchdiff
  ticket ► spec ► plan ► build        your branch, or a PR
                   └──────────┬───────────┘
          review ⇄ fix ► test (QA) ⇄ fix ► pull request

  Video of the result: branchdiff showcase    Other people's PRs: branchdiff auto
```

**Short workflow guides** with screenshots, one per part above and one for the AI team: [start here](https://encryptioner.github.io/blogs/guide/branchdiff-workflow-guides-start-here/).

## Install

**Quick start (Node.js required):**
```bash
npm install -g @encryptioner/branchdiff@latest
```

**Other options:**
- `pnpm add -g @encryptioner/branchdiff@latest` (pnpm)
- `yarn global add @encryptioner/branchdiff@latest` (yarn)
- `pip install --upgrade branchdiff` (Python — no Node.js needed)
- `brew tap encryptioner/branchdiff https://github.com/encryptioner/branchdiff-releases && brew install branchdiff` (Homebrew)
- Standalone binaries from [GitHub Releases](https://github.com/encryptioner/branchdiff-releases/releases) (no Node.js needed)
- `npx @encryptioner/branchdiff main..feature` (one-time, no install)

Tab-completion installs automatically — restart your terminal after install.

Requires `git` on your PATH (any version, including older distro-default builds like Ubuntu 18.04/20.04's). Node.js 18+ is needed only for npm/pnpm/yarn installs (not required for standalone binaries). Runs on Linux, macOS, and Windows — `auto cron add`/`cron list`/`cron remove` are Unix-only (launchd on macOS, `cron` on Linux), the ticket board and AI teams need WSL on Windows, and QA and the connector for AI tools work partly there; the rest works the same on all three.

> See the [**full installation guide**](https://encryptioner.github.io/branchdiff-releases/guideline.html) for platform-specific instructions (Homebrew, Scoop, pip, apt, standalone binaries).

---

## Common tasks

| I want to… | Command |
|---|---|
| Hand a task to your AI tool (ticket board) | `branchdiff yard` |
| Add a ticket / see what needs me | `branchdiff yard add --title "…"` · `branchdiff yard status` |
| Make a narrated video of a change | `branchdiff showcase` |
| Give one instruction to an AI team | `branchdiff team` |
| Ask your AI tool what needs you on branchdiff | `branchdiff connector add` |
| Browse everything from one interactive menu | `branchdiff view` |
| See my uncommitted changes | `branchdiff` |
| Compare with main | `branchdiff main` |
| Compare two branches | `branchdiff main feat` |
| View a GitHub PR | `branchdiff https://github.com/owner/repo/pull/123` |
| View a Bitbucket PR | `branchdiff https://bitbucket.org/workspace/repo/pull-requests/123` |
| View a GitLab PR | `branchdiff https://gitlab.com/group/project/-/merge_requests/123` |
| Browse repo files | `branchdiff tree` |
| Review a PR without switching branches | `branchdiff <pr-url> --worktree` |
| Auto-review my open PRs | `branchdiff auto --tool claude` |
| Auto-review PRs across every repo | `branchdiff auto --repo-paths ~/work --tool claude` |
| Browse commit history | `branchdiff history` |
| Browse the repo at an old commit | `branchdiff show HEAD~5` |
| Browse branches & tags | `branchdiff branches` |
| Search code across the repo | `branchdiff search "TODO"` |
| View last commit | `branchdiff HEAD~1` |
| Compare branch vs parent | `branchdiff -p` |
| Compare branch vs 3rd commit back | `branchdiff -p 3` |
| Only unstaged changes | `branchdiff -p 0` |
| Check PR status | `branchdiff pr info [--json]` |
| Merge a PR | `branchdiff pr merge` |
| Push comments to PR | `branchdiff sync push` |
| AI agent reference (read cheaply: `--toc` lists sections, `--section <text>` prints one) | `branchdiff agent guide --toc` |
| Dark mode / unified view | `branchdiff main --dark --unified` |
| View all commands and flags | `branchdiff -h` |
| See, change and share settings | `branchdiff settings` |
| See effective config + its source | `branchdiff config` |

### QA and video

| I want to… | Command |
|---|---|
| Test a change against its manual cases (QA) | `branchdiff qa run <ticket> --tool claude` |
| Review QA findings in the browser | `branchdiff qa` |
| Let an AI tester walk the cases, no scripts (or mark single cases `Runner: tester`) | `branchdiff qa test <ticket> --tool claude` |
| QA to fix in one command — fixes only what your `--auto-decide` level allows, then re-checks | `branchdiff qa run <ticket> --tool claude --auto-decide 4 --resolve` |
| Run QA on a throwaway copy of your database, beside your own running app (Postgres, SQLite, MongoDB) | `branchdiff qa sandbox detect`, then `branchdiff qa sandbox up <ticket>` |
| Share a QA round as one video with a contents list (needs ffmpeg) | `branchdiff qa video <ticket>` |
| …with a short spoken narration that matches the captions (any text-to-speech program; free offline setup in the guide) | `branchdiff qa video <ticket> --voice` |
| …with captions a viewer can switch off (subtitle track + `.vtt`; record with `caption_style: track`) | `branchdiff qa video <ticket> --subtitles` |
| …narrated and labelled in your language — Bangla, Hindi, Arabic, Chinese… (a voice per language; translatable card words) | `branchdiff qa video <ticket> --voice --language bn` |
| …made automatically when a round ends, demos first, API and CLI cases shown as pages (prints the path) | `branchdiff qa run <ticket> --tool claude --detach --video` |
| Zip a QA round's findings, recordings and transcripts to send | `branchdiff qa bundle <ticket>` |

Any ref works: branch name, commit SHA, tag, `HEAD~N`, `origin/<branch>`. Name a branch you have never checked out and branchdiff fetches it from the remote first, so a colleague's branch works the moment they push it.

---

## AI Review

Review and fix diffs with any AI assistant — no plugin, no MCP server, no special setup.

> **Comments persist across commits** when comparing named branches (`branchdiff main..feature`). Start a fresh review with the "New review" button in the toolbar, or `branchdiff main..feature --new`.

**Fastest — one command, nothing to install:**
```bash
branchdiff code review                 # AI reviews your uncommitted changes and posts inline comments
branchdiff code review main..feat      # or one branch against another, a ref, or a PR URL
branchdiff code resolve                # AI fixes the open comments in your checkout (no commit, no push)
branchdiff code context                # carry your AI tools' memories to another device — a file or a review skill, sized to your projects
```
The review and fix instructions ship inside branchdiff, and the AI CLI on your PATH (Claude Code, opencode, Codex, Gemini, Antigravity, Cursor, Grok Build, GitHub Copilot CLI, pi) is picked up automatically — pass `--tool <name>` to choose, `--prompt "<text>"` to add your own instructions, `--json` for scripts. See the [guide](https://encryptioner.github.io/branchdiff-releases/guideline.html#from-the-terminal-branchdiff-code-review-code-resolve) for every target and flag.

To review inside your own agent session instead, or with any other AI, follow the steps below.

**Step 1 — start branchdiff** (leave it running):
```bash
branchdiff main feat          # compare two branches
branchdiff                    # review uncommitted changes
branchdiff HEAD~3             # review last 3 commits
```

**Step 2 — pick your AI:**

**Claude Code and opencode** — install skills once, then use slash commands:
```bash
branchdiff skill add                 # creates .claude/skills/branchdiff-{review,resolve,context,qa,showcase,yard,team}/SKILL.md
branchdiff skill add --target user   # ~/.claude/skills — every repo on this machine
```
opencode reads `.claude/skills` too, so one install covers both. Re-run after upgrading branchdiff to update the skills in place.

**Want branchdiff's skills through a standard plugin system instead?** [`branchdiff-releases`](https://github.com/Encryptioner/branchdiff-releases) ships the same skills standalone — its plugin version always tracks this CLI's version.

```bash
# Run in a terminal — --sparse skips that repo's unrelated apt/ package pool
# (the in-chat /plugin marketplace add prompt doesn't support --sparse):
claude plugin marketplace add Encryptioner/branchdiff-releases --sparse .claude-plugin plugins
claude plugin install branchdiff-skills@branchdiff
```

```bash
# opencode, Codex CLI, Gemini CLI, or any other SKILL.md-reading agent (no Node.js needed):
curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- --agent opencode branchdiff-review
```

| Slash command | What it does |
|---|---|
| `/branchdiff-review` | AI reads the diff and posts inline comments |
| `/branchdiff-review main feature` | Review a specific branch comparison |
| `/branchdiff-resolve` | AI reads open comments and makes the code fixes |
| `/branchdiff-qa` | AI runs the change's manual test cases against the running app and files findings |
| `/branchdiff-showcase` | Make a captioned product video from your screenshots and clips |
| `/branchdiff-yard` | Queue tickets and drive the ticket board from the chat: what needs you, approve, answer, add a correction |
| `/branchdiff-team` | Make and lead an AI team from the chat: what waits for you, a new instruction, its plan |
| `/branchdiff-context` | Gathers this machine's AI memories (every Claude account, Codex, Gemini, …) into one portable file — feed it to `--prompt-file` or any AI on another device |

**Any other AI** — copy-paste one of these prompts:

*Review:*
```
You are reviewing code using branchdiff agent commands (not any other tool).
Run `branchdiff review guide` first to load the full reference, then:

1. Check for prior review context (nth-time review):
   branchdiff agent list --status resolved --json
   branchdiff agent list --status dismissed --json
   - Do NOT re-raise resolved issues — the author already addressed them.
   - Only re-flag dismissed issues if new evidence contradicts the dismissal reason.
   - Acknowledge improvements when the author addressed prior feedback.

2. Run `branchdiff agent diff` to read the full diff.

3. For each changed file, read the ENTIRE file (not just diff hunks) for full context.
   Analyze: data flow (null/undefined?), state/lifecycle (resource cleanup?), contracts (callers updated?), boundaries (input validation?), edge cases.

4. Validate each finding before commenting — re-read surrounding code, grep for imports, read actual call sites.
   Flag: logic errors, security issues, race conditions, broken contracts, missing tests.
   Skip: style, linter-catchable issues, pre-existing problems in unchanged code.

5. Post comments (order: [must-fix] first, then [suggestion], then [question]):
   branchdiff agent comment --file <path> --line <n> --body "[tag] message"
   Tags: [must-fix] bugs/security/data-loss · [suggestion] improvements/missing tests · [question] unclear
   For multi-line: add --end-line <n>

   Tone: lead with the problem, not a judgment. "This returns undefined when X is empty" not "this is wrong".
   Use collaborative language ("Consider using X" not "You should"). Acknowledge good code.

6. General comment (optional): 3+ findings → summarize themes.
   branchdiff agent general-comment --body "<overall summary>"

7. Confirm: branchdiff agent list --status open
Start: branchdiff review guide
```

*Resolve:*
```
You are resolving open review comments using branchdiff agent commands.
Run `branchdiff review guide` first to load the full reference, then:

1. Run `branchdiff agent list --status open --json` to get open threads.

2. For each thread:
   - Skip general comments (filePath "__general__") — these are summaries, not actionable.
   - Skip threads where the last comment is an agent asking a question and the user hasn't responded.
   - Read the comment body to understand the requested change. Interpret intent:
     code suggestion → make the change; documentation suggestion → update docs; unclear → ask for clarification.
   - Read the ENTIRE source file around the commented lines for full context, then make the fix.
   - Resolve: branchdiff agent resolve <id> --summary "Fixed: <what you did>"
   - Or dismiss if the fix shouldn't apply: branchdiff agent dismiss <id> --reason "<why>"

3. Confirm: branchdiff agent list
Start: branchdiff review guide
```

**Or pipe to a CLI AI tool (no session needed):**
```bash
branchdiff review context | claude -p "review for security"
branchdiff review context --refs "main feature" | claude -p "review these changes"
branchdiff review run --exec "claude" --mode review
branchdiff review run --exec "claude" --fresh      # ignore existing comments, review independently
branchdiff review run --exec "claude" --worktree   # review in .branchdiff/worktrees/, your branch untouched
```

**Or let branchdiff watch your open PRs:**
```bash
branchdiff auto --tool claude                      # asks before reviewing each PR
branchdiff auto --tool claude --review --skip-author   # never review your own PRs
branchdiff auto --tool claude --max-files 200 --max-lines 4000   # leave the giant PRs to a human
branchdiff auto --watch 10 --tool opencode --review --notify
branchdiff auto --source 'feature/*' --dest main --tool claude --push
cd ~/work && branchdiff auto --tool claude         # every repo directly under ~/work
branchdiff auto --repo-paths ~/work/api,../web --tool claude
```

`auto` finds open PRs on GitHub, Bitbucket and GitLab, reviews only the ones with new non-merge commits, and streams each session's URL as it goes. Point it at a parent directory (or list repos with `--repo-paths`) and it covers them all: one scan, one combined candidate list, and an end-of-pass report of what was reviewed and where to find it.

| Flag | Default | What it does |
|---|---|---|
| *(none)* | **asks** | lists every PR that needs review once, numbered — pick with `1,3`, a range like `1-5`, `a` for all, or `q` to quit |
| `--review` | off | review without asking |
| `--skip-author` | off | skip PRs you opened yourself (matched by the authenticated user — GitHub login, Bitbucket uuid or GitLab user id), so auto never reviews your own PRs |
| `--max-files` / `--min-files` | any size | skip PRs changing more (or fewer) than `n` files — send the 900-file bump to a human, don't spend a pass on a typo fix |
| `--max-lines` / `--min-lines` | any size | same, on diff lines (additions + deletions). Measured against the PR base; a PR whose size can't be determined is reviewed |
| `--notify` | off | desktop toast on start / done / push / failure; carries a link to the PR when pushed (else the local session view), opening in your browser where the OS allows it |
| `--push` | off | the only way comments reach the remote PR |
| `--tool <name>` | — | `claude`, `opencode`, `codex`, `gemini`, `cursor`, `antigravity`, `grok`, `copilot`, `pi`, `llm` |
| `--exec "<cmd>"` | — | any CLI that reads a prompt on stdin and prints review JSON |
| `--skill` | off | drive the built-in review skill directly (no install, nothing to import) instead of the JSON pipe |
| `--skill-name <name>` | — | drive a custom skill instead (must already be installed via `skill add`) |
| `--additional-skill <name>` | — | fold another installed skill's guidance into the same pass (repeatable) |
| `--prompt <text>` | — | extra instructions for this run |
| `--repo-paths <paths>` | this repo, else its child repos | repos to review — comma-separated, repeatable, absolute/relative/`~`; a non-repo directory expands to its direct child repos |
| `--repo-concurrency <n>` | 4 | how many repos are scanned at once (reviews still run one repo at a time) |
| `--keep-servers <n\|all>` | all in one repo; 4 across repos | how many session servers each cycle leaves alive afterwards |
| `--log [maxSize]` | off | record the run to a timestamped, size-capped file (10 MB default, or `--log 5MB`/`500KB`/`1GB`, 100 KB floor) alongside the terminal output; `auto list` prints a pointer to it |

**Reviewing two things at once?** Every review is tied to exactly one session, and branchdiff never guesses which. AI reviews are pinned automatically. For commands you type, add `--port <n>` or `--session <id>` when more than one session is live — branchdiff lists the candidates rather than picking for you:

```bash
branchdiff list                        # see every running session
branchdiff agent list --port 5391      # target one
export BRANCHDIFF_SESSION_ID=<id>      # or pin the whole shell
```

With a single session open, no flag is needed.

<details>
<summary><b>Full AI review guide — 8 workflows (security, test coverage, breaking changes, dependency audit...)</b></summary>

#### What do you want to do?

| I want to… | Go to |
|---|---|
| Have AI review the diff and post comments | [Review workflow](#workflow-1--ai-review) |
| Have AI fix the open comments | [Resolve workflow](#workflow-2--ai-resolve) |
| Create a guided code tour for onboarding | [Tour workflow](#workflow-3--ai-tour) |
| Get a PR summary / review summary | [Summary workflow](#workflow-4--ai-summary) |
| Run a focused security scan | [Security audit](#workflow-5--security-audit) |
| Find untested code paths | [Test coverage gaps](#workflow-6--test-coverage-gaps) |
| Check for breaking API / schema changes | [Breaking-change review](#workflow-7--breaking-change-review) |
| Review added/changed dependencies | [Dependency review](#workflow-8--dependency-review) |

##### Option A — Claude Code / opencode: install skills once

```bash
branchdiff skill add                 # creates .claude/skills/branchdiff-{review,resolve,context,qa,showcase,yard,team}/SKILL.md
branchdiff skill add --target user   # ~/.claude/skills — available in every repo
branchdiff skill add --dir <path>    # an exact directory, if you keep skills elsewhere
```

opencode reads `.claude/skills` as well, so the default install serves both tools. Re-running updates skills branchdiff generated and leaves anything you wrote yourself alone.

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

Then use slash commands — no prompt needed:
- `/branchdiff-review` — AI reads the diff, posts inline comments with severity tags
- `/branchdiff-review main feature` — review a specific branch comparison
- `/branchdiff-resolve` — AI reads open comments, fixes the code, resolves each thread
- `/branchdiff-context` — gather your AI memories and rules into one portable file for another device or AI tool

> Say `/branchdiff-review` not "review the diff" — without the slash command, your AI may pick a different review tool by mistake.

##### Option B — Any AI: copy-paste prompts

> The AI can run `branchdiff review guide` for review/resolve workflows, or `branchdiff agent guide` for the complete CLI reference covering all commands. Every guide (`agent`, `review`, `qa`, `yard`) answers `--toc` (list its section headings) and `--section <text>` (print only the matching sections), so an agent reads the contents first and pulls just what the task needs. The prompts below instruct the AI to start with `review guide`.

**To review:**
```
You are reviewing code using branchdiff agent commands (not any other tool).
Run `branchdiff review guide` first to load the full reference, then:
1. Run `branchdiff agent refresh` to pull latest PR comments, then `branchdiff agent diff` to read the full diff.
2. Post inline comments: branchdiff agent comment --file <path> --line <n> --body "[tag] message"
   Tags: [must-fix] bugs/security · [suggestion] improvements · [nit] style · [question] unclear
3. For multi-line: add --end-line <n>. Diff-wide: branchdiff agent general-comment --body "..."
4. Confirm: branchdiff agent list --status open
Start: branchdiff review guide
```

**To review a specific branch comparison** (no session needed):
```bash
branchdiff review context --refs "main feature" | your-ai-tool
```

**To resolve:**
```
You are resolving open review comments using branchdiff agent commands.
Run `branchdiff review guide` first to load the full reference, then:
1. Run `branchdiff agent list --status open --json` to get open threads.
2. For each thread (skip general comments and threads awaiting a user reply): locate the code by what the comment describes, not its line number, then fix it:
   branchdiff agent resolve <id> --summary "what you did"
   branchdiff agent dismiss <id> --reason "why not fixing"
   branchdiff agent reply <id> --body "answer"  (for questions)
Start: branchdiff review guide
```

##### Option C — One-shot pipe

```bash
branchdiff review context | your-ai-tool
branchdiff review context --refs "main feature" | your-ai-tool   # no session needed
branchdiff review run --exec "claude -p 'review for security'" --mode review
branchdiff review run --exec "llm -m gpt-4o" --mode resolve
```

##### Option D — Load full guide (humans and AI)

```bash
branchdiff review guide    # review/resolve workflows
branchdiff agent guide     # complete AI agent reference (all commands)
```

---

#### Agent command reference

```bash
branchdiff agent refresh [--allow-stale]                      # pull latest PR comments; refuses if local branch is behind PR head
branchdiff agent diff                                         # read the full diff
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

**Notes:**
- `--file` is relative to repo root (`src/app.ts`, not `/Users/.../src/app.ts`)
- `--line` is 1-indexed. `--end-line` defaults to `--line` if omitted
- Thread IDs accept 8-char prefix: `abc123de` instead of the full UUID

##### Severity tags

| Tag | Meaning |
|---|---|
| `[must-fix]` | Bug, security issue, data loss — must be fixed before merge |
| `[suggestion]` | Improvement, not required |
| `[nit]` | Style, naming, cosmetic |
| `[question]` | Unclear behavior, needs clarification |

---

#### Workflow 1 — AI Review

```
You are reviewing a code diff using branchdiff.

1. Run `branchdiff agent diff` to read the full diff.
2. For each genuine issue, post a comment:
   branchdiff agent comment --file <path> --line <n> --body "[<tag>] <message>"
   Use [must-fix] for bugs/security, [suggestion] for improvements,
   [nit] for style, [question] for unclear behavior.
3. Be concrete: quote the problematic code or reference the exact line.
   Avoid generic advice — say which error, at which line, and what should change.
4. For multi-line issues add --end-line <n>.
   For diff-wide comments use `branchdiff agent general-comment`.
5. After posting, run `branchdiff agent list --status open` to confirm comments are clear.

Start: branchdiff agent diff
```

#### Workflow 2 — AI Resolve

```
You are resolving open review comments using branchdiff.

1. Run `branchdiff agent list --status open --json` to get open threads.
2. For each thread:
   - [must-fix] or [suggestion]: apply the fix, then resolve:
     branchdiff agent resolve <id> --summary "<what you did>"
   - [question]: answer with a reply instead:
     branchdiff agent reply <id> --body "<answer>"
   - Disagree: dismiss with a reason (don't silently skip):
     branchdiff agent dismiss <id> --reason "<why>"
   - [nit]: skip unless it's a one-line change
3. After all threads, run `branchdiff agent list --json` and report:
   how many resolved, replied, dismissed.

Start: branchdiff agent list --status open --json
```

#### Workflow 3 — AI Tour

```
You are creating a guided code tour using branchdiff.

Topic: <e.g. "How authentication works">

1. Start the tour:
   branchdiff agent tour-start --topic "<topic>" --body "<one-paragraph overview>" --json
   Record the returned tour id.
2. Add 5–12 steps in logical order:
   branchdiff agent tour-step --tour <id> \
     --file <path> --line <n> [--end-line <n>] \
     --body "<explain WHY this code exists, edge cases, related steps>" \
     --annotation "<short label on the highlighted region>"
3. Finish: branchdiff agent tour-done --tour <id>
4. Tell the user to view it in the branchdiff UI (Tour panel).

Start: branchdiff agent tour-start
```

#### Workflow 4 — AI Summary

```
Summarize the current branchdiff review session.

1. Run `branchdiff agent list --json` to get all threads.
2. Output:
   - One-sentence status read (e.g. "looks solid", "a few must-fix items left") —
     informal only; never state approve/request-changes, that's `branchdiff review verdict`'s call
   - Top must-fix items (file:line + one-line reason each)
   - Any recurring themes ("three null-check comments" → suggest a lint rule)
   - Count: open / resolved / dismissed
3. Format as markdown, suitable for a PR description. Keep under 150 words.

Start: branchdiff agent list --json
```

#### Workflow 5 — Security Audit

```
You are doing a SECURITY-FOCUSED review using branchdiff.

1. Run `branchdiff agent diff` to see every changed line.
2. Look ONLY for security issues (skip style, perf, naming):
   - Injection: SQL, command, XSS, template, NoSQL, prompt
   - Auth/authz: missing checks, broken session logic, privilege escalation
   - Secrets: hardcoded keys/tokens, values leaked to logs
   - Crypto: MD5/SHA1 for passwords, weak RNG, hand-rolled crypto
   - Deserialization: eval/Function/pickle on untrusted input
   - Path traversal, SSRF, open redirect
   - Dependency risk: vulnerable ranges, typosquat names
3. For each finding:
   branchdiff agent comment --file <p> --line <n> \
     --body "[must-fix] <category>: <what, why it's exploitable, minimal fix>"
   Cite CWE where helpful (e.g. "CWE-89 SQL injection").
4. Zero findings is valid — say so:
   branchdiff agent general-comment \
     --body "[question] No security issues found. Checked: <what you reviewed>."

Start: branchdiff agent diff
```

#### Workflow 6 — Test Coverage Gaps

```
You are finding TEST COVERAGE gaps using branchdiff.

1. Run `branchdiff agent diff` to see additions.
2. For every new function, branch, or error path, check the test directory
   (e.g. **/*.test.ts, tests/**) for coverage.
3. For each uncovered path:
   branchdiff agent comment --file <p> --line <n> \
     --body "[suggestion] No test covers <path>. Suggested:
     describe('<fn>', () => { it('<case>', () => { ... }) })"
4. Priority: error branches > new public API > edge cases > happy path.
   Skip private helpers already exercised transitively.
5. Summarize: N new paths, M covered, K missing.
   branchdiff agent general-comment --body "<summary>"

Start: branchdiff agent diff
```

#### Workflow 7 — Breaking-Change Review

```
You are reviewing a BREAKING CHANGE using branchdiff.
Context: comparing <base-ref> → <new-ref>.

1. Run `branchdiff agent diff`.
2. Classify every change:
   BREAKING: removed exports, changed function signatures, renamed public types,
   removed CLI flags, changed HTTP endpoints, DB schema changes without migration.
   NON-BREAKING: additions, deprecations with shims, internal refactors.
3. For each BREAKING item:
   branchdiff agent comment --file <p> --line <n> \
     --body "[must-fix] BREAKING: <what changed> — callers must <action>.
     Migration: <concrete steps>."
4. Draft an UPGRADE.md snippet:
   branchdiff agent general-comment --body "<breaking changes + before/after + rollback notes>"
5. Flag any schema migration without a rollback path as [must-fix].

Start: branchdiff agent diff
```

#### Workflow 8 — Dependency Review

```
You are reviewing DEPENDENCY CHANGES using branchdiff.

1. Run `branchdiff agent diff` and focus on:
   package.json, pnpm-lock.yaml, yarn.lock, package-lock.json,
   and new import/require lines for added packages.
2. For every ADDED or MAJOR-BUMPED dependency check:
   - Maintained? (last publish < 1 year, reputable owner)
   - License compatible with the project?
   - Bundle size — is it imported in client code?
   - First-party alternative already in the repo?
   - Known CVEs (run npm audit if available)
3. For each finding:
   branchdiff agent comment --file package.json --line <n> \
     --body "[<severity>] <pkg>@<ver>: <risk>. Alternative: <x>."
   [must-fix] = abandoned / GPL in MIT project / critical CVE
   [suggestion] = large bundle / first-party alternative exists
   [question] = unclear why this was added
4. Summarize: added N, removed M, bundle-size delta, license concerns.
   branchdiff agent general-comment --body "<summary>"

Start: branchdiff agent diff
```

---

#### Tips

- **Keep branchdiff running while the AI works.** The `branchdiff` CLI commands (not raw HTTP) talk to the local server for you by using `branchdiff agent ...` / `branchdiff review ...`
- **Pass `--json`** when the agent needs structured output.
- **Short thread IDs work.** First 8 chars of a UUID is enough: `branchdiff agent resolve abc123de`.
- **Your code is never sent to branchdiff.** Your own AI tool reads what you ask it to; your branchdiff account only gets counts of AI runs. No API key is needed.
- **Multiple sessions open?** Run `branchdiff agent diff | head -3` to confirm which branches the AI is reviewing.

</details>

---

## Ticket board

Queue several tickets and let your AI tool work through them, each in its own git checkout, while you approve, answer and correct from a board in the browser or from any AI chat.

```bash
branchdiff yard                                   # start the board and open it
branchdiff yard add --title "Export report to CSV"
branchdiff yard status                            # what needs you
```

A **board** is the folder you run `branchdiff yard` in, a **project** groups tickets on it under their own prefix, a **repository** is a git repo its tickets change, and an **open ticket** is one not yet finished or skipped. Your plan sets how many boards, projects, repositories and open tickets you can have (`branchdiff account` shows them; reaching a limit never removes or stops anything). See [Yard](https://encryptioner.github.io/branchdiff-releases/guideline.html#yard-a-ticket-board-your-ai-tool-works-through) in the guideline, and [plans and pricing](https://encryptioner.github.io/branchdiff-releases/pricing.html).

---

## Platform integrations

Sync review comments between branchdiff and GitHub PRs. Works for both AI-generated and manually posted comments.

<details>
<summary><b>GitHub — Prerequisites, Push local comments, Pull GitHub comments, Requirements for sync</b></summary>

#### Prerequisites
1. Install the [GitHub CLI](https://cli.github.com): `gh --version`
2. Authenticate: `gh auth login`
3. Your repo's git remote must point to `github.com`
4. A PR must be open for your current branch (or use a PR URL: `branchdiff https://github.com/owner/repo/pull/123`)

#### Push local comments to GitHub

When branchdiff detects an open PR, a GitHub button appears in the toolbar showing the PR number — for example, if your PR is #42, the button shows `#42`. Click it to open the sync dialog.

1. Write comments in branchdiff (manually or via AI review)
2. Click the PR number button in the toolbar (e.g. `#42`)
3. Click **Push to PR** — each thread is posted as an inline review comment, with its replies, on the GitHub PR
4. You'll see a toast showing how many were pushed, skipped (duplicates), or failed

> Replies are pushed with their thread. A reply that is already on the pull request, or came from it, is not posted again.

#### Pull GitHub comments into branchdiff

1. Click the `#42` button in the toolbar
2. Click **Pull from PR** — all review comments from the GitHub PR are imported as local threads
3. Duplicate comments (same file, line, and body) are automatically skipped

#### Requirements for sync
- Your local HEAD must match the PR's head commit (push/pull git changes first)
- No uncommitted changes in your working tree (commit or stash first)

</details>

<details>
<summary><b>Bitbucket — Prerequisites, Push, Pull comments,</b></summary>

## Prerequisites

1. Go to [id.atlassian.com/manage-profile/security/api-tokens](https://id.atlassian.com/manage-profile/security/api-tokens) → **Create API token with scopes**
2. Pick the Bitbucket app, and grant it **Read** + **Write** access to repositories and pull requests
3. Set `BITBUCKET_USERNAME` to your **email address** (not Bitbucket username) — Atlassian tokens use email for auth

---

Set credentials after creating the token:

```bash
# Environment variables (restart branchdiff after setting)
export BITBUCKET_USERNAME="your-email@example.com"
export BITBUCKET_API_TOKEN="your-token"
```

Or put them into the file `~/.branchdiff/credentials.json`. It also holds the token for GitLab, so when the file is there already, add your part and leave the other as it is:

```json
{
  "bitbucket": { "username": "your-email@example.com", "apiToken": "your-token" },
  "gitlab": { "token": "your-token", "host": "gitlab.example.com" }
}
```

`host` is only for a self-managed GitLab. On macOS and Linux, run `chmod 600 ~/.branchdiff/credentials.json` afterwards.

5. Your repo's git remote must point to `bitbucket.org`
6. A PR must be open for your current branch

NOTE: Push and pull work identically to GitHub — click the PR number button in the toolbar (e.g. `#42`).

</details>

<details>
<summary><b>GitLab — Token, Self-managed host, Push and pull comments</b></summary>

branchdiff says "pull request" everywhere; GitLab's own word, merge request, appears only in GitLab addresses.

#### Prerequisites
1. Create a personal access token in your GitLab profile with the `api` scope. A fine-grained token is not tested yet. GitLab may refuse it the events a platform activity report reads; approval dates are then estimated and comments given are missing
2. Set `GITLAB_TOKEN` (or add the `"gitlab"` part to `~/.branchdiff/credentials.json`; the Bitbucket section above shows the file)
3. gitlab.com works with no more setting, and a self-managed GitLab from version 15.7 on. For your own one, set `GITLAB_HOST="gitlab.example.com"` (or `"host"` next to the token). Your token is sent only to that host
4. A remote of your repo must point to GitLab, and a pull request must be open for your branch. In a fork's clone with an `upstream` remote, open the request by its address

```bash
export GITLAB_TOKEN="your-token"
export GITLAB_HOST="gitlab.example.com"   # self-managed only; restart branchdiff after setting
```

#### Open, push and pull

Open a pull request by its GitLab address (`branchdiff https://gitlab.com/group/project/-/merge_requests/123`), or use the toolbar's PR number button. Push, pull, **Sync All** and the sync badges work as on GitHub and Bitbucket.

Full setup, the host rules, and what differs on GitLab (merge methods, plan limits, draft notes) are in the user guide, section GitLab.

</details>

---

## Usage Guide

| I want to… | Command |
|---|---|
| See uncommitted changes | `branchdiff` |
| Compare with main (or any base) | `branchdiff main` |
| Compare two branches | `branchdiff main feat` |
| View a GitHub PR | `branchdiff https://github.com/owner/repo/pull/123` |
| Browse repo files | `branchdiff tree` |
| View last N commits | `branchdiff HEAD~3` |
| Compare branch vs parent | `branchdiff -p` |
| Compare branch vs 3rd commit back | `branchdiff -p 3` |
| Only unstaged changes | `branchdiff -p 0` |
| Re-open a running instance | `branchdiff open` |
| See what runs on this computer | `branchdiff running` |
| Pause all of it, then go on | `branchdiff pause all` / `resume all` |
| Stop all of it, AI work too (asks first) | `branchdiff stop all` |
| Stop all instances (open pages only) | `branchdiff killall` |
| Self-update | `branchdiff update` |
| Check version | `branchdiff version` |
| Show repo info & state | `branchdiff info` |
| See where things stand (sessions, ticket board) | `branchdiff status [--json]` |
| List every command by task | `branchdiff commands [group or command] [--json] [--full]` |
| Stop your AI tool (Claude Code, Gemini CLI, opencode, Codex) asking before every branchdiff command | `branchdiff allow` |
| View user guide (no repo needed) | `branchdiff guide` |
| View release changelog (no repo needed) | `branchdiff changelog` |

<details>
<summary><b>Full usage guide — diff modes, review sessions, options, troubleshooting</b></summary>

#### Viewing diffs

##### My uncommitted changes

```bash
branchdiff              # unstaged + staged
branchdiff staged       # only staged
branchdiff unstaged     # only unstaged
```

##### Recent commits

```bash
branchdiff HEAD~1       # last commit
branchdiff HEAD~5       # last 5 commits
```

##### Comparing branches or refs

```bash
branchdiff main                 # main vs. current branch
branchdiff main feat            # two branches
branchdiff main..feat           # range syntax (same result)
branchdiff v1.0.0 v2.0.0        # tags
branchdiff 1df74cc 3b9a54d      # commit SHAs
branchdiff origin/main feat     # remote + local
```

Anything `git rev-parse --verify` accepts works.

##### Viewing a GitHub PR

```bash
branchdiff https://github.com/owner/repo/pull/123
```

Requires `gh` CLI installed and authenticated (`gh auth login`).

---

#### Review sessions

branchdiff tracks inline comments in a local SQLite database. How sessions work depends on what you're comparing:

##### Branch comparisons — persistent

When comparing two named branches, tags, or remote branches, your review comments **persist across new commits**. Reopening the same comparison always shows previous comments — just like a GitHub PR thread.

```bash
branchdiff main..feature     # comments survive new commits to either branch
```

To start a fresh review (archive current comments and begin empty):

```bash
branchdiff main..feature --new          # archive + restart
# or: click "New review" in the browser toolbar
```

Archived comments are preserved and accessible:

```bash
branchdiff review threads --session <id>   # view archived session
```

##### Snapshot reviews — ephemeral

Working tree, staged changes, or a specific commit get their own session per HEAD state. Making a new commit creates a new session — old comments are not shown.

##### Summary

| Comparison type | Comments survive new commits? | Start fresh |
|---|---|---|
| `branchdiff main..feature` | Yes | `--new` or "New review" button |
| `branchdiff HEAD~1` | No — new commit = new session | — |
| `branchdiff` (working tree) | No — new commit = new session | — |

---

#### Diff modes

##### Git mode (default)

Standard `git diff branch1...branch2`: what changed on the second branch since the two went apart.

```bash
branchdiff main feat            # git mode is the default
branchdiff main feat --mode git
```

##### File mode

Compares actual file content (blob hashes) at each branch tip, ignoring commit history. Use when branches may have converged via rebase/cherry-pick.

```bash
branchdiff main feat --mode file
```

Example: both branches added the same line via different commits.
- File mode → no change (content is identical)
- Git mode → modified (commit paths differ)

##### Delta mode (Δ) — browser only

Toolbar button. Shows what the two modes disagree on:
- **Git-only (amber)** — appears in git diff but not file diff
- **File-only (blue)** — appears in file diff but not git diff
- **Shared** — both modes agree

---

#### Options

| Flag | Description |
|---|---|
| `--mode <file\|git>` | Diff mode (default: `git`) |
| `--port <n>` | Port (default: auto-assigns from 5391) |
| `--no-open` | Don't auto-open browser |
| `--dark` | Dark theme |
| `--unified` | Unified view (default is split) |
| `--quiet` | Minimal terminal output |
| `--new` | Archive current session and start fresh |
| `-p, --previous [n]` | Compare branch against Nth previous commit (default: 1). Use `-p 0` for unstaged-only view |

**Settings** — `.branchdiff/settings.json` is what everybody shares, `.branchdiff/settings.local.json` is yours in this repository, `~/.branchdiff/settings.json` is yours everywhere; `branchdiff settings` shows, changes and shares them.

**Config file** — stop retyping long flag sets. `~/.branchdiff/settings.json` (global) and/or `.branchdiff/settings.json` (a repo root or launch directory) fill in any flag you didn't pass; a flag you actually type always wins, and a repo's own file wins over the launch directory's, which wins over global. A top-level `defaults` key mirrors the root command's flags, `auto` mirrors every `auto` flag — `auto.exec`/`auto.tool` are the one exception, resolved only from global config or a CLI flag, never a `.branchdiff/settings.json` (which can arrive via `git clone`). Run `branchdiff config` to see the fully-merged effective config and where each value came from, or `branchdiff config sample` (`--global` for the global file) to write a starter file with just a few common keys — full details in the [user guide](https://encryptioner.github.io/branchdiff-releases/guideline.html).

---

#### Instance management

Multiple repos open at once — each gets its own port starting at 5391.

```bash
branchdiff list         # show all running instances
branchdiff open         # reopen browser for this repo (prompts to choose if multiple running sessions)
branchdiff killall      # stop all instances (open pages only; AI work goes on)
branchdiff running      # everything that runs: teams, boards, long jobs, pages
branchdiff pause all    # start nothing new; what runs now finishes (go on: resume all)
branchdiff stop all     # end all of it now, open pages too; asks first
branchdiff prune        # delete the reviews and QA data of all repos (--all: everything)
branchdiff clear        # reset current repo's review data
branchdiff doctor       # diagnose install / environment issues
branchdiff doctor --notify   # also fire a test desktop notification
branchdiff update       # self-update (auto-detects package manager)
branchdiff version      # print current version
branchdiff version --check  # check for updates
branchdiff info         # show repo fingerprint and state table size
branchdiff status       # running sessions and what the ticket board needs from you
branchdiff commands     # every command, grouped by task; add --json for tools
branchdiff suggest      # suggest a skill, a role or an idea: opens a prefilled form on GitHub
branchdiff config       # print the effective config (defaults/auto) and each value's source
branchdiff state reset  # clear UI state without affecting sessions
branchdiff guide        # open user guide in browser (no repo required)
branchdiff changelog    # open release notes in browser (no repo required)
```

#### PR, sync & session commands

Manage pull requests, sync comments, and control sessions from the terminal. All commands target a running branchdiff instance (supports `--port`/`--pid` for multi-instance environments).

```bash
branchdiff pr info                              # show PR status
branchdiff pr create --title "Fix"               # for the two branches you compare (--source, --dest name others)
branchdiff pr merge --strategy squash           # merge, squash, or rebase
branchdiff pr approve --comment "LGTM"          # approve the PR
branchdiff pr request-changes --comment "Fix X"
branchdiff pr close / reopen / draft / ready
branchdiff pr edit --title "New title"          # edit PR title or body
branchdiff pr comment --body "Nice work"        # add a general comment
branchdiff sync push                            # push local threads → remote PR
branchdiff sync pull                            # pull remote comments → local session
branchdiff session current                      # show active session
branchdiff session archive                      # archive current session
branchdiff session history                      # list archived sessions
branchdiff session delete --id <id>             # delete an archived session
```

Rerunning `branchdiff` in a repo that already has a running instance **reuses** it (just reopens the browser). Use `--new` to force a restart.

---

#### Data & privacy

Your code, diffs and comments stay local. No outbound calls except:
- `localhost` (UI ↔ CLI server)
- Your code host, when the change has a pull request: GitHub through your local `gh` CLI, Bitbucket and GitLab with your token. The page pulls the comments once when it opens; pushing happens only when you ask
- The npm registry, to see whether a newer version exists
- What you ask for: posting a text from the Outbox to an account you connected, downloading a voice, installing a toolkit or an update
- branchdiff's account service, only for the AI features (`auto`, `review run`, `--review`, skill-driven reviews): a free branchdiff account counts AI runs. What is sent is small counts, durations and token/cost totals plus your account id; never code, diffs, prompts, file paths or repo names. The first 15 AI runs need no account (only a one-way machine hash and a count are sent). See exactly what was sent with `branchdiff account usage --raw`; `branchdiff account history` lists your plan's start, renewals and end. Sign in with `branchdiff login`; the privacy policy is in the `branchdiff-releases` repository.
- **Pricing:** start free; paid plans (more runs, the ticket board with several workers, longer showcase videos), team seats and a one-time lifetime option are on the [pricing page](https://encryptioner.github.io/branchdiff-releases/pricing.html) (or run `branchdiff account plans`). Plans also set how big a ticket board can get: boards, projects, repositories and open tickets.

Stored in `~/.branchdiff/`:
- `registry.json` — running instance metadata
- `repos/<project>-<code>/` — the reviews and comments of one repository (SQLite)
- `account/` — your sign-in, plan and usage
- `state/` — logs, schedules and lists of what runs
- `teams/` — your AI teams
- `safety-copies/` — what `branchdiff migrate` copied before it moved files; delete it when all is well

Delete the reviews and QA data of every repository: `branchdiff prune`. Your AI teams, your own kinds of board, settings, tokens and sign-in stay.
Wipe everything, those too: `branchdiff prune --all`. The question names what goes first.

---

#### Troubleshooting

**"Not a git repository"** — run from inside a git working tree.

**Port already in use** — use `branchdiff --port 7000`.

**UI won't load / stale state** — run `branchdiff --new`.

**Native module errors (`better-sqlite3`)** — happens after switching Node versions:
```bash
npm rebuild -g better-sqlite3
```

**"GitHub CLI (gh) is not installed"** — install from <https://cli.github.com> then `gh auth login`.

**Something else** — run `branchdiff doctor`.

---

#### Uninstall

```bash
npm uninstall -g @encryptioner/branchdiff
branchdiff prune --all    # or: rm -rf ~/.branchdiff
```

</details>

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `j` / `k` | Next / previous file |
| `n` / `p` | Next / previous hunk |
| `Shift+X` | Collapse / expand all |
| `?` | Show all shortcuts |

---

## Why branchdiff?

Standard `git diff` compares commit ancestry — it can show a "change" when both branches actually contain identical content (just via different commits). branchdiff's **file mode** compares actual file content at each branch tip.

<details>
<summary><b>Example — how file-mode differs from git diff</b></summary>

```
main:  A → B → C → D   (file.js = "hello world")
feat:  A → X → Y       (file.js = "hello world")

git diff main...feat →  shows diff  (different commit paths)
branchdiff main feat →  no diff     (same content)
```

Switch between modes in the browser toolbar, or use `--mode file` / `--mode git`.

</details>

---

## Features

<details>
<summary><b>Full feature list</b></summary>

- Syntax highlighting (150+ languages), split and unified views
- **Interactive terminal picker** (`branchdiff view`) — a full-screen TUI that surfaces every running session, starts or changes comparisons, and jumps to Stats/Branches/History/Search/Config, all from one menu — no flags to remember
- **VS Code extension** — full UI embedded in an editor tab plus an activity-bar glance panel; live on Open VSX (Cursor, Windsurf, Antigravity, VSCodium, Theia, Gitpod), VS Code Marketplace coming soon, manual `.vsix` works everywhere now
- **Binary file handling** — type badges (Image, PDF, Font, Archive, ...); recognized images render inline, old vs new side by side at the compared refs
- Inline comments with severity tags (`[must-fix]`, `[suggestion]`, `[nit]`, `[question]`)
- **Markdown preview** in comment editor — toggle between Write and Preview before posting
- **Persistent review sessions** — comments survive new commits when comparing named branches
- Full view mode — VS Code-style side-by-side full file view with inline comments and scroll markers
- Delta mode (Δ) — highlights what each diff mode reports differently
- **Sidebar filtering** — filter files by 9 states: Commented, Uncommented, Viewed, Unviewed, Stale, Collapsed, Expanded, Staged, Unstaged
- **File status indicators** — inline badges on file rows: S (staged), U (unstaged), amber dot (stale), checkmark (viewed)
- **Stale viewed detection** — viewed files auto-flagged when content changes (FNV-1a hash)
- **UI state persistence** — collapse state, viewed markers, and preferences persist across ports and machines
- **Working tree toggle** — switch between staged and unstaged changes from the toolbar
- GitHub, Bitbucket & GitLab PR integration — push/pull review comments, create PRs from the UI
- **CLI commands for PR, sync & session** — manage PRs, sync comments, and control sessions from the terminal (`branchdiff pr`, `branchdiff sync`, `branchdiff session`)
- **Automatic PR review** (`branchdiff auto`) — watches open PRs, reviews the ones with new commits, asks first, notifies on your desktop, publishes only with `--push`; `--skill` drives an actual review skill instead of the JSON pipe, no install needed
- **Multi-repo review** — `auto --repo-paths ~/work` (or just running it from a parent directory) scans every repo at once, lists their PRs together, and reports what each pass reviewed and where the sessions are
- **QA mode** (`branchdiff qa`) — AI plans and runs a change's manual test cases with video evidence, you confirm or dismiss findings on the `/qa` page (or record your own pass in a browser or shell at zero token cost), and confirmed findings export into review where the existing fix loop resolves them; web apps plus CLI and API cases today, mobile/desktop/Electron upcoming
- **Ticket board** (`branchdiff yard`) — queue tickets; your AI tool works through each one stage by stage in its own git checkout while you approve and correct from the browser or any AI chat; workers cannot push
- **AI teams** (`branchdiff team`) — a lead plans one instruction and members do the work on boards of their own; you approve the plan and what goes out. Ten ready-made teams, or one of your own
- **Outbox** — posts, replies and mails your team wrote wait for your yes, then go out with one press, at a time you set, or by copy and paste
- **branchdiff in your AI tool** (`branchdiff connector add`) — ask "What needs me on branchdiff?" in Claude Code, the Claude desktop app, Codex, opencode, Antigravity or Gemini CLI
- **Work record** (`branchdiff record`) — what your AI tools did on your boards, kept on your computer and yours to export
- **Worktree reviews** (`--worktree`) — review a PR in `.branchdiff/worktrees/` without switching your branch; each AI review is pinned to its own session; `branchdiff list` and the UI show the worktree path when one is active
- **Commit history browser** — `branchdiff history` (log up to any ref or range), `branchdiff show <ref>` (repo at a commit), per-file history that follows renames
- **Local-only resolve** — resolving a thread never touches the PR unless you pass `--sync`
- **Session isolation** — `--session`/`--port` on every review command; with several sessions live branchdiff lists them instead of guessing, so concurrent reviews never cross wires
- **Skills where you want them** — `branchdiff skill add --target` installs into this repo, your home directory, or opencode's own directories; re-running updates them in place
- **Remote branches without the ceremony** — comparing a branch that only exists on the remote fetches and tracks it for you
- Multiple repos open simultaneously on different ports
- Local by design — your code, diffs and prompts are never sent to branchdiff; your own AI tool reads what you ask it to; after the first 15 AI runs, AI features need a free branchdiff account, which gets counts and never code

</details>

---

## Guideline

View the complete user guide and command reference:

- **Online:** [encryptioner.github.io/branchdiff-releases/guideline.html](https://encryptioner.github.io/branchdiff-releases/guideline.html)
- **After installation:** Run `branchdiff guide` (opens at `http://localhost:<port>/guideline`)
- **Workflows included:** AI review, resolve, tour creation, security audit, test coverage, breaking changes, dependency review, PR summary

## Changelog

View the release history and what's changed:

- **Online:** [encryptioner.github.io/branchdiff-releases/changelog.html](https://encryptioner.github.io/branchdiff-releases/changelog.html)
- **After installation:** Run `branchdiff changelog` (opens at `http://localhost:<port>/changelog`)

## VS Code extension

**branchdiff for VS Code** embeds the full UI in an editor tab, plus an activity-bar glance panel mirroring `branchdiff view`'s repo/all-repos split.

- **Open VSX** — search "branchdiff" in the Extensions pane of Cursor, Windsurf, Antigravity, VSCodium, Theia, or Gitpod, or install directly: [open-vsx.org/extension/Encryptioner/branchdiff](https://open-vsx.org/extension/Encryptioner/branchdiff). Live today.
- **VS Code Marketplace** — coming soon.
- **Manual `.vsix`** (any editor above, including mainline VS Code today) — download from [GitHub Releases](https://github.com/encryptioner/branchdiff-releases/releases), then Extensions pane → `⋯` → **Install from VSIX…**, or `code --install-extension branchdiff-<version>.vsix`.

Full details in the [guide](https://encryptioner.github.io/branchdiff-releases/guideline.html#vs-code-extension).

## License

Proprietary, closed source — see [LICENSE.md](https://github.com/Encryptioner/branchdiff-releases/blob/master/LICENSE.md) (browse via npm code tab) for full text.

## Contributing

Feedback and bug reports are welcome on the [GitHub repo](https://github.com/Encryptioner/branchdiff-releases).
More projects by the author: [github.com/Encryptioner](https://github.com/Encryptioner).
His portfolio: [encryptioner.github.io](https://encryptioner.github.io).

If you find branchdiff useful, consider giving it a [star on GitHub](https://github.com/Encryptioner/branchdiff-releases)!

## Support

If branchdiff saves you time, consider supporting its development:

[![SupportKori](https://img.shields.io/badge/SupportKori-☕-FFDD00?style=flat-square)](https://www.supportkori.com/mirmursalinankur)

## Acknowledgments

Inspired by [Diffity](https://github.com/kamranahmedse/diffity) and [agtx](https://github.com/fynnfluegge/agtx)
