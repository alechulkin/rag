#!/usr/bin/env bash
# Copy ~/.gradle/dependency-check-data into a stable snapshot dir for Actions cache.
# H2 (odc.mv.db) can still be flushing after dependencyCheckUpdate; rsync then fails
# with code 23 (read errors) or 24 (vanished). Stop Gradle daemons, wait, retry.
set -euo pipefail

src="${DEPENDENCY_CHECK_DATA_DIR:-${HOME}/.gradle/dependency-check-data}"
snap="${DEPENDENCY_CHECK_SNAPSHOT_DIR:-/tmp/dependency-check-data-snapshot}"

mkdir -p "$snap"

if [[ -x ./gradlew ]]; then
  ./gradlew --stop >/dev/null 2>&1 || true
fi

# Drop stale H2 lock files after daemons exit.
find "$src" -type f \( -name 'odc.update.lock' -o -name '*.lock' -o -name '*.lock.db' \) \
  -delete 2>/dev/null || true

snapshot() {
  local ec=0
  rsync -a --delete \
    --exclude 'odc.update.lock' \
    --exclude '*.lock' \
    --exclude '*.lock.db' \
    "${src}/" "${snap}/" || ec=$?
  # 0 = ok; 23 = partial transfer / read error on open H2 file; 24 = vanished mid-copy
  if [[ "$ec" -eq 0 || "$ec" -eq 23 || "$ec" -eq 24 ]]; then
    return 0
  fi
  return "$ec"
}

ok=0
for attempt in 1 2 3 4 5; do
  if snapshot; then
    # Require the H2 store that analyze needs.
    if [[ -s "${snap}/11.0/odc.mv.db" ]] || [[ -s "${snap}/odc.mv.db" ]] \
      || find "$snap" -name 'odc.mv.db' -size +0c -print -quit | grep -q .; then
      ok=1
      break
    fi
  fi
  echo "dependency-check snapshot attempt ${attempt} incomplete; waiting for H2 to settle"
  sleep $((attempt * 2))
done

if [[ "$ok" -ne 1 ]]; then
  echo "::error::Failed to snapshot Dependency-Check data (H2 odc.mv.db unreadable)."
  ls -laR "$src" || true
  exit 1
fi

echo "dependency-check snapshot ready under ${snap}"
