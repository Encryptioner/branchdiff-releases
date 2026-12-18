## Part 5 · Integrate

Connect branchdiff to GitHub and Bitbucket: view PRs, sync comments both ways, and drive the full PR lifecycle (approve, request changes, merge) from the toolbar or the terminal.

---

## Platform integrations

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
3. Click **Push to PR** — each single-comment thread is posted as an inline review comment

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

- **Green dot** — thread is synced with the remote PR (was pushed or pulled from it)
- **Amber dot** — thread has not yet been pushed to the PR

Click the badge for per-thread actions: **Push this thread** (push only this one), **Pull all from PR**, or **Sync all**. The dot updates automatically after each operation — no page reload needed.

**Sync status bar:**

The dialog always shows a status bar at the top: green ("✓ All local threads are synced with the PR") or amber ("● N thread(s) not yet pushed to PR"). This reflects the actual database state and persists across close/reopen — you never need to re-run an operation just to see the current status.

**First-open preview ("N new"):**

The first time you open the PR sync dialog in a session, branchdiff runs a dry-run pull against the remote. If any remote threads or replies aren't local yet, the pull section shows an amber **N new** chip and a hint like `2 new threads · 5 new replies · click Pull to fetch`. Once you pull, the chip clears. This answers "is a pull necessary right now?" without you having to actually run the operation.

**Push before Request Changes:**

The Request Changes confirm dialog includes a **"Push N pending comments to PR first"** checkbox, on by default. With it checked, branchdiff posts every unsynced local thread before submitting the review — reviewers see your full local context alongside the changes-requested action. Uncheck it to submit the review without pushing first.

**General PR comments:**

Pull also imports PR-level comments (overall comments not tied to a file or line). On GitHub these are issue comments on the PR thread; on Bitbucket they are PR comments without an inline position. They appear in the **General Comments** panel alongside any general comments you've written locally. General comments cannot be pushed back to the PR as inline review comments. When you push, inline file comments are posted first and any general comment last — on both platforms — so the general summary sits at the top of the PR's comment activity.

**Review bodies (GitHub only):**

Pull also imports the note attached to an approve/request-changes/comment review — real feedback that would otherwise only show as a state icon. It appears in the **General Comments** panel like any other comment, and the reviewer badge's tooltip shows the same text on hover. Bitbucket's approve/request-changes action carries no body at the API level, so this is GitHub-only.

**PR description and remote-resolved state:**

The PR description shows in the sync dialog under the title, for both GitHub and Bitbucket. A thread already marked resolved on the remote platform (GitHub's review-thread resolve, Bitbucket's comment resolution) shows a **Resolved on remote** badge locally, distinct from branchdiff's own resolve status — so you can tell a thread someone closed out on the PR itself from one still open there.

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

