#!/usr/bin/env node
/**
 * Offline regression for scripts/check-traceability.mjs.
 * Uses disposable fixtures under os.tmpdir(); does not rewrite the checkout
 * reports except by asserting they stay unchanged.
 */
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  existsSync,
  rmSync,
  cpSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = resolve(fileURLToPath(new URL('..', import.meta.url)));
const CHECKER = join(REPO, 'scripts/check-traceability.mjs');
const LIVE_DOCS_REPORT = join(REPO, 'docs/qa/traceability-report.md');
const LIVE_FULL_REPORT = join(REPO, 'docs/qa/traceability-report.full.md');

let fail = 0;
let ran = 0;

function assert(label, cond, detail = '') {
  ran += 1;
  if (cond) {
    console.log(`PASS ${label}`);
  } else {
    fail += 1;
    console.log(`FAIL ${label}${detail ? `: ${detail}` : ''}`);
  }
}

function runChecker(root, extraArgs) {
  return spawnSync(process.execPath, [CHECKER, '--root', root, ...extraArgs], {
    encoding: 'utf8',
  });
}

function writeFixture(root, { planIds, specIds, traces, shorthand = false }) {
  mkdirSync(join(root, 'docs/qa'), { recursive: true });
  mkdirSync(join(root, 'openspec/changes/foundation-slice/specs'), {
    recursive: true,
  });
  mkdirSync(join(root, 'src/test'), { recursive: true });
  const idText = shorthand
    ? 'OBS-AC1/7/8'
    : planIds.join(', ');
  writeFileSync(
    join(root, 'docs/mvp-capability-plan.md'),
    [
      '### Slice 1 — foundation: walls, schema, bootstrap, canary',
      '',
      '| Ref | Requirement |',
      '|-----|-------------|',
      ...planIds
        .filter((id) => !id.startsWith('OBS-'))
        .map((id) => `| ${id} | fixture |`),
      `| FND-6 | covers ${idText} |`,
      '',
    ].join('\n'),
  );
  writeFileSync(
    join(root, 'openspec/changes/foundation-slice/specs/spec.md'),
    `<!-- trace: ${specIds.join(' ')} -->\n`,
  );
  if (traces) {
    writeFileSync(
      join(root, 'src/test/FixtureTest.java'),
      traces.map((id) => `// @trace ${id}`).join('\n') + '\n',
    );
  }
  writeFileSync(join(root, 'docs/qa/unrelated-report.md'), 'keep-me\n');
}

const FOUNDATION_IDS = [
  'FND-1',
  'FND-2',
  'FND-3',
  'FND-4',
  'FND-5',
  'FND-6',
  'FND-7',
  'FND-8',
  'OBS-AC1',
  'OBS-AC7',
  'OBS-AC8',
];

const liveDocsBefore = existsSync(LIVE_DOCS_REPORT)
  ? readFileSync(LIVE_DOCS_REPORT, 'utf8')
  : null;
const liveFullBefore = existsSync(LIVE_FULL_REPORT)
  ? readFileSync(LIVE_FULL_REPORT, 'utf8')
  : null;

console.log('Running traceability fixture regression (not a live CI run)');

{
  const root = mkdtempSync(join(tmpdir(), 'trace-complete-'));
  writeFixture(root, {
    planIds: FOUNDATION_IDS,
    specIds: FOUNDATION_IDS,
    traces: FOUNDATION_IDS,
  });
  const docsWrite = runChecker(root, ['--phase', 'docs', '--write']);
  assert('complete docs write exit 0', docsWrite.status === 0, docsWrite.stderr);
  const fresh = runChecker(root, ['--check-fresh']);
  assert('fresh docs report exit 0', fresh.status === 0, fresh.stderr);
  const full = runChecker(root, ['--phase', 'full', '--stdout-only']);
  assert('complete full fixture exit 0', full.status === 0, full.stderr);
  assert(
    'complete fixture leaves unrelated report',
    readFileSync(join(root, 'docs/qa/unrelated-report.md'), 'utf8') === 'keep-me\n',
  );
  assert(
    'full mode does not create docs report overwrite with Phase full',
    readFileSync(join(root, 'docs/qa/traceability-report.md'), 'utf8').includes(
      'Phase: `docs`',
    ),
  );
  rmSync(root, { recursive: true, force: true });
}

