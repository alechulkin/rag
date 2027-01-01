# Development Workflow

> This file extends [common/git-workflow.md](./git-workflow.md) with the feature development process that happens before git operations.

The Feature Implementation Workflow uses the approved OpenSpec change as the only implementation plan.

## Feature Implementation Workflow

0. **Research & Reuse** _(when the approved task needs an unfamiliar library or API)_
   - Prefer existing repository code and canonical docs first.
   - Use Context7 or primary vendor docs to confirm API behavior when the repository does not already settle the question.
   - External GitHub or web search is optional for routine implementation. Do not block ordinary OpenSpec tasks on it.

1. **Plan First**
   - Read the approved OpenSpec change and its `tasks.md`.
   - Do not create a second PRD, architecture document, or implementation task list.
   - Record unresolved scope or architecture questions in the existing OpenSpec change.

2. **TDD Approach**
   - Use `rag-tdd` for the selected OpenSpec task. `tdd-workflow` may supply language patterns.
   - Write tests first (RED)
   - Implement to pass tests (GREEN)
   - Refactor (IMPROVE)
   - Verify coverage per `docs/qa/coverage-policy.md` (NFR §7.2)
   - Store evidence under `openspec/changes/<change>/evidence/`

3. **Code Review**
   - Use `rag-code-reviewer` or `rag-review` after writing code
   - Ordinary review is read-only and returns findings to the maker
   - Review must not publish, approve, or mark OpenSpec tasks complete
   - Address CRITICAL and HIGH issues
   - Fix MEDIUM issues when possible

4. **Commit & Push**
   - Detailed commit messages
   - Follow conventional commits format
   - See [git-workflow.md](./git-workflow.md) for commit message format and PR process
   - Do not commit unless the user explicitly asked

5. **Pre-Review Checks**
   - Verify applicable automated checks are passing
   - Resolve any merge conflicts
   - Ensure branch is up to date with target branch
   - Only request review after these checks pass