# Or a config file instead
mkdir -p ~/.branchdiff
echo '{"bitbucket":{"username":"...","apiToken":"..."}}' > ~/.branchdiff/credentials.json
chmod 600 ~/.branchdiff/credentials.json
```

**Viewing and Syncing Bitbucket PRs**

View a Bitbucket PR by pasting its URL:

```bash
branchdiff https://bitbucket.org/workspace/repo/pull-requests/123
```

Push and pull review comments identically to GitHub — click the PR number button in the toolbar. Bitbucket comments sync seamlessly with your local review threads. The **Sync All** button, **per-thread sync badge** (amber/green dot), **sync status bar**, and **general PR comment pull** all work identically to GitHub.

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
5. Edit the title or add a description, then click **Create Pull Request**. The description field has a **Write/Preview** toggle (preview renders the markdown exactly as branchdiff's comment view does — click any image in it to open fullscreen with zoom) and an **Insert** row with **Commit history** and **Change map** buttons that append the branch's commits or the current [change map](#the-change-map-how-this-change-works) to the end of the description as editable markdown — mermaid on GitHub, an uploaded image on Bitbucket for the map; re-clicking either button updates its existing block instead of duplicating it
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
| **Sync Comments**          | Open the comment sync dialog (Pull, Push, and Sync All)                                                                                                                                                                                                                                                                                         | No                                                                             |
| **Open in Browser**        | Open PR on GitHub/Bitbucket                                                                                                                                                                                                                                                                                                                     | Opens in new tab                                                               |

**GitHub** uses the `gh` CLI for all operations (requires `gh auth login`). **Bitbucket** uses the REST API (requires configured credentials).

After any action, the toolbar automatically refreshes to reflect the updated PR state (e.g., a merged PR updates its status).

### CLI Commands for PR, Sync & Session

Everything in [Managing PRs — Lifecycle Actions](#managing-prs-lifecycle-actions) and the sync dialog above is also available from the terminal — same actions, same effect on the PR, just without opening a browser. Commands target a running branchdiff instance via HTTP — they work from any directory.

**Targeting** — all commands accept `--port <n>` (specific port), `--pid <n>` (specific PID), or default to the instance for the current git repo. When multiple instances exist for the same repo, the command lists matches and asks you to specify with `--port`.

#### PR lifecycle

```bash
branchdiff pr info                              # show PR status for current branch
branchdiff pr info --branch feat                # lookup PR for a specific branch
branchdiff pr create --title "Fix bug" \
  --source feat --dest main                     # create a PR
branchdiff pr merge                             # merge (uses repo default strategy)
branchdiff pr merge --strategy squash           # squash or rebase
branchdiff pr approve                           # approve the PR
branchdiff pr approve --comment "LGTM"          # approve with comment (GitHub + Bitbucket)
branchdiff pr request-changes --comment "Fix X" # request changes
branchdiff pr close                             # close without merging
branchdiff pr reopen                            # reopen a closed PR
branchdiff pr draft                             # convert to draft
branchdiff pr ready                             # mark ready for review
branchdiff pr edit --title "New title"          # edit PR title
branchdiff pr edit --body "New description"     # edit PR body
branchdiff pr comment --body "Nice work"        # add a general PR comment
```

Platform (GitHub/Bitbucket) is auto-detected from the running instance's remotes. When both are configured, use `--platform github` or `--platform bitbucket` to disambiguate.

#### Comment sync

```bash
branchdiff sync push                            # push local threads to remote PR
branchdiff sync pull                            # pull remote PR comments into session
branchdiff sync push-thread <id>                # push one thread (8-char id prefix is enough)
branchdiff sync push --port 5392                # target a specific instance
```

Push shows created/updated/skipped counts. Pull shows new threads, new replies, and skipped duplicates.

**Every comment shows its file:line and review commit — locally and once pushed.** An inline comment's first message carries a `` `file:line` · reviewed at `<sha>` `` line under the body (shown in the local UI, and appended when `sync push`/`push-thread` sends it to GitHub/Bitbucket). A general comment (not tied to a file/line) instead carries the review commit plus a `file:line` list of the inline findings pushed in the same batch, since it has nothing of its own to anchor to. This is display-only — the footer is never written into the stored comment body, so it never duplicates on a re-push and stays out of exports. Replies don't carry it, only a thread's first comment.

**Resolved and dismissed threads sync too.** Push reaches every thread with a local change — resolving or dismissing a thread (with its summary reply), editing a comment, replying as the agent, or deleting a comment all mark that thread for the next push — so the resolution rationale and any dismissal decision reach the PR for other reviewers, not just open-thread comments. A reply pulled _from_ the PR is the one case that doesn't re-queue, since it's already there. GitHub and Bitbucket both receive the root comment and its replies the same way. A pushed resolved or dismissed thread is also **closed on the PR**, not just its text — the same push that lands the summary reply marks the PR thread resolved (GitHub review threads resolve, Bitbucket comments resolve), so other reviewers see the rationale _and_ the thread stops demanding attention. This mirror is best-effort alongside the comment push; it never fails the push itself.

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
