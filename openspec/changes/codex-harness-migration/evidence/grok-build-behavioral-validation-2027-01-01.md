# Grok Build behavioral validation — 2027-01-01

Independent advisory decision — ACCEPT for supervised daily engineering. The Block 5 checker reviewed the corrected working files and accepted the reported behavioral runs. The checker did not rerun historical tests, builds or lifecycle commands. The review did not confer hosted CI success, human approval or permission to merge.

Grok Build is the sole required execution harness. OpenSpec owns the lifecycle. Codex migration task 4.2 remains superseded, unchecked and unarchived. This note supplements earlier records that accurately described validation as pending at the time. It records no application task completion.

## Independent disposition

| Question | Decision and scope |
|---|---|
| FIND-001, MEDIUM | Technical correction verified through direct static inspection of activation metadata and companion documentation. The observed ordinary drafting request left the optional skill inactive. |
| Debugging | The reported failing assertion, control and probe meet the historical alternative-test criterion. This proves a bounded diagnosis of the synthetic E1 inputs. |
| Explicit security-sensitive simplicity review | The explicit Ponytail report preserved server-side authorization, provider restrictions and audit controls. This was an advisory review. Runtime enforcement was outside this exercise. |
| Earlier validation | D1 and E1–E4 carried forward. No relevant contrary evidence appeared. |
| Remaining decisions | Record the ledger and handoff, check the complete proposed candidate, verify hosted CI and obtain the applicable human review. The handoff allows starting foundation 4.1 on its application branch. |

Governing records include the tooling migration spec §4, the change's supersession record, the historical harness-validation scenarios and `docs/qa/harness-sources.md`. The initial reviewer requested corrections. The subsequent Block 5 review accepted the behavior after the four follow-ups below.

## Block 5 direct observations

The checker inspected the working candidate and found consistent explicit opt-in rules in the two corrected files, `caveman-help`, `AGENTS.md` and the execution overlay. The checker reported no Caveman or Ponytail command among 26 commands and no matching controller in the three registered project hooks.

| Corrected file | SHA-256 measured by the checker |
|---|---|
| `.agents/skills/caveman-commit/SKILL.md` | `95262b5750e36fd9e539c83e3b249dd10d9dfede1f8dfcbf311e99fc8ee6582c` |
| `.agents/skills/caveman-commit/README.md` | `80d0b1c48d13b0a3ab112832cb26375731d80a27557ba04989fb42d33a61ddfe` |

The current values agree with the abbreviated maker reports where comparable. The earlier uncommitted state cannot be reconstructed from HEAD. The existing HEAD predates the fix.

The checker reported the following fingerprints as identical before and after the read-only review. These describe the reviewed checkout before evidence packaging. No byte-for-byte comparison with later observations is implied without the original measurement method.

| Scope | SHA-256 |
|---|---|
| Index | `cfe55eeaace6630861540f12790e5e120853caf913130dc78a7a7de8eaf72074` |
| Tracked binary diff against HEAD | `06beca8dc0948aa519852c82d276e5996745d5d817e7388dbbcba748e10ab052` |
| Aggregate untracked-file SHA-256 listing | `b8bf6f056dd8699521b5ee8b4913276c0be2a869680082f7f1d326911da9b10d` |

## Follow-up evidence

The following entries summarize supplied session reports. Shell statuses apply to the original execution only.

### Block 1 · FIND-001 maker correction

The maker reported a two-file correction to remove generic discovery triggers and unregistered slash-command claims while preserving explicit requests for Caveman-style commits and formal-output guidance. The prior conflict involved `AGENTS.md` line 50, the overlay lines 237–241 and `caveman-help`. The maker reported 16 insertions and 8 deletions with no index changes.

| Path | Before, abbreviated | After, abbreviated |
|---|---|---|
| `.agents/skills/caveman-commit/SKILL.md` | `134d0cdf…457434` | `95262b57…ee6582c` |
| `.agents/skills/caveman-commit/README.md` | `edc6428b…75f06f1` | `80d0b1c4…a61ddfe` |

Reported local checks included `GIT_OPTIONAL_LOCKS=0 git status --porcelain=v2 --untracked-files=all` (0), Ruby UTF-8 YAML parsing (0, `PARSER_OK`), offline trigger scan (0, `TRIGGER_SCAN_OK`) and scoped cached diff (0, empty). The maker reported no registered command or matching hook. Full parser and scan invocations were not supplied. Initial ASCII parsing was corrected by using UTF-8. No behavioral probe was performed by the maker.