{
  const root = mkdtempSync(join(tmpdir(), 'trace-stale-'));
  writeFixture(root, {
    planIds: FOUNDATION_IDS,
    specIds: FOUNDATION_IDS,
  });
  runChecker(root, ['--phase', 'docs', '--write']);
  writeFileSync(
    join(root, 'docs/qa/traceability-report.md'),
    readFileSync(join(root, 'docs/qa/traceability-report.md'), 'utf8').replace(
      'OBS-AC8',
      'OBS-AC1',
    ),
  );
  const stale = runChecker(root, ['--check-fresh']);
  assert('stale docs report fails', stale.status !== 0, stale.stdout);
  assert(
    'stale check leaves unrelated report',
    readFileSync(join(root, 'docs/qa/unrelated-report.md'), 'utf8') === 'keep-me\n',
  );
  rmSync(root, { recursive: true, force: true });
}

{
  const root = mkdtempSync(join(tmpdir(), 'trace-shorthand-'));
  writeFixture(root, {
    planIds: ['FND-1', 'FND-2', 'FND-3', 'FND-4', 'FND-5', 'FND-6', 'FND-7', 'FND-8', 'OBS-AC1'],
    specIds: FOUNDATION_IDS,
    shorthand: true,
  });
  const shorthand = runChecker(root, ['--phase', 'docs', '--stdout-only']);
  assert('collapsed OBS-AC1/7/8 fails', shorthand.status !== 0, shorthand.stderr);
  assert(
    'shorthand failure mentions explicit IDs',
    `${shorthand.stderr}${shorthand.stdout}`.includes('OBS-AC1/7/8'),
  );
  rmSync(root, { recursive: true, force: true });
}

{
  const root = mkdtempSync(join(tmpdir(), 'trace-missing-full-'));
  writeFixture(root, {
    planIds: FOUNDATION_IDS,
    specIds: FOUNDATION_IDS,
    traces: ['FND-1'],
  });
  const docsWrite = runChecker(root, ['--phase', 'docs', '--write']);
  assert('docs write before full missing-id check', docsWrite.status === 0);
  const before = readFileSync(join(root, 'docs/qa/traceability-report.md'), 'utf8');
  const full = runChecker(root, ['--phase', 'full']);
  assert('full mode missing IDs fails', full.status !== 0, full.stdout);
  const after = readFileSync(join(root, 'docs/qa/traceability-report.md'), 'utf8');
  assert('full mode leaves docs report unchanged', before === after);
  assert(
    'full mode leaves unrelated report unchanged',
    readFileSync(join(root, 'docs/qa/unrelated-report.md'), 'utf8') === 'keep-me\n',
  );
  assert(
    'full mode creates no orphan full report by default',
    !existsSync(join(root, 'docs/qa/traceability-report.full.md')),
  );
  rmSync(root, { recursive: true, force: true });
}

{
  const root = mkdtempSync(join(tmpdir(), 'trace-drop-ac8-'));
  writeFixture(root, {
    planIds: FOUNDATION_IDS.filter((id) => id !== 'OBS-AC8'),
    specIds: FOUNDATION_IDS,
  });
  const dropped = runChecker(root, ['--phase', 'docs', '--stdout-only']);
  assert('dropping OBS-AC8 from plan parse fails', dropped.status !== 0);
  assert(
    'dropped ID named in failure',
    `${dropped.stderr}${dropped.stdout}`.includes('OBS-AC8'),
  );
  rmSync(root, { recursive: true, force: true });
}

if (liveDocsBefore !== null) {
  assert(
    'checkout docs report unchanged by fixture runs',
    readFileSync(LIVE_DOCS_REPORT, 'utf8') === liveDocsBefore,
  );
}
assert(
  'checkout full report unchanged by fixture runs',
  liveFullBefore === null
    ? !existsSync(LIVE_FULL_REPORT)
    : readFileSync(LIVE_FULL_REPORT, 'utf8') === liveFullBefore,
);

console.log(`Cases/assertions run: ${ran}`);
if (fail) {
  console.error(`FAILED assertions: ${fail}`);
  process.exit(1);
}
console.log(`All ${ran} assertions passed`);
