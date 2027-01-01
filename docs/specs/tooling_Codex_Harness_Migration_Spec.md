# Codex Harness Migration — Tooling Specification

**Change:** `codex-harness-migration` (`openspec/changes/codex-harness-migration/`)  
**Kind:** docs/tooling (not a product delivery slice)  
**Matrix rows:** none  
**Status:** **SUPERSEDED (2027-01-01).** Grok Build is the sole required harness. Task 4.2 remains unchecked. This file preserves the original Spec DoD review. Active routing now lives in `AGENTS.md` and `docs/qa/harness-sources.md`.
([docs/mvp-capability-plan.md §5](../mvp-capability-plan.md#5-definition-of-done-per-slice); [PR template](../../.github/pull_request_template.md))

Authoritative sources for this review: `docs/BRD.md`, `docs/NFR.md`,
`docs/adr/`, `docs/mvp-capability-plan.md`, `docs/qa/slice-implementation-runbook.md`,
`AGENTS.md`, existing OpenSpec changes. On conflict with `docs/`, report — do
**not** silently patch BRD/NFR/ADRs or product specs.

---

## 1. Purpose and scope

Make Codex the owner of the OpenSpec change lifecycle while keeping Grok
Build/Cursor integration working. Add Codex-only technique skills under
`.codex/skills/`. Keep shared platform skills in `.agents/skills/`. Retain
`.cursor/` until Grok Build has an equivalent and fresh-session validation
passes.

**In scope**

- OpenSpec change `codex-harness-migration` with `skip_specs: true`
- Codex skills: `rag-tdd`, `rag-debug`, `rag-verify`, `rag-discovery`,
  `rag-review`, `ponytail-review`
- Dual-agent routing in `AGENTS.md` and `docs/qa/harness-sources.md`
- Evidence under `openspec/changes/codex-harness-migration/evidence/`

**Out of scope**

- Product matrix rows (`FND-*`, `ING-*`, …)
- OpenAPI, Flyway, ArchUnit, application code
- Cursor cleanup / removal of `.cursor/`
- Filling ADR-019 or closing Module_Boundaries §6 drift

---

## 2. OpenSpec validation (DoD Spec, part 1)

Command (must stay green before merge):

```bash
npx --yes @fission-ai/openspec@1.7.0 validate --all --strict
```

Expected: `codex-harness-migration` and `foundation-slice` pass. Record exact
output in `openspec/changes/codex-harness-migration/evidence/harness-validation.md`.

This change intentionally sets `skip_specs: true` (no delta capability specs).
That is a **reported** deviation from product-slice DoD wording that assumes
delta specs — see §3.1. It is not a silent rewrite of the capability plan.

---

## 3. Review against `docs/` (DoD Spec, part 2)

### 3.1 Conflicts / deviations reported (not patched)

| ID | Finding | Sources | Disposition |
|---|---|---|---|
| C1 | Plan §5 DoD item 1 assumes `docs/specs/<NN>_<Slice>_Spec.md` and OpenSpec delta specs for a **product slice**. This change is tooling-only with `skip_specs: true` and no matrix rows. | `docs/mvp-capability-plan.md` §5; `openspec/changes/codex-harness-migration/.openspec.yaml` | **Reported.** This file is the tooling equivalent of the slice spec doc. Product DoD items Traceability / Contract / Schema / Tests / Protected rules / Slice gate are **N/A** for this PR (PR template: tick only what applies). Do **not** invent delta specs or matrix coverage. |
| C2 | Module_Boundaries §6 / SAD ArchUnit package naming drift (`worker.pipeline` / `worker.eval` vs canonical `documents.pipeline` / `evaluation`) remains open. | `docs/Module_Boundaries.md` §6; `docs/Solution_Architecture.md`; prior `docs/current-state.md` entries | **Reported, out of scope.** Not introduced by this change. Do not silently “fix” canonical docs here. |
| C3 | ADR-019 remains **Proposed** (awaiting ingestion benchmark). Older text sometimes spoke as if all ADR-001..019 were accepted. | `docs/adr/019-pgvector-index-parameters.md`; `AGENTS.md` Sources of Truth | **Reported.** `AGENTS.md` already states ADR-019 is proposed. No ADR status change in this PR. |
| C4 | Dual OpenSpec skill trees (`.codex/skills/openspec-*` and `.cursor/skills/openspec-*`) are identical copies today; future drift is a maintenance risk. | `AGENTS.md`; `docs/qa/harness-sources.md` | **Reported, accepted for dual-agent.** Cleanup of `.cursor/` blocked until Grok Build validation (task 4.2). |
| C5 | `.codex/config.toml` holds machine-local IntelliJ MCP (`127.0.0.1`). Unusual for shared harness config. | `.codex/config.toml` | **Reported.** Kept intentionally for now; may move to gitignore later. Not a `docs/` conflict. |
| C6 | `gradle.properties` adds `org.gradle.tooling.parallel=true` in the same branch as the harness migration. Unrelated to OpenSpec/Codex skills. | `gradle.properties` | **Reported as unrelated inclusion.** Left as-is; do not treat as harness requirement. |

### 3.2 Alignments confirmed (no conflict)

- OpenSpec remains sole owner of proposals / plans / tasks / archive (`AGENTS.md`, runbook, this change’s design).
- CI + `docs/qa/verification-manifest.json` remain authoritative executable gates (NFR §7.1 trust model; skills may not declare skips passed).
- No BRD/NFR requirement text changed.
- `foundation-slice` OpenSpec artifacts untouched.
- Protected rules in `AGENTS.md` unchanged; technique skills instruct preserving tenant isolation, permission filtering, provider policy, audit.

### 3.3 Docs this change may edit

Allowed without claiming product-slice closure:

- `AGENTS.md` (routing only)
- `docs/qa/harness-sources.md` (new provenance)
- `docs/current-state.md` (log)
- `.agents/skills/rag-change-workflow/SKILL.md` (build guidance truth)
- This tooling spec

Forbidden in this change: silent edits to BRD, NFR, accepted ADRs, Database_Schema, OpenAPI, or `docs/specs/01_Foundation_Spec.md` to “make harness work.”

---

## 4. Acceptance for PR Spec checkbox

Tick **Spec** on the PR when all hold:

1. `npx --yes @fission-ai/openspec@1.7.0 validate --all --strict` exits 0.
2. This file is merged with §3 conflicts listed (C1–C6) — none silently resolved in canonical `docs/` product sources.
3. PR body cites this spec and the OpenSpec change; remaining DoD rows marked N/A where appropriate for docs/tooling.

Fresh Codex behavioral scenarios (OpenSpec task 4.2) are **not** required to tick Spec. As of 2027-01-01 they are also **not** a prerequisite for Grok Build development. Task 4.2 stays unchecked. Equivalent Grok Build behavioral validation is pending a fresh session and is required before independent harness-cleanup acceptance.
