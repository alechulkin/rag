# OpenSpec execution rules

Repository overlay for generated OpenSpec skills and slash commands.
OpenSpec remains the sole specification and task lifecycle. If a generated
skill or command disagrees with this file, follow this file and
`docs/qa/verification-manifest.json` (`openspecApply`).

Repository pin: `@fission-ai/openspec@1.7.0`.

Authoritative CLI for **unconstrained** trusted-loop and CI operations:

```bash
npx --yes @fission-ai/openspec@1.7.0
```

The locally installed `openspec` binary may be older. Do not invent delta
specs to satisfy an older CLI. Do not hardcode machine-specific npm cache
paths. Active command and skill routes resolve the CLI through
`scripts/resolve-openspec.mjs` (see CLI resolution below). CI keeps the
pinned `npx --yes` invocation above.

Supported repository entry points:

| Capability | Skill | Command |
|---|---|---|
| Explore | `openspec-explore` | `/opsx-explore` |
| Propose | `openspec-propose` | `/opsx-propose` |
| Update | `openspec-update-change` | `/opsx-update` |
| Apply | `openspec-apply-change` | `/opsx-apply` |
| Sync | `openspec-sync-specs` | `/opsx-sync` |
| Archive | `openspec-archive-change` | `/opsx-archive` |

There is no `openspec-continue-change`, `/opsx:continue`, or `/opsx:new`
in this repository. If artifacts are missing, stop and use
`openspec-propose` or `openspec-update-change`. If the change intent
itself is wrong, stop and ask before proposing a new change.

## CLI resolution

One shared rule for every active OpenSpec command and skill:

1. Resolve the executable **before** any lifecycle call (`store`, `list`,
   `status`, `instructions`, `validate`, `new`, `show`, `archive`,
   `doctor`, `context`).
2. Run:

```bash
node scripts/resolve-openspec.mjs
```

   Under no-install or offline constraints, add `--constrained`.
3. Use **only** the printed invocation for every later lifecycle call in
   that session. A `--version` check on one executable does not authorize
   a later call through a different binary on `PATH`.
4. The resolver verifies that the chosen invocation reports exactly
   `1.7.0` before printing it. If the pinned tool is absent or the
   version differs, it prints `BLOCKED` with the expected and observed
   versions and exits non-zero. Dependent lifecycle operations stop.
   Safe static inspection may continue. Do not fall back to a bare
   `openspec` on `PATH`, fetch a package, or install globally.
5. Unconstrained resolution may use an already available exact `1.7.0`
   binary, or the pinned `npx --yes @fission-ai/openspec@1.7.0`
   launcher after that same launcher reports `1.7.0`. Constrained
   resolution skips every fetch-capable launcher.
6. `generatedBy` in skill frontmatter is provenance of the last
   generator run. Do not rewrite it to imply a regeneration that did
   not happen.

## Change selection

- If the user names a change, use that name. Explicit selection wins.
- If the name is omitted and the choice is ambiguous, list active
  changes and prompt. Do not guess.
- Do not auto-select or mark as recommended a superseded or abandoned
  change solely because it is the newest, the most recently edited, or
  the only remaining directory.
- A change is superseded or abandoned when its `tasks.md`, proposal, or
  `evidence/supersession.md` records that status, or when
  `docs/qa/harness-sources.md` marks it superseded.
- Ordinary apply implements active work. `codex-harness-migration` is
  superseded; leave its unchecked task 4.2 untouched.
- Apply may auto-select only when exactly one **eligible** active change
  exists after superseded and abandoned changes are excluded.

## Apply

1. Select tasks only from `openspec/changes/<change>/tasks.md`.
2. Implement only the approved task scope.
3. If the user scopes the request to one task, implement only that task
   and stop at its boundary. Do not continue the remaining task loop.
4. Run the smallest focused check that proves the task.
5. Capture the command, decisive output, exit status, scope, and — for
   tests — counts. Label the evidence class (see Constrained execution).
6. Mark `- [ ]` → `- [x]` only after a **fresh** focused check for that
   task exits 0. Do not `[x]` from historical XML, a cached UP-TO-DATE
   run, or a new process that reused old outputs.
7. Failed verification leaves the task unchecked.
8. Missing mandatory verification leaves the task unchecked.
9. A skipped check is reported as skipped, never as passed.
10. An unavailable or unverified required proof leaves the task unchecked.
11. After the last task, run applicable slice-level gates before suggesting
    archive. Suggest archive only when the Archive rules below allow it.

Supporting techniques (`rag-tdd`, `rag-debug`, `rag-verify`, language
skills) may help inside the selected task. They must not create a second
plan or task list, sign off their own work, or check off tasks without
that evidence.

## Archive

Check every ordinary-archive prerequisite **before** any archive-related
mutation (`mkdir`, `mv`, spec writes, or CLI `archive`). If a mandatory
prerequisite is missing, stop, identify it, and leave the change intact.

Ordinary archival is forbidden when any of these is true:

- a mandatory task remains `- [ ]`
- `tasks.md` is missing
- a required artifact is not `done`
- mandatory evidence is missing
- a required gate failed, was skipped, is unavailable, or has an unknown
  result
- the change is superseded or abandoned

