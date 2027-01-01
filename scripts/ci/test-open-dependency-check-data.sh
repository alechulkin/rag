#!/usr/bin/env bash
# Focused regression for scripts/ci/open-dependency-check-data.sh.
# Uses local PATH/cwd stubs only — no network, Gradle downloads, secrets, or NVD update.
# This is not a live CI run.
set -euo pipefail

root="$(cd "$(dirname "$0")/../.." && pwd)"
open_src="${root}/scripts/ci/open-dependency-check-data.sh"
fail=0
ran=0

assert_eq() {
  local label="$1" expected="$2" actual="$3"
  if [ "$expected" = "$actual" ]; then
    echo "PASS ${label}: ${actual}"
  else
    echo "FAIL ${label}: expected=${expected} actual=${actual}"
    fail=$((fail + 1))
  fi
}

assert_contains() {
  local label="$1" needle="$2" haystack="$3"
  if [[ "$haystack" == *"$needle"* ]]; then
    echo "PASS ${label}: found diagnostic"
  else
    echo "FAIL ${label}: missing '${needle}'"
    fail=$((fail + 1))
  fi
}

assert_not_contains() {
  local label="$1" needle="$2" haystack="$3"
  if [[ "$haystack" != *"$needle"* ]]; then
    echo "PASS ${label}: diagnostic absent"
  else
    echo "FAIL ${label}: unexpected '${needle}'"
    fail=$((fail + 1))
  fi
}

run_case() {
  local name="$1" update_ec="$2" verifier_ec="$3" expect_ec="$4" expect_update_calls="$5" expect_verify_calls="$6" expect_timeout_diag="$7" expect_ok_msg="$8"
  ran=$((ran + 1))

  local work bin
  work="$(mktemp -d "${TMPDIR:-/tmp}/dc-open-XXXXXX")"
  bin="${work}/bin"
  mkdir -p "${bin}" "${work}/scripts/ci"

  cp "${open_src}" "${work}/scripts/ci/open-dependency-check-data.sh"
  chmod +x "${work}/scripts/ci/open-dependency-check-data.sh"

  cat >"${bin}/timeout" <<'EOF'
#!/usr/bin/env bash
# Ignore duration; run the remaining command (stub for CI timeout wrapper).
shift
exec "$@"
EOF
  chmod +x "${bin}/timeout"

  cat >"${work}/gradlew" <<EOF
#!/usr/bin/env bash
echo "\$*" >>"${work}/update-args.log"
echo 1 >>"${work}/update-calls"
exit ${update_ec}
EOF
  chmod +x "${work}/gradlew"

  cat >"${work}/scripts/ci/verify-dependency-check-data.sh" <<EOF
#!/usr/bin/env bash
echo 1 >>"${work}/verify-calls"
exit ${verifier_ec}
EOF
  chmod +x "${work}/scripts/ci/verify-dependency-check-data.sh"

  local out ec
  set +e
  out="$(
    cd "${work}"
    PATH="${bin}:${PATH}"
    DEPENDENCY_CHECK_OPEN_TIMEOUT=3m
    export PATH DEPENDENCY_CHECK_OPEN_TIMEOUT
    bash scripts/ci/open-dependency-check-data.sh 2>&1
  )"
  ec=$?
  set -e

  local update_calls=0 verify_calls=0
  if [[ -f "${work}/update-calls" ]]; then
    update_calls="$(wc -l <"${work}/update-calls" | tr -d ' ')"
  fi
  if [[ -f "${work}/verify-calls" ]]; then
    verify_calls="$(wc -l <"${work}/verify-calls" | tr -d ' ')"
  fi

  echo "--- ${name} ---"
  assert_eq "${name} exit" "${expect_ec}" "${ec}"
  assert_eq "${name} update calls" "${expect_update_calls}" "${update_calls}"
  assert_eq "${name} verify calls" "${expect_verify_calls}" "${verify_calls}"
  if [ "${expect_timeout_diag}" = "yes" ]; then
    assert_contains "${name} timeout diagnostic" "timed out after 3m" "${out}"
  else
    assert_not_contains "${name} timeout diagnostic" "timed out after" "${out}"
  fi
  if [ "${expect_ok_msg}" = "yes" ]; then
    assert_contains "${name} ok message" "Dependency-Check H2 open check OK" "${out}"
  else
    assert_not_contains "${name} ok message" "Dependency-Check H2 open check OK" "${out}"
  fi

  rm -rf "${work}"
}

echo "Running open-dependency-check-data stub regression (local stubs only; not a live CI run)"

# verify runs first; on verify failure the update must not run.
run_case "update0_verifier0" 0 0 0 1 1 no yes
run_case "update1" 1 0 1 1 1 no no
run_case "update124" 124 0 124 1 1 yes no
run_case "verifier7" 0 7 7 0 1 no no

echo "Cases run: ${ran}"
if [ "$fail" -ne 0 ]; then
  echo "FAILED assertions: ${fail}"
  exit 1
fi
echo "All ${ran} cases passed"
exit 0
