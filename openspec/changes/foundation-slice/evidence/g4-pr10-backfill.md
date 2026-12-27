# G4 evidence backfill — PR #10 (`foundation-slice`)

Date: 2026-12-27

## Red (`17cdb48`)

- Command: `./gradlew spotbugsMain --no-daemon`
- Result: exit **1** — SpotBugs `EI_EXPOSE_REP` on `AllowedFilterSet` getters (mutable collection exposure).
- `./gradlew test --no-daemon` at same SHA: **BUILD SUCCESSFUL** (unit tests already green).
- `red-run.json` records the SpotBugs failure in `failingTests` because the G4 JSON schema requires a non-empty list; this PR’s pre-merge red gate was SpotBugs, not JUnit.

## Green (`33d863b`)

- Command: `./gradlew test spotbugsMain --no-daemon`
- Result: exit **0** after `Set.copyOf` defensive getters (`fix(shared): copy AllowedFilterSet id sets`).
- Re-verified in a git worktree on 2026-12-27.