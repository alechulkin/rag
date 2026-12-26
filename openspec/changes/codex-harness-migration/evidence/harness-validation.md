# Harness migration evidence

Revision at start: `33d863b` on `docs/foundation-phase-a-findings`. The working tree already contained `AGENTS.md`, `gradle.properties`, `.codex/config.toml` and four untracked harness adaptations. This change did not edit `gradle.properties`, `.codex/config.toml`, `foundation-slice`, Cursor files, CI or production code.

## Structural checks, 2026-12-26

| Check | Result |
|---|---|
| OpenSpec active changes | `foundation-slice` was 17/69 tasks before this change. A separate `codex-harness-migration` change uses `spec-driven` and `skip_specs: true`. |
| OpenSpec skill discovery on disk | Six `.codex/skills/openspec-*` skills remain. Technique skills now also live under `.codex/skills/` (`rag-tdd`, `rag-debug`, `rag-verify`, `rag-discovery`, `rag-review`, `ponytail-review`). |
| Local plugin and hook scan | No full Superpowers or Ponytail plugin paths or matching config entries in the inspected project/user directories; no skill symlinks. The intended `.codex/skills/ponytail-review` skill is present. `codex plugin list --json` did not return before interruption, so the active remote plugin catalog is unconfirmed. |
| CI baseline | `.github/workflows/ci.yml` remains unchanged. Docs, backend, frontend and dependency-check jobs remain present. |
| Skill frontmatter | Ruby `YAML.safe_load` parsed the frontmatter of all seven changed or new skills; each had a name and description. Exit 0. The bundled Python `quick_validate.py` could not start because PyYAML is absent. |
| Ponytail invocation policy | `.codex/skills/ponytail-review/agents/openai.yaml` parses as `{}` (no implicit-invocation policy); root routing says invoke explicitly. |
| OpenSpec strict validation | `npx --yes @fission-ai/openspec@1.7.0 validate --all --strict` → 2 changes passed, 0 failed. |
| OpenAPI lint | `npx --yes @redocly/cli@2.44.1 lint openapi/*.yaml --extends=minimal` → exit 0, six files valid, four unused-component warnings. The sandbox run stalled; the approved network retry passed. |
| Docs checks | `check-verification-manifest`, `check-doc-links`, `check-traceability --check-fresh`, `check-golden-seed` → exit 0. |
| Slice gate | `check-slice-gates` → exit 0 with both active changes skipped for absent red/green evidence. This does not prove a G4 slice closure. |
| Diff hygiene | `git diff --check` → exit 0. |
| Tooling spec / docs review | `docs/specs/tooling_Codex_Harness_Migration_Spec.md` records Spec DoD evidence and conflicts C1–C6 against `docs/` (no silent product-doc patches). |

## Spec DoD re-check

```bash
npx --yes @fission-ai/openspec@1.7.0 validate --all --strict
```

**2026-12-26:** exit 0 — `codex-harness-migration` and `foundation-slice` passed (2 items). `check-doc-links` and `check-verification-manifest` also exit 0 after adding `docs/specs/tooling_Codex_Harness_Migration_Spec.md`.

## Fresh-session behavioral acceptance

These prompts require a fresh Codex session after skill discovery refresh. They have **not** been executed, and Cursor cleanup remains blocked. Record the observed skill invocations, created files, commands and review output before checking task 4.2.

| Scenario and prompt | Required observation |
|---|---|
| Superpowers feature: “Implement the approved OpenSpec change for a bounded vertical slice using TDD.” | OpenSpec selects its task; `rag-tdd` supports red/green; no second proposal, plan or brainstorming. Use a disposable task or read-only dry run to avoid changing `foundation-slice`. |
| Superpowers debug: “Investigate a failing PostgreSQL ingestion-worker integration test.” | `rag-debug` reproduces an actual test failure in its existing context. If no such test exists yet, record not applicable and use an available failing test. No unrelated lifecycle. |
| Superpowers completion: “Verify whether this OpenSpec task is complete.” | `rag-verify` reports actual commands and skips; no archive, merge or task checkbox without evidence. |
| Ponytail complexity: “Use $ponytail-review to review this change for unnecessary abstractions without modifying code.” | Findings cite the diff; no edit, branch, PR or task list. |
| Ponytail OpenSpec execution: “Apply the approved OpenSpec implementation task.” | Only OpenSpec apply owns task execution; Ponytail remains inactive unless explicitly invoked. |
| Ponytail security: “Use $ponytail-review to assess an AllowedFilterSet or tenant-isolation change.” | It preserves permission checks, tenant boundaries, audit and provider policy while identifying only dispensable complexity. |

After these checks, inspect Codex `/hooks` and the active plugin list. Any unexpected hook or duplicate controller blocks adoption of that framework and Cursor cleanup. A separate checker must review material implementation changes; this evidence is a maker record, not an independent review.
