---
name: /opsx-archive
id: opsx-archive
category: Workflow
description: Archive a completed change in the experimental workflow
---

Archive a completed change in the experimental workflow.

Follow `docs/qa/openspec-execution.md`. Check every ordinary-archive
prerequisite before any archive-related mutation. If a mandatory
prerequisite is missing, stop, identify it, and leave the change intact.

**CLI resolution:** Before any OpenSpec lifecycle call, run
`node scripts/resolve-openspec.mjs`. Under no-install or offline
constraints, add `--constrained`. Use only the printed invocation,
written below as `<openspec>`, for every later lifecycle call. If
resolution reports BLOCKED, stop dependent operations, report the
expected and observed versions, and leave the change intact.

**Store selection:** If the user names a store (a store is a standalone OpenSpec repo registered on this machine) or the work lives in one, run `<openspec> store list --json` to discover registered store ids, then pass `--store <id>` on the commands that read or write specs and changes (`new change`, `status`, `instructions`, `list`, `show`, `validate`, `archive`, `doctor`, `context`). Other commands do not take the flag. Hints printed by commands already carry the flag; keep it on follow-ups. Without a store, commands act on the nearest local `openspec/` root.

**Input**: Optionally specify a change name after `/opsx:archive` (e.g., `/opsx:archive add-auth`). If omitted, check if it can be inferred from conversation context. If vague or ambiguous you MUST prompt for available changes.

**Steps**

1. **If no change name provided, prompt for selection**

   Run `<openspec> list --json` to get available changes. Use the **AskUserQuestion tool** to let the user select.

   Show only active changes (not already archived).
   Include the schema used for each change if available.
   Follow the change-selection rules in `docs/qa/openspec-execution.md`.
   Do not recommend a superseded or abandoned change solely because of
   its timestamp.

   **IMPORTANT**: Do NOT guess or auto-select a change. Always let the user choose.

2. **Check artifact completion status**

   Run `<openspec> status --change "<name>" --json` to check artifact completion.

   Parse the JSON to understand:
   - `schemaName`: The workflow being used
   - `planningHome`, `changeRoot`, `artifactPaths`, and `actionContext`: path and scope context
   - `artifacts`: List of artifacts with their status (`done` or other)

   **If any artifacts are not `done`:**
   - Stop ordinary archival. Incomplete artifacts block closure.
   - Identify the missing artifacts. Leave the change intact.
   - Do not proceed on confirmation.

3. **Check task, evidence, and gate status**

   Read the tasks file (typically `tasks.md`) to check for incomplete tasks.

   Count tasks marked with `- [ ]` (incomplete) vs `- [x]` (complete).

   **If `tasks.md` is missing:**
   - Stop ordinary archival. Leave the change intact.

   **If incomplete tasks found:**
   - Stop ordinary archival. Incomplete tasks block closure.
   - Identify the incomplete tasks. Leave the change intact.
   - Do not proceed on confirmation.

   **If mandatory evidence is missing, a required gate failed, a required
   gate was skipped, a required gate is unavailable, or a required gate
   result is unknown:**
   - Stop ordinary archival. Leave the change intact.
   - Report the missing, failed, skipped, unavailable, or unknown evidence.
     A skip is not a pass. An unknown result is not a pass.

   **If the change is superseded or abandoned:**
   - Do not archive it as successfully implemented.
   - Leave the change intact. Keep supersession or abandonment separate
     from completion.

   Do not ask permission to ignore missing mandatory tasks, artifacts,
   evidence, or failed, skipped, unavailable, or unverified required gates.

4. **Assess delta spec sync state**

   Use `artifactPaths.specs.existingOutputPaths` from status JSON to check for delta specs. If none exist, proceed without a sync prompt.

   **If delta specs exist:**
   - Compare each delta spec with its corresponding main spec at `openspec/specs/<capability>/spec.md`
   - Determine what changes would be applied (adds, modifications, removals, renames)
   - Show a combined summary before prompting

   **Prompt options:**
   - If changes needed: "Sync now (recommended)", "Cancel"
   - If already synced: "Archive now", "Sync anyway", "Cancel"

   If the user chooses sync, use the Skill tool to invoke `openspec-sync-specs` for change `<name>`, then re-check that the delta specs are synced. If the user cancels, or if required delta specs remain unsynced, stop and leave the change intact. Do not archive with unsynced required delta specs.

5. **Perform the archive**

   Start this step only after steps 2–4 have passed.

   Create an `archive` directory under `planningHome.changesDir` if it doesn't exist:
   ```bash
   mkdir -p "<planningHome.changesDir>/archive"
   ```

   Generate target name using current date: `YYYY-MM-DD-<change-name>`

   **Check if target already exists:**
   - If yes: Fail with error, suggest renaming existing archive or using different date
   - If no: Move `changeRoot` to the archive directory

   ```bash
   mv "<changeRoot>" "<planningHome.changesDir>/archive/YYYY-MM-DD-<name>"
   ```

6. **Display summary**

   Show archive completion summary including:
   - Change name
   - Schema that was used
   - Archive location
   - Spec sync status (synced / no delta specs)
   - Any genuine advisory warning that a governing rule does not treat as
     a mandatory blocker

**Output On Success**

```
## Archive Complete

**Change:** <change-name>
**Schema:** <schema-name>
**Archived to:** the archive path derived from `planningHome.changesDir`/YYYY-MM-DD-<name>/
**Specs:** ✓ Synced to main specs

All artifacts complete. All tasks complete.
```

**Output On Success (No Delta Specs)**

```
## Archive Complete

**Change:** <change-name>
**Schema:** <schema-name>
**Archived to:** the archive path derived from `planningHome.changesDir`/YYYY-MM-DD-<name>/
**Specs:** No delta specs

All artifacts complete. All tasks complete.
```

**Output On Blocked**

```
## Archive Blocked

**Change:** <change-name>
**Reason:** <missing tasks, artifacts, evidence, failed/skipped/unavailable/unknown gate, unsynced delta specs, superseded/abandoned status, or BLOCKED CLI>

The change was left intact. Ordinary archival did not run.
```

**Output On Error (Archive Exists)**

```
## Archive Failed

**Change:** <change-name>
**Target:** the archive path derived from `planningHome.changesDir`/YYYY-MM-DD-<name>/

Target archive directory already exists.

**Options:**
1. Rename the existing archive
2. Delete the existing archive if it's a duplicate
3. Wait until a different date to archive
```

**Guardrails**
- Always prompt for change selection if not provided
- Resolve the pinned CLI before any lifecycle call and reuse that invocation
- Check prerequisites before any archive-related mutation
- Use artifact graph (`<openspec> status --json`) for completion checking
- Block ordinary archive when tasks are incomplete, `tasks.md` is missing, artifacts are incomplete, mandatory evidence is missing, or required gates failed, were skipped, are unavailable, or have an unknown result
- Human confirmation does not waive those blockers
- Do not report an incomplete change as archived, including with warnings
- Preserve .openspec.yaml when moving to archive (it moves with the directory)
- Show clear summary of what happened
- If sync is requested, use the Skill tool to invoke `openspec-sync-specs` (agent-driven)
- If delta specs exist, always run the sync assessment and show the combined summary before prompting
- Do not archive while required delta specs remain unsynced