Do not archive a superseded or abandoned change as if it were implemented.
Keep supersession or abandonment separate from completion. Human
confirmation does not waive incomplete tasks, missing artifacts, missing
evidence, or failed, skipped, unavailable, or unverified required gates.
Do not prompt for permission to ignore those blockers. Do not report an
incomplete change as archived, including with warnings.

If delta specs still need to be synced, sync them or stop. Do not archive
with unsynced required delta specs, and do not treat a skipped sync as
success.

Genuine advisory warnings that a governing rule does not treat as
mandatory blockers may be reported after a fully eligible archive. They
do not convert a blocked archive into success.

## Constrained execution

This section is the shared source for investigation, review, and
no-install/offline sessions. Skills and commands point here instead of
restating a second rule set.

### Read-only investigations

When the request is investigation, review, assessment, discrepancy
analysis, or otherwise read-only:

1. Read-only applies to the main thread **and every helper or subagent**.
2. Inspect a command's side effects in its source **before** running it.
   A write followed by restoration is still a write and is a violation.
3. Do not create, modify, restore, or delete repository files.
4. Skip generators: `--write`, report regeneration, evidence writers,
   OpenSpec artifact creation, task checkbox edits, and
   `docs/current-state.md` updates.
5. Use an isolated disposable copy **only** when the request explicitly
   permits it. Default is the original checkout.
6. Explore/investigation must not create OpenSpec artifacts. Capture
   decisions only when the user explicitly asks, via
   `openspec-propose` or `openspec-update-change`.

### Traceability flags (`scripts/check-traceability.mjs`)

Non-writing flags (use these in read-only sessions):

| Flag | What it does |
|---|---|
| `--check-fresh` | Compares the existing docs report; does **not** rewrite it. Default phase is `docs`. Not valid with `--phase full`. |
| `--stdout-only` | Prints the result; does not write `docs/qa/traceability-report.md`. |

Writing flags (skip in read-only): `--write`, or the default invocation
with neither `--check-fresh` nor `--stdout-only`.

`--phase docs` checks that matrix IDs appear in OpenSpec specs and owns
the tracked `docs/qa/traceability-report.md`.
`--phase full` additionally scans tests for `@trace` tags; it does not
execute tests or prove behavior. Full mode is non-writing by default and
must not rewrite the docs report. `--check-fresh` PASS is documentation
freshness, not full test-coverage or `@trace` completeness.

### Evidence classes

Label every check as exactly one of:

- **fresh** — executed this session against current sources; for Gradle,
  a required rerun used `--rerun-tasks --no-build-cache`
- **up-to-date** — current sources, but Gradle reported UP-TO-DATE
- **restored from cache** — build cache or previous `TEST-*.xml` / HTML
- **skipped** — out of scope for this request
- **historical** — recorded in an evidence file from a prior revision
- **static** — source or specification inspection only
- **BLOCKED** / **NOT RUN** — a constraint or missing tool prevented it

Never infer a fresh test run from a new invocation or old XML. Report
missing evidence honestly. Slice-gate PASS is evidence-shape, not slice
closure.

When a fresh Gradle rerun is **required and permitted**:

```bash
./gradlew <task> --rerun-tasks --no-build-cache
```

### No-install / offline tools

Under no-install or offline constraints:

1. Resolve the pinned OpenSpec CLI with
   `node scripts/resolve-openspec.mjs --constrained` and use only that
   printed invocation. Print the verified version before later use.
2. Skip fetch-capable launchers: `npx --yes`, `npx --offline --yes`,
   `npm i`, and equivalents. `--offline` does not make `npx --yes` safe.
3. If the pinned tool is missing or the version is wrong, report
   **BLOCKED** or **NOT RUN** with the expected and observed versions.
   Do not fetch. Do not fall back to a different `openspec` on `PATH`.
4. Do not claim a prior installation or npm-cache hit without evidence
   from this session.

CI and unconstrained local trusted-loop commands in
`docs/qa/verification-manifest.json` still use pinned `npx --yes`. That
does not authorize fetch during constrained reviews.

### Review, sign-off, and publication

Ordinary review (`rag-review`, `rag-code-reviewer`, `/code-review`,
`/review-pr`, language review commands) is read-only. It must not
publish GitHub comments, run `gh pr review`, submit `--approve` or
`--request-changes`, invoke `/pr`, change PR state, mark OpenSpec tasks
`[x]`, archive, merge, or sign off its own implementation. An AI verdict
is advisory. Human approval remains separate. The implementer does not
accept their own remediation.

## Optional compression

Ponytail is explicit-only simplicity review. Caveman and its companions
are explicit-only. Specifications, reviews, verification reports, and
audit evidence use full language. Grok Build discovers these from
`.agents/skills/` descriptions; this repository has no `/caveman`
command and no Caveman hook in `.cursor/hooks.json`.

## Regeneration

OpenSpec skill regeneration can overwrite local edits in
`.cursor/skills/openspec-*` and `.cursor/commands/opsx-*.md`. A generator
run from a different CLI, including a bare `1.6.0` install, can restore
bare `openspec` examples, timestamp-based recommendations, and an
"Archive Complete (with warnings)" success path. After any regeneration,
re-apply this overlay to those entry points, restore the shared CLI
resolution rule, and leave `generatedBy` as the generator's own
provenance. Keep the canonical rules in this file so they survive
regeneration. `node scripts/test-resolve-openspec.mjs` checks the
resolver and the active route text; it is a local maintenance check, not
a CI gate.
