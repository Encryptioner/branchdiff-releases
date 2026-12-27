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
