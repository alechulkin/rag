#!/usr/bin/env bash
# Bootstrap probe: is restored Actions cache usable? Exit 0 = skip warm; 1 = purge + warm.
# A missing directory is normal on the first v3 cache miss — not a workflow error.
set -euo pipefail

gradle_home="${GRADLE_USER_HOME:-${HOME}/.gradle}"
src="${gradle_home}/dependency-check-data"

if [[ ! -d "$src" ]]; then
  echo "No dependency-check-data directory after cache restore (cold v3 bootstrap)."
  exit 1
fi

if ! find "$src" -name 'odc.mv.db' -size +0c -print -quit 2>/dev/null | grep -q .; then
  echo "dependency-check-data exists but odc.mv.db is missing or empty."
  exit 1
fi

if [[ ! -x ./gradlew ]]; then
  echo "::error::./gradlew not found; cannot assess Dependency-Check data."
  exit 1
fi

# Opens H2; fails fast on MVStore corruption (cached truncated DBs).
./gradlew dependencyCheckUpdate --no-daemon
echo "Bootstrap Dependency-Check cache is ready."
exit 0