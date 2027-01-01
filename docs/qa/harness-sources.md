# Grok Build harness sources and boundaries

Grok Build is the sole required execution harness. OpenSpec skills in
`.cursor/skills/openspec-*` own the `spec-driven` change lifecycle.
Portable technique skills live in `.agents/skills/`. Shared platform
guidance (`rag-architecture`, `rag-change-workflow`, and the rest of the
Skills table in `AGENTS.md`) also remains in `.agents/skills/`. Each
adaptation is project guidance, not a copy of a third-party package.
Sources are MIT licensed at the pinned revision. No third-party plugin,
hook or installation script is required.

| Local skill | Location | Pinned upstream source | Adaptation |
|---|---|---|---|
| `rag-discovery` | `.agents/skills/` | [Matt Pocock skills, MIT](https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb/skills) | `grill-with-docs`, `domain-modeling`, `codebase-design`, `improve-codebase-architecture` and `retro` inform the current OpenSpec change and canonical glossary. No new glossary or design lifecycle. |
| `rag-tdd` | `.agents/skills/` | [Superpowers test-driven-development, MIT](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development) | Focused red/green evidence for an OpenSpec task; preserves existing user code. No bootstrap or implementation plan. |
| `rag-debug` | `.agents/skills/` | [Superpowers systematic-debugging, MIT](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging) | Reproduction, hypothesis and bounded remediation using repository commands. The upstream npm polluter script is not installed. |
| `rag-verify` | `.agents/skills/` | [Superpowers verification-before-completion, MIT](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion) | Real commands and evidence from the existing verification manifest; OpenSpec owns task state. |
| `rag-review` | `.agents/skills/` | [Superpowers requesting-code-review, MIT](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review) | Separate read-only checker against approved requirements. No mandatory subagent, branch or PR workflow. |
| `ponytail-review` | `.agents/skills/` | [Ponytail skills, MIT](https://github.com/DietrichGebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/skills) | Explicit-only read-only complexity review. No plugin hooks, automatic mode or `ponytail-task-to-pr`. |

`using-superpowers`, `brainstorming`, `writing-plans`, `executing-plans`,
`subagent-driven-development` and `finishing-a-development-branch` are
excluded from this project harness. The broad local
`superpowers-implementation` wrapper was removed.

Canonical OpenSpec execution overlay: `docs/qa/openspec-execution.md`
(including CLI resolution, constrained execution, evidence classes, and
no-install tool resolution). Active OpenSpec routes resolve the pinned
CLI with `node scripts/resolve-openspec.mjs`. After OpenSpec skill
regeneration, re-apply that overlay to `.cursor/skills/openspec-*` and
`.cursor/commands/opsx-*.md`. Leave `generatedBy` as generator
provenance.

Grok Build discovery actually used in this repository:

| Surface | Location | Notes |
|---|---|---|
| Skills | `.cursor/skills/`, `.agents/skills/` | Loaded on demand from skill descriptions |
| Commands | `.cursor/commands/` | No `/caveman` or `/ponytail` commands |
| Agents | `.cursor/agents/` | Project reviewer: `rag-code-reviewer` |
| Hooks | `.cursor/hooks.json` only | Caveman tracker hooks are not registered |
| Architecture invariants | `.claude/rules/` | Intentional shared content; not auto-attached |
| Style | `.cursor/rules/` | Nested `*.md` are guidance, not auto-loaded |

Ponytail and Caveman remain explicit-only. Pocock (`rag-discovery`) and
Superpowers adaptations (`rag-tdd`, `rag-debug`, `rag-verify`,
`rag-review`) stay inside OpenSpec. Java, Python tooling, and
React/TypeScript skills remain. No new framework, hooks, or skills.

The Codex harness migration (`openspec/changes/codex-harness-migration/`)
is **superseded**. Task 4.2 remains unchecked. Historical evidence stays
in that change directory.

## Retired and replaced capabilities

Intentional retirement is distinct from equivalent replacement.

| Capability group | Disposition | Replacement or note |
|---|---|---|
| PRP planning and execution commands | Replaced | OpenSpec propose/apply/archive |
| Generic `plan` / `plan-prd` / `feature-dev` / `multi-*` / `orch-*` | Replaced | OpenSpec change + tasks; no second task list |
| Epic orchestration commands | Intentionally retired | Out of approved project scope |
| Unrelated language commands (Go, Rust, C++, Flutter, Kotlin, Vue) | Outside approved project scope | Java, Python tooling, React/TypeScript remain |
| FastAPI rules and `/fastapi-review` | Outside approved project scope | Python remains developer/eval tooling, not a runtime API |
| Legacy session save/resume/sessions | Partially replaced | `docs/current-state.md` and OpenSpec evidence; no session manager |
| Autonomous loop controls (`loop-*`, `santa-loop`) | Intentionally retired | Slice runbook and explicit OpenSpec apply |
| Cost reporting | Intentionally retired | No equivalent |
| Model routing | Intentionally retired | No equivalent |
| Jira automation | Intentionally retired | No equivalent |
| Vercel deployment skill | Outside approved project scope | Do not introduce Vercel |
| Manufacturing scheduling skill | Outside approved project scope | Not job/worker scheduling |
| MCP server development guidance | Intentionally retired | Existing Context7 MCP client config remains in `.cursor/mcp.json` |
| Hookify / generic hook management | Previously disabled / retired | Project hooks only via `.cursor/hooks.json` |
| Harness audit command | Previously disabled | Independent checker + verification manifest |
| Instinct learning commands | Partially retired | `learn` / `learn-eval` remain; export/import/status removed |
| Codex compatibility tree (`.codex/`) | Intentionally retired | Portable skills moved to `.agents/skills/`; OpenSpec kept in `.cursor/skills/` |
| Dual OpenSpec skill copies | Replaced | One canonical `.cursor/skills/openspec-*` set |

Unused ECC commands removed in the earlier cleanup are not claimed as
migrated when they were discontinued.

## Validation and rollback

Validate every changed skill with a local YAML parser, then run the
applicable commands in `docs/qa/verification-manifest.json`. Unconstrained
trusted-loop validation may use
`npx --yes @fission-ai/openspec@1.7.0 validate --all --strict`. Under
no-install or offline constraints, resolve the CLI with
`node scripts/resolve-openspec.mjs --constrained`, reuse that invocation,
skip `npx --yes`, and report BLOCKED or NOT RUN with expected and
observed versions if the pinned tool is unavailable. Use the Grok Build
scenarios in the harness remediation report. Record observed commands,
exit status, and evidence class. Do not treat file discovery as
behavioral acceptance.

Rollback of Codex retirement: restore `.codex/` from git history only if
a later decision reinstates Codex. Keep OpenSpec changes, CI gates,
`.cursor/` OpenSpec and language skills, and `.agents/skills/`.
