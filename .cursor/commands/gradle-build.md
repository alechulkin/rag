---
description: Fix Gradle build errors for this Java 21 Spring Boot repository.
---

# Gradle Build Fix

Incrementally fix Gradle build and compilation errors for this repository's
Java 21 / Spring Boot backend.

Authoritative checks live in `docs/qa/verification-manifest.json` and
`.github/workflows/ci.yml`. Do not invent Android, Kotlin Multiplatform, or
Compose tasks.

## Step 1: Detect Build Configuration

| Indicator | Build Command |
|-----------|---------------|
| `gradlew` + `build.gradle.kts` | `./gradlew build --offline` if caches exist, otherwise `./gradlew build` |
| Compile-only diagnosis | `./gradlew compileJava compileTestJava` |
| Focused unit tests | `./gradlew test --tests <pattern>` |
| Fresh test rerun (when required and permitted) | `./gradlew test --rerun-tasks --no-build-cache` |
| Full verification | `./gradlew check` |

Do not treat existing `build/test-results/**/TEST-*.xml` or an UP-TO-DATE
Gradle line as a fresh run. Label evidence per
`docs/qa/openspec-execution.md`. Under no-install or offline constraints,
prefer `--offline` after confirming local caches; do not fetch.

Also check `gradle.properties` and `settings.gradle.kts`.

## Step 2: Parse and Group Errors

1. Run the build command and capture output
2. Separate Java compilation errors from Gradle configuration errors
3. Group by source set (`main` vs `test`) and file path
4. Sort: configuration errors first, then compilation errors by dependency order

## Step 3: Fix Loop

For each error:

1. **Read the file** — Full context around the error line
2. **Diagnose** — Common categories:
   - Missing import or unresolved symbol
   - Type mismatch
   - Missing dependency in `build.gradle.kts`
   - Spring Boot / Java 21 language-level mismatch
   - Testcontainers or generated-source path issues
3. **Fix minimally** — Smallest change that resolves the error
4. **Re-run build** — Verify fix and check for new errors
5. **Continue** — Move to next error

Follow `.cursor/skills/java-coding-standards/SKILL.md`, `.cursor/rules/java/`,
and `.claude/rules/` module invariants. Do not weaken ArchUnit, Checkstyle,
SpotBugs, or coverage gates to make the build pass.

## Step 4: Guardrails

Stop and ask the user if:
- Fix introduces more errors than it resolves
- Same error persists after 3 attempts
- Error requires adding new dependencies or changing module structure
- Gradle configuration itself fails
- A quality gate (Checkstyle, SpotBugs, JaCoCo, ArchUnit, dependency-check) fails

## Step 5: Summary

Report:
- Errors fixed (file, description)
- Errors remaining
- New errors introduced (should be zero)
- Commands run and decisive exit lines
- Suggested next steps

## Common Gradle / Spring Boot Fixes

| Error | Fix |
|-------|-----|
| Unresolved Spring / Jakarta import | Check Boot 4 package names and starter dependencies |
| `package X does not exist` | Add the dependency or fix the module boundary; do not copy code across ArchUnit walls |
| Testcontainers cannot start | Confirm Docker is available; do not skip integration tests |
| Checkstyle / SpotBugs failure | Fix the finding; do not disable the task |
| Configuration cache issue | Check for non-serializable task inputs |
