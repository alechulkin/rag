---
name: rag-verify
description: Verify an OpenSpec task or slice with real repository checks and record decisive evidence before completion.
---

# Verification before completion

When this skill is active, output 🤖 at the start of the response.

Follow `docs/qa/openspec-execution.md` (Constrained execution and
evidence classes). Helpers inherit the same constraints.

Resolve the task's acceptance criteria and affected surfaces. Run the focused proving command, then applicable commands from `docs/qa/verification-manifest.json` and `docs/qa/slice-implementation-runbook.md`. Record exact commands, exit codes, revision, scope, test counts and evidence class (`fresh`, `up-to-date`, `restored from cache`, `skipped`, `historical`, `static`, `BLOCKED`, `NOT RUN`) under `openspec/changes/<change>/evidence/` only when writes are permitted. Never infer a fresh test run from a new invocation or old `TEST-*.xml`. When a fresh Gradle rerun is required and permitted, use `--rerun-tasks --no-build-cache`. Under no-install or offline constraints, verify pre-existing tool paths and versions; skip `npx --yes`; report BLOCKED or NOT RUN if the pinned tool is unavailable. Do not claim a prior installation without evidence. A skip is not a pass. `--check-fresh` is not full `@trace` coverage. A seed schema check does not prove live RAG evaluation. Isolated copies only when the request explicitly permits them.

Keep OpenSpec task state unchanged until its focused **fresh** check passes. Report failed checks as findings; remediate and rerun affected checks only when the request is an apply task. At slice close, run the slice evidence gates and request a separate read-only review. Do not archive, merge, deploy, publish, or sign off through this skill. CI remains authoritative for its own gate results.
