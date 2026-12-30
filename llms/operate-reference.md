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

The dashboard shows:

- **Videos** — one card for `branchdiff showcase` renders: tiles, a videos-by-date chart and a per-video table. Click a title to play that video (while its file is still on disk). Always present; with no renders it says how to make one. AI tokens spent on storyboards are shown here only, not added to the Token usage panel.
- **Your boards and AI teams** — only when you have a board: tiles (started, finished, open, waiting for you, AI runs, cost, stage time) and a table with one row per board and per team.
- **Boards of other tools** — only when a board is found: tiles (tickets, done, in flight, held, waiting, stage time, tokens, cost), a stages-by-date chart, a chip per project, and a ticket table. Read-only, with no copy buttons.
- **KPI tiles** — reviews, comments, threads, replies, lines reviewed, files reviewed. Hover any tile for exactly what it counts — the Reviews tile breaks down branch-pair vs snapshot (a local ref/branch comparison with no PR attached counts too), and the rest note whether the My activity / Whole PR toggle affects them.
- **Highlights** — resolution rate, approval rate, average comments/lines per review, tokens used, busiest day, longest daily streak. Each only appears when the underlying counts make it meaningful (no "0%" noise on a near-empty history). Dollar figures never print as static text anywhere in the dashboard — the Tokens used pill's hover shows estimated cost, same as the token chart and per-tool/per-repo breakdowns below. Token figures print compact everywhere in the dashboard (`2.06M`, not `2,056,792`) — pills, chart axes, per-tool and per-repo text — and every one of them carries the exact locale-formatted number on hover, so precision is one hover away.
- **Charts** — verdict breakdown (approved / changes requested / commented) taken from branchdiff's own review verdict (`auto` / `review run`), so it populates for Bitbucket and GitLab PRs as well as GitHub; plus thread status (open / resolved / dismissed), a resolved-by-whom split (you / resolve skill / platform), a reviews-and-comments time series (auto-downsampled to weekly/monthly over long windows), and a per-repo bar chart.
- **By platform** — GitHub, Bitbucket and GitLab split, when your sessions span more than one.
- **Token usage** — total tokens and estimated cost, a token time series, and a per-tool breakdown, for every pass run with a usage-reporting tool (`claude`, `codex`, `antigravity`, `opencode` — see [Choosing the AI](#choosing-the-ai)). Hovering the time series shows both tokens and cost for that day, not tokens alone. Chart axes label in the same compact form as the rest of the dashboard. On the all-repos view, a Total/By repo toggle switches the same chart to a per-repo bar breakdown — both draw from the one stats fetch, no extra request. A pass run with any other `--tool`/`--exec`, or one whose usage line the tool didn't emit, counts as **untracked**, so the totals never claim more certainty than they have. The panel, its highlight pills, and the `--share`/copy-summary line all stay hidden until at least one pass has real usage data — an all-untracked history shows nothing. `branchdiff stats --json` and the CLI text output always carry the full numbers (including the untracked count), regardless of what the dashboard abbreviates.
  
- **Recent PRs** — a table per pull request: review pass count (every re-review of the same PR counts, not just its first), verdict, severity-tagged comment counts (must-fix / suggestion / nit / question), and resolved-thread fraction. Each PR number links to the PR on its forge (GitHub, Bitbucket or GitLab) in a new tab. Comment bodies and PR descriptions are never included — counts only. A **↗** next to the pass count jumps straight to that PR's row in **Sessions** below, when it has a matching one.
- **Sessions** — session-by-session breakdown: one row per review session with a real comparison (PR-linked, a plain branch-pair, or a local snapshot), sorted by created date. The tree view's file-browser session (nothing to compare) never appears here, and neither does a snapshot session with zero activity — a working-tree/`HEAD~N`/SHA comparison nobody ever ran a pass or reviewed files on. A branch-pair session always appears even with zero activity, since it's a persistent, reusable comparison rather than one-off SHA churn — branches, files/lines reviewed, and created/last-reviewed dates, since what was actually reviewed is the primary data here. Click a row (or Tab to it and press Enter) to expand its full detail: repo, reviewed commit, active/archived status (with the archive date once archived), the PR link, tool, pass count, and tokens (hover for the exact count and, where the tool reported one, its cost). Click **Files** / **Lines** / **Created** / **Last reviewed** (or Tab to one and press Enter) to sort by that column. A pass that ran on an untracked tool (or whose usage line didn't parse) shows **untracked** in the expanded Tokens line — same distinction the aggregate Token usage panel above makes. Browser-only — `branchdiff stats --json` carries the same per-session rows (`sessionsUsage`) for scripting, but `--share`/text output stay at the repo/PR level to avoid duplicating the Recent PRs table.
- **QA** — shown only once the scope has [QA](#qa-mode) rounds (from every root the repo has used, same window and `--repo` scope as the rest): rounds, cases by platform (only cases that actually ran or were recorded: blocked and skipped ones are not counted), findings by status and label, resolved rate (resolved ÷ open + resolved), who decided each finding (a person or an agent), and AI usage, plus a per-round table (cases, findings, tokens, tool, last change) that pages in 25 at a time like Sessions. The header's copy button copies the QA summary as markdown; each row copies its round folder path or a plain-text summary. QA agent usage also joins the **Token usage** panel: a separate QA line in the time series and `(QA)` entries in the per-tool list, never counted into the review totals. A QA root folder that was moved or deleted simply counts as zero.

  
- **Per-repo breakdown** — a table of reviews, comments, threads, and last-reviewed date for every repo (hidden when scoped to one repo), plus a compact summary per repo: passes (times reviewed), distinct PRs, approved, changes-requested, and suggestions (`Passes`/`PRs`/`A`/`CR`/`S`; the summary tooltip expands every code). A Tokens column joins the table once any repo has real usage data — same gate as the global Token usage panel — so token/cost spend is visible per repo, not just as one combined total; it prints compact with the exact figure on hover like every dashboard token spot, while the CLI text and `--share` "Top repos" line carry the full number. Each row carries a small **sessions** link that opens the Instances section; once that section has loaded, a repo with a running session has its name linked to it, so a repo you are about to review is one click from the page already showing its change. **Open** beside any other repository starts its page and shows its uncommitted changes.
- **AI team, Board and QA** — while an AI team, a [yard board](#yard-a-ticket-board-your-ai-tool-works-through) or a QA page is running, **AI team →**, **Board →** and **QA →** at the start of the pill row open it.
- **Jump to** — a row of pills across the top links straight to each section below (Overview, Charts, Trends, Repos, PRs, Sessions, QA, Videos, Your boards and AI teams, Boards of other tools, Account, Instances, QA runs, Auto sessions, Cron schedules, Settings in force — whichever actually have something to show). Each is a real link carrying that section's id as a URL hash (`#stats-section-overview`, etc.), so copying it from the address bar (or right-clicking a pill) gives a direct, bookmarkable link to that part of the dashboard; opening one expands a collapsed section automatically. This row, and the filters/toggles/export buttons above it, stay pinned to the top of the dashboard as you scroll, so switching between sections or adjusting the time window never needs a trip back up. While a board or a QA page is running on the computer, **Board** and **QA** pills appear beside the filters and open those pages in one click.
- **QA runs** — appears on its own, only while a `qa run|resolve --detach` of this repo is running (or finished within the last day), and opens itself when one is running. Each row shows the status (_Running_, _All passed_, _Needs your review_, _Nothing ran_, _Stopped_), the root, the command, a stopwatch, and the latest output lines; **Open QA page** jumps to that root's rounds, **Follow** copies `branchdiff qa logs --follow`, and **Stop** (with a confirm) ends the run and its agents — the same as `branchdiff qa stop`. It polls every few seconds while something runs and is hidden on the machine-wide Stats page (outside a repository) and under pasted data. Mirrors `branchdiff qa runs`.
- **Quick commands** — five collapsible sections mirroring CLI commands you'd otherwise run in a terminal: **Running now** (`branchdiff running` — everything on this computer [in one list](#see-pause-and-stop-everything), with Pause, Resume and Stop), **Instances** (`branchdiff list`), **Auto sessions** (`branchdiff auto list`), **Cron schedules** (`branchdiff auto cron list` **and** `branchdiff prune-worktrees cron list` — both namespaces in one list, each row tagged by kind, and each row naming the repositories and options it was created with, so two schedules that look alike only in their flags stay apart), and **Settings in force** (`branchdiff config` — which value of each setting counts and the file it comes from; it shows, the [Settings page](#config-file) changes). Each fetches live data on expand, grouped by repo, with a **Refresh** button, and lets you act on any entry directly — **Kill** an instance, **Attach**/**Stop** an auto session, which also names the pull request it reviews right now, **Remove** a cron schedule (works on either kind), **New schedule** to have the open pull requests of a repository reviewed by themselves: choose the repository, the days and the hours (macOS and Linux, on the computer itself; more choices with `branchdiff auto cron add`) — every action button's tooltip naming the exact CLI command it performs.
- **Bulk actions** — once a section has at least one entry, a page-level **Kill all** / **Stop all** / **Remove all** button appears, matching the per-row commands (`branchdiff killall`, `auto stopall`); the Cron schedules section's **Remove all** clears both namespaces (`auto cron removeall` and `prune-worktrees cron removeall` together, since the one section already shows both). Same click-to-arm, click-again-to-confirm pattern as every per-row action.

**My activity vs Whole PR.** A toggle at the top of the dashboard switches the author-scoped numbers — comments, threads, replies, verdict breakdown, severity counts, and the trends comments series — between **My activity** (the default) and **Whole PR**:

- **My activity** counts only _your_ work: comments and verdicts from branchdiff's automated reviews, plus anything you did manually (a comment, approve, or request-changes — whether through branchdiff or directly on GitHub/Bitbucket/GitLab, which branchdiff re-reads on its next pull). Other people's comments and other bots are excluded.
- **Whole PR** counts everyone on the PR — you, teammates, and other bots.

branchdiff's verdict is approve or request-changes only, so the **My activity** verdict pie has no "Commented" slice; switch to **Whole PR** to see teammates' commented reviews as a third slice. Reviews, lines, files, and passes are always yours regardless of the toggle (they are branchdiff sessions). **What's stats?**, next to the scope toggle, opens a scrollable explanation of every section on the dashboard plus a glossary defining each class; the upload icon in its header opens the visualize-paste view. Your identity is resolved from `gh` (GitHub), your Bitbucket credentials and your GitLab token; if it can't be resolved, your manual actions can't be attributed and fall under Whole PR only.

**Resolved (by whom).** Every Resolve/Dismiss click or resolve-skill pass now records who acted, split into four slices: **You** (a Resolve/Dismiss click in the browser), **Resolve skill** (the resolve skill, `review import`, or `review run` applying an AI resolve), **Platform** (resolved directly on GitHub, Bitbucket or GitLab — this can be a teammate, not just you), and **Other (pre-tracking)** for threads resolved before this attribution existed. This chart is always whole-repo and doesn't switch with the My activity / Whole PR toggle above — a local `reviews.db` has exactly one operator, so "You" and "Resolve skill" are already unambiguous without needing your login.

**Time window:** preset chips (All / 90d / 30d / 7d / Today, defaulting to 30d) or a custom date range, both reflected in the URL so a filtered view is shareable. **Scope:** an "All repos" / "This repo" toggle, also reflected in the URL (`?scope=repo`). The activity toggle is reflected in the URL too (absent for the default My activity view, `?activity=pr` otherwise).

**Sharing:** under **More**, **Copy summary** copies a markdown block (the same shape `--share` prints) to your clipboard; **Export PNG** downloads the dashboard as an image, matching your current theme.

**Visualize stats from anywhere.** The upload icon beside the close button in **More → What's stats?** opens a paste view: drop in the JSON output of `branchdiff stats --json` (run on any machine) and click **Visualize** to render it through this same dashboard — a teammate's numbers, a CI artifact, or an old snapshot, without loading anything into your server. While active, a **Viewing pasted data** badge marks the mode and a **Reset to original** button sits beside it; resetting or reloading the page returns to your own stats. On a remote machine with no browser handy, `branchdiff stats --file` writes that same JSON straight to a file — pull it over and paste its contents into this view. `--file`'s success message also prints an OS-appropriate one-liner (`pbcopy`/`clip`/`xclip`) to pipe the saved file straight to the clipboard, so an SSH session can skip opening the file at all.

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

#### Cron doesn't inherit your shell's `PATH` or env vars

`cron` starts every job with a short built-in `PATH` and no environment — so `git`/`gh`, an AI CLI in a user-local directory, or forge credentials (`GH_TOKEN`, `BITBUCKET_USERNAME`/`BITBUCKET_API_TOKEN`) can all resolve to nothing under cron even though they work fine when you run `branchdiff` yourself. `auto cron add` handles all of this automatically — nothing to hand-edit in `crontab -e`.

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

Both pages carry a **User Guide** / **Changelog** link pair in the header — each opens the hosted copy on [`branchdiff-releases`](https://encryptioner.github.io/branchdiff-releases), which always reflects the latest published version, unlike the pages above which reflect the version you have installed.

---

## Stay up to date

When a newer version is published, an amber dot appears on the **⋮** button in the browser view. Click **⋮ → Check for updates** to see your version, the latest version, and the exact command that will run — plus a **See what's new** link to the hosted changelog. Confirm twice and watch the output; when the run succeeds, the dialog lists what changed since your version — the bold title of every changelog entry of every version in between, newest version first, exactly the list `branchdiff update` prints (see [Update branchdiff](#update-branchdiff)). Then restart branchdiff to apply the update — close the session (⋮ → Close session) and run `branchdiff` again.

From the terminal, the same update is one command: `branchdiff update`. It asks for confirmation before changing anything; pass `--yes` to skip the prompt (scripts, automation). `--pm <npm|pnpm|yarn|brew|pip|uv|pipx|scoop|apt|binary>` overrides install-channel detection if it ever picks the wrong one.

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
