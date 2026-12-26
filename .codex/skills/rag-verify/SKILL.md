---
name: rag-verify
description: Verify an OpenSpec task or slice with real repository checks and record decisive evidence before completion.
---

# Verification before completion

When this skill is active, output 🤖 at the start of the response.

Resolve the task's acceptance criteria and affected surfaces. Run the focused proving command, then applicable commands from `docs/qa/verification-manifest.json` and `docs/qa/slice-implementation-runbook.md`. Record exact commands, exit codes, revision and decisive output in the existing evidence path. Distinguish a passed check from a skipped, unavailable or unrun check. A seed schema check does not prove live RAG evaluation.

Keep OpenSpec task state unchanged until its focused check passes. Report failed checks as findings; remediate and rerun affected checks. At slice close, run the slice evidence gates and request a separate read-only review. Do not archive, merge or deploy through this skill. CI remains authoritative for its own gate results.
