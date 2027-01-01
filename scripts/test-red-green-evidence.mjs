#!/usr/bin/env node
/**
 * Offline regression for scripts/check-red-green-evidence.mjs.
 * Uses disposable fixtures. Does not rewrite historical slice evidence.
 */
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = resolve(fileURLToPath(new URL('..', import.meta.url)));
const CHECKER = join(REPO, 'scripts/check-red-green-evidence.mjs');
const HIST_RED = join(
  REPO,
  'openspec/changes/foundation-slice/evidence/red-run.json',
);
const HIST_GREEN = join(
  REPO,
  'openspec/changes/foundation-slice/evidence/green-run.json',
);

let fail = 0;
let ran = 0;

function assert(label, cond, detail = '') {
  ran += 1;
  if (cond) console.log(`PASS ${label}`);
  else {
    fail += 1;
    console.log(`FAIL ${label}${detail ? `: ${detail}` : ''}`);
  }
}

function run(extraArgs) {
  return spawnSync(process.execPath, [CHECKER, ...extraArgs], {
    encoding: 'utf8',
  });
}

function writePair(dir, red, green) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'red-run.json'), `${JSON.stringify(red, null, 2)}\n`);
  writeFileSync(join(dir, 'green-run.json'), `${JSON.stringify(green, null, 2)}\n`);
}

const histRedBefore = readFileSync(HIST_RED, 'utf8');
const histGreenBefore = readFileSync(HIST_GREEN, 'utf8');

console.log('Running red-green evidence fixture regression (not a live CI run)');

{
  const historical = run(['--slice', 'foundation-slice']);
  assert(
    'historical foundation evidence still structurally valid',
    historical.status === 0,
    historical.stderr,
  );
}

{
  const dir = mkdtempSync(join(tmpdir(), 'g4-spotbugs-behavioral-'));
  writePair(
    dir,
    {
      kind: 'behavioral-test',
      task: '4.1',
      criterion: 'FND-2',
      command: './gradlew spotbugsMain --no-daemon',
      expectedFailure: 'AuditSoleWriterWallTest fails',
      actualOutcome: 'SpotBugs EI_EXPOSE_REP',
      testIdentity: 'spotbugsMain:com.company.rag.policy.access.AllowedFilterSet:EI_EXPOSE_REP',
      exitCode: 1,
      failingTests: [
        'spotbugsMain:com.company.rag.policy.access.AllowedFilterSet:EI_EXPOSE_REP',
      ],
      gitHead: '17cdb483b235f3324e33a4db353bc301058c4793',
      timestamp: '2026-09-10T20:07:00Z',
    },
    {
      kind: 'behavioral-test',
      task: '4.1',
      criterion: 'FND-2',
      command: './gradlew test --no-daemon',
      actualOutcome: 'BUILD SUCCESSFUL',
      testIdentity: 'AuditSoleWriterWallTest',
      exitCode: 0,
      failingTests: [],
      gitHead: '33d863bdacccf8320bbbd6241a891d68855eed17',
      timestamp: '2026-09-10T20:09:21Z',
    },
  );
  const result = run(['--evidence-dir', dir, '--require-behavioral']);
  assert(
    'SpotBugs history cannot satisfy new-task behavioral RED',
    result.status !== 0,
    result.stdout,
  );
  assert(
    'SpotBugs rejection names static-analysis',
    `${result.stderr}${result.stdout}`.includes('static-analysis'),
  );
  rmSync(dir, { recursive: true, force: true });
}

{
  const dir = mkdtempSync(join(tmpdir(), 'g4-same-sha-'));
  writePair(
    dir,
    {
      exitCode: 1,
      failingTests: ['ExampleTest.fails'],
      gitHead: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      timestamp: '2026-09-10T20:07:00Z',
      command: './gradlew test',
    },
    {
      exitCode: 0,
      failingTests: [],
      gitHead: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      timestamp: '2026-09-10T20:09:21Z',
      command: './gradlew test',
    },
  );
  const result = run(['--evidence-dir', dir]);
  assert('identical red/green revisions fail', result.status !== 0);
  rmSync(dir, { recursive: true, force: true });
}

{
  const dir = mkdtempSync(join(tmpdir(), 'g4-behavioral-ok-'));
  writePair(
    dir,
    {
      kind: 'behavioral-test',
      task: '4.1',
      criterion: 'FND-2',
      command: './gradlew test --tests AuditSoleWriterWallTest --no-daemon',
      expectedFailure: 'audit writes outside audit package',
      actualOutcome: 'AuditSoleWriterWallTest failed',
      testIdentity: 'com.company.rag.audit.AuditSoleWriterWallTest',
      exitCode: 1,
      failingTests: ['com.company.rag.audit.AuditSoleWriterWallTest'],
      gitHead: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
      timestamp: '2027-01-01T10:00:00Z',
    },
    {
      kind: 'behavioral-test',
      task: '4.1',
      criterion: 'FND-2',
      command: './gradlew test --tests AuditSoleWriterWallTest --no-daemon',
      actualOutcome: 'AuditSoleWriterWallTest passed',
      testIdentity: 'com.company.rag.audit.AuditSoleWriterWallTest',
      exitCode: 0,
      failingTests: [],
      gitHead: 'cccccccccccccccccccccccccccccccccccccccc',
      timestamp: '2027-01-01T10:05:00Z',
    },
  );
  const result = run(['--evidence-dir', dir, '--require-behavioral']);
  assert('complete behavioral fixture passes', result.status === 0, result.stderr);
  rmSync(dir, { recursive: true, force: true });
}

assert(
  'historical red-run.json preserved',
  readFileSync(HIST_RED, 'utf8') === histRedBefore,
);
assert(
  'historical green-run.json preserved',
  readFileSync(HIST_GREEN, 'utf8') === histGreenBefore,
);

console.log(`Assertions run: ${ran}`);
if (fail) {
  console.error(`FAILED assertions: ${fail}`);
  process.exit(1);
}
console.log(`All ${ran} assertions passed`);
