## 1. Build upgrade

- [x] 1.1 Bump Spring Boot plugin to 4.2.1 and Gradle wrapper to 8.14.9.
- [x] 1.2 Adopt Boot 4 starters (webmvc, flyway, webmvc-test, security-test); drop obsolete BOM overrides.

## 2. Tests and verification

- [x] 2.1 Update context smoke tests for Boot 4 auto-configuration class names.
- [x] 2.2 Run `./gradlew test build` locally.
- [ ] 2.3 Confirm CI `backend-verify` / `dependencyCheckAnalyze` green with warmed NVD cache.

## 3. Docs

- [x] 3.1 Update foundation spec dependency line and `docs/current-state.md`.