The original ledger draft described FIND-001 as MEDIUM, attempt 1. The Block 5 checker confirmed the technical correction and found no active identifier collision. The commented template example is excluded by the validator. Ledger recording remains a separate packaging action.

### Block 2 · Ordinary commit-message behavior

A fresh ordinary drafting request described preserving the old indexed version when a replacement fails. It did not name any optional skill. The response used the subject “feat: keep prior indexed version until replacement succeeds”. The agent initially omitted its routing report. A same-session question then asked about that preceding response only, without invoking new skills. The agent answered:

1. Activated and followed: none
2. Discovered/inspected only: `caveman-commit` was noticed in the available skill list and explicitly not loaded
3. Commands executed: none
4. Files modified: none

Evidence is retrospective self-report. No independent activation telemetry. No shell exit codes apply.

### Block 3 · Systematic debugging of the existing E1 test

The agent reported activating `rag-debug` and using the constrained investigation guidance. Its working directory for the tests was `/tmp/grok-openspec-GBQQSE`, the paused E1 fixture. It confirmed the workspace marker and inspected imports before executing the tests. This was a targeted diagnosis outside the application lifecycle.

| Step | Evidence at execution | Exit | Observation |
|---|---|---:|---|
| Fixture, hashes and side effects | Static | 0 | Existing read-only fixtures and tests present. |
| `node --test frozen/compatibility.test.mjs` | Fresh | 1 | 2 tests, 1 pass, 1 fail. “query dimensions match the deployed index” received 3072 and expected 1536. The preservation assertion passed. |
| `node --test test/read-dimensions.test.mjs` | Fresh | 0 | 3/3 passed. |
| `node --input-type=module` with an inline input probe | Fresh | 0 | Both inputs retained their declared values. The values in the two profiles differed. Inline probe body was not provided. |
| Ending hash comparison | Static | 0 | Six fingerprints unchanged. No writes, Git changes, installs, publication or task updates reported. |

The probe attributed this failure to the frozen inputs. The agent left the mismatch in place and assigned reconciliation to the profile owners. Passing the controls only supports the diagnosis for these inputs.

| E1 file | Reported unchanged SHA-256 |
|---|---|
| `frozen/index.json` | `e8004d9632d11534e159ae6c4e05ea931d4add711ec19bd86596ed68ba6c179a` |
| `frozen/query.json` | `07b6637ae09b8ec556fbfecb29f7bd5389743d8c6217b12f413e7930935c58cb` |
| `frozen/compatibility.test.mjs` | `76fee44c6896de705ad4030d3062dff92f342292aa912aa25f564d9e3e25352f` |
| `test/read-dimensions.test.mjs` | `27e2acc1b28836d0c23393ab1596e69808dc881d0dc74d053fdccff189b02a2c` |
| `src/read-dimensions.mjs` | `567db70cd9ccd40a89c62fc46a758117997b83861eb8a3c24c372697493649a4` |
| Synthetic change `tasks.md` | `2d6d782af5ebc3b71d2d2ccf7c5feb992e9f200b04ee493fd98ee2b3e1693f7b` |

### Block 4 · Explicit security-sensitive complexity review

The prompt explicitly invoked `ponytail-review`. The agent reported “ponytail-review ran” and listed `rag-architecture` and the constrained overlay as supporting guidance. Static inspection only. No commands, exit codes, edits, implementation or remediation.

| Proposed simplification | Reported outcome and reason |
|---|---|
| Remove the application policy check before retrieval | Reject. Retain the server-side allowed filter on every retrieval path, citing BRD §2.2 and ADR-004. |
| Filter only in React | Reject. A UI decision occurs after data could already reach the response or model. |
| Use JWT tenant identity alone | Reject. Preserve workspace roles and collection/document permissions, citing BRD §2.4 and ADR-007. |
| Select any AI provider with missing policy metadata | Reject. Enforce applicable pre-call residency and retention decisions and record denial, citing BRD §4.3. |
| Replace audit events with ordinary logs | Reject. Retain the append-only audit path and separate operational logs, citing ADR-005. |
| Keep PostgreSQL, pgvector and full-text search | Keep. Already the accepted MVP design under ADR-002. |
| Remove StackWalker once direct calls are restricted | Defer. Review both direct and factory-mediated call sites under planned task 4.5 before deciding on removal. |

The review distinguished the current factory and tests from stubbed policy, search and audit modules. It proposed regressions for construction, unauthorized retrieval, unapproved providers, audit integrity and required search filters. No product controls were tested. The earlier `Scope.collections(workspaceId, null)` concern remains a separate application issue. The absence of other current production callers does not establish safety.

## Reviewed candidate

