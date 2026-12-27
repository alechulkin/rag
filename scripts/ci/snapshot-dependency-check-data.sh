#!/usr/bin/env bash
# Copy dependency-check H2 data into a stable snapshot dir for Actions cache.
# H2 (odc.mv.db) can still be flushing after dependencyCheckUpdate; rsync then fails
# with code 23 (read errors) or 24 (vanished). Stop Gradle daemons, wait, retry.
# Only a clean rsync (exit 0) is acceptable — exit 23 can leave a truncated odc.mv.db
# that still looks "non-empty" and later fails analyze with "Analysis failed."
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

# Let H2 finish any remaining file flush before the first copy attempt.
sleep 3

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
  # Require a clean copy. 23/24 mean H2 was still mutating — retry, do not cache.
  if [[ "$ec" -eq 0 ]]; then
    return 0
  fi
  echo "rsync exit ${ec} (retry if 23/24)"
  return 1
}

ok=0
for attempt in 1 2 3 4 5 6 7 8; do
  if snapshot && has_odc_db "$snap"; then
    ok=1
    break
  fi
  rm -rf "${snap:?}/"*
  echo "dependency-check snapshot attempt ${attempt} incomplete; waiting for H2 to settle"
  sleep $((attempt * 2))
done

if [[ "$ok" -ne 1 ]]; then
  echo "::error::Failed to snapshot Dependency-Check data (no clean rsync + odc.mv.db)."
  echo "Source listing (${src}):"
  ls -laR "$src" || true
  exit 1
fi

# Re-run the same size/open checks against the snapshot tree.
DEPENDENCY_CHECK_DATA_DIR="$snap" bash "$(dirname "$0")/verify-dependency-check-data.sh"

echo "dependency-check snapshot ready under ${snap}"
