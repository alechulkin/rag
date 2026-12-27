# Current State

Running log of what the agent last did in this repo. Newest entry first. See [.cursor/rules/common/current-state.md](../.cursor/rules/common/current-state.md) for the maintenance rule.

## 2026-12-27T14:35:00+02:00

- **Timestamp of last agent action:** 2026-12-27T14:35:00+02:00
- **What was done by agent:**
  - Backfilled G4 evidence for **foundation-slice** (PR #10): `evidence/red-run.json` @ `17cdb48` (SpotBugs red), `evidence/green-run.json` @ `33d863b`
  - Added `evidence/g4-pr10-backfill.md` documenting red was `spotbugsMain`, not failing unit tests at that SHA
- **Current state:** `node scripts/check-slice-gates.mjs --slice foundation-slice` should pass handoff + red/green; no remediation ledger (no tracked review findings).
- **Next steps:** Continue foundation-slice After plan (ArchUnit task 4+, archive when complete).
- **Open questions / blockers:** none

## 2026-12-26T16:40:00+02:00

- **Timestamp of last agent action:** 2026-12-26T16:40:00+02:00
- **What was done by agent:**
  - Opened branch `spring-boot-4-upgrade` off `start-of-codex-migration` and upgraded to Spring Boot **4.2.1** (Framework 7.1.1 / Security 7.2.1)
  - Raised Gradle wrapper to **8.14.9**; adopted Boot 4 modular starters (`webmvc`, `flyway`, test starters)
  - Updated smoke-test auto-configure exclude class names for Boot 4 packages
  - Added OpenSpec change `spring-boot-4-upgrade`
- **Current state:** `./gradlew test build` passes locally. Task 2.3 (CI dependency-check on warmed NVD cache) still pending confirmation.
- **Next steps:** Open PR from `spring-boot-4-upgrade` into `start-of-codex-migration`; verify `backend-verify` dependency-check green on GitHub.

## 2026-12-26T14:20:00+02:00

- **Timestamp of last agent action:** 2026-12-26T14:20:00+02:00
- **What was done by agent:**
  - Bumped embedded Tomcat override to 10.1.59 in `build.gradle.kts` (August 2026 Tomcat CVE cluster on 10.1.57)
  - Removed obsolete CVE-2026-66299 suppression tied to Tomcat 10.1.57
- **Current state:** Tomcat-related dependency-check findings should clear; Spring Framework 6.2.19 / Boot 3.5.16 CVEs may still fail `dependencyCheckAnalyze` until Boot 4 or enterprise patches.
- **Next steps:** Re-run CI `backend-verify`; plan Spring Boot 4 upgrade separately if Spring CVEs remain.

## 2026-12-26T14:05:00+02:00

- **Timestamp of last agent action:** 2026-12-26T14:05:00+02:00
- **What was done by agent:**
  - Added tooling Spec DoD artifact `docs/specs/tooling_Codex_Harness_Migration_Spec.md` (OpenSpec validate + docs/ review with conflicts C1–C6 reported, not silently patched)
  - Linked Spec DoD into OpenSpec `codex-harness-migration` proposal/design/tasks/evidence
- **Current state:** Branch supports PR Spec checkbox for docs/tooling; product DoD rows remain N/A. Task 4.2 (fresh Codex session) still open.
- **Next steps:** Push to PR head `start-of-codex-migration-merge-main`; tick Spec on PR after validate evidence; keep other DoD boxes N/A/unchecked as applicable.

## 2026-12-26T13:50:00+02:00

- **Timestamp of last agent action:** 2026-12-26T13:50:00+02:00
- **What was done by agent:**
  - Moved Codex-only technique skills (`rag-tdd`, `rag-debug`, `rag-verify`, `rag-discovery`, `rag-review`, `ponytail-review`) from `.agents/skills/` to `.codex/skills/`
  - Updated `AGENTS.md` and `docs/qa/harness-sources.md` so Grok Build uses `.cursor/` skills and agents while Codex uses `.codex/skills/` for those techniques
- **Current state:** Shared platform skills remain in `.agents/skills/`. Grok Build should no longer catalog the migrated `rag-*` twins. Codex behavioral acceptance still pending.
- **Next steps:** Fresh Codex session skill discovery check; optional Grok Build session confirm reduced skill overlap.

## 2026-12-26T11:51:51+02:00

- **Timestamp of last agent action:** 2026-12-26T11:51:51+02:00
- **What was done by agent:**
  - Created OpenSpec change `codex-harness-migration` for the tooling-only migration; left `foundation-slice` unchanged
  - Replaced the untracked broad Superpowers wrapper with `rag-tdd`, `rag-debug` and `rag-verify`; kept Pocock discovery and separate review adaptations
  - Made `ponytail-review` explicit-only and updated `AGENTS.md`, `rag-change-workflow` and source attribution for OpenSpec-first routing
  - Ran OpenSpec strict validation, OpenAPI lint, documentation checks, YAML frontmatter validation and diff hygiene; recorded exact outcomes in the change evidence
- **Current state:** OpenSpec and existing CI gates remain authoritative. Cursor files and third-party hooks are untouched. Fresh-session behavior and active plugin inventory are still unverified.
- **Next steps:** Run the six fresh-session scenarios in `openspec/changes/codex-harness-migration/evidence/harness-validation.md`; obtain a separate read-only review; clean up Cursor only after acceptance.
- **Open questions / blockers:** `codex plugin list --json` stalled; the bundled skill validator lacks PyYAML, so Ruby YAML parsing was used. Slice G4 checks currently skip changes without red/green evidence.

## 2026-08-26T21:50:00+03:00

- **Timestamp of last agent action:** 2026-08-26T21:50:00+03:00
- **What was done by agent:**
  - PR #4 follow-up: rationale next to slice-plan traceability commands; After plans label Phase E gates; slice-plans README notes unsliced `--write`
- **Current state:**
  - Before/During/After + templates + runbook agree on unsliced traceability write
- **Next steps:** open/merge `docs/fix-runbook-traceability` PR
- **Open questions / blockers:** Module_Boundaries §6 doc-hygiene — `docs/Solution_Architecture.md` §4.1 AV-on-API; BA Analysis §7.3.d “ClamAV synchronously before ack”; PRD §01 §11 “worker pool model” open. Related: SAD §9.2 ArchUnit still says `worker.pipeline`/`worker.eval` (canonical: `documents.pipeline`/`evaluation`)

## 2026-08-26T21:15:00+03:00

- **Timestamp of last agent action:** 2026-08-26T21:15:00+03:00
- **What was done by agent:**
  - Aligned runbook + slice plans: traceability `--write` / `--check-fresh` unsliced (matches CI freshness)
  - Made Module_Boundaries §6 drift pointer concrete in open questions below
- **Current state:**
  - Operator docs consistent on traceability commands; Related documents footer on runbook
- **Next steps:** keep using unsliced `--phase docs|full --write` before `--check-fresh`
- **Open questions / blockers:** Module_Boundaries §6 doc-hygiene still open — `docs/Solution_Architecture.md` §4.1 AV-on-API sequence; BA Analysis §7.3.d “ClamAV synchronously before ack”; PRD §01 §11 “worker pool model” still listed open. Related: SAD §9.2 ArchUnit text still says `worker.pipeline`/`worker.eval` (canonical Module_Boundaries §2: `documents.pipeline`/`evaluation`). Solo maintainer approval waiver if no second reviewer

## 2026-08-14T12:45:00+03:00

- **Timestamp of last agent action:** 2026-08-14T12:45:00+03:00
- **What was done by agent:**
  - Added `docs/qa/slice-plans/` templates + README; filled `01-foundation-{before,during,after}.md`
  - Runbook: `/opsx-apply` is During, not Before; copy templates only when a slice starts
- **Current state:**
  - Iterative slice cadence in place; slices 2–6 plans not pre-written
- **Next steps:** execute `docs/qa/slice-plans/01-foundation-before.md` (spec doc 1.1–1.4), then During `/opsx-apply`
- **Open questions / blockers:** Module_Boundaries §6 doc-hygiene still open — `docs/Solution_Architecture.md` §4.1 AV-on-API sequence; BA Analysis §7.3.d “ClamAV synchronously before ack”; PRD §01 §11 “worker pool model” still listed open. Related: SAD §9.2 still references `worker.pipeline`/`worker.eval`. Solo maintainer approval waiver if no second reviewer

## 2026-08-14T12:26:00+03:00

- **Timestamp of last agent action:** 2026-08-14T12:26:00+03:00
- **What was done by agent:**
  - Replaced `docs/qa/slice-implementation-runbook.md` with numbered A–F checklist; commands inline; Phase G per-slice extras
- **Current state:**
  - Operator checklist is the numbered runbook; existing links from quality-gates / capability plan / README still valid
- **Next steps:** follow Phase A for `foundation-slice` (tasks 1.1–1.4), then `/opsx-apply`
- **Open questions / blockers:** Module_Boundaries §6 doc-hygiene still open — `docs/Solution_Architecture.md` §4.1 AV-on-API sequence; BA Analysis §7.3.d “ClamAV synchronously before ack”; PRD §01 §11 “worker pool model” still listed open. Related: SAD §9.2 still references `worker.pipeline`/`worker.eval`. Solo maintainer approval waiver if no second reviewer

## 2026-08-14T12:15:00+03:00

- **Timestamp of last agent action:** 2026-08-14T12:15:00+03:00
- **What was done by agent:**
  - Added `docs/qa/slice-implementation-runbook.md` — operator guide for slices 1–6 (spec → implement → evidence → CI → merge)
  - Cross-linked from `docs/checklists/quality-gates.md`, `docs/mvp-capability-plan.md`, `README.md`
- **Current state:**
  - Runbook live; foundation still 0/69 tasks; implementation not started
- **Next steps:** follow runbook §4 — `feat/foundation-slice`, spec doc tasks 1.1–1.4, then `/opsx-apply foundation-slice`
- **Open questions / blockers:** cross-doc drift from Module_Boundaries §6 still unfixed; solo maintainer approval waiver on branch protection if no second reviewer

## 2026-08-06T17:45:00+03:00

- **Timestamp of last agent action:** 2026-08-06T17:45:00+03:00
- **What was done by agent:**
  - Established minimum trusted loop: fixed traceability `--check-fresh` (no rewrite), CI slice gates + manifest + evidence upload, `scripts/check-*.mjs` additions, `.cursor/hooks.json` + `block-no-verify`, CODEOWNERS + branch-protection doc, remediation ledger, OpenSpec apply verify-before-`[x]`, drift fixes (ADR count, coverage 70%, G0, foundation prompt, task count 69), disabled broken epic/harness commands
  - Verified locally: manifest, links, golden-seed, slice-gates, traceability fresh, openspec strict, openapi lint (9 warnings), block-no-verify unit smoke
- **Current state:**
  - Docs-phase trusted loop enforceable in CI + local scripts; foundation implementation still 0/69; backend CI still commented (needs Gradle)
  - Human merge gate documented; GitHub branch protection + real CODEOWNERS `@OWNER` still require admin action outside repo
- **Next steps:** replace `@OWNER` in CODEOWNERS; enable branch protection; start foundation-slice with verify-before-checkbox; activate `backend-verify` in same commit as Gradle wrapper
- **Open questions / blockers:** cross-doc drift from Module_Boundaries §6 still unfixed; Mermaid CI step not re-run in this session

## 2026-08-06T16:09:47+03:00

- **Timestamp of last agent action:** 2026-08-06T16:09:47+03:00
- **What was done by agent:**
  - Added project MCP config `.cursor/mcp.json` (remote Context7 at `https://mcp.context7.com/mcp`; optional `CONTEXT7_API_KEY` via env — no literal secret)
  - Implemented `docs/plans/context7-mcp-integration.md`; skill tool names already match upstream (`resolve-library-id`, `query-docs`) — no skill edit
  - Smoke-tested via `ctx7` CLI (MCP not yet loaded in this agent session): resolved `/spring-projects/spring-boot`, docs from `/websites/spring_io_spring-boot_3_5` returned current Spring Boot 3.5 snippets
- **Current state:**
  - Context7 wired at project level for Cursor; keyless OK (lower rate limits)
  - Reload Cursor MCP (Settings → MCP) needed before `GetMcpTools`/CallMcpTool see `context7` in-session
- **Next steps:** reload Cursor MCP; export `CONTEXT7_API_KEY` only if rate limits block work
- **Open questions / blockers:** none for this plan; cross-doc drift from Module_Boundaries §6 still unfixed

## 2026-08-05T21:10:00+03:00

- **Timestamp of last agent action:** 2026-08-05T21:10:00+03:00
- **What was done by agent:**
  - Added `scripts/check-red-green-evidence.mjs` and `scripts/check-handoff-fresh.mjs` (G4 slice evidence)
  - Fixed `scripts/check-traceability.mjs` archive-awareness (`openspec/changes/archive/YYYY-MM-DD-<slice>/`)
  - Noted per-slice golden-seed authoring rule in `docs/eval/README.md` lifecycle; updated `docs/checklists/quality-gates.md` planned-tooling section
- **Current state:**
  - G4 evidence scripts live; traceability no longer silently skips archived changes
  - `foundation-slice` still active (not archived); red/green evidence files not yet written
- **Next steps:** foundation-slice implementation; write red/green evidence before claiming G4
- **Open questions / blockers:** cross-doc drift from Module_Boundaries §6 still unfixed (SAD §4.1 AV placement, BA §7.3.d, PRD §01 §11)

## 2026-08-05T20:58:00+03:00

- **Timestamp of last agent action:** 2026-08-05T20:58:00+03:00
- **What was done by agent:**
  - Added `docs/checklists/quality-gates.md` — G0–G8 gate checklist adapted from external finup template to this repo (Gradle/npm command sets, plan §5 DoD alignment, G0–G3 marked passed)
  - Dropped template parts conflicting with plan §4 exclusions (CI-scheduled eval runs, TS eval harness) or lacking BRD/NFR backing (recordings, vision-verify, trajectory-eval)
- **Current state:**
  - Gate doc live; G4 references two planned scripts (`check-red-green-evidence.mjs`, `check-handoff-fresh.mjs`) owned by foundation slice
  - Known limitation flagged: `check-traceability.mjs` not archive-aware — fix before archiving `foundation-slice`
- **Next steps:** foundation-slice implementation; add the two planned scripts before first red run
- **Open questions / blockers:** cross-doc drift from Module_Boundaries §6 still unfixed (SAD §4.1 AV placement, BA §7.3.d, PRD §01 §11)

## 2026-08-05T20:46:00+03:00

- **Timestamp of last agent action:** 2026-08-05T20:46:00+03:00
- **What was done by agent:**
  - Signed `docs/mvp-capability-plan.md` §7: Alex Chulkin as Product owner and Tech lead (both ☑ approved, 2026-08-05)
  - Status DRAFT → APPROVED; foundation-slice unblocked for implementation
- **Current state:**
  - MVP capability plan approved; dual PO/TL role noted in sign-off notes
  - `foundation-slice` OpenSpec change may begin (66 tasks, 0 done)
- **Next steps:** start foundation-slice implementation
- **Open questions / blockers:** cross-doc drift from Module_Boundaries §6 still unfixed (SAD §4.1 AV placement, BA §7.3.d, PRD §01 §11)

## 2026-08-05T16:30:00+03:00

- **Timestamp of last agent action:** 2026-08-05T16:30:00+03:00
- **What was done by agent:**
  - Plan §6 items 2–7 implemented: PR template, traceability tooling + report, golden seed (70 cases), benchmark scaffold, E2E journey map, coverage policy
  - CI updated: traceability + golden-seed checks in docs-verify; Playwright + JaCoCo PR comment staged in commented jobs
  - Foundation-slice specs tagged with matrix row IDs; tasks 9.10–9.11 added for coverage + Playwright
  - Plan §6 all items marked done; ingestion-slice prerequisite note added for benchmark gate
- **Current state:**
  - All docs-phase CI gates green locally (links, traceability, golden-seed, redocly, openspec)
  - §6 open dependencies resolved; only plan §7 sign-off remains before foundation implementation
- **Next steps:** plan sign-off; then foundation-slice implementation
- **Open questions / blockers:** plan §7 sign-off pending

## 2026-08-05T15:45:00+03:00

- **Timestamp of last agent action:** 2026-08-05T15:45:00+03:00
- **What was done by agent:**
  - Filled `.github/workflows/ci.yml` (was empty): docs-phase gates (redocly OpenAPI lint, openspec strict, link check, mermaid render, gitleaks) + commented backend/frontend battery for foundation slice
  - Added `scripts/check-doc-links.mjs`; fixed 7 OpenAPI 3.1 errors (`Idempotency-Key` header-vs-parameter in `common.yaml`/`documents.yaml`; `nullable:` → `type: [x, 'null']` in admin/common/documents/search)
  - Marked plan §6 item 1 done in `docs/mvp-capability-plan.md`
- **Current state:**
  - `redocly lint --extends=minimal`, `openspec validate --all --strict`, link check: all green locally; workflow YAML parses
  - Mermaid CI step unverified locally (sandbox has no Chrome) — verify on first CI run
- **Next steps:** plan §6 items 2–7 (PR template next); commit + push to see first CI run
- **Open questions / blockers:** gitleaks-action needs `GITLEAKS_LICENSE` if repo moves to an org

## 2026-08-05T13:55:00+03:00

- **Timestamp of last agent action:** 2026-08-05T13:55:00+03:00
- **What was done by agent:**
  - Created `docs/mvp-capability-plan.md`: ownership matrix (one module per PRD acceptance criterion), slice DAG, phased delivery order, scope, per-slice Definition of Done, sign-off table (pending)
- **Current state:**
  - Plan is DRAFT, awaiting product-owner/tech-lead sign-off (§7); `foundation-slice` OpenSpec change implementation blocked on it
  - Plan §6 lists missing resources with gathered requirements: CI workflow (file empty), PR template (empty), traceability tooling, golden question seed set, benchmark harness, E2E suite, coverage tooling
- **Next steps:** review plan §6 items and decide which resources to create
- **Open questions / blockers:** sign-off pending; cross-doc drift from Module_Boundaries §6 still unfixed (SAD §4.1 AV placement, BA §7.3.d, PRD §01 §11)

## 2026-08-04T21:08:41+03:00

- **Timestamp of last agent action:** 2026-08-04T21:08:41+03:00
- **What was done by agent:**
  - Migrated AGENTS.md tech-stack/architecture/API/workflow sections into `.agents/skills/rag-*`
  - Added `.cursor/agents/rag-code-reviewer.md`; rewrote `.coderabbit.yaml` for course review; added `openspec/.gitignore`
- **Current state:**
  - AGENTS.md points at on-demand skills; handoff log + CodeRabbit/reviewer agent files ready to commit
- **Next steps:** none
- **Open questions / blockers:** none

## 2026-08-04T19:41:00+03:00

- **Timestamp of last agent action:** 2026-08-04T19:41:00+03:00
- **What was done by agent:**
  - Updated `.cursor/rules/common/current-state.md` entry template to include timestamp/what-done/current-state/next-steps/open-questions
  - Updated `docs/current-state.md` entries to match new required fields
- **Current state:**
  - Current-state maintenance rule aligned with requested fields
  - `docs/current-state.md` contains newest-first handoff entries
- **Next steps:** none
- **Open questions / blockers:** none

## 2026-07-18T16:02:00+03:00

- **Timestamp of last agent action:** 2026-07-18T16:02:00+03:00
- **What was done by agent:** Added `.cursor/rules/common/current-state.md` (rule + entry format); created `docs/current-state.md`
- **Current state:** Rule + log file exist
- **Next steps:** none
- **Open questions / blockers:** none
