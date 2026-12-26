## Why

`dependencyCheckAnalyze` fails on Spring Boot 3.5.16 / Framework 6.2.19 / Security 6.5.11 after August 2026 CVE publication. OSS fixes require Spring Boot 4 / Framework 7 / Security 7, not Enterprise-only 6.2.20 patches.

## What Changes

- Upgrade to Spring Boot **4.2.1** (Framework 7.x, Security 7.x, Jakarta EE 11 / Servlet 6.1).
- Gradle **8.14.9** (Boot 4.2 plugin requirement).
- Boot 4 modular starters (`webmvc`, `flyway`, technology-specific test starters).
- Update smoke-test auto-configure exclude class names for Boot 4 packages.

## Capabilities

No product behavior or OpenSpec capability delta. Tooling and platform stack only (`skip_specs: true`).

## Impact

`build.gradle.kts`, Gradle wrapper, three context-load tests, `docs/current-state.md`, foundation spec dependency line. Targets clearing CI `backend-verify` dependency-check gate.