## Status

**SUPERSEDED (2027-01-01).** The dual-harness goal is no longer the intended architecture. Grok Build is the sole required harness. Portable technique skills move to `.agents/skills/`. Canonical OpenSpec skills remain in `.cursor/skills/`. Task 4.2 stays unchecked. Equivalent Grok Build behavioral validation replaces Codex acceptance and is pending a fresh session. Historical decisions below are preserved.

## Context

See `proposal.md`. Six OpenSpec skills already exist in `.codex/skills/`; one application change is active. The Gradle, frontend and documentation CI gates already run independently. The untracked local `superpowers-implementation` wrapper duplicates OpenSpec apply, while root guidance automatically routes Ponytail into review.

## Goals / Non-Goals

**Goals:** One change lifecycle, focused supporting techniques, explicit complexity review, independently enforced gates and source attribution.

**Non-Goals:** Application architecture changes, new CI infrastructure, full third-party plugins, third-party hooks, automatic PR creation or Cursor cleanup before validation.

## Decisions

1. Keep generated OpenSpec Codex skills and the `spec-driven` schema unchanged. This preserves current tasks and artifacts. A separate application capability spec is unnecessary for tooling-only changes, so this change sets `skip_specs: true`. PR Spec DoD is satisfied by OpenSpec strict validation plus `docs/specs/tooling_Codex_Harness_Migration_Spec.md` (conflicts reported, not silently patched into product docs).
2. Keep the project-local Pocock adaptation as `rag-discovery` under `.codex/skills/`. It writes conclusions into the existing OpenSpec change and uses the canonical glossary. Installing Pocock's whole package would add unrelated skills and document outputs.
3. Replace the broad Superpowers wrapper with `rag-tdd`, `rag-debug` and `rag-verify` under `.codex/skills/`. Their procedures adapt the pinned upstream skills without bootstrap, plan, subagent, branch or completion controllers. Merge the useful review brief into `rag-review` in the same tree.
4. Keep one local `ponytail-review` skill under `.codex/skills/` and require explicit invocation. Remove automatic routing. Do not install the plugin or execute its lifecycle hooks. Grok Build keeps `.cursor/` skills and agents instead of these Codex-only copies.
5. Keep existing CI and verification scripts as the authoritative executable checks. Agent skills record commands and outcomes but cannot declare skipped checks passed.

## Risks / Trade-offs

- Codex skill discovery and invocation policy may be cached in an existing session → validate in a fresh session before Cursor cleanup.
- A user-level plugin or hook could be installed outside this repository later → inspect the active Codex plugin and hook inventory during acceptance.
- A review by the implementer is not independent → require a separate read-only checker, or record review pending.
- The current slice gate skips active changes without evidence → treat such a result as a skip, and require explicit evidence checks before slice closure.

## Migration and rollback

Keep Cursor files and the existing OpenSpec skills. Validate local skill metadata, OpenSpec strict validation, docs checks and representative workflow prompts. If a supporting skill causes competing artifacts or hook behavior, remove its routing first and use the repository-specific procedure. Revert only the project-local harness changes if needed; never rewrite the active `foundation-slice` artifacts.
