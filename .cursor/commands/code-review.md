---
description: Read-only code review of local uncommitted changes or a GitHub PR diff
argument-hint: [pr-number | pr-url | blank for local review]
---

# Code Review

Ordinary review is read-only. Follow `docs/qa/openspec-execution.md`
constrained execution; helpers inherit it. Return findings in the
response. Do not edit repository files, create review artifacts, publish
GitHub comments, run `gh pr review`, submit approvals, invoke `/pr`,
create branches, change pull-request state, or mark OpenSpec tasks
complete.

An AI recommendation is not human approval. The implementer does not
accept their own remediation.

**Input**: $ARGUMENTS

## Mode Selection

If `$ARGUMENTS` contains a PR number, PR URL, or `--pr`:
→ Use **PR Review Mode**.

Otherwise:
→ Use **Local Review Mode**.

## Local Review Mode

### Phase 1 — GATHER

```bash
git diff --name-only HEAD
git diff HEAD
```

If no changed files, stop: "Nothing to review."

### Phase 2 — REVIEW

Read `AGENTS.md`, the approved OpenSpec change if one applies, and each
changed file in full. Check security, correctness, architecture, tests,
and project conventions. Prefer `rag-code-reviewer` or `rag-review`.

### Phase 3 — REPORT

Return findings with severity, file, line, evidence, and suggested fix.
Do not write a review file. Do not approve or block a commit through an
external system.

## PR Review Mode

Fetch the PR metadata and diff with read-only commands:

```bash
gh pr view <NUMBER> --json number,title,body,author,baseRefName,headRefName,changedFiles,additions,deletions
gh pr diff <NUMBER>
```

Read the original specification, acceptance criteria, and verification
evidence. Review the changed files. You may run local validation commands
and record pass/fail/skipped separately.

Return findings to the maker in this response. A recommendation such as
APPROVE or REQUEST CHANGES is advisory only.

Do **not**:

- create `.claude/reviews/` or any other review artifact
- run `gh pr review`
- post inline GitHub comments
- submit `--approve` or `--request-changes`
- merge, close, or otherwise change PR state

Publication of a review is a separate operation and requires an explicit
user instruction that names publication. Even then, an agent must not
substitute for the required human approval.

## Edge Cases

- **No `gh` CLI**: review the local diff and say GitHub metadata was unavailable.
- **Large PRs (>50 files)**: review source changes first, then tests, then config/docs.
