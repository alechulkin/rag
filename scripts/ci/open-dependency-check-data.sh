#!/usr/bin/env bash
# Prove the local Dependency-Check H2 store opens. Size checks cannot detect
# MVStore corruption; a successful dependencyCheckUpdate (no --rerun) does.
# Captures the open-check status before any negation so timeout (124) and
# other failures propagate instead of being reported as success.
set -euo pipefail

bash "$(dirname "$0")/verify-dependency-check-data.sh"

if [[ ! -x ./gradlew ]]; then
  echo "::error::./gradlew not found; cannot open-check Dependency-Check data."
  exit 1
fi

# Fresh-enough DBs exit quickly via nvd.validForHours. Cap wait so CI is not canceled after a long warm.
open_timeout="${DEPENDENCY_CHECK_OPEN_TIMEOUT:-3m}"
ec=0
timeout "$open_timeout" ./gradlew dependencyCheckUpdate --no-daemon || ec=$?

if [ "$ec" -eq 0 ]; then
  echo "Dependency-Check H2 open check OK"
else
  if [ "$ec" -eq 124 ]; then
    echo "::error::dependencyCheckUpdate open-check timed out after ${open_timeout} (NVD still updating?)."
  fi
  exit "$ec"
fi
