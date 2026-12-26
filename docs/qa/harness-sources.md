# Codex harness sources and boundaries

OpenSpec's existing skills in `.codex/skills/` (Codex) and `.cursor/skills/` (Grok Build/Cursor) own the `spec-driven` change lifecycle. The Codex-only technique skills below live under `.codex/skills/` so Grok Build does not duplicate them from `.agents/skills/`. Shared platform guidance (`rag-architecture`, `rag-change-workflow`, and the rest of the Skills table in `AGENTS.md`) remains in `.agents/skills/`. Each adaptation is project guidance, not a copy of a third-party package. Sources are MIT licensed at the pinned revision. No third-party plugin, hook or installation script is required.

| Local skill | Pinned upstream source | Adaptation |
|---|---|---|
| `rag-discovery` | [Matt Pocock skills, MIT](https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb/skills) | `grill-with-docs`, `domain-modeling`, `codebase-design`, `improve-codebase-architecture` and `retro` inform the current OpenSpec change and canonical glossary. No new glossary or design lifecycle. |
| `rag-tdd` | [Superpowers test-driven-development, MIT](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development) | Focused red/green evidence for an OpenSpec task; preserves existing user code. No bootstrap or implementation plan. |
| `rag-debug` | [Superpowers systematic-debugging, MIT](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging) | Reproduction, hypothesis and bounded remediation using repository commands. The upstream npm polluter script is not installed. |
| `rag-verify` | [Superpowers verification-before-completion, MIT](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion) | Real commands and evidence from the existing verification manifest; OpenSpec owns task state. |
| `rag-review` | [Superpowers requesting-code-review, MIT](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review) | Separate read-only checker against approved requirements. No mandatory subagent, branch or PR workflow. |
| `ponytail-review` | [Ponytail skills, MIT](https://github.com/DietrichGebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/skills) | Explicit-only read-only complexity review. No plugin hooks, automatic mode or `ponytail-task-to-pr`. |

`using-superpowers`, `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development` and `finishing-a-development-branch` are excluded from this project harness. The broad local `superpowers-implementation` wrapper was removed. Cursor skills, scripts and fixtures remain available until fresh-session compatibility checks pass.

## Validation and rollback

Validate every changed skill with the installed skill-creator validator or a local YAML parser, then run `npx --yes @fission-ai/openspec@1.7.0 validate --all --strict` and the applicable commands in `docs/qa/verification-manifest.json`. Check active Codex plugins and hooks in a fresh session. Use the six scenarios in `openspec/changes/codex-harness-migration/evidence/harness-validation.md` to confirm that OpenSpec owns artifacts, Superpowers supplies only techniques, and Ponytail remains read-only. Record observed commands and results there. A skill or hook conflict blocks Cursor cleanup.

Rollback by removing the Codex technique skills under `.codex/skills/rag-*` and `.codex/skills/ponytail-review` and their root routing. Keep the updated build guidance, existing OpenSpec skills (`.codex/skills/openspec-*` and `.cursor/skills/openspec-*`), shared `.agents/skills/`, OpenSpec changes, CI gates and Cursor files. Do not revert unrelated working-tree files such as `gradle.properties` or `.codex/config.toml`.
