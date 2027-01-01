#!/usr/bin/env bash
# Warm Dependency-Check NVD data, then verify the local H2 store.
# Captures the update command's status before any negation so timeout (124)
# and other failures propagate instead of being reported as success.
set -euo pipefail

timeout_duration="${DEPENDENCY_CHECK_WARM_TIMEOUT:-18m}"

ec=0
timeout "${timeout_duration}" ./gradlew dependencyCheckUpdate --no-daemon --rerun --stacktrace || ec=$?

if [ "$ec" -eq 0 ]; then
  bash "$(dirname "$0")/verify-dependency-check-data.sh"
else
  if [ "$ec" -eq 124 ]; then
    echo "::error::dependencyCheckUpdate timed out after ${timeout_duration}. Warm cache via workflow 'dependency-check-cache' (workflow_dispatch) or wait for nightly schedule."
  fi
  exit "$ec"
fi
