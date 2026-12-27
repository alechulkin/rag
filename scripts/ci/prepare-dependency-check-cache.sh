#!/usr/bin/env bash
# Stop Gradle so H2 releases odc.mv.db before Actions cache tars the data dir.
set -euo pipefail

if [[ -x ./gradlew ]]; then
  ./gradlew --stop >/dev/null 2>&1 || true
fi

gradle_home="${GRADLE_USER_HOME:-${HOME}/.gradle}"
src="${DEPENDENCY_CHECK_DATA_DIR:-${gradle_home}/dependency-check-data}"

find "$src" -type f \( -name 'odc.update.lock' -o -name '*.lock' -o -name '*.lock.db' \) \
  -delete 2>/dev/null || true

# H2 can finish a short flush after the daemon exits.
sleep 5

bash "$(dirname "$0")/verify-dependency-check-data.sh"
echo "Dependency-Check data ready to cache under ${src}"
