---
name: rag-tdd
description: Use test-driven development for one approved OpenSpec implementation task in this RAG repository.
---

# Focused TDD

When this skill is active, output 🤖 at the start of the response.

OpenSpec apply selects the task and owns its checkbox. Follow `docs/qa/openspec-execution.md`. Read its acceptance criterion and applicable contracts. Add or select a focused behavior test, run it, and confirm the failure is caused by the missing behavior. Record the command, exit status, test counts and evidence class under `openspec/changes/<change>/evidence/`. Then implement the smallest change that passes the same test and rerun it. When a fresh Gradle rerun is required, use `--rerun-tasks --no-build-cache`. Refactor only within that task, keeping all tests green.

Respect existing user work: a missing red run does not authorize deleting working code. If code already implements the behavior, write a regression test and explain why a new red run is unavailable. If G4 requires distinct red and green Git revisions and those revisions are unavailable, report the evidence as pending. Do not create commits to manufacture evidence. Use integration tests for tenant, permission, provider policy and database behavior when a unit test would miss the boundary. Follow `docs/qa/slice-implementation-runbook.md` and `docs/qa/verification-manifest.json` for evidence and broader checks. Return verification to OpenSpec before marking a task complete. Do not create a second plan or task list. Behavior-first TDD evidence is not interchangeable with static-analysis, integration, documentation, or RAG evaluation evidence.
