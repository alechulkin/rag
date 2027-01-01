---
description: Read-only pull-request review using the project reviewer
---

Run a read-only review of a pull request. Return findings in the response.
Follow `docs/qa/openspec-execution.md` constrained execution; helpers inherit it.

## Usage

`/review-pr [PR-number-or-URL]`

If no PR is specified, review the current branch's PR.

## Steps

1. Identify the PR with read-only `gh pr view` and `gh pr diff`.
2. Read `AGENTS.md`, the approved OpenSpec change, and applicable `docs/`.
3. Review with `rag-code-reviewer` and `rag-review`. Use React, TypeScript,
   Java, or Python skills when those surfaces changed.
4. Deduplicate findings and rank them by severity.
5. Return findings to the maker.

This repository does not ship `code-reviewer`, `comment-analyzer`,
`pr-test-analyzer`, `silent-failure-hunter`, `type-design-analyzer`, or
`code-simplifier` agents. Do not wait for them.

## Read-only rule

Do not edit files, create review artifacts, publish GitHub comments,
approve the PR, create branches, or change PR state. Human approval
remains separate.

## Confidence Rule

Only report issues with confidence >= 80:

- Critical: bugs, security, data loss
- Important: missing tests, quality problems, style violations
- Advisory: suggestions only when explicitly requested