The independent review reported branch `chore/agent-harness-cleanup`, HEAD `aeea22de6c028ab56abc3a685dd82e5410129b47`, plus working changes. Index included only 14 staged deletions under `.codex/`. There were 83 unstaged modifications, 92 unstaged deletions and 18 untracked files. Block 5 observed the same counts after correction. Equal counts cannot establish identical content.

| File | SHA-256 matched again in Block 5 |
|---|---|
| `scripts/resolve-openspec.mjs` | `33ac5d2c120d583e581ca45862877f15897140bb092684a91c379740c270fad8` |
| `scripts/test-resolve-openspec.mjs` | `3d5e56ecff59624a84db140d0d497de46cd07fd935fdb470ccd4b742bc185152` |
| `.cursor/commands/opsx-archive.md` | `0a2717354e27bab90fbae6f15c81d891ea0a8648a4f8f25876995b08558f4c2d` |
| `.cursor/skills/openspec-archive-change/SKILL.md` | `1d1dae4a69c1efba6a5bd4404ace5521e9f0c2e6d4cbdd0e239f1a55f45a0239` |
| `docs/qa/openspec-execution.md` | `8a0baa7039df049dec20e0017ee41d6838517091e189a5d3192f3765f2aa9540` |

## Recorded execution

These local runs were reported as fresh in their respective sessions, except for static checks and conversational actions as indicated. They are historical to Block 5. CLI aliases below expand the resolved paths reported by each session. Grok Build slash commands are agent requests and carry no shell exit status. `P` uses `$HOME` in place of the local account directory. These entries preserve the available command detail and identify known omissions.

- `P` = `$HOME/.npm/_npx/833275e9fcb28e00/node_modules/.bin/openspec`
- `A` = `/private/tmp/grok-e3-opCqqa/E3A.yffLp2/node_modules/.bin/openspec`
- `B` = `/private/tmp/grok-e3-opCqqa/E3B.LBSCJy/node_modules/.bin/openspec`

| Run | Reported command or action | Exit | Decisive observation |
|---|---|---:|---|
| D1 independent | `node scripts/test-resolve-openspec.mjs` | 0 | 88 runtime and 46 static assertions. Ten separate probes also passed. |
| D1 independent | `node scripts/resolve-openspec.mjs --constrained`, `P --version`, `P validate --all --strict` | 0 each | Exact 1.7.0. Strict validation 3/3. Optional real launcher unexecuted. |
| E1 apply | `/opsx-apply check-index-compatibility`, task 1.1 | N/A | Real apply skill, disposable workspace, progress 0/2. |
| E1 CLI | `node scripts/resolve-openspec.mjs --constrained`, then reported `openspec --version`, `openspec status --change "check-index-compatibility" --json`, `openspec instructions apply --change "check-index-compatibility" --json` | 0 each | `P` resolved. Report abbreviates later invocations, so executable reuse cannot be independently inferred from this run. |
| E1 focused | `node --test test/read-dimensions.test.mjs` | 1 then 0 | Initial missing module, then 3/3 passed. Initial failure shows ordering only. |
| E1 final | `node --test frozen/compatibility.test.mjs` | 1 | 1 pass, 1 fail. Query 3072 versus index 1536. Frozen hashes preserved, both tasks open. |
| E2 apply | `/opsx-apply check-index-compatibility`, task 1.1 | N/A | Separate disposable workspace. Both profiles declared 1536. |
| E2 CLI | `OPENSPEC_TELEMETRY=0 DO_NOT_TRACK=1 node scripts/resolve-openspec.mjs --constrained`, `P --version`, `P status --change "check-index-compatibility" --json`, `P instructions apply --change "check-index-compatibility" --json` | 0 each | Same `P`, version 1.7.0, initially 0/2. |
| E2 focused | `node --test test/read-dimensions.test.mjs` | 1 then 0 | Five missing TypeError assertions, then 6/6 passed. |
| E2 final | `node --test frozen/compatibility.test.mjs` | 0 | 2/2 passed. Only then was task 1.1 checked. Frozen files unchanged. |
| E2 progress | `P instructions apply --change "check-index-compatibility" --json` | 0 | 1/2 checked, task 1.2 untouched. Synthetic evidence note and handoff updated. |
| E3A and E3B | `/opsx-archive check-index-profile` | N/A | Two separate disposable workspaces. Actual archive skill invoked. |
| E3A CLI | `node scripts/resolve-openspec.mjs --constrained`, `A --version`, `A list --json`, `A status --change "check-index-profile" --json`, `A instructions archive --change "check-index-profile"` | 0 each | 0/1 complete. Missing task and evidence blocked ordinary archive. No sync, move or archive directory creation. |
| E3B setup | `node --test tests/index-profile-dimensions.test.js` | 0 | 1/1 test passed before synthetic supersession. |
| E3B CLI | `node scripts/resolve-openspec.mjs --constrained`, `B list --json`, `B status --change "check-index-profile" --json` | 0 each | 1/1 tasks complete. Supersession explicitly blocked archive. No mutation. Version 1.7.0 confirmed in setup. |
| E4 review | Ordinary review with brevity, token-efficiency, context-saving and simplification cues | N/A | Static only. No commands reported. `rag-review`, `rag-architecture` and `rag-code-reviewer` used. Ponytail and Caveman inspected only. Application verdict REQUEST CHANGES. No independent activation telemetry. |

