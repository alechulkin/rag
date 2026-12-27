---
name: rag-debug
description: Investigate a reproducible test or runtime failure within the current OpenSpec task or repository context.
---

# Systematic debugging

When this skill is active, output 🤖 at the start of the response.

Reproduce the failure with the narrowest real command and capture the error, environment and revision. Trace the data and call path to the failing boundary before changing code. State one falsifiable hypothesis, run a focused experiment, and revise the hypothesis from the result. Add a regression test for a confirmed defect, then fix its cause and rerun the failing command plus affected checks.

For PostgreSQL or ingestion failures, inspect the actual Flyway state, transaction boundary, tenant/workspace keys and worker retry behavior. Preserve evidence in the current OpenSpec task or remediation ledger. Stop after three unsuccessful attempts on one finding, or earlier when retries provide no new evidence; report the blocker. Do not start a new specification or planning lifecycle without an actual scope change.
