# branchdiff-skills

Four Claude Code skills for the [`branchdiff`](https://www.npmjs.com/package/@encryptioner/branchdiff) CLI:

| Skill | Slash command | What it does |
|-------|---------------|--------------|
| `branchdiff-review` | `/branchdiff-review` | Reads the current diff, posts inline review comments with severity tags. |
| `branchdiff-resolve` | `/branchdiff-resolve` | Reads open review threads, applies the requested code changes, marks threads resolved. |
| `branchdiff-qa` | `/branchdiff-qa` | Runs QA on a change: tests a ticket's cases against the running app, records evidence, files findings and fixes what is allowed. |
| `branchdiff-showcase` | `/branchdiff-showcase` | Turns a ticket, its screenshots and QA results into a narrated demo, guide or honest-review video. |
| `branchdiff-yard` | `/branchdiff-yard` | Runs the ticket board: queues tickets and works each through spec, plan, build, review and QA. |
| `branchdiff-team` | `/branchdiff-team` | Runs an AI team: gives it one instruction, shows you its plan and what needs you, and brings back the report. |
| `branchdiff-context` | `/branchdiff-context` | Gathers this machine's AI-assistant memories and instruction files into one portable context file. |

The review, resolve and qa skills are short stubs over the `branchdiff` CLI. Review and resolve work against a running `branchdiff` session (local web UI) or a GitHub, Bitbucket or GitLab (waiting for the next release) PR URL. They read their steps from `branchdiff skill show`, so updating the CLI updates them. `branchdiff-context` needs no branchdiff install.

## Install

**Recommended — from a terminal** (the in-chat `/plugin marketplace add` prompt only takes a bare source, no `--sparse` support):

```bash
claude plugin marketplace add Encryptioner/branchdiff-releases --sparse .claude-plugin plugins
claude plugin install branchdiff-skills@branchdiff
```
the `--sparse` flag skips this repo's unrelated `apt/` package pool

**Inside a Claude Code chat session (simpler, full clone):**

```text
/plugin marketplace add Encryptioner/branchdiff-releases
/plugin install branchdiff-skills@branchdiff
```

**Outside Claude Code (via `curl`, no Node required):**

```bash
curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- branchdiff-review
curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- branchdiff-resolve
curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- branchdiff-qa
curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- all
```

**Other agents (opencode, Codex CLI, Gemini CLI, OpenClaw, ...):**

These skills are plain `SKILL.md` files per the cross-agent Agent Skills standard, so the `curl` installer works for any agent that reads them — pass `--agent <name>`:

```bash
curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- --agent opencode branchdiff-review
```

See [`install-skill.sh`](../../install-skill.sh) for the full list of known agents and directories.

## Prerequisites

The skills shell out to the `branchdiff` CLI. Install it once:

```bash
npm install -g @encryptioner/branchdiff@latest
```

For PR URLs you also need either `gh` (GitHub), `BITBUCKET_USERNAME` + `BITBUCKET_API_TOKEN` (Bitbucket), or `GITLAB_TOKEN` (GitLab, waiting for the next release; a self-managed GitLab also needs `GITLAB_HOST`).

## Source of truth

These files are generated from the `branchdiff` CLI; do not edit them here.

## License

MIT — see [LICENSE.md](https://github.com/Encryptioner/branchdiff-releases/blob/master/LICENSE.md).