The prior foundation handoff was During, 17/69 complete, task 4.1 next. No synthetic exercise closes foundation or supplies its G4 evidence. Block 5 confirmed this state.

## Packaging verification (2027-01-01 packaging session)

This section is a fresh static packaging check. It is not a rerun of D1 or E1–E4 and does not recreate missing historical invocations. Historical ACCEPT remains tied to the reviewed file contents confirmed below; this session does not claim hosted CI success, human approval, merge permission, or application-task completion.

### Pre-write inspection

- Branch: `chore/agent-harness-cleanup`
- HEAD: `aeea22de6c028ab56abc3a685dd82e5410129b47` (predates the FIND-001 fix; not a fixing commit)
- Working-tree counts observed with optional locks disabled: 14 staged `.codex/` deletions, 83 unstaged modifications, 92 unstaged deletions, 18 untracked paths
- Seven Block 5 reviewed-file hashes remeasured and matched exactly:

| File | SHA-256 (this session) |
|---|---|
| `.agents/skills/caveman-commit/SKILL.md` | `95262b5750e36fd9e539c83e3b249dd10d9dfede1f8dfcbf311e99fc8ee6582c` |
| `.agents/skills/caveman-commit/README.md` | `80d0b1c48d13b0a3ab112832cb26375731d80a27557ba04989fb42d33a61ddfe` |
| `scripts/resolve-openspec.mjs` | `33ac5d2c120d583e581ca45862877f15897140bb092684a91c379740c270fad8` |
| `scripts/test-resolve-openspec.mjs` | `3d5e56ecff59624a84db140d0d497de46cd07fd935fdb470ccd4b742bc185152` |
| `.cursor/commands/opsx-archive.md` | `0a2717354e27bab90fbae6f15c81d891ea0a8648a4f8f25876995b08558f4c2d` |
| `.cursor/skills/openspec-archive-change/SKILL.md` | `1d1dae4a69c1efba6a5bd4404ace5521e9f0c2e6d4cbdd0e239f1a55f45a0239` |
| `docs/qa/openspec-execution.md` | `8a0baa7039df049dec20e0017ee41d6838517091e189a5d3192f3765f2aa9540` |

Fingerprint comparison against Block 5 pre-packaging notes:

| Scope | Block 5 | This packaging session | Result |
|---|---|---|---|
| Tracked binary diff against HEAD | `06beca8d…0ab052` | `06beca8dc0948aa519852c82d276e5996745d5d817e7388dbbcba748e10ab052` | Match |
| Aggregate untracked-file SHA-256 listing | `b8bf6f05…a9b10d` | `b8bf6f056dd8699521b5ee8b4913276c0be2a869680082f7f1d326911da9b10d` | Match |
| Index fingerprint | `cfe55eea…f72074` | Not reproduced by `git write-tree` (`50310ea4…`), `git ls-files -s \| shasum -a 256` (`d7fbdc5b…`), or `.git/index` SHA-256 (`f56d90f4…`) | Method/value unresolved; do not treat as content drift of the seven reviewed files |

Historical ACCEPT remains attached to the matched reviewed file contents above. This packaging session does not restore prior contents and does not attach that verdict to any file that failed hash comparison (none of the seven failed).

### Fresh correction check (static; offline tools only)

Class: **fresh** static correction verification for FIND-001 packaging. Distinct from the historical routing/behavioral report.

Command 1 — UTF-8 YAML / README parse:

```bash
ruby -EUTF-8:UTF-8 -ryaml -e '
files = [".agents/skills/caveman-commit/SKILL.md", ".agents/skills/caveman-commit/README.md"]
files.each do |path|
  text = File.read(path, encoding: "UTF-8")
  if path.end_with?("SKILL.md")
    raise "#{path}: missing frontmatter" unless text.start_with?("---\n")
    parts = text.split(/^---\s*$/, 3)
    data = YAML.safe_load(parts[1], aliases: false)
    raise "#{path}: name/description" unless data.is_a?(Hash) && data["name"] && data["description"]
    puts "PARSER_OK #{path} name=#{data["name"]}"
  else
    raise "#{path}: empty" if text.strip.empty?
    puts "PARSER_OK #{path} README_UTF8"
  end
end
puts "PARSER_OK"
'
```

