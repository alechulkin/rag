## Context

Foundation skeleton runs on Boot 3.5.16 with manual Tomcat pin (10.1.59). OpenSpec `foundation-slice` task 2.1 established Gradle; this change unblocks merge gates without altering module boundaries (ADR-001).

## Goals / Non-Goals

**Goals:** Boot 4.2.1, compile/test/build green locally, dependency-check clear on Framework/Security CVEs in CI.

**Non-Goals:** Domain features, Flyway migrations, OpenAPI changes, frontend changes, Jackson custom serializers (none exist yet).

## Decisions

1. Target **4.2.1** for longest OSS support window (EOL ~2027-12-31 vs 4.1).
2. Replace `spring-boot-starter-web` with `spring-boot-starter-webmvc`; Flyway via `spring-boot-starter-flyway`.
3. Remove Jackson 2 / Tomcat / httpclient version overrides; trust Boot 4 BOM (Tomcat already ≥10.1.59).
4. Test classpath: `spring-boot-starter-webmvc-test` + `spring-boot-starter-security-test` (no `oauth2-resource-server-test` artifact).
5. Refresh `spring.autoconfigure.exclude` FQCNs to Boot 4 modular auto-configuration packages.

## Risks

- Jackson 3 defaults if custom JSON added later — use Boot/Jackson 3 packages (`tools.jackson`).
- Local `dependencyCheckAnalyze` may fail without NVD cache/key; CI remains authoritative.

## Rollback

Revert `build.gradle.kts`, wrapper, and test excludes; restore Boot 3.5.16 pin set.