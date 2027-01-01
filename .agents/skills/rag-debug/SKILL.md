---
name: rag-debug
description: Investigate a reproducible test or runtime failure within the current OpenSpec task or repository context.
---

# Systematic debugging

When this skill is active, output 🤖 at the start of the response.

Follow `docs/qa/openspec-execution.md` (Constrained execution). Helpers inherit the same constraints.

Inspect a command's source for writes **before** running it. For
`scripts/check-traceability.mjs`, the non-writing flags are
`--check-fresh` and `--stdout-only`. Default invocation and `--write`
regenerate `docs/qa/traceability-report.md`. `--check-fresh` is
documentation freshness (`docs` phase); `--phase full --stdout-only`
inspects `@trace` tags and does not execute tests. Skip generators in
read-only sessions. Use an isolated copy only when the request
explicitly permits it.

When the request is read-only investigation, reproduce with non-writing
commands, state one falsifiable hypothesis, and report. Do not add
tests, fix code, write evidence files, or restore files after a write.

When the request is an approved OpenSpec apply task, reproduce the
failure with the narrowest real command and capture the error,
environment and revision. Trace the data and call path to the failing
boundary before changing code. State one falsifiable hypothesis, run a
focused experiment, and revise the hypothesis from the result. Add a
regression test for a confirmed defect, then fix its cause and rerun
the failing command plus affected checks.

For PostgreSQL or ingestion failures, inspect the actual Flyway state, transaction boundary, tenant/workspace keys and worker retry behavior. Preserve evidence under `openspec/changes/<change>/evidence/` or the remediation ledger only when writes are permitted. Stop after three unsuccessful attempts on one finding, or earlier when retries provide no new evidence; report the blocker. Do not start a new specification or planning lifecycle without an actual scope change.
