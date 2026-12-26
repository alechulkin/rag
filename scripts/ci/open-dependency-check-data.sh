#!/usr/bin/env bash
# Prove the local Dependency-Check H2 store opens. Size checks cannot detect
# MVStore corruption; a successful dependencyCheckUpdate (no --rerun) does.
set -euo pipefail

bash "$(dirname "$0")/verify-dependency-check-data.sh"

if [[ ! -x ./gradlew ]]; then
  echo "::error::./gradlew not found; cannot open-check Dependency-Check data."
  exit 1
fi

# Fresh-enough DBs exit quickly via nvd.validForHours. Corrupt DBs fail here.
./gradlew dependencyCheckUpdate --no-daemon
echo "Dependency-Check H2 open check OK"
