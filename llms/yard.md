## Yard — a ticket board your AI tool works through

`branchdiff yard` is a kanban board for this repository (or a folder holding several). You add tickets; your AI tool works through each one stage by stage in its own git checkout, and stops for you where you asked it to. Your own checkout is never touched. Linux and macOS (on Windows, use WSL).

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

`branchdiff yard` starts the board server in the background and returns, so you can close that terminal; the board's link is shown by `branchdiff yard status` and `branchdiff status` only while it runs. A stage already running is its own process and finishes by itself, but nothing new starts while the board server is down (`branchdiff yard down` stops it, and names the stages still running; wait for them before you rebuild or relink branchdiff). To reach the board and every other page from a phone, see [Use branchdiff from your phone](#use-branchdiff-from-your-phone); to run a board in each of several folders, see [Several boards on one computer](#several-boards-on-one-computer). How many tickets are worked on at once is set by [Parallel](#several-tickets-at-once). The tool is the one `branchdiff code review` would use; pick another with `branchdiff yard --tool opencode` (or `--exec "<command>"`, `--model <name>`).

**The words on the board.**

| Word | What it is |
|---|---|
| **Board** | One ticket board: the folder you run `branchdiff yard` in. It has its own tickets, repositories and settings, kept in `.branchdiff-yard/`. A computer can run several boards. |
| **Repository** | A git repository the board's tickets change. A board has one or more; the first is the folder you started in. One ticket can change several of them. |
| **Project** | An optional group of tickets on one board with its own prefix (`SHOW-1`), repositories, branch pattern, stages, approvals and AI account. A board can hold many projects, and each project picks which of the board's repositories it uses. A board with no project just numbers its tickets. |
| **Ticket** | One piece of work. It runs stage by stage in its own git checkout. Open means not yet finished or skipped. |
| **Stage** | One step of a ticket (spec, plan, build, review, ...), run by your AI tool. |
| **Worker** | One AI run working on one ticket's stage. `Parallel` is how many run at once. |
| **Worker profile** | The AI account, tool and model a worker runs on (`yard worker set`, **Runs on** on the board). A ticket uses its own profile, else its project's, else the board's. Not a second kind of worker. |
| **Scale** | A ticket's size (`feature`, `bug`, `minor`, `task`, `hotfix`, `full`): the set of stages it starts with. |
| **Approvals** | Where a ticket stops for you: `auto` never, `gated` after spec and plan, `step` after every stage. The commands and `board.json` call this `autonomy`. |
| **Waiting / Held** | A queued ticket that cannot start. Waiting moves by itself (a limit, a needed ticket still running, a free worker); held needs you, and the card says why. |
| **Needs / Follows** | Links between tickets. `needs` waits for another ticket and merges its code in before every stage; `follows` only orders the start. |
| **Lane** | A board column: one per group of stages (Backlog, Spec, Plan, Build, Test, Review, Done by default). See [Board lanes](#board-lanes). |
| **Wave** | In the Plan view, wave 1 waits for nothing and each later wave starts after the one before it. See [Plan view and waves](#plan-view-and-waves). |

**Where to open it.** `branchdiff yard`, the **Yard** row of [`branchdiff view`](#interactive-terminal-picker-branchdiff-view), the **Yard** row of the [VS Code extension](#vs-code-extension), or `/yard` on the repository's shared page server.

**Stages.** All 14 run: `spec`, `plan`, `grill`, `test-plan`, `build`, `verify`, `test-cases`, `audit`, `fix`, `review`, `qa`, `showcase`, `deploy`, `pr`. `--scale` picks a starting set (`feature` by default; `bug`, `minor`, `task`, `hotfix`; `full` is every stage but `deploy`), `--stages`, `--with` and `--skip` adjust it. `review` runs [`code review` and `code resolve`](#from-the-terminal-branchdiff-code-review-code-resolve) on the ticket's own diff; `qa` runs a [QA round](#qa-mode); `pr` pushes the branch and opens the pull request.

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

**Fix loops.** When `fix` ends with something fixed and `audit` is earlier in the ticket's stages, the ticket goes back to `audit` for up to `loop_max` rounds (history says `fix → audit (round 1 of 2)`); a fix that says "nothing" moves on. When `qa` ends with findings still open (or `BUG-*.md` with Status Open) and `fix` is in the ticket's stages, it goes to `fix` and straight back to `qa` for up to `qa_rounds` rounds, then moves on and the card says `qa rounds used up; 2 findings open`. A QA round where every case was blocked ends Failed. `0` turns a loop off.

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
| Change what a scale runs | `yard scale set <name> <stage,stage>` |

On the board, the same is under the menu's **Stages and skills**.

A stage a ticket is in cannot be removed or hidden (the message names the tickets). A preset that names a removed stage drops it and says so. A stage you add has no push of its own: only `pr` and a project's Allow push publish.

**Basic or thoughtful built-in steps.** On the Free plan each built-in stage follows basic steps: one careful pass. Paid plans follow the thoughtful steps, where a critic reviews the spec and the plan before work starts and each stage checks its own work more closely. **Stages and skills** says which set your board runs, and each run's log has a `procedures:` line (`basic`, `thoughtful` or `own`). Your own skills run on every plan. If you just upgraded and the board still says basic, run `branchdiff account` once so this computer saves the new plan.

**Your skills replace the procedure, never what the board needs.** When a stage lists your own skills, they replace its built-in procedure; the last column above still applies, because the board reads those files. `default:<stage>` brings a built-in procedure into any stage's list.

**Pick from the skills you have installed.** In **Stages and skills**, open a stage and choose **Choose from installed skills** (or start typing): the list shows branchdiff's built-in procedures, the skills in this repository and in your own folders for every AI tool branchdiff knows (Claude Code, Codex, Gemini CLI, Antigravity, opencode, GitHub Copilot, and the shared `.agents/skills`), each worker account's skills, and Claude Code plugin skills, each with its description and where it comes from. A skill your workers' AI tool won't load by name says so; picking it saves its path instead. A skill installed by another tool's installer (a skills pack, `npx skills add`, a plugin) shows up there with no extra step. The same list for an AI agent or a script: `branchdiff yard stages skill available --json` (each entry has the exact `yard stages skill add` command to run).

**Files the stages create.** Stages write into the ticket folder and, when a repository keeps an `ai/` folder, into `ai/<ticket id>/` inside it.

| Path | What it holds | Keep in git? |
|---|---|---|
| `.branchdiff-yard/` | The board: tickets, logs, the ticket folders | No (hidden from git automatically) |
| `.worktrees/` | The tickets' checkouts | No (hidden from git automatically) |
| `ai/<id>/requirements/`, `ai/<id>/plans/` | Spec, plan, review notes | Yes |
| `ai/<id>/tests/*.md`, `ai/<id>/tests/bugs/` | Test cases and bug reports | Yes |
| `ai/<id>/tests/*-screenshots/` | Screenshots | Your choice |
| `ai/<id>/tests/*-videos/`, `ai/<id>/tests/results/` | Screen recordings and run output | No |

Suggested `.gitignore` lines:

```gitignore
ai/*/tests/*-videos/
ai/*/tests/results/
```

**The board.** One [lane](#board-lanes) per group of stages (on a phone, one at a time: swipe or use the tabs). Open a ticket to change its stages, move it, read what the workers wrote and watch their output. The ticket opens in a side panel (a full screen on a phone) whose sections fold (your choice is remembered), **Expand** beside ✕ shows the whole ticket in a large view with its sections side by side (**Smaller** puts it back; remembered), **Expand** beside any section's title (Live, Chat, Files, Brief, Build stories, Repositories, Waits on, Run settings, Recent activity, Stage history, Stage times, Accounts and spending and the rest; always shown on a touch screen, on hover or focus otherwise) opens just that section large under the ticket's name, status and stages (`Esc` closes it and leaves the ticket open), the sticky header keeps two rows apart: under a line of chips (status @ stage, the account it runs on, tokens, cost), the **actions** row starts with what the ticket waits for (**Approve** at an approval, **Give to worker** for a parked ticket) and shows a few more, and its **⋮** menu holds the rest (Remove last, in red), **Save as template...**, **Customize sections**, and **Open all** / **Close all** for the shown tab (on a phone the header keeps only the first action beside ⋮); under it, the **tabs** row: **Watch**, **Set up**, **Results** and **All** (every group, the start for a new reader; the tab you pick is remembered for every ticket; arrow keys move between tabs; opening a ticket's times from the Usage view shows Results for that time only). A tab shows a dot or count where to look: Watch while a worker runs (or how many chat messages), Set up when the ticket waits on another one, Results with its files and runs, plus a blue dot at an approval; the panel opens with where the ticket stands: its stages (hover one for what it does) and what needs you. When the worker asks a question, the answer box and **Send answer and continue** sit right under it (at an audit stop, **Answer and fix** sends your answer to the fix stage instead of running the audit again, the same as `branchdiff yard answer <id> "<answer>" --fix`); at an approval, a **Waiting for your approval** block holds **Approve** and a feedback box with **Request changes**; a finished ticket starts with a closed **Finished - not right yet? Give feedback** section; commits made outside the yard and a ticket held in chat each get a short note with one button (**Mark stage done**, or **Mark done** / **Hand back**). Below that come the shown tab's sections (All shows the three groups **Watch and talk**, **Set up**, **Results**), with counts in their titles; the section that matters now has a blue edge and a label and opens by itself (Live: *running*; Files: *check before approving*; Waits on: *holding this ticket*) unless you closed it, and a click anywhere on a section's heading row opens or closes it. **Files** starts with where things are on the board's computer: the ticket folder (its spec, plan and notes) and each repository's `ai/<id>` folder; **Repositories** adds each repository's folder and the ticket's checkout of it. The **Code** chip of **Files** lists what the ticket changed, per repository, with a **Commits** chip beside **Code** in the Files section and a switch between **Files** (filters, and one file's diff right there) and **Commits** (the saves the ticket made, newest first, across all its repositories; open a row to see the files that save changed, copy its full id, filter by repository). A long history scrolls inside its own box and lists the newest 200 per repository. No review is needed for either; `branchdiff yard files <id> --json` returns the same lists for an AI tool. Each has **Copy**, quoted so it pastes into that computer's terminal (`cd` works, spaces included); opened from another device, the page names the computer; a checkout not made yet says it is made when the first stage starts. `branchdiff yard status --json` gives the same as `paths` on each ticket. On a board whose stages change code, **Code** beside the kinds lists every file the ticket changed in each repository (added, changed, deleted or renamed, lines added and removed, and what is not committed yet); filter by repository, change, file type or path (the filters stay in the page address, so a link reopens the same view; on a phone they fold behind **Filters**), and click a file to see its diff right there, side by side on a wide screen, with **Open in diff page** and Copy for its path. `branchdiff yard files <id> [--only-code] [--json]` lists the same. **Files** scrolls inside its own box once the list is long. **Files** lists everything the workers wrote, in the ticket folder and in each checkout's `ai/<id>/` folder, sorted into kinds (Docs, Images, Video, Audio, Data); click one to open it large, move with **Prev**/**Next** or the arrow keys (a swipe on a phone), switch Markdown, CSV and JSON between **Preview** and **Source**, copy the text or the file's path, or open it in a tab, the **Done** column folds away with its count shown, long lists show the first 40 rows with **Show all**, and **✕**, `Esc` or a swipe to the right closes it. `?` in the header explains the board; the `?` key lists the shortcuts (`a` asks before it approves).

**Steer a ticket from its panel.** When a stage waits for your OK, the panel says which stage finished, that **Approve** accepts it and starts the next stage by name (or finishes the ticket), and that **Request changes** runs the same stage again with your words. The **Brief** section is an editor: **Save** is off while the ticket runs (a worker already read it) and for an empty or unchanged text, and **Expand** opens a large editor with **Source** and **Preview**; a draft you have not saved survives a board refresh. Beside **Change stages**, the **Instructions** box takes one `stage: what you want` per line and is saved together with the stage list (a stage missing from the box loses its instruction; an unknown stage name is reported before anything is saved). **Rerun stage...** picks a stage and runs it and every stage after it; a finished ticket reopens. **First**, **Earlier**, **Later** and **Last** move the ticket within its column and show `2 of 5 in Spec`. Each card with company in its column also has ↑ and ↓ buttons (shown on hover or keyboard focus with a mouse, always shown on a touch screen), and with a mouse a card can be dragged to a new place in its column. The tickets a column shows first start first. **Files** has kind chips with counts (Docs, Images, Video, Data), **Show hidden files** (files under `.git` and git-ignored files stay out of the list until you ask), **Copy folder path**, **Sync files** and, in the large viewer, **Raw** (the file exactly as served; video seeks in Safari). **Customize** (toolbar) chooses which sections show and in what order: **Show** checkboxes, **Move up** / **Move down**, **Reset to default**; a section that needs you (a question, an approval, a failure) shows anyway and says why, and a **Hidden: ... · Show** line lists the rest. The choice is kept per person on this machine and the wide two-column view is unchanged.

| Do this | Command |
| --- | --- |
| Edit the brief | `yard edit <id> --desc "..."` |
| Set or clear a stage's instruction | `yard edit <id> --stage-note build="..."` (empty value clears) |
| Run a stage again and the ones after it | `yard rerun <id> --stage <stage>` |
| Move a ticket within its column | `yard order <id> --move earlier\|later\|first\|last --ids <column ids in order>`, or `--position <n>` |
| Re-read the ticket's files | `yard sync <id>` |

**Everything is linked.** A ticket shows what branchdiff did for its branch: the review sessions (**Open review** opens that diff), the QA rounds (**Open QA page** or **Open round**) and the QA videos, which play in the ticket (**Open in QA** shows them on the QA page; **Open Stats** opens this repository's Stats). The other way round, the diff page, a QA round and a Stats session show a **Ticket `<id>` · `<status>`** chip that opens the card. Work you start yourself on a ticket's branch (`branchdiff code review`, `qa run`, `showcase`) appears on the ticket too, and those commands print one `Ticket <id> on the board:` line when their branch is a ticket's. Nothing is added to any of these pages in a repository with no board.

**Approvals.** By default tickets run without stopping. Choose `gated` (stop after spec and plan) or `step` (after every stage) for the whole board, in its header or with `branchdiff yard config --autonomy gated`, or for one ticket.

| Do this | Command |
| --- | --- |
| Approve, or send back with what to change | `yard approve <id>`, `yard revise <id> "..." [--stage S]` (a finished ticket reopens) |
| Answer a worker's question | `yard answer <id> "..."` |
| Add a correction | `yard note <id> "..." [--stage <name>]` |
| Talk to a ticket's worker | `yard chat <id> "..."` (no text prints the thread, `--follow` keeps printing it); the **Chat** section of the ticket does the same (each message has a **Copy** button) |
| Make a running worker start fresh | `yard compact <id>`; the **Compact now** button in the ticket's **Chat** section |
| Stop, pause, resume | `yard stop <id>`, `yard pause [id]`, `yard resume [id]` |
| Do a stage yourself | `yard claim <id>` (prints where to work), then `yard done <id> "..."` |
| Take in new commits from the base branch | `yard refresh <id>` (also automatic before each stage; `yard edit <id> --freshen manual` turns that off) |
| Delete a ticket (its branches are always kept) | `yard remove <id>`; `--cleanup` also removes its checkout |
| Continue an existing branch | `yard add --title "..." --branches <branch> --after plan` |
| See what ran for a ticket | `yard runs <id>` (reviews, QA rounds and videos), `yard diff <id>` opens its diff |
| Follow from a chat or script | `yard status --json`, `yard watch --json --until needs-you` |
| See what one worker is doing now | `yard live <id>` (`--json` has `live`) |

Every button on the board is one of these commands (all prefixed `branchdiff`), so you can drive it from any AI chat: `branchdiff skill add` installs [`/branchdiff-yard`](#claude-code-opencode-skills) for that. With the skill installed, the assistant ends each reply about the board with a short block (board link, remote link when on, tickets, what needs you, when it last checked), the same block `branchdiff yard status` prints under "For a chat reply" and `yard status --json` gives as `footer`.

**Watching a worker.** The **Live** section of a running ticket shows what its worker is doing now: the step, its subagents (running, done or failed, with their latest action), background tasks, its todo list and a timeline of who did what, with blocked tools and attempted pushes marked. It follows the newest line while you are at the bottom and keeps your place when you scroll up (**Latest** jumps back). After the run, anything that was still running shows as stopped. In a chat: `branchdiff yard live <id> --json` has the same.

**How far a ticket is.** A card and the ticket's window show a bar and where the ticket stands: "Stage 2 of 5 · 40%", the stages still to come, and, inside a build that works through plan stories, how many stories are done. It counts the stages of that ticket, so stages you added yourself count like the built-in ones. "About 12m of work left" is the usual time of the stages still to run, taken from finished runs of the same stage on this board; waits for you are not in it. A stage no finished run has timed yet shows "Time left unknown" and names the stage, never a guess. "Last activity" is when the worker last wrote to its log, and "checked" is when the board worked the numbers out, so a page left open shows its own age. `yard status --json` and the chat client's status carry the same facts as `progress` on each ticket.

**A note on a finished stage** does not redo it: one short follow-up run applies just the note.

**Try it with no AI tool.** `branchdiff yard demo` (or **Try the demo** on an empty board) adds three demo tickets and starts the board: one runs from spec to review by itself, one stops for your approval after the spec and the plan, one asks you a question at the plan. They are played by branchdiff in a few seconds each: no AI tool, no git change, nothing counted on your account, no notification. **Remove demo** (or `yard demo --remove`) deletes them and nothing else.

**One worker per story.** The plan stage ends its plan with a list of stories. The build then runs one worker per story, in order, each told only its own story and what the earlier ones left in the handoff, and commits at the end of each. The card shows `build · story 2 of 5`. A question, a failure or a usage limit stops at that story and the next run carries on from it. The whole build counts as one run on your account. A plan kept as one file per story (`plans/story-1-<name>.md`, `story-2-…`, in the ticket folder or the repository's `ai/<id>/plans/`) with no list in `plan.md` works too: the story files are the list, the newest version of each, and the ticket says the stories were read from them. In the ticket's **Files**, the plan and its story files sit under **Plan**. A plan with no usable story list (none, out of order, more than 20) is built in one run, and the ticket says why. To run your own planning skill (or any skill) for a stage, add it in **Stages and skills**; a stage with none uses branchdiff's built-in procedure, and the editor says so. Your own skill gets the same headless rules a built-in one does: nobody waits for an approval inside it, plan mode is not entered, and it is told the ticket id.

**A full context starts a fresh run.** When a worker's context is 70% full (`context_compact_at`, or `yard config --compact-at <percent>`, `0` turns it off; it starts once the tool has reported the model's window in an earlier run on this machine) it writes a checkpoint (what is done, what is next, open todos, results of subagents and background tasks, files touched) and a fresh run carries on from it, at most three times per story. Nothing is stopped while a subagent or background task is still running, and the tool's own auto-compaction stays on. Only Claude Code reports how full its context is, so only its workers are restarted this way.

#### Plan size: how much a board can hold

Your plan sets how big a board can get. `branchdiff yard status`, the board's header and `branchdiff account` show what you use against it, for example `Boards 1 of 2 · Projects 1 of 3 · Repositories 2 of 5 · Open tickets 7 of 10`. Hover a count on the board for what it counts.

| Count | What it covers |
|---|---|
| Boards | Boards running on this computer at the same time |
| Projects | Projects on one board |
| Repositories | Repositories on one board |
| Open tickets | Tickets on one board that are not finished or skipped (the backlog counts) |

When a count is full, adding one more (a ticket, a project, a repository, or starting another board) is refused with a message that says which limit and how to make room, and links to the [plans and pricing](#plans-and-pricing). Nothing already on the board is ever removed, paused or hidden: tickets keep running and can be finished, edited or removed, and finishing a ticket makes room for another. Demo tickets never count. These limits come from your plan, so they are not in **Setup** or `yard config`.

For scripts and agents the refusal's first line is `BRANCHDIFF_YARD_CAP` and the exit code is 5, the same code as any plan limit; `yard status --json` and the board payload carry a `caps` list of `{ kind, label, used, max }` (`max: null` = no limit).

#### Yard settings

Every timer and loop limit of the board is a setting. Change them in **Setup → Timing and limits** (for the whole yard or one project) or with `branchdiff yard config --set KEY=VALUE`; `yard config` alone lists each with its value, default, range and where the value comes from, `--unset KEY` puts one back, and `--project <key>` sets or shows a project's own value (it wins over the yard's). Lists are comma separated (`--set limit_backoff_min=10,20,40`). A value outside its range is refused with the allowed range; a value written into `config.json` by hand that is not valid is ignored (the default counts) and the board and `yard status` say which. The assistants have the same through the `yard_settings` tool. A running stage keeps the limit it started with. Older boards move to these names by themselves once no worker is running.

| Setting | Unit | Default | Range | Where | What it does |
| --- | --- | --- | --- | --- | --- |
| `limit_reset_margin_sec` | s | 120 | 0–3600 | yard | Delay after the reset time the tool printed |
| `limit_backoff_min` | min list | 15,30,60 | 1–1440 | yard | Retry steps when no reset time was printed (the last step repeats) |
| `limit_max_wait_hours` | h | 168 | 1–336 | yard | Farthest reset time honoured; a later one is cut to this wait |
| `account_recheck_min` | min list | 15,30,60 | 1–1440 | yard | Retry steps while offline or signed out (sign-in still ends early on a newer account cache) |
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
| `auto_retry` | count | 1 | 0–5 | yard, project | Re-runs of a stage whose worker died without a result (a reply the AI service dropped mid-stream gets one extra re-run of its own) |
| `retry_delay_sec` | s | 0 | 0–3600 | yard, project | Wait before that re-run |
| `daily_cap_usd` | usd | 0 | 0 or 1–10000 | yard | New starts hold for the rest of the day once the day's workers cost this much (0 = no cap) |
| `load_per_core` | ratio | 1 | 0.25–8 | yard | New starts hold while the 1-minute load is above cores times this |
| `min_free_gb` | GB | an eighth of memory, up to 1 | 0.25–64 | yard | New starts hold below this free memory |
| `panic_free_gb` | GB | three quarters of `min_free_gb`'s default, up to 0.75 | 0.1–64 | yard | Below this free memory the newest worker is stopped |
| `setup_timeout_min` | min | 30 | 1–240 | yard, project | One install command's limit |
| `push_timeout_min` | min | 5 | 1–60 | yard, project | Push and pull request creation limit (fetching keeps a fixed 5 minutes) |
| `chain_suggest_timeout_min` | min | 10 | 1–60 | yard | Limit of the agent that suggests how tickets build on each other |
| `max_parallel` | count | 1 or 2, by machine | 1–8 | yard, project | Workers at once (capped by your plan) |
| `backup_switch_back` | enum | boundary | boundary \| now | yard, project | When the main account is free again: at the next stage (boundary), or at once (now) |
| `qa_video` | enum | off | off \| video \| video-subtitles \| video-voice \| video-voice-subtitles | yard, project, ticket | After a QA stage's round: no video, a video, with subtitles, with a spoken voice, or both |
| `showcase_video` | enum | video | video \| video-subtitles \| video-voice \| video-voice-subtitles \| ai \| ai-subtitles \| ai-voice \| ai-voice-subtitles | yard, project | What a showcase stage makes: a plain video, or one your AI tool writes the words for (ai, one run); with subtitles, a spoken voice, or both |

Lean workers, live chat and approvals are not timers and keep their own flags (`yard config --autonomy`, `--lean`, `--live-chat`). The two cost caps are set the same way as a setting but are not in the table: `yard config --set max_ticket_usd=20` (default 100: a ticket that has cost this much stops for your OK, and **Retry** allows one more cap's worth) and `max_stage_usd=3` (one stage run's cap where your AI tool can enforce it; `0` or `--unset` removes it). Both are the whole board's, and a cost only counts when your AI tool reports one. A board that follows a [team setup file](#share-the-board-setup-with-your-team) takes the team's caps as the most it may set: a lower cap is fine, a higher one (or removing the cap) is refused. A third cap is the day's: `daily_cap_usd` (in the table, `0` = off) holds every new start once the stages that finished since midnight cost that much, the header says `today's cap is reached: $12.40 of $10.00`, and starts resume after midnight (stages already running finish). `yard config` prints them. `yard config --set` also takes `notify_on`, `notify_cmd`, `default_backups` and, with `--project`, `backups`.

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

**Waiting, not failing.** When your AI tool hits its usage limit, you reach a branchdiff run limit, or you are signed out or offline, the ticket waits and is tried again by itself (at the reset time the tool reports, else after 15, 30, then every 60 minutes; a wait on your own account also ends early when branchdiff next reads your account and a run is possible: signing in, a new day, a plan change). **Retry** tries at once and keeps the finished work. The card shows the next try.

**Money and machine.** A ticket stops when your AI tool has reported $100 spent on it (`retry` allows $100 more; change it with `branchdiff yard config --set max_ticket_usd=20`); a tool that reports no cost is not capped. Nothing new starts while the machine is busy or short of memory, and the card says why.

**Workers cannot push.** Every git a worker runs is blocked from pushing. Only the `pr` stage and a project's [Allow push](#projects-and-worker-profiles) publish, and branchdiff does that push itself. Needs git 2.31 or newer (`branchdiff doctor` checks).

**What it counts.** Each stage an AI runs is one run on your [account](#account-and-usage); `review` counts as one review and one resolve, `qa` as a QA run. Adding, approving and everything else you do yourself counts nothing. The board is on every plan, free included; your plan's run limits are what apply (see [Plans and pricing](#plans-and-pricing)).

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

**Where checkouts go.** A new board puts each ticket's checkout (its own copy of the code) inside the repository, in `.worktrees/<ticket>`, hidden from git, so your editor finds it beside the code. `board` keeps every checkout in the board's folder instead; a folder name puts them all there. Tickets already started keep theirs. A repository that keeps files of its own in `.worktrees`, or whose `.worktrees/<ticket>` already holds another checkout (another board's ticket with the same id), gets the board folder for that ticket, and the ticket says why. If a repository's test, lint or type-check tools scan every folder, tell them to skip `.worktrees`; `branchdiff doctor` reminds you. A board whose `config.json` has no `worktree_layout` keeps its checkouts in the board's folder.

A ticket that changes several repositories gets a checkout inside each one, and its worker starts in a folder with one shortcut (link) per repository, so it sees all of them. That needs an AI tool checked to work through such links; today that is Claude Code. If the ticket's worker or any of its backups uses another tool, or the disk does not allow links, its checkouts stay together in the board folder and the ticket says why. A ticket working through links cannot be moved to a worker whose tool is not checked.

One repository can be on a board of its own and on a project board that lists it beside others. Each board keeps its own tickets; a command run inside a ticket's checkout reaches the board that made that checkout, and a command run in the repository itself reaches the repository's own board (open the project board from its folder).

**`--copy`** copies ignored files, such as `.env`, into each new ticket checkout, so a worker can run the app. **`--link`** links a folder, such as `node_modules`, instead of installing it again for every ticket. Both take comma-separated paths inside the repository; an empty value clears the list. A path that is missing, already in the checkout or outside the repository is skipped. A ticket already in progress gets newly listed paths at its next stage; nothing in its checkout is replaced or removed.

Pointing a name at a different repository is refused unless you add `--force`. A started ticket keeps its branch and its checkout.

#### Working in your repo folder

By default every ticket works in a separate copy of the repository (a checkout of its own), so you and the workers never get in each other's way. A ticket can instead work in the repository's own folder, with no separate copy: tick **Work in my repo folder** when you add it or in its **Run settings**, or `branchdiff yard add --title "..." --in-repo-folder` / `branchdiff yard edit <id> --in-repo-folder` (`--worktree` goes back). The board shows what that means before you save:

- While a stage runs, the worker switches your folder to the ticket's branch; don't edit there then. When the stage ends, your branch comes back.
- It starts only on a clean folder. With uncommitted files there, the ticket waits and says how many, with `git -C <folder> status` to see them. branchdiff never stashes, resets or throws away anything of yours.
- If the stage leaves files it did not commit, your folder stays on the ticket's branch and the ticket stops for you with the exact commands: see them, commit or stash them yourself, then switch back.
- One ticket per repository works in its folder at a time. Another one marked the same way runs in a separate copy, and its card says `runs in a worktree: <id> uses the <repo> folder`. A ticket that already started in a separate copy stays there.
- The card shows **in repo folder**; `status --json` gives `checkout` per ticket and `repoFolders` (which ticket holds which folder). **Setup → Repositories** names the holder, with **Release** once it is not running (`branchdiff yard release <id>`), and `branchdiff doctor` reports a folder still held by a ticket that no longer runs.

### Ticket templates

A template is a saved shape a new ticket starts from, like a card template on a kanban board: its project, repositories, size, stages to add or skip, an outline for the description, files it touches, approvals and priority.

```bash
branchdiff yard template save cross-stack --project SHOP --repos admin,web --scale feature --desc "Services touched:"
branchdiff yard template save bugfix --from SHOP-12         # from a ticket's own fields
branchdiff yard add --template cross-stack --title "Notice banner"
branchdiff yard template list                             # also: template show <name>, template remove <name>
```

Anything you give with `add` wins over the template. A template holds only ticket fields, never a branch name, a folder, a command or a ticket id. One that names a project or repository this board does not have is listed as needing it, and `add --template` prints the one command that adds it. Saving over a name needs `--force`; a repository or project a template names cannot be removed until the template changes. On the board: **New ticket** starts with **Start from** (Blank or a template), and a ticket's menu has **Save as template**. Agents use the `yard_templates` tool and `yard_action add {template}`.

### Projects and worker profiles

A board can hold many projects and many repositories: each project picks which repositories it uses, and a ticket can change several of them (`yard add --project KEY --repos a,b`).

```bash
branchdiff yard project set SHOP --repos admin,web,api --default-repos admin,web   # a new SHOP ticket gets admin and web
branchdiff yard repo set web --branch-template "{id}/{base}/web/v1/{slug}"   # web's own branch names
```

A ticket can gain or lose a repository later, while it is not running: `branchdiff yard edit SHOP-3 --attach api` (or `--attach api=<existing branch>`) and `--detach api`. An attached repository gets its branch like a new ticket's and its checkout at the next stage. Detach only takes off a repository with no commit of its own and no uncommitted file, never forced; the checkout goes and the branch stays. A ticket whose checkout is inside its repository can only gain one when its worker's tool works through a folder of links; otherwise attach says so and suggests a ticket of its own that waits for this one (`--needs`). A worker that finds it needs another repository asks you, with the `--attach` command. On the board: the ticket window's **Repositories** section; a card with several shows "N repos".

The QA stage runs on the same AI tool as the ticket's other stages; a tool you set for QA in its config (`qa.run.tool`) wins when the worker has none of its own. When your app is not running, the ticket stops for you before a round is spent: the card says which address did not answer; start the app, then **Retry** (`branchdiff yard retry <id>`). To get a video of each QA round, set **QA video** in **Setup → Timing and limits** (`branchdiff yard config --set qa_video=video-voice`), or for one ticket with `branchdiff yard edit <id> --qa-video video-subtitles`; the video shows under the ticket's reviews, QA and videos, and in `branchdiff yard runs <id>`. Cases the round has not tried yet count as "not yet run", never as blocked.

**When QA cannot test a case, the board says why and acts on the cause.** A case that ended blocked tested nothing, so the stage reads the reason: an AI account that ran out part way moves the ticket to its next account (or waits for the reset) and goes on, the same as any other usage limit; a generated script that broke is explored again, up to **QA blocked-case retries** times; and a case that needs test data the app does not have stops the ticket for you with the one next step (the card's questions say it, with a copy button): add a `setup:` line to the ticket's `qa/guideline.md` (this ticket) or to the repository's QA guideline (every ticket), or test on a copy of the database with `qa.sandbox`, then **Retry**. Running `branchdiff qa run` yourself, without the yard, only reports: it names the blocked cases with their reasons and changes nothing.

On a ticket of several repositories, the QA stage runs one round in each repository that has test cases (`ai/<ticket>/tests/`) and reports each one; the worst decides. A round already finished is not run again when the stage resumes after an account wait. The `pr` stage opens one pull request per repository, and each description ends with **Related pull requests** naming the others (GitHub, through `gh`); if that edit fails, the stage still finishes and says so.

| To set | Use | It decides |
|---|---|---|
| Project | `yard project set <KEY>` | ticket prefix, which repositories, usual repositories, branch pattern, base, worker, approvals |
| Size (scale) | `yard scale` | which stages a ticket runs |
| Template | `yard template save <name>` | a starting point for one kind of ticket: project, repositories, size, stages to add or skip, description outline, files, approvals |

A new ticket's repositories come from `--repos`, else the project's usual ones (`--default-repos`, which must be among its repositories), else all of the project's. Its branch in each repository follows `--branches`, else that repository's own pattern, else the project's, else the board's; a pattern git would not accept as a branch name is refused, showing what it would give. Only tickets added afterwards follow a change. On the board: the Projects dialog's **Usually used** boxes, the **Branch name pattern** field on a repository in **Setup**, and **New ticket** ticks a project's usual repositories when you pick it.

A **project** groups tickets: its own ticket prefix, repositories, base branch, branch pattern (`{id}/{base}/v1/{slug}` by default: `{base}` is the base branch's first segment, so `dev/after-tag-3/v2` gives `dev`; `{base_full}` is the whole branch; `{repo}` is the repository), colour, standing instructions, approvals and, if you want, its own stages (`yard stages ... --project KEY`). The board shows its chip and filters by it.

On the board, **Projects…** beside the chips adds, changes and removes projects: name, prefix, repositories, base, branch pattern, colour, instructions file, approvals, **Runs on** and **Backups**, **At once** (how many of its tickets may run together; empty = no cap) and **Allow push**. A project with tickets cannot be removed (the message names them). From the terminal: `branchdiff yard project`.

**Allow push** (off by default; `--allow-push` / `--no-allow-push`) pushes a ticket's branch to `origin` after each stage that finishes, in each of its repositories, never with force. branchdiff does the push, not the AI tool: workers still cannot push. A push that fails is a note on the card and the ticket carries on. A note that asks a worker to push gets the board's reply under it, naming this setting or the `pr` stage; nothing is changed for you.

A **worker profile** is the account, AI tool and model a [worker](#yard-a-ticket-board-your-ai-tool-works-through) runs on (`yard worker set <name>`); it is not a second kind of worker. A ticket uses its own profile, else its project's, else the board's default; switching a running or waiting ticket starts its stage again on the new one.

```bash
branchdiff yard worker set work --tool claude --account ~/.claude-work
branchdiff yard worker set codex2 --tool codex --account ~/.codex-ac2
branchdiff yard project set SHOW --repos web --color "#2a9d8f" --worker work
branchdiff yard project set SHOW --allow-push                  # branchdiff pushes after each finished stage
branchdiff yard add --title "Landing page" --project SHOW      # becomes SHOW-1
branchdiff yard edit SHOW-1 --worker default
```

### Board lanes

The board has one lane per stage group, like the stages you set up: Backlog, Spec, Plan, Build, Test, Review, Done by default (grill and test-plan sit in Plan; verify in Build; test-cases, audit, fix and qa in Test; deploy in Review; `pr` counts as Done). A Skipped lane shows only while a skipped ticket exists. A ticket sits in the lane of its current stage and the card adds `in grill` when the stage's name differs from the lane's. Every card carries its status in a pill: Not started, Queued, Waiting, Held, Running, Needs your approval, Question for you, Blocked, Failed, Stopped, In chat, Done, Skipped. The card's left edge repeats the state in colour (the pill text stays, so colour is never the only signal): amber for an approval or a held ticket, rose for a question, red for blocked or failed, blue for running, hatched for stopped, grey for skipped; the **How it works** dialog has the same "Card colours" legend. The meta line shows the tokens the ticket's runs used (`12.4k tokens`; hover for in, out and cached). **Shift-click** a card to add it to the selection for **Start** or **Start one after another** without turning on **Select**; a plain click still opens it. An empty board shows three numbered steps (connect a repo, add a ticket, start) with a button each. The **Needs you N** chip in the header narrows the board to approvals, questions, failures and held tickets (it stays in the page address). On a phone the lanes are tabs with counts. Set each stage's lane and rename lanes in the menu's **Stages and skills** (`branchdiff yard stages`).

### Start several, revise, open a PR

`branchdiff yard start A-1 A-2 A-3` hands several tickets to workers at once: parked and claimed ones are queued, paused ones resume, one at a gate is approved. A ticket that cannot start (running, unknown) is named and the command exits 2 while the rest start. `--in-order` makes each wait for the one before it (order only, nothing is merged). On the board, **Select** ticks cards, then **Start** or **Start one after another**.

`branchdiff yard revise A-1 "what to change" [--stage build]` sends a stage back (the stage it stopped at by default; a rejected review goes to build; a finished ticket reopens at its last stage). It is refused while the ticket runs or is queued. The board's **Request changes** has a stage picker. `branchdiff yard pr A-1` opens the pull request of a done ticket (**Open PR** on its card). `branchdiff yard live A-1 [-n 40]` shows what its worker is doing; `status` takes no ticket.

### Plan view and waves

The header's **Plan** view (`/yard?view=plan`) and `branchdiff yard status --plan [--project KEY]` group the open tickets into waves: wave 1 waits for nothing, wave 2 is after the latest wave of what it needs or follows, and so on. Each row shows the stage, the status pill and what the ticket is waiting on or doing now. **Suggest order** asks your AI tool which tickets build on each other (one run); it only shows the answer, and **Apply** (after a confirm) writes the needs.

### Several tickets at once

The board header's **Parallel** control (or `branchdiff yard config --set max_parallel=3`, or `--project <key>` for one project) sets how many workers run at once, 1 to 8; the header reads `2 of 3 workers busy` and `yard status` starts with `Workers 2 of 3 busy`. The default is 1 on a machine with 4 cores or fewer or under 8 GB, else 2. Your plan caps it (Free runs one worker): when the setting is higher, the board says `max_parallel 3 · your plan runs 1 worker at a time` with a link to the plans; the saved number is never rewritten. Before each start the board looks at the machine: `load_per_core` and `min_free_gb` hold new starts and the header says why (`load 9.2 above 8 cores`, `2.1 GB free, needs 3`). If memory runs short, the newest worker is stopped and queued again. A ticket that waits shows `waiting for a free slot (2 at once)`. Installs still run one at a time on the machine. The plan's cap counts the workers of every board on this computer: with a cap of 2, the header reads `2 of 2 workers busy on this computer (1 on another board)` ([Several boards on one computer](#several-boards-on-one-computer)).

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
│   └── shop/.worktrees/SHOP-1/                 the ticket's own checkout, on branch SHOP-1/dev/v1/...
└── .branchdiff-yard/
    ├── board.json  config.json  events.jsonl
    └── tickets/SHOP-1/                         spec, plan, handoff, notes
```

Every board keeps its files in `<folder>/.branchdiff-yard/`, hidden from git. Each ticket's checkout is inside its repository, in `.worktrees/<ticket>` ([this can be changed](#repositories-and-checkout-folder)). Each board server takes the next free port from 5391 up, so the two boards never collide; `branchdiff list` shows the port of each, and running `branchdiff yard` again in a folder reuses its board. Stop one with `branchdiff yard down` in its folder; the other keeps running.

**What the boards share.**

| | Shared by every board on the computer | Separate per board |
|---|---|---|
| Phone access | One `branchdiff remote on` and one sign-in on the phone cover both boards and every other page | |
| Plan cap | The plan's parallel workers count all boards: with a cap of 2, one worker on each board is the limit, and the header says `1 on another board` | Your own `max_parallel` still applies inside that |
| Account limits | A usage limit one board hits on an account (say `work`) makes the other board wait, or move to a backup, instead of starting a run that would fail | |
| Worker profiles | | Each board has its own list of profiles, so the same account folder can be named in both |
| Tickets, projects, settings, files | | Everything in `.branchdiff-yard/` |

### A folder without git, and saved versions

A board keeps each ticket's work as versions, using git, a free program that stores every saved change inside the folder so any earlier one can come back (install: see [Outside tools branchdiff uses](#outside-tools-branchdiff-uses)). branchdiff never sets git up on its own. In a folder without it, `branchdiff yard` explains this and stops. To keep versions of the folder itself:

```bash
branchdiff yard init --init-git --dry-run   # what would be saved: file count, the largest files, what is left out
branchdiff yard init --init-git             # do it: a .gitignore, then one first version
```

The same is in **Setup → Keep versions of this folder**: **See what would be saved**, then **Set up versions**. Files whose names look secret (`.env`, keys, anything with password, token, secret or API key in the name) and files over 50 MB are never saved: they are listed and added to `.gitignore`. An existing `.gitignore` is kept and only missing lines are added. Git needs your name and email for a save; when they are not set, branchdiff shows the two `git config` commands to run and stops. It never sets them for you.

**Saved versions of a ticket.** A ticket's window has **Saved versions**: each commit its workers made, newest first, with **Restore**. Restoring brings that version's files back as a new version on top, so every later one is kept and you can go forward again. It is refused while the ticket runs, and when its checkout has changes that are not saved yet. From a terminal: `branchdiff yard versions <id> [--json]` and `branchdiff yard restore <id> <version>`.

### Which folder do I run it in?

| Your code | Run `branchdiff yard` in | Notes |
|---|---|---|
| One repository | That repository | Its folder is the board; the repository is found by itself |
| A folder of repositories (`lms`, `ems`, `nginx-config` side by side) | The folder above them | Its direct child repositories become the board's repositories |
| Repositories spread around the disk, or a big folder where you want only some | Any folder, with or without git: run `branchdiff yard init` there | Pick the repositories and leave them where they are: `branchdiff yard init --add-repo api=~/code/api web=/work/web`, or add them later with `branchdiff yard repo add <name> --path <folder>`. The board and its checkouts live in that folder (`.branchdiff-yard/`, never committed) |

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
| Product manager (`pm`) | product work | initiative | discover, define (stops), prioritize, spec (stops; a product requirements document with acceptance criteria), launch, measure |
| Researcher (`research`) | studies and reports | study | brief (stops), method, collect, analyze, synthesize, report (stops; every claim cited, and an unsupported claim sends it back to analysis) |
| Designer | design work | design task | research, define (stops), ideate, design (with HTML or SVG mockups), critique (stops; sends it back to design until it is ready), handoff |

Every board but Developer says "folder" and "saved version" where a developer board says "repository" and "commit", names its cards its own way, and shows no code, diff or pull request parts; the demo tickets are for Developer boards only. A designer's mockups (HTML or SVG files in the ticket folder) open in the ticket's Files in a sealed frame: they show the layout, and any script in them never runs. A writer's pieces are files in the folder (the path the brief names, else `pieces/<id>.md`), so every save is a version you can bring back. Start any of them with `branchdiff yard init --role <id>` (add `--init-git` in a folder without git). Built-in steps are basic or thoughtful by plan, like every role's, and your own skills replace them stage by stage.

### Pull requests from the yard

The last Developer stage pushes the ticket's branch and opens a pull request, titled `<id>: <title>`, into the branch the ticket started from. It works out the host from the repository's `origin`: on GitHub it uses the GitHub CLI (`gh`), on Bitbucket the token you saved for branchdiff's Bitbucket commands, and on GitLab or any other host it pushes the branch and gives you the link to open the request yourself. A missing `gh` or token never stops the ticket: the branch is pushed and the stage says what to install. Change any of it for the whole board or one project (`--project <KEY>`), in **Setup → Pull requests** or from a terminal:

| Setting | Example | What it does |
| --- | --- | --- |
| `pr_title` | `"[{id}] {title}"` | The title; `{id}`, `{title}`, `{base}` (start branch) and `{target}` can be used |
| `pr_target` | `stage` | Open the request into this branch instead of the one the ticket started from |
| `pr_draft` | `true` | Open it as a draft (GitHub) |
| `pr_reviewers` | `alice,org/team` | Ask these people or teams to review (GitHub; Bitbucket adds its own default reviewers) |
| `pr_labels` | `yard,needs-review` | Add labels (GitHub) |
| `pr_push_only` | `true` | Only push the branch: your team opens pull requests itself |

```bash
branchdiff yard config --set pr_target=stage pr_draft=true          # whole board
branchdiff yard config --set pr_title="[{id}] {title}" --project WEB  # one project
branchdiff yard config --unset pr_target                             # back to the default
```

An AI tool does the same through the MCP `yard_settings` tool. Branch names are set separately: `yard repo set <name> --branch-template "{id}/{base}/v1/{slug}"`.

### Showcase videos from the board

A Developer board has a `showcase` stage after QA (in the `full` size, or add it to any ticket with `--with showcase`). It runs `branchdiff showcase` on the ticket's pictures (`ai/<id>/tests/<id>-screenshots/`) and its latest QA round, and the video lands in the ticket's Files. `showcase_video` (board or project) picks a plain video, or one your AI tool writes the words for (`ai`, one run), with subtitles and a voice. A plain video needs no AI tool and counts nothing. Nothing to show yet finishes the stage with a note; a missing FFmpeg or browser stops it with the install line. Any role can use it: add a stage and give it `default:showcase`, or put your own demo-video skill on the stage to replace it.

### Make your own role

Shape a board the way your team works (add a stage, change lanes, set each stage's skills), then save it as a kind of board of your own: **Setup → Save as a role**, or `branchdiff yard role save newsletter --label "Newsletter" --about "Weekly issue"`. Start a new board with it: `branchdiff yard init --role newsletter`. It lives in `~/.branchdiff/roles/newsletter.json`; send that file to someone and they add it with `branchdiff yard role add newsletter.json`. A role file holds stages, lanes, sizes, words and skill names only: never a path on your computer, a command or an account, and every file is checked before it is used (a name branchdiff ships, an unknown setting or a path is refused with the reason). Its built-in steps are those of the role it was made from. `branchdiff yard role list` shows every role, `role show <id>` one in full, `role remove <id>` deletes one of yours.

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

Sign the folder in once in a terminal, then give a profile that folder: in **Setup → AI accounts → Add a profile** (tool, name and folder; the sign-in command for your pick shows under the form) or `branchdiff yard worker set <name> --tool <tool> --account <folder>`. `branchdiff yard worker` prints each tool's variable, example folder and sign-in command; `--json` and the MCP `yard_workers` tool carry them as `accountTools`, with the folders found as `foundAccounts`. An AI agent adds an account with one call: read `foundAccounts`, then `yard_workers` `set {name, tool, account}` (or the same `yard worker set` command). Changing a profile's tool without a new folder drops its folder: a login folder belongs to the tool that signed it in, so give the new tool a folder of its own. A folder belongs to one tool, so `--account` needs `--tool` (a profile with no tool runs on the board's tool and your own login). Claude Code, Codex, Gemini and opencode have been checked to keep a second login apart; the variables for cursor, copilot and pi come from those tools' own documentation, so after adding one, check that its second account really is different. For any other tool (antigravity, grok), name the variable that tool reads for its login folder, in a terminal only: `branchdiff yard worker set <name> --tool grok --account <folder> --account-var <VARIABLE>` (a name that changes how programs start, such as `PATH` or `LD_PRELOAD`, is refused). Without it, a folder for that tool is refused and it runs on your own login. **Setup → AI accounts → Found on this computer** lists the login folders it already finds (`~/.claude-*`, `~/.codex-*` and the like) with one click to fill the form, and `branchdiff yard worker` prints them as ready-to-run commands. The folder is set only on the computer itself, never from a shared link: its settings run unattended, and its location is never sent to a phone or a chat.

A usage limit belongs to an account, not to the whole board. Give a profile **backups** and a ticket that hits its limit carries on at once on the first backup that is free, with its work kept (it counts as a new run for your branchdiff allowance). Once the reset time passes, one ticket tries the primary again and the rest return to it at their next stage. Tickets on other accounts are never held by it; a ticket whose accounts are all at their limit waits for the earliest return.

```bash
branchdiff yard worker default work --backups work2,work3      # for every ticket that names none
branchdiff yard project set SHOW --backups work2               # for one project ("none" = no backups)
branchdiff yard add --title "Landing page" --worker work --backups work2
branchdiff yard primary SHOW-1                                 # try the primary now, before its reset
```

On the board, the ticket drawer has **Runs on** and **Backups** (add, remove and reorder with the buttons), the new-ticket form has the same, and a card on a backup says `work hit its limit, resets 12:50 am; running on work2 until then` with **Use primary now**. `yard status` prints the same line.

### Order, conflicts and tidying up

A queued ticket that cannot start shows **Waiting** (it moves by itself: a limit, the network, a needed ticket still on its way, a free worker) or **Held** (it needs you: a needed ticket failed or was removed, a conflict, a sign-in) with one line of why that names the root cause (`APP-3 failed at build: retry it, or drop the dependency`); the drawer says what holds it, and `yard status --json` carries `state`, `why` and `held_by`. A busy machine or low memory shows as **Holding new starts** at the top of the board, not on a card. A ticket can wait for others (`yard edit APP-4 --needs APP-3`, or `--needs APP-3@build` to wait only until APP-3 has passed its build stage), and `yard chain` asks your AI tool which waiting tickets build on each other. A needed ticket's code comes with it: before every stage of APP-4, the branch of each needed ticket that is ready is merged into APP-4's checkout (never a rebase; a conflict undoes the merge and blocks the stage, naming the files, without counting a run), so APP-4 builds on APP-3's work. That needs a ticket in a checkout of its own; a ticket that works in your repo folder still waits but nothing is merged, and `yard edit` says so. A needed ticket that was skipped, failed, is blocked or was removed holds the ticket. A ticket that only follows another (`--follows` on `add` and `edit`) just starts after it is done, skipped or gone, with nothing merged and no hold. A waiting, held or approval-waiting ticket whose branch got commits made by hand since its last stage shows `N commits by hand` on its card. Two unfinished tickets that claim the same files (`--touches src/api`) or whose branches would not merge are not run side by side: the card offers **Wait for it** or **Run anyway** (`yard conflict APP-4 wait|run`).

`yard sync APP-3` copies the ticket's `ai/APP-3/` files both ways between your checkout and the ticket's, newest winning, and lists the commits on its branch. **Clear done** (`yard clear-done`) archives finished tickets; their branches and documents stay.

### Notifications and your own command

The board shows a desktop notification when a ticket needs your approval or an answer, is blocked, failed, held or waiting, is done, or moves to a backup account. A phone or laptop that has the board open can show the same events itself: see [Alerts on your phone or laptop](#alerts-on-your-phone-or-laptop). `yard config --set notify_on=gate,human,done` narrows the list; the events are `gate`, `human`, `blocked`, `failed`, `waiting`, `held`, `done`, `backup` and `stage` (every finished step, off unless you name it).

To be told somewhere else too, give it a command of your own from the terminal (the board page and AI tools over MCP cannot write one; Setup → Notify command shows it and has **Send a test**):

```bash
branchdiff yard config --set notify_cmd='notify-send "yard {id}" "{status}: {title}"'                                      # Linux
branchdiff yard config --set notify_cmd="osascript -e 'on run argv' -e 'display notification (item 1 of argv)' -e 'end run' '{id} {status}: {title}'"   # macOS
branchdiff yard config --test-notify
branchdiff yard config --unset notify_cmd
```

`{id}`, `{status}` (the event), `{title}`, `{stage}` and `{project}` are filled in. The line is split into arguments (quotes group words) and run **without a shell**, so ticket text stays one argument. **If your command calls a shell itself** (`sh -c "... {title}"`), that shell reads the ticket text as code: pass it as an argument instead. The command has 10 seconds, runs once, and what it prints goes to `.branchdiff-yard/notify.log`. It can only be set from the terminal on the computer the board runs on (tried there or from the board on that computer), and an imported board never brings one.

### Add tickets by dropping a file

Any editor, script or AI tool can add a ticket by saving a markdown file into `.branchdiff-yard/inbox/`, for example `inbox/csv-export.md`:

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

The running board takes it within a few seconds. With `start: true` it is queued; without, it waits in the Backlog. A file taken moves to `inbox/done/`; one that cannot be used moves to `inbox/failed/` with the reason in `<name>.error.txt`. While no board is running, `yard status` says how many wait.

Keys: `id`, `title` (else the file name), `scale`, `repos`, `needs` (or `deps`), `follows`, `touches`, `priority`, `bases`, `branches`, `stages`, `with`, `skip`, `start`, `project`, `worker`, `backups`, `note-<stage>`. Any other key is refused, as are links and files over 100 KB.

### Tell your other AI tools

`branchdiff yard snippet` prints a paragraph to paste into `AGENTS.md`, `GEMINI.md` or `CLAUDE.md`, so another tool knows how to add and follow tickets, and which commands need your say-so:

```bash
branchdiff yard snippet >> AGENTS.md
```

### Drive the board from a chat client

`branchdiff yard mcp` serves the board as MCP tools (status, actions including a worker's live view, stages, repositories, projects, worker profiles, settings, export, import, the team setup file). Run it in the board's folder, for example `claude mcp add yard -- branchdiff yard mcp`. Export and import only report what they would do unless asked to write. The status tool gives each ticket's `progress` (stages done of total, percent, stages left, `estimateSecs` with `null` for unknown, `unknownStages`, `lastActivityAt`) and a top-level `checkedAt`, so you can ask the chat "how far is it?" and get the numbers, the time left only when there is a basis for it, and when it was last read. Every result ends with `boardUrl`, `remoteUrl` and `needsYou`, as every command-line answer does, so the chat can always show you the board link and what is waiting for you without a second call.

### Move a board to another computer

```bash
branchdiff yard export --code                 # on this computer: one .tar.gz, branches included
branchdiff yard import board.tar.gz --dry-run # on the other: what it would do
branchdiff yard import board.tar.gz
```

On the board, the menu's **Export and import** does the same with checkboxes and a preview.

Imported tickets arrive paused: read them, then resume. Instruction and skill files outside the board folder, and account folders inside it, are not taken from an export; the report names each one.

Repositories are found by their remotes and first commit, so the folders may have other names. One that is not found is added with no folder: the board, `yard status` and `branchdiff doctor` show it, and its tickets wait (never fail) until you set it with `yard repo set <name> --path <folder>`, or import with `--map <name>=<folder>`. Choose what travels with `--include`, `--exclude` and `--tickets`. `--logs` adds stage logs and session transcripts, masked. The worker command, remote access and sign-in files are never included.

#### Start a board from a setup file

A setup file is a board without its work: projects, repositories (by what they are, not where), stages, settings, ticket templates, each repository's branch pattern and shared-file names, and where checkouts go. Use it to start the same kind of board on another computer, or for a new team member.

```bash
branchdiff yard export --setup --out setup.tar.gz          # on this computer
branchdiff yard init --from setup.tar.gz --dry-run          # on the other: what it would set up, and where each repository was found
branchdiff yard init --from setup.tar.gz --map api=~/work/api
```

`init --from` refuses a folder that already has a board and names the `yard import ... --include config` command that adds the setup to it instead. Nothing of the first computer travels: no folder paths, no install command (`setupCmd`), no `notify_cmd`, no worker command or account folder. A board that kept its checkouts in a folder of its own arrives with checkouts inside each repository, and the report says so. Imported branch patterns and shared-file names are checked as if you typed them; one that would be refused is left out and named. Settings a newer version wrote are left out and counted. Over the plan's limits the whole file is refused and nothing is written. On the board: **Setup** has **Save this setup** and **Start from a setup file** (it shows what it will do before you apply it), and an empty board offers the same.

### Share the board setup with your team

A team can keep one setup file, `branchdiff-yard.team.json`, at the root of a repository it shares. Not inside `.branchdiff-yard/`: that folder is each person's own board and is never committed. At the root, branchdiff finds the file by itself, and a change to it shows up in review like any other. Every teammate's board follows it: the same projects, repositories, stages, ticket templates, approvals, branch pattern, cost caps and instructions for the AI workers. Each person keeps their own folders, AI tool, accounts, notification command and install commands; none of those are ever in the file. Repositories are named by their remote (`github.com/acme/shop-api`), so each teammate's clones can be anywhere.

```bash
branchdiff yard team init                                   # write it from your board, with a note on every part; then commit it
branchdiff yard init --team ~/code/shop-api/branchdiff-yard.team.json --dry-run   # a teammate: what a new board would get
branchdiff yard init --team ~/code/shop-api/branchdiff-yard.team.json             # ...and start it
branchdiff yard team                                        # on any board: what the team file would change, and what stayed yours
branchdiff yard team sync                                   # follow it now
```

For a team that works in several repositories, put the file in any one of them (or a small shared one) and run `init --team` in the folder that holds your clones. A teammate who already has a board runs `branchdiff yard team sync --file <path>` once.

**What stays yours.** The first time you follow the file, the team's values are taken wherever yours differ, and the report lists your old values. After that, a setting you change stays yours: `yard team` lists it under "Yours, not the team's" next to the team's value. To take the team's value instead, use `yard team sync --take <setting>` (or `--take all`), or **Use the team's** on the board.

**Keeping in step.** When the board starts, it takes whatever changed in the file since last time (a `git pull` is enough). A setting the team removes goes back to the default, unless you changed it. A project the team removes stays on your board until you remove it yourself, since tickets may belong to it.

**What the file leaves out.** A plain `team init` writes only what your board set. Anything the file does not set follows each teammate's own value, or, if they set none, the built-in default of the branchdiff version they run. So two teammates on different versions can get different built-in stages. To give everyone the same steps, write the file with `yard team init --pin-workflow`. That also writes the stage list, lane names, scales and each stage's skills as your board runs them now, built-in ones included, under a note saying so. The cost is that a stage a newer branchdiff adds appears only once someone adds it to the file. Timers and limits are never pinned, so teammates keep getting branchdiff's improvements to them.

**Versions.** `"v": 1` is the version of the team file's format, not of branchdiff. A newer branchdiff keeps reading a `v: 1` file, because keys are only ever added. An older branchdiff given a file of a newer format refuses it and says to update, rather than reading half of it.

**Cost caps.** `maxTicketUsd` and `maxStageUsd` in the file are the most anyone spends. You may set a lower cap, never a higher one. `yard config --set max_ticket_usd=...` above the team's cap is refused and says why.

**Repositories not cloned yet.** These are added to your board with no folder, and their tickets wait. Clone the repository next to your other clones and it is found at the next sync. Or name its folder with `yard team sync --map web=~/code/shop-web`.

**Checking the file.** `yard team status` lists every value that was not taken and why (a misspelled key, a branch pattern that would be refused, a path outside the repository). It exits 1 when there is one, so CI can run it. The file is plain JSON: notes go in keys that start with `_` (`"_comment": "..."`), never in `//` lines.

**On the board.** **Setup** → **Team setup** shows the file, what following it would take, what stayed yours (each with **Use the team's**), repositories not found (with the command to copy), and problems in the file. It also has **Follow the team file**, **Take the team's changes**, **Make a team file from this board** and **Stop following** (`yard team leave`: your settings stay as they are). From a chat, ask your AI tool to "make a team setup file for this board": the yard skill and the MCP tool `yard_team` can write the file, check it and show you what following it changes.

### Moving between pages

Every page has a **Switch** button (grid icon) in its header menu row. Press `g s` or `Ctrl`/`Cmd`+`K` to open the same panel from the keyboard. It lists every branchdiff page running on the computer, grouped as **Boards** (with how many tickets need you), **Reviews and diffs**, **QA**, and **Stats, Guide and Changelog**. The page you are on is marked and the most recently used come first. Type to filter by repo, branch, PR or ticket. A click opens the page in the same tab; `Ctrl`/`Cmd`-click, middle-click or a long press opens a new tab. On a phone the panel is a full-height sheet with large rows; on a desktop it is a popover.

Over [phone and tablet remote access](#use-branchdiff-from-your-phone) every row links to the tailnet address and that page's own port, so two taps reach another board, review or QA round. A page that is not shared yet is greyed out and says so; share it with `branchdiff remote`. The panel also shows whether remote access is on, with a **Remote settings** link that opens the Remote dialog on the board.

### Where the time and money went

A ticket's **Stage times** section shows when it worked, waited for you, hit an account limit, was paused or queued, as one bar with a legend, a **Per board column** table, a **Per stage** table and **Every run and wait** (with the moments such as paused, approved or answered in each wait). **Accounts and spending** shows, per account, the tickets, runs (and how many ran as a backup), time, tokens, limits hit, last use and cost, and the cost per model. **Stage history** names the account of each run.

The header's **Usage** view (next to Board and Plan) has three panels, all following the project chip:

- **AI accounts and spending** — the same table over every ticket shown.
- **Time per board column** — for each column: Working (a worker ran one of its stages), Waiting (queued, held, for your approval or answer, an account limit, paused), In all, and its Share of all the time.
- **Time per ticket** — every ticket that has run, grouped by project (the repositories a ticket works in), with a one-line spend per account on each ("work $3.40 · personal $0.72"); tap a bar segment to see its step, a row to open the ticket.

An account is the worker profile that ran the stage; a run without one shows the tool's own config folder name (Claude Code's `CLAUDE_CONFIG_DIR`), otherwise the tool's name. Models and tokens come from Claude Code's result, and a run that never recorded them is shown as "not recorded", never guessed. For usage from reviews, QA and videos too, see [Where to see AI usage and cost](#where-to-see-ai-usage-and-cost).

Every chat message, note, question and code block has a **Copy** button (always visible on a touch screen), and text you select in the chat, the live view or the worker output is not replaced while you hold it. A fold you open or close inside a ticket stays that way across refreshes and when you reopen the ticket.

---
