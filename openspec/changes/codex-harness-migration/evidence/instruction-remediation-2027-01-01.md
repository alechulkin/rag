# Instruction remediation evidence — 2027-01-01 (evening)

Maker record for independent recheck. This is not an independent acceptance
and does not supersede or rewrite `remediation-2027-01-01.md`.

Baseline working tree: existing uncommitted harness cleanup on
`chore/agent-harness-cleanup` (HEAD `aeea22d`) plus the 18:50 remediation.
This delta is instruction/skill guidance only. No commit was created.
Task 4.2 remains unchecked. Codex migration 4.2 was not reactivated.

## Finding map

| ID | Shared source | Guidance vs enforced |
|---|---|---|
| BA-01 | `docs/qa/openspec-execution.md` Constrained execution; `rag-debug` flags | Guidance. Traceability write vs `--check-fresh`/`--stdout-only` is in `scripts/check-traceability.mjs` (unchanged). |
| BA-02 | Overlay evidence classes; `rag-verify`; `/gradle-build` rerun flags | Guidance. Gradle `--rerun-tasks --no-build-cache` is a real flag; CI XML is not auto-classified. |
| BA-03 | Overlay no-install/offline; OpenSpec apply/archive/update entry points | Guidance. CI `npx --yes` in `.github/workflows/ci.yml` and the verification manifest is unchanged and still fetch-capable. |
| F-10 | Overlay Optional compression; Caveman/Cavecrew/Ponytail descriptions | Guidance. Discovery is skill descriptions. No `/caveman` command; no Caveman hook in `.cursor/hooks.json`. |
| Reviewer routing | `rag-code-reviewer`; `AGENTS.md`; `.claude/rules/README.md` | Guidance. `.claude/rules/` preserved as intentional invariants; not auto-attached. |
| Review publication | Overlay Review section; `/code-review`; `rag-review` | Guidance. `/pr` remains publish-capable when explicitly invoked. No tooling blocks `gh pr review`. |

## Existing work vs this delta

Unchanged from the earlier cleanup/18:50 remediation: retired ECC commands,
`.codex/` deletion (still staged), portable skills in `.agents/skills/`,
OpenSpec overlay file existence, Caveman auto-clarity for formal reviews,
ordinary review read-only wording, superseded migration status.

This delta only adds constrained-execution rules, evidence classes,
no-install tool resolution, opt-in discovery metadata, `.claude/rules/`
routing clarification, and review publication/self-signoff guards.

## Commands executed

| Command | Exit | Evidence class | Result |
|---|---:|---|---|
| `git diff --check HEAD` | 0 | fresh | PASS — no whitespace errors |
| `node scripts/check-verification-manifest.mjs` | 0 | fresh | PASS — 17 gates |
| `node scripts/check-doc-links.mjs` | 0 | fresh | PASS |
| `node scripts/check-doc-links.mjs .agents` | 0 | fresh | PASS |
| `node scripts/check-doc-links.mjs .cursor` | 0 | fresh | PASS |
| `node scripts/check-doc-links.mjs .claude` | 0 | fresh | PASS |
| `node scripts/check-doc-links.mjs docs` | 0 | fresh | PASS |
| `node scripts/check-traceability.mjs --check-fresh` | 0 | fresh | PASS — documentation freshness only, not `--phase full` |
| `node scripts/check-golden-seed.mjs` | 0 | fresh | PASS — 50/10/10 |
| Ruby YAML frontmatter parse (15 edited skills, UTF-8) | 0 | fresh | PASS — 15 unique names |
| `openspec --version` | 0 | fresh | local **1.6.0** |
| `command -v node/python3/ruby/npx/openspec` | 0 | fresh | pre-existing paths confirmed |

## Not executed / NOT RUN

| Command | Why |
|---|---|
| `npx --yes @fission-ai/openspec@1.7.0 validate --all --strict` | Local CLI is 1.6.0; fetch skipped for this instruction validation. **NOT RUN** |
| `npx --yes @redocly/cli@2.44.1 …` | Fetch-capable; OpenAPI files not in this delta. **NOT RUN** |
| `./gradlew … --rerun-tasks --no-build-cache` | Instruction-only change; not required. **NOT RUN** |
| Isolated disposable copy | Request did not permit isolated execution for this maker task |
| Fresh Grok Build behavioral scenarios 1–6 | Pending a separate session |
| OpenSpec apply/archive mutation | Out of scope |
| Codex task 4.2 | Must stay unchecked |

Slice-gate PASS from the earlier 18:50 record is **historical**, not re-run here.
