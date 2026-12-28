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

### Stacked PRs — ancestor context (`--stack`)

When a PR's base branch is itself another open PR's head branch — a stacked review — reviewing it alone hides the reasoning and diff of the PR it builds on. `--stack` on `review context`, `review run`, and `auto` detects that immediate ancestor and injects its description and file-level diff summary as a clearly labeled, read-only `## Ancestor Stack Context` section ahead of the diff under review, on GitHub, Bitbucket and GitLab.

It's opt-in and additive: without `--stack`, output is unchanged. With it, ancestor detection reuses the same PR-list data branchdiff already fetches for other PR-linked features — no new API surface. If no ancestor is found, or the session isn't PR-linked, `--stack` prints an informational line to stderr and the review proceeds normally. On `review run`, `--stack` only applies to the diff/context modes (`--mode review`/`full`, the default) — `--mode resolve` builds its context from open threads, not the diff, so `--stack` has no effect there and prints a note to stderr rather than injecting anything. `auto --stack` carries the same review-pass-only scope — it never applies to `auto`'s separate `--resolve` pass.

```bash
branchdiff review context --stack
branchdiff review run --exec "claude -p" --stack
branchdiff auto --tool claude --stack
branchdiff auto --tool claude --skill --stack
```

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
