---
name: openspec-apply-change
description: Implement tasks from an OpenSpec change. Use when the user wants to start implementing, continue implementation, or work through tasks.
allowed-tools: Bash(openspec:*)
license: MIT
compatibility: Requires openspec CLI.
metadata:
  author: openspec
  version: "1.0"
  generatedBy: "1.6.0"
---

Implement tasks from an OpenSpec change.

Follow `docs/qa/openspec-execution.md`. A required proof that fails, is
skipped, or is unavailable leaves the affected task open. If the user
scoped the request to one task, stop at that task's boundary.

**CLI resolution:** Before any OpenSpec lifecycle call, run
`node scripts/resolve-openspec.mjs`. Under no-install or offline
constraints, add `--constrained`. Use only the printed invocation,
written below as `<openspec>`, for every later lifecycle call. If
resolution reports BLOCKED, stop dependent operations, report the
expected and observed versions, and continue only safe static inspection.

**Store selection:** If the user names a store (a store is a standalone OpenSpec repo registered on this machine) or the work lives in one, run `<openspec> store list --json` to discover registered store ids, then pass `--store <id>` on the commands that read or write specs and changes (`new change`, `status`, `instructions`, `list`, `show`, `validate`, `archive`, `doctor`, `context`). Other commands do not take the flag. Hints printed by commands already carry the flag; keep it on follow-ups. Without a store, commands act on the nearest local `openspec/` root.

**Input**: Optionally specify a change name. If omitted, check if it can be inferred from conversation context. If vague or ambiguous you MUST prompt for available changes.

**Steps**

1. **Select the change**

   If a name is provided, use it. Otherwise:
   - Infer from conversation context if the user mentioned a change
   - Auto-select only if exactly one eligible active change exists after
     superseded and abandoned changes are excluded
   - If ambiguous, run `<openspec> list --json` to get available changes and use the **AskUserQuestion tool** to let the user select

   Follow `docs/qa/openspec-execution.md` change selection. Do not
   auto-select or recommend a superseded or abandoned change solely
   because of its timestamp. Explicit selection still wins. Do not
   implement a superseded change as ordinary completion work.

   Always announce: "Using change: <name>" and how to override (e.g., `/opsx:apply <other>`).

2. **Check status to understand the schema**
   ```bash
   <openspec> status --change "<name>" --json
   ```
   Parse the JSON to understand:
   - `schemaName`: The workflow being used (e.g., "spec-driven")
   - `planningHome`, `changeRoot`, and `actionContext`: planning scope and edit constraints
   - Which artifact contains the tasks (typically "tasks" for spec-driven, check status for others)

3. **Get apply instructions**

   ```bash
   <openspec> instructions apply --change "<name>" --json
   ```

   This returns:
   - `contextFiles`: artifact ID -> array of concrete file paths (varies by schema - could be proposal/specs/design/tasks or spec/tests/implementation/docs)
   - Progress (total, complete, remaining)
   - Task list with status
   - Dynamic instruction based on current state

   **Handle states:**
   - If `state: "blocked"` (missing artifacts): show message and stop. Use `openspec-propose` or `openspec-update-change`. This repository has no `openspec-continue-change`.
   - If `state: "all_done"`: run applicable slice gates, then suggest archive only if `docs/qa/openspec-execution.md` allows it
   - Otherwise: proceed to implementation

4. **Read context files**

   Read every file path listed under `contextFiles` from the apply instructions output.
   The files depend on the schema being used:
   - **spec-driven**: proposal, specs, design, tasks
   - Other schemas: follow the contextFiles from CLI output

5. **Show current progress**

   Display:
   - Schema being used
   - Progress: "N/M tasks complete"
   - Remaining tasks overview
   - Dynamic instruction from CLI

6. **Implement tasks (loop until done, blocked, or the requested task boundary)**

   If the user scoped the request to one task, implement only that task
   and stop at its boundary.

   For each pending task in scope:
   - Show which task is being worked on
   - Make the code changes required
   - Keep changes minimal and focused
   - **Verify before checkbox:** run the smallest focused check that proves
     this task (unit/ArchUnit/integration/doc command). Paste the decisive
     exit line in session output. If no command can prove the task yet, leave
     it `[ ]` and note the blocker — never mark complete on faith.
   - Only then mark task complete in the tasks file: `- [ ]` → `- [x]`
   - Continue to the next in-scope task

   **Pause if:**
   - Task is unclear → ask for clarification
   - Implementation reveals a design issue → suggest updating artifacts
   - Error or blocker encountered → report and wait for guidance
   - Verification failed, was skipped, or is unavailable → leave the task
     `[ ]`; never report a skip as passed. Fix or record FIND in the
     remediation ledger only when the request permits apply work.
   - User interrupts
   - The user scoped the request to one task and that task is done or blocked

7. **On completion or pause, show status**

   Display:
   - Tasks completed this session
   - Verification commands run + exit status
   - Overall progress: "N/M tasks complete"
   - If all done: run slice gates (`node scripts/check-slice-gates.mjs --slice <name>`), suggest archive only if `docs/qa/openspec-execution.md` allows it
   - If paused: explain why and wait for guidance

**Output During Implementation**

```
## Implementing: <change-name> (schema: <schema-name>)

Working on task 3/7: <task description>
[...implementation happening...]
Verify: <command> → <decisive exit line>
✓ Task complete

Working on task 4/7: <task description>
[...implementation happening...]
Verify: <command> → <decisive exit line>
✓ Task complete
```

**Output On Completion**

```
## Implementation Complete

**Change:** <change-name>
**Schema:** <schema-name>
**Progress:** 7/7 tasks complete ✓

### Completed This Session
- [x] Task 1 — verified by: <command>
- [x] Task 2 — verified by: <command>
...

All tasks complete! Run slice gates, then archive only if mandatory evidence and gates passed.
```

**Output On Pause (Issue Encountered)**

```
## Implementation Paused

**Change:** <change-name>
**Schema:** <schema-name>
**Progress:** 4/7 tasks complete

### Issue Encountered
<description of the issue>

**Options:**
1. <option 1>
2. <option 2>
3. Other approach

What would you like to do?
```

**Guardrails**
- Keep going through in-scope tasks until done or blocked
- If the user scoped the request to one task, stop at that boundary
- Always read context files before starting (from the apply instructions output)
- If task is ambiguous, pause and ask before implementing
- If implementation reveals issues, pause and suggest artifact updates
- Keep code changes minimal and scoped to each task
- **Never** update task checkbox until focused verification for that task passed
- Failed, skipped, missing, or unavailable verification leaves the task unchecked
- Pause on errors, blockers, or unclear requirements - don't guess
- Use contextFiles from CLI output, don't assume specific file names
- Follow `docs/qa/openspec-execution.md` and `docs/qa/verification-manifest.json` (`openspecApply` section)
- Resolve the pinned CLI before any lifecycle call and reuse that invocation

**Fluid Workflow Integration**

This skill supports the "actions on a change" model:

- **Can be invoked anytime**: Before all artifacts are done (if tasks exist), after partial implementation, interleaved with other actions
- **Allows artifact updates**: If implementation reveals design issues, suggest updating artifacts - not phase-locked, work fluidly
