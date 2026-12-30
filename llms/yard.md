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

### Moving between pages

Every page has a **Switch** button (grid icon) in its header menu row. Press `g s` or `Ctrl`/`Cmd`+`K` to open the same panel from the keyboard. It lists every branchdiff page running on the computer, grouped as **Boards** (with how many tickets need you), **Reviews and diffs**, **QA**, and **Stats, Guide and Changelog**. The page you are on is marked and the most recently used come first. Type to filter by repo, branch, PR or ticket. A click opens the page in the same tab; `Ctrl`/`Cmd`-click, middle-click or a long press opens a new tab. On a phone the panel is a full-height sheet with large rows; on a desktop it is a popover.

Over [phone and tablet remote access](#use-branchdiff-from-your-phone) every row works too, so two taps reach another board, a review, a QA round or Stats. A page that is not shared yet is shared when you tap it. The panel also shows whether remote access is on, with a **Remote settings** link that opens the Remote dialog on the board.

### Where the time and money went

A ticket's **Stage times** section shows when it worked, waited for you, hit a usage limit, was paused or queued, as one bar with a legend, a **Per lane of the board** table, a **Per stage** table (with AI runs and tokens: in, out and cached, or "not reported" where your AI tool does not say) and **Every run and wait** (with the moments such as paused, approved or answered in each wait). **Accounts and spending** shows, per account, the tickets, runs (and how many ran as a backup), time, tokens, limits hit, last use and cost, and the cost per model. **What happened** names the account of each run.

The header's **Usage** view (next to Board and Plan) has three panels, all following the project chip:

- **AI accounts and spending** — the same table over every ticket shown.
- **Time per lane** — for each lane: Working (a worker ran one of its stages), Waiting (queued, held, for your approval or answer, a usage limit, paused), In all, and its Share of all the time.
- **Time per ticket** — every ticket that has run, grouped by project (the repositories a ticket works in), with a one-line spend per account on each ("work $3.40 · personal $0.72"); tap a bar segment to see its stage, a row to open the ticket.

An account is the account profile that ran the stage; a run without one shows the tool's own config folder name (Claude Code's `CLAUDE_CONFIG_DIR`), otherwise the tool's name. Models and tokens come from Claude Code's result, and a run that never recorded them is shown as "not recorded", never guessed. For usage from reviews, QA and videos too, see [Where to see AI usage and cost](#where-to-see-ai-usage-and-cost).

Every chat message, note, question and code block has a **Copy** button (always visible on a touch screen), and text you select in the chat, the live view or the worker output is not replaced while you hold it. A fold you open or close inside a ticket stays that way across refreshes and when you reopen the ticket.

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

---
