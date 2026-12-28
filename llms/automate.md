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

#### Re-reviewing a PR whose review failed

A review is recorded against the PR's current commit as soon as it completes — and a run that _completed but posted nothing_ (say the AI was blocked on permissions and exited cleanly) still counts, so the next cycle reports `skip — no new commits since last review`. To make those PRs eligible again, add **`--no-skip`**: it ignores the "already reviewed" check for every matching PR, and a successful re-review re-stamps the commit so normal skipping resumes.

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