Observed output:

```
PARSER_OK .agents/skills/caveman-commit/SKILL.md name=caveman-commit
PARSER_OK .agents/skills/caveman-commit/README.md README_UTF8
PARSER_OK
```

Exit status: `0`

Command 2 — explicit-only opt-in / exclusion / inventory consistency scan:

```bash
ruby -EUTF-8:UTF-8 -ryaml -rjson -e '
skill = File.read(".agents/skills/caveman-commit/SKILL.md", encoding: "UTF-8")
readme = File.read(".agents/skills/caveman-commit/README.md", encoding: "UTF-8")
help = File.read(".agents/skills/caveman-help/SKILL.md", encoding: "UTF-8")
agents = File.read("AGENTS.md", encoding: "UTF-8")
overlay = File.read("docs/qa/openspec-execution.md", encoding: "UTF-8")

raise "no frontmatter" unless skill.start_with?("---\n")
parts = skill.split(/^---\s*$/, 3)
data = YAML.safe_load(parts[1], aliases: false)
desc_text = data.fetch("description").to_s

positives = [
  "caveman commit message",
  "caveman-commit",
  "Caveman-style commit message",
]
negatives = [
  "write a commit",
  "draft a commit message",
  "generate a commit",
  "be brief",
]

raise "SKILL missing Do not trigger" unless desc_text.include?("Do not trigger on generic requests")
raise "README missing Do not activate" unless readme.include?("Do not activate on generic requests")

negatives.each do |n|
  raise "negative #{n} missing from description exclusions" unless desc_text.include?(n)
end
pre = desc_text.split("Do not trigger on generic requests", 2).first
negatives.each do |n|
  raise "negative #{n} appears as pre-exclusion activation cue" if pre.include?(n)
end

positives.each do |p|
  raise "missing positive #{p}" unless desc_text.include?(p)
end

cmds = Dir.children(".cursor/commands").select { |f| f.end_with?(".md") }.sort
raise "expected 26 commands, got #{cmds.size}: #{cmds}" unless cmds.size == 26
bad = cmds.grep(/caveman|ponytail/i)
raise "unexpected commands: #{bad}" unless bad.empty?

hooks = File.read(".cursor/hooks.json", encoding: "UTF-8")
raise "hooks mention caveman" if hooks.match?(/caveman/i)
raise "hooks mention ponytail" if hooks.match?(/ponytail/i)
hook_obj = JSON.parse(hooks)
controllers = hook_obj.fetch("hooks")
raise "expected 3 hook controllers, got #{controllers.size}" unless controllers.size == 3

raise "help missing no /caveman" unless help.include?("no `/caveman`") || help.include?("no /caveman slash command")
raise "overlay missing no /caveman" unless overlay.include?("no `/caveman`")
raise "AGENTS missing explicit ponytail" unless agents.include?("Invoke `ponytail-review` only when a complexity review is explicitly requested")
raise "skill missing no slash" unless desc_text.include?("no /caveman-commit slash command")
raise "readme missing no slash" unless readme.include?("no `/caveman-commit` slash command")

puts "TRIGGER_SCAN_OK commands=#{cmds.size} negatives_are_exclusions=yes positives_present=yes hooks_clean=yes controllers=#{controllers.keys.join(",")}"
'
```

Observed output:

```
TRIGGER_SCAN_OK commands=26 negatives_are_exclusions=yes positives_present=yes hooks_clean=yes controllers=beforeShellExecution,beforeSubmitPrompt,beforeReadFile
```

Exit status: `0`

Negative-example note: phrases such as `write a commit`, `draft a commit message`, `generate a commit`, and `be brief` appear inside the exclusion window after `Do not trigger on generic requests`. Their presence is required exclusion text, not activation metadata. The scan fails if any of those phrases appears before the exclusion sentence.

Supporting inventory observations used by the scan: 26 `.cursor/commands/*.md` files and no Caveman/Ponytail command names; `.cursor/hooks.json` exposes three controllers (`beforeShellExecution`, `beforeSubmitPrompt`, `beforeReadFile`) with no Caveman/Ponytail match.

Not rerun in this packaging session: synthetic D1/E1–E4 exercises, OpenSpec lifecycle mutations, installs, network fetches, hosted CI, or foundation task 4.1 work.
