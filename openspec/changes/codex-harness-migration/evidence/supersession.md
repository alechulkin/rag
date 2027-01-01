# Supersession record — Codex harness migration

Date: 2027-01-01
Decision owner: project owner (tooling strategy)
OpenSpec change: `codex-harness-migration`
Task 4.2 status: **unchecked** — not completed, not waived as passed

## Decision

Grok Build is the sole required AI engineering harness. Codex compatibility
is no longer a project requirement. The dual-harness migration may stop
incomplete.

This record does **not**:

- mark task 4.2 or any other incomplete task complete
- claim the six Codex behavioral scenarios ran
- classify this change as successfully implemented
- archive the change
- accept the earlier Cursor cleanup retroactively

## What remains true

- Historical proposal, design, tasks, and `harness-validation.md` stay in
  place.
- Task 4.2 still describes the original Codex acceptance gate. It was not
  executed.
- Equivalent Grok Build behavioral validation is required before harness
  cleanup can be independently accepted. That runtime validation is
  pending a fresh Grok Build session.

## What is superseded

The requirement that fresh **Codex** behavioral validation must pass
before further Grok Build harness work is superseded by the approved
tooling-strategy change. Future Grok Build development does not depend
on Codex acceptance.

## Evidence that was not fabricated

No new Codex session was run for this supersession. No checkbox was
changed. See `harness-validation.md` for the original unexecuted Codex
scenario table.
