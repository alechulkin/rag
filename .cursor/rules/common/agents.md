# Agent Orchestration

## Available project capabilities

| Capability | Purpose | When to use |
|---|---|---|
| OpenSpec skills and commands | Specification, tasks, apply, archive | Any change lifecycle step |
| `rag-discovery` | Requirements and architecture clarification | Unresolved scope or terminology |
| `rag-tdd` | Focused TDD for one OpenSpec task | New features, bug fixes |
| `rag-debug` | Systematic debugging | Reproducible failures |
| `rag-verify` | Verification before completion | Before marking a task complete |
| `rag-review` | Independent read-only review | After implementation |
| `rag-code-reviewer` | Project reviewer agent | Code, schema, OpenAPI, tooling review |
| `ponytail-review` | Optional complexity review | Only when explicitly requested |

This repository does not ship `planner`, `tdd-guide`, `code-reviewer`, `architect`, or other ECC agents. Do not wait for those agents.

## Immediate usage

1. Complex feature requests — read or update the approved OpenSpec change
2. Code just written or modified — request a read-only `rag-code-reviewer` or `rag-review`
3. Bug fix or new feature — use `rag-tdd` inside the selected OpenSpec task
4. Architectural decision — use `rag-discovery` and existing ADR governance

## Parallel Task Execution

Use parallel Task execution for independent read-only operations when it is safe. Do not let parallel agents edit the same files. Helpers inherit `docs/qa/openspec-execution.md` constrained execution (read-only, no-install, no-publish). Isolated copies only when the request explicitly permits them.

## Multi-Perspective Analysis

For complex problems, a read-only review may consider factual, security, consistency, and redundancy concerns. Return findings to the maker. Do not publish approvals, mark OpenSpec tasks complete, or sign off implementation work from a review.
