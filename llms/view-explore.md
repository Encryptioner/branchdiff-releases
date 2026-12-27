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
