#!/usr/bin/env bash
# Fail fast when dependencyCheckUpdate did not produce an H2 store on disk.
set -euo pipefail

gradle_home="${GRADLE_USER_HOME:-${HOME}/.gradle}"
src="${DEPENDENCY_CHECK_DATA_DIR:-${gradle_home}/dependency-check-data}"

if [[ ! -d "$src" && -d "${HOME}/.gradle/dependency-check-data" ]]; then
  src="${HOME}/.gradle/dependency-check-data"
fi

if [[ ! -d "$src" ]]; then
  echo "::error::dependencyCheckUpdate finished but data directory is missing."
  echo "GRADLE_USER_HOME=${GRADLE_USER_HOME:-unset} HOME=${HOME}"
  exit 1
fi

if ! find "$src" -name 'odc.mv.db' -size +0c -print -quit 2>/dev/null | grep -q .; then
  echo "::error::dependencyCheckUpdate did not create a non-empty odc.mv.db under ${src}"
  ls -laR "$src" || true
  exit 1
fi

echo "Dependency-Check data present under ${src}"