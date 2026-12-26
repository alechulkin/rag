#!/usr/bin/env bash
# Copy dependency-check H2 data into a stable snapshot dir for Actions cache.
# H2 (odc.mv.db) can still be flushing after dependencyCheckUpdate; rsync then fails
# with code 23 (read errors) or 24 (vanished). Stop Gradle daemons, wait, retry.
set -euo pipefail

snap="${DEPENDENCY_CHECK_SNAPSHOT_DIR:-/tmp/dependency-check-data-snapshot}"

gradle_home="${GRADLE_USER_HOME:-${HOME}/.gradle}"
src="${DEPENDENCY_CHECK_DATA_DIR:-${gradle_home}/dependency-check-data}"

# OWASP defaults to ~/.gradle/dependency-check-data (user.home), not always GRADLE_USER_HOME.
if [[ ! -d "$src" && -d "${HOME}/.gradle/dependency-check-data" ]]; then
  src="${HOME}/.gradle/dependency-check-data"
fi

if [[ ! -d "$src" ]]; then
  echo "::error::Dependency-Check data directory missing (expected after dependencyCheckUpdate)."
  echo "GRADLE_USER_HOME=${GRADLE_USER_HOME:-unset} HOME=${HOME}"
  echo "Tried: ${DEPENDENCY_CHECK_DATA_DIR:-${gradle_home}/dependency-check-data} and ${HOME}/.gradle/dependency-check-data"
  exit 1
fi

mkdir -p "$snap"

if [[ -x ./gradlew ]]; then
  ./gradlew --stop >/dev/null 2>&1 || true
fi

# Drop stale H2 lock files after daemons exit.
find "$src" -type f \( -name 'odc.update.lock' -o -name '*.lock' -o -name '*.lock.db' \) \
  -delete 2>/dev/null || true

has_odc_db() {
  local root="$1"
  find "$root" -name 'odc.mv.db' -size +0c -print -quit 2>/dev/null | grep -q .
}

snapshot() {
  if [[ ! -d "$src" ]]; then
    return 1
  fi
  local ec=0
  rsync -a --delete \
    --exclude 'odc.update.lock' \
    --exclude '*.lock' \
    --exclude '*.lock.db' \
    "${src}/" "${snap}/" || ec=$?
  # 0 = ok; 23/24 during copy only when source exists (H2 still flushing).
  if [[ "$ec" -eq 0 ]]; then
    return 0
  fi
  if [[ "$ec" -eq 23 || "$ec" -eq 24 ]]; then
    return 0
  fi
  return "$ec"
}

ok=0
for attempt in 1 2 3 4 5; do
  if snapshot && has_odc_db "$snap"; then
    ok=1
    break
  fi
  rm -rf "${snap:?}/"*
  echo "dependency-check snapshot attempt ${attempt} incomplete; waiting for H2 to settle"
  sleep $((attempt * 2))
done

if [[ "$ok" -ne 1 ]]; then
  echo "::error::Failed to snapshot Dependency-Check data (no non-empty odc.mv.db in snapshot)."
  echo "Source listing (${src}):"
  ls -laR "$src" || true
  exit 1
fi

echo "dependency-check snapshot ready under ${snap}"