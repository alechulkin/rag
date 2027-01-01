#!/usr/bin/env bash
# Prove docs-verify enrollment and failure propagation for the offline
# Dependency-Check regression suites. Local only — not a live CI run.
set -euo pipefail

root="$(cd "$(dirname "$0")/../.." && pwd)"
fail=0

assert_eq() {
  local label="$1" expected="$2" actual="$3"
  if [ "$expected" = "$actual" ]; then
    echo "PASS ${label}: ${actual}"
  else
    echo "FAIL ${label}: expected=${expected} actual=${actual}"
    fail=$((fail + 1))
  fi
}

echo "Running docs-verify enrollment checks (local; not a live CI run)"

set +e
manifest_out="$(node "${root}/scripts/check-verification-manifest.mjs" 2>&1)"
manifest_ec=$?
set -e
assert_eq "manifest checker exit" "0" "${manifest_ec}"
if [[ "$manifest_out" == *"verification manifest OK"* ]]; then
  echo "PASS manifest checker output"
else
  echo "FAIL manifest checker output: ${manifest_out}"
  fail=$((fail + 1))
fi

ci="${root}/.github/workflows/ci.yml"
if grep -q 'bash scripts/ci/test-warm-dependency-check-data.sh' "$ci"; then
  echo "PASS ci.yml enrolls warm regression"
else
  echo "FAIL ci.yml missing warm regression"
  fail=$((fail + 1))
fi
if grep -q 'bash scripts/ci/test-open-dependency-check-data.sh' "$ci"; then
  echo "PASS ci.yml enrolls open regression"
else
  echo "FAIL ci.yml missing open regression"
  fail=$((fail + 1))
fi
if grep -A2 'Warm Dependency-Check data regression' "$ci" | grep -q 'continue-on-error'; then
  echo "FAIL warm regression step continues on error"
  fail=$((fail + 1))
else
  echo "PASS warm regression step is blocking"
fi
if grep -A2 'Open Dependency-Check data regression' "$ci" | grep -q 'continue-on-error'; then
  echo "FAIL open regression step continues on error"
  fail=$((fail + 1))
else
  echo "PASS open regression step is blocking"
fi

# Controlled failure propagation: a failing suite must fail a bash -eo pipefail step.
work="$(mktemp -d "${TMPDIR:-/tmp}/dc-enroll-XXXXXX")"
cat >"${work}/failing-suite.sh" <<'EOF'
#!/usr/bin/env bash
echo "forced regression failure"
exit 7
EOF
chmod +x "${work}/failing-suite.sh"
set +e
(
  set -eo pipefail
  bash "${work}/failing-suite.sh"
  bash "${root}/scripts/ci/test-warm-dependency-check-data.sh"
)
prop_ec=$?
set -e
assert_eq "failing suite propagates" "7" "${prop_ec}"
rm -rf "${work}"

if [ "$fail" -ne 0 ]; then
  echo "FAILED assertions: ${fail}"
  exit 1
fi
echo "All enrollment checks passed"
exit 0
