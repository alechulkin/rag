# .claude/rules

Module-scoped architecture rules for Claude Code and compatible agents.
Each file has `paths:` frontmatter and applies only to matching module code.

## Precedence

1. **`docs/` + `openapi/`** — canonical source of truth. On any conflict, docs win.
2. **`.claude/rules/`** — architecture invariants scoped per module (this folder).
3. **`.cursor/rules/`** — language/style conventions (Java, React, TypeScript, Python, common).

`AGENTS.md` (repo root) is the cross-tool entry point and links to all three.

## Tool applicability

- These files apply in Claude Code / agents that read `.claude/rules/` `paths:` frontmatter.
- Grok Build's Agents Window does not auto-attach `paths:` frontmatter. They remain authoritative architecture invariants: load the matching file when implementing or reviewing that module. They are not Codex leftovers. Do not delete this directory by name.
- Cursor's own engine reads `.cursor/rules/*.mdc` (`globs:` / `alwaysApply:`) — it does not auto-attach these. Nested `.cursor/rules/*.md` are style guidance. Do not duplicate this folder there.

## Files

| Rule | Scope |
|---|---|
| `policy-module.md` | `policy` (access + provider-gate + budget) |
| `search-module.md` | `search` (sole pgvector/FTS path) |
| `ai-provider-module.md` | `ai.provider` (SDK isolation) |
| `audit-module.md` | `audit` (append-only, single writer) |
| `documents-module.md` | `documents` (mgmt/pipeline/connector wall) |
| `rag-chat-evaluation-modules.md` | `rag`, `chat`, `evaluation` |
| `admin-module.md` | `admin` (RBAC data, notification, retention) |
| `web-module.md` | `web` (controllers, ProblemDetails, rate limit) |
| `worker-runtime-module.md` | `worker.runtime` (queue lease semantics) |
