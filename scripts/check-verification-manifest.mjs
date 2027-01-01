#!/usr/bin/env node
/**
 * Validate docs/qa/verification-manifest.json structure and that referenced
 * local scripts exist. Also checks that blocking docs commands which invoke
 * local scripts are present in the CI docs-verify job.
 *
 * Does not execute the gate commands.
 *
 * Usage:
 *   node scripts/check-verification-manifest.mjs
 *   node scripts/check-verification-manifest.mjs --root <fixture-root>
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const rootIdx = args.indexOf('--root');
const ROOT =
  rootIdx >= 0 && args[rootIdx + 1]
    ? resolve(args[rootIdx + 1])
    : resolve(fileURLToPath(new URL('..', import.meta.url)));
const MANIFEST = join(ROOT, 'docs/qa/verification-manifest.json');
const CI_WORKFLOW = join(ROOT, '.github/workflows/ci.yml');

const REQUIRED_SECTIONS = [
  'blockingDocs',
  'sliceClose',
  'advisory',
  'foundationPlus',
  'humanGates',
];

function extractScriptPath(command) {
  const m = String(command).match(
    /\b(?:node|nodejs|bash|sh)\s+(scripts\/[^\s]+)/,
  );
  return m ? m[1] : null;
}

function docsVerifyJobText(ciText) {
  const start = ciText.search(/^  docs-verify:\s*$/m);
  if (start < 0) return null;
  const rest = ciText.slice(start);
  const nextJob = rest.slice(1).search(/^  [A-Za-z0-9_-]+:\s*$/m);
  return nextJob < 0 ? rest : rest.slice(0, nextJob + 1);
}

if (!existsSync(MANIFEST)) {
  console.error('missing docs/qa/verification-manifest.json');
  process.exit(1);
}

let data;
try {
  data = JSON.parse(readFileSync(MANIFEST, 'utf8'));
} catch (err) {
  console.error(`invalid JSON: ${err.message}`);
  process.exit(1);
}

const failures = [];
if (data.version !== 1) failures.push('version must be 1');
for (const key of REQUIRED_SECTIONS) {
  if (!Array.isArray(data[key])) failures.push(`missing array section: ${key}`);
}

let docsVerify = null;
if (!existsSync(CI_WORKFLOW)) {
  failures.push('missing .github/workflows/ci.yml');
} else {
  const ciText = readFileSync(CI_WORKFLOW, 'utf8');
  docsVerify = docsVerifyJobText(ciText);
  if (!docsVerify) failures.push('ci.yml missing docs-verify job');
  if (/^on:\n(?:.*\n)*?  pull_request:\n    paths:/m.test(ciText)) {
    failures.push(
      'ci.yml pull_request path filters would skip docs-verify for unmatched paths',
    );
  }
}

const seen = new Set();
for (const key of REQUIRED_SECTIONS) {
  if (!Array.isArray(data[key])) continue;
  for (const gate of data[key]) {
    if (!gate?.id) failures.push(`${key}: gate missing id`);
    if (gate?.id) {
      if (seen.has(gate.id)) failures.push(`duplicate gate id: ${gate.id}`);
      seen.add(gate.id);
    }
    if (!gate?.command && gate?.kind !== 'human') {
      failures.push(`${gate?.id ?? key}: missing command`);
    }
    if (typeof gate?.blocking !== 'boolean' && key !== 'humanGates') {
      // humanGates may omit; others need blocking flag
      if (key !== 'advisory') {
        failures.push(`${gate?.id ?? key}: missing boolean blocking`);
      }
    }
    const script = gate?.command ? extractScriptPath(gate.command) : null;
    if (script && !existsSync(join(ROOT, script))) {
      failures.push(`${gate.id}: missing script ${script}`);
    }
    if (
      key === 'blockingDocs' &&
      docsVerify &&
      script &&
      gate.blocking === true &&
      !docsVerify.includes(gate.command)
    ) {
      failures.push(
        `${gate.id}: blocking docs command not found in ci.yml docs-verify: ${gate.command}`,
      );
    }
    if (
      key === 'blockingDocs' &&
      docsVerify &&
      script &&
      /continue-on-error:\s*true/.test(
        docsVerify.slice(
          Math.max(0, docsVerify.indexOf(gate.command) - 200),
          docsVerify.indexOf(gate.command) + String(gate.command).length + 80,
        ),
      )
    ) {
      failures.push(`${gate.id}: docs-verify step must not continue-on-error`);
    }
  }
}

if (!data.ciEvidence || typeof data.ciEvidence !== 'object') {
  failures.push('missing ciEvidence object');
} else {
  for (const field of ['artifactName', 'paths', 'notes']) {
    if (data.ciEvidence[field] === undefined) {
      failures.push(`ciEvidence missing ${field}`);
    }
  }
}

if (failures.length) {
  console.error(`verification manifest failed (${failures.length}):`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}

console.log(
  `verification manifest OK (${seen.size} gates, sections=${REQUIRED_SECTIONS.length})`,
);
