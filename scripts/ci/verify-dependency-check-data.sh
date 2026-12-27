#!/usr/bin/env bash
# Fail fast when Dependency-Check H2 data is missing or too small to be a real NVD store.
set -euo pipefail

# Full NVD H2 stores are ~200MB+; anything under this is truncated or empty.
MIN_ODC_BYTES="${DEPENDENCY_CHECK_MIN_ODC_BYTES:-52428800}"

gradle_home="${GRADLE_USER_HOME:-${HOME}/.gradle}"
src="${DEPENDENCY_CHECK_DATA_DIR:-${gradle_home}/dependency-check-data}"

if [[ ! -d "$src" && -d "${HOME}/.gradle/dependency-check-data" ]]; then
  src="${HOME}/.gradle/dependency-check-data"
fi

if [[ ! -d "$src" ]]; then
  echo "::error::Dependency-Check data directory missing at ${src} (warm or cache restore did not populate it)."
  echo "GRADLE_USER_HOME=${GRADLE_USER_HOME:-unset} HOME=${HOME}"
  exit 1
fi

db="$(find "$src" -name 'odc.mv.db' -size +0c -print 2>/dev/null | head -1 || true)"
if [[ -z "$db" ]]; then
  echo "::error::dependencyCheckUpdate did not create a non-empty odc.mv.db under ${src}"
  ls -laR "$src" || true
  exit 1
fi

size="$(wc -c < "$db" | tr -d ' ')"
echo "odc.mv.db: ${db} (${size} bytes)"
if [[ "$size" -lt "$MIN_ODC_BYTES" ]]; then
  echo "::error::odc.mv.db is only ${size} bytes (minimum ${MIN_ODC_BYTES}); cache snapshot is likely truncated."
  exit 1
fi

echo "Dependency-Check data present under ${src}"
