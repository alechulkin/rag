## Status

**SUPERSEDED (2027-01-01).** Grok Build is the sole required execution harness. Codex compatibility is no longer a project requirement. This change remains incomplete: task 4.2 is unchecked because the original Codex behavioral scenarios were not executed. Do not archive this change as implemented. Historical decisions below are preserved. See `evidence/supersession.md`.

## Why

Codex currently has OpenSpec skills alongside Cursor-era guidance and an unfinished set of third-party adaptations. The broad Superpowers wrapper and automatic Ponytail routing create competing lifecycle and review behavior.

## What Changes

- Keep the existing Codex OpenSpec skills as the sole change lifecycle.
- Replace the broad Superpowers wrapper with focused, project-local TDD, debugging and verification skills.
- Keep Pocock discovery guidance local and restrict Ponytail to explicit, read-only simplicity review.
- Update root routing, provenance and current-state documentation; validate skill discovery and existing quality gates.
- Retain Cursor files and all existing CI checks until behavioral validation supports cleanup.

## Capabilities

No application behavior or product specification changes. This tooling and instruction migration uses `skip_specs: true`; BRD, NFR, accepted ADRs and existing OpenSpec capability specs remain authoritative.

## Impact

`AGENTS.md`, `.codex/skills/` (Codex technique skills), `docs/qa/`, `docs/current-state.md`, tooling spec `docs/specs/tooling_Codex_Harness_Migration_Spec.md`, and this OpenSpec change. Shared `.agents/skills/` entries unchanged except `rag-change-workflow`. No production code, API contract, database schema, hook or CI workflow changes.

## Spec DoD

PR **Spec** checkbox: OpenSpec `validate --all --strict` must pass; conflicts found while reviewing against `docs/` are listed in the tooling spec (§3) and must not be silently patched into BRD/NFR/ADRs.
