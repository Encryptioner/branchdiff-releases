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

### Your own QA skill

Know-how you carry between projects — domain rules, roles, test-data habits, "always check both languages" — can go into every QA agent. Write it as an installed skill named `<name>-qa` (`~/.claude/skills/<name>-qa/SKILL.md`, or any folder skills are read from) and name it:

```bash
branchdiff qa run ABC-123 --tool claude --additional-skill acme
```

`qa plan`, `qa run`, `qa test` and `qa resolve` take the flag (repeatable or comma-separated); `"qa": { "additionalSkill": "acme" }` in config sets it for good, and a flag replaces the config. Each command prints the size of what it merged, warns past about 8,000 tokens (every agent pays for them), and lists it as `additionalSkills` in `--json`. [`code context --kinds qa`](#carry-your-ai-context-to-another-device) can write a first `<name>-qa` for you.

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

**Learnings.** After each run, branchdiff rewrites `learnings.md` in the QA root from the QA log — patterns you dismissed at least twice (likely false positives), the commits that fixed findings you confirmed, flaky cases — and every agent reads it next time. Only your decisions and verified facts count; an agent's own confirmations never do, so one bad call can't teach later runs to skip a real bug. Add your own notes between `` and `` — that part is kept as you wrote it.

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

    
  - **Lighter — Piper:** `branchdiff voice setup piper` installs it with one English voice (`en_US-lessac-medium`) and plays a sample; the manual steps are below. Faster and smaller than Kokoro, and it has many languages.
  - **Piper by hand, any OS — [Piper](https://github.com/OHF-Voice/piper1-gpl):** `python3 -m venv ~/.branchdiff/voice/venv` then `~/.branchdiff/voice/venv/bin/pip install piper-tts` (on Windows: `venv\Scripts\pip`), download a voice — an `.onnx` and its `.onnx.json` — from `huggingface.co/rhasspy/piper-voices` (e.g. `en_US-lessac-medium`; Bangla is `bn/bn_BD/google/medium`, and the repo lists many more languages) into `~/.branchdiff/voice/`. That is all: `--voice` finds it, and `branchdiff doctor` shows a row such as `--voice speaks en-US with piper (en_US-lessac-medium)`. To pick one model yourself, set `["~/.branchdiff/voice/venv/bin/piper", "-m", "~/.branchdiff/voice/en_US-lessac-medium.onnx", "-f", "{out}"]` (Windows: `venv\\Scripts\\piper.exe`) as the voice command. `branchdiff prune` deletes `~/.branchdiff/voice` too, so you would install the voice again.

    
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

**Sign-in timetable**

| What | How long | Where you see it |
|------|----------|------------------|
| Sign-in link and QR | 15 minutes, works once | `remote link` prints the time it stops working; the Remote dialog counts down and offers a new QR when it runs out |
| A device that signed in | 30 days, until `remote new-link` or `remote off` | — |
| After 30 failed sign-ins within 10 minutes | Sign-in locked for 10 minutes | `remote status` and the Remote dialog say so |

A link that ran out is harmless: run `remote link` again (or **Show sign-in QR**); devices already signed in stay signed in. `branchdiff remote status` shows until when a waiting link works, and `remote status --json` gives AI tools `linkExpiresAt` and `signIn` (these durations in minutes and days), never the link itself. The dialog is in the board's globe button or its 3-dot menu → **Remote access**. **The sign-in link is shown only in your own terminal or on the board's globe button or 3-dot menu → Remote access on the computer; never run `remote link` from an AI chat or paste the link into one.** See [Moving between pages](#moving-between-pages) to jump between boards, reviews and QA rounds. Every page a ticket links to then works from the phone (links point at the tailnet address, the same ports as on the computer): the yard board, diffs with comments, replies and PR comments, QA and its videos, Stats, the guide and the changelog.

From the phone you can also start the work: a diff's 3-dot menu has **Run review** and **Run resolve**, the QA page has **Run QA round**, and a ticket's **Reviews, QA and videos** section (shown once the ticket has run a stage or has a review, round or video) has a run button per repository. Each asks once ("This starts a branchdiff review pass with your tool. It counts like running the command yourself."), shows the output as it arrives, and ends with what the exit code means; **Stop** ends it, closing the panel does not. Account sign-in and plan limits apply exactly as if you had typed the command.
