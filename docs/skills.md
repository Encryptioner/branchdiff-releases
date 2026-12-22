# Agent skills

This repo ships seven agent skills (`branchdiff-review`, `branchdiff-resolve`, `branchdiff-qa`, `branchdiff-showcase`, `branchdiff-yard`, `branchdiff-team`, `branchdiff-context`). `SKILL.md` is an open format that Claude Code, opencode, Codex CLI, Gemini CLI, Cursor and others read, so while the plugin is Claude-only, the `curl` installer works for any of them.

## Where things live

```
.claude-plugin/marketplace.json        # Claude Code marketplace manifest (top-level)
plugins/branchdiff-skills/
  .claude-plugin/plugin.json           # Plugin manifest
  README.md                            # Plugin landing doc
  skills/
    branchdiff-review/SKILL.md         # Skill 1 (rendered)
    branchdiff-resolve/SKILL.md        # Skill 2 (rendered)
    branchdiff-qa/SKILL.md             # Skill 3 (rendered)
    branchdiff-showcase/SKILL.md       # rendered
    branchdiff-yard/SKILL.md           # rendered
    branchdiff-team/SKILL.md           # rendered
    branchdiff-context/SKILL.md        # Skill 4 (rendered)
install-skill.sh                       # curl|sh installer at repo root — the live no-Node path
packages/skills-cli/                   # @encryptioner/branchdiff-skills — NOT published to npm
  package.json
  bin/skills.js                        # CLI entry — fetches SKILL.md via raw URL
  README.md
```

## Generated files

The `SKILL.md` files are generated from the CLI; do not edit them here. All but `branchdiff-context` are short stubs that run `branchdiff skill show <type>`, so their steps follow the installed CLI and stay current after `branchdiff update`. `branchdiff-context` is self-contained and works without the CLI.

## Install paths — single artifact

All methods point at the **same** `plugins/branchdiff-skills/skills/<name>/SKILL.md` files. There is no duplication.

| Path | Status | User command | Pulls from |
|------|--------|--------------|------------|
| Claude plugin | Live | `claude plugin marketplace add Encryptioner/branchdiff-releases --sparse .claude-plugin plugins` (terminal) then `claude plugin install branchdiff-skills@branchdiff` — or the in-chat `/plugin marketplace add ...` + `/plugin install ...` equivalents (full clone, no `--sparse` support there) | Sparse clone of `.claude-plugin/` + `plugins/branchdiff-skills/` (terminal path only) |
| curl shell | Live | `curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh \| sh -s -- <name>` | `raw.githubusercontent.com/.../plugins/branchdiff-skills/skills/<name>/SKILL.md` |
| npx CLI | **Not published** | `npx @encryptioner/branchdiff-skills add <name>` (won't resolve until published) | Same raw URL as curl, once live |

`--sparse` works only with the terminal command `claude plugin marketplace add`, not the in-chat `/plugin marketplace add` prompt.

## Multi-agent install (opencode, Codex CLI, Gemini CLI, ...)

The `curl` path (and the not-yet-published `npx` CLI, once it exists) accepts `--agent <name>` (or `BRANCHDIFF_SKILL_AGENT`), resolved by a small known-agent table in `install-skill.sh` / `bin/skills.js`:

| Agent | Resolved directory |
|-------|---------------------|
| `claude` (default) | `~/.claude/skills` |
| `opencode` | `$XDG_CONFIG_HOME/opencode/skills` (opencode follows XDG; also reads `~/.claude/skills`, so this only matters if there's no `.claude` dir) |
| `agents` | `~/.agents/skills` — tool-neutral fallback location (Gemini CLI reads this as an alias; likely others per the open standard) |
| `codex` | `~/.agents/skills` (Codex's documented location) |
| `gemini` | `~/.gemini/skills` |
| `antigravity` | `~/.gemini/config/skills` |
| `copilot` | `~/.copilot/skills` (GitHub Copilot) |
| `grok` | `~/.grok/skills` (Grok Build, which replaces the Cursor CLI) |
| `pi` | `~/.pi/agent/skills` |
| `openclaw` | `~/.openclaw/skills` — best-effort |

Cursor is project-scoped only (`.cursor/skills`, no home dir) — set `BRANCHDIFF_SKILL_DEST=.cursor/skills` directly.

These installers install for your user. For a project-level install use `branchdiff skill add --target`.

Both installers honor:

| Var | Default | Purpose |
|-----|---------|---------|
| `BRANCHDIFF_SKILL_AGENT` | `claude` | Target agent (table above) |
| `BRANCHDIFF_SKILL_DEST` | *(derived from agent)* | Target directory — overrides agent lookup entirely |
| `BRANCHDIFF_SKILL_REF`  | `master`           | Git ref to pull from (use a tag to pin) |
| `BRANCHDIFF_SKILL_REPO` | `Encryptioner/branchdiff-releases` | Source repo |

Example — pin a release tag and install into a project-local skills dir:

```bash
BRANCHDIFF_SKILL_DEST=./.claude/skills \
BRANCHDIFF_SKILL_REF=v1.6.0 \
  curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- all
```

Example — install into opencode explicitly:

```bash
curl -fsSL https://encryptioner.github.io/branchdiff-releases/install-skill.sh | sh -s -- --agent opencode all
```
