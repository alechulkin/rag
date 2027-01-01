#!/usr/bin/env node
/**
 * Stub and static checks for scripts/resolve-openspec.mjs and active
 * OpenSpec route text. Uses disposable fixtures under os.tmpdir().
 * Does not fetch packages, invoke archive, or rewrite the checkout.
 */
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  existsSync,
  rmSync,
  chmodSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = resolve(fileURLToPath(new URL('..', import.meta.url)));
const RESOLVER = join(REPO, 'scripts/resolve-openspec.mjs');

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

function writeStub(dir, version, lifecycleMarker, options = {}) {
  mkdirSync(dir, { recursive: true });
  const bin = join(dir, 'openspec');
  const stdoutPath = join(dir, 'version-stdout');
  const stdout = options.stdout !== undefined ? options.stdout : `${version}\n`;
  const exitCode = options.exitCode ?? 0;
  writeFileSync(stdoutPath, stdout);
  writeFileSync(
    bin,
    `#!/bin/sh
if [ "$1" = "--version" ]; then
  /bin/cat '${stdoutPath}'
  exit ${exitCode}
fi
printf '%s\\n' "lifecycle $*" >> '${lifecycleMarker}'
exit 0
`,
  );
  chmodSync(bin, 0o755);
  return bin;
}

function writeNpxStub(dir, marker) {
  const bin = join(dir, 'npx');
  writeFileSync(
    bin,
    `#!/bin/sh
printf '%s\\n' "npx $*" >> '${marker}'
printf '%s\\n' '1.7.0'
exit 0
`,
  );
  chmodSync(bin, 0o755);
  return bin;
}

function writeCachedOpenspec(home, entry, version, lifecycleMarker, options = {}) {
  const root = join(home, '.npm/_npx', entry);
  const pkgDir = join(root, 'node_modules', '@fission-ai', 'openspec');
  const binDir = join(root, 'node_modules', '.bin');
  mkdirSync(pkgDir, { recursive: true });
  mkdirSync(binDir, { recursive: true });
  writeFileSync(
    join(pkgDir, 'package.json'),
    JSON.stringify({
      name: '@fission-ai/openspec',
      version: options.pkgVersion ?? '1.7.0',
    }),
  );
  return writeStub(binDir, version, lifecycleMarker, options);
}

function runResolver(env, extraArgs = []) {
  return spawnSync(process.execPath, [RESOLVER, ...extraArgs], {
    encoding: 'utf8',
    env,
  });
}

function isolatedEnv(home, pathDir) {
  return {
    ...process.env,
    HOME: home,
    PATH: pathDir,
    OPENSPEC_BIN: '',
    npm_config_cache: join(home, '.npm'),
    OPENSPEC_TELEMETRY: '0',
  };
}

const work = mkdtempSync(join(tmpdir(), 'openspec-resolve-'));
try {
  const matchHome = mkdtempSync(join(work, 'match-home-'));
  const matchPath = mkdtempSync(join(work, 'match-path-'));
  const matchMarker = join(work, 'match-lifecycle.log');
  const matchBin = writeStub(matchPath, '1.7.0', matchMarker);
  const match = runResolver(isolatedEnv(matchHome, matchPath), ['--constrained']);
  assert('match exits 0', match.status === 0, match.stderr);
  assert(
    'match prints the stub path',
    match.stdout.trim() === matchBin,
    match.stdout,
  );
  assert('match does not run lifecycle', !existsSync(matchMarker));

  const mismatchHome = mkdtempSync(join(work, 'mismatch-home-'));
  const mismatchPath = mkdtempSync(join(work, 'mismatch-path-'));
  const mismatchMarker = join(work, 'mismatch-lifecycle.log');
  writeStub(mismatchPath, '1.6.0', mismatchMarker);
  const mismatch = runResolver(isolatedEnv(mismatchHome, mismatchPath), [
    '--constrained',
  ]);
  assert('mismatch exits 2', mismatch.status === 2, String(mismatch.status));
  assert(
    'mismatch reports expected and observed versions',
    /expected 1\.7\.0/.test(mismatch.stderr) && /1\.6\.0/.test(mismatch.stderr),
    mismatch.stderr,
  );
  assert('mismatch prints no invocation', mismatch.stdout.trim() === '');
  assert(
    'mismatch stopped before any lifecycle command',
    !existsSync(mismatchMarker),
  );

  const missingHome = mkdtempSync(join(work, 'missing-home-'));
  const missingPath = mkdtempSync(join(work, 'missing-path-'));
  mkdirSync(missingPath, { recursive: true });
  const missing = runResolver(isolatedEnv(missingHome, missingPath), [
    '--constrained',
  ]);
  assert('missing exits 2', missing.status === 2, String(missing.status));
  assert(
    'missing reports expected version',
    /expected 1\.7\.0/.test(missing.stderr) && /PATH=missing/.test(missing.stderr),
    missing.stderr,
  );

  const explicitHome = mkdtempSync(join(work, 'explicit-home-'));
  const explicitPath = mkdtempSync(join(work, 'explicit-path-'));
  const explicitMarker = join(work, 'explicit-lifecycle.log');
  const wrongBin = writeStub(explicitPath, '1.6.0', explicitMarker);
  const explicitEnv = isolatedEnv(explicitHome, explicitPath);
  explicitEnv.OPENSPEC_BIN = wrongBin;
  const explicit = runResolver(explicitEnv, ['--constrained']);
  assert('explicit mismatch exits 2', explicit.status === 2);
  assert(
    'explicit mismatch does not fall through to another binary',
    /OPENSPEC_BIN=1\.6\.0/.test(explicit.stderr),
    explicit.stderr,
  );
  assert('explicit mismatch ran no lifecycle', !existsSync(explicitMarker));

  const cleanOutputs = [
    ['clean-exact', '1.7.0'],
    ['clean-crlf', '1.7.0\r\n'],
  ];
  for (const [name, stdout] of cleanOutputs) {
    const home = mkdtempSync(join(work, `${name}-home-`));
    const pathDir = mkdtempSync(join(work, `${name}-path-`));
    const marker = join(work, `${name}-lifecycle.log`);
    const bin = writeStub(pathDir, '1.7.0', marker, { stdout });
    const result = runResolver(isolatedEnv(home, pathDir), ['--constrained']);
    assert(`${name} exits 0`, result.status === 0, result.stderr);
    assert(
      `${name} prints the stub path`,
      result.stdout.trim() === bin,
      result.stdout,
    );
    assert(`${name} does not run lifecycle`, !existsSync(marker));
  }

  const rejectOutputs = [
    ['reject-rc', '1.7.0-rc.1\n'],
    ['reject-beta', '1.7.0-beta.2\n'],
    ['reject-four-part', '1.7.0.1\n'],
    ['reject-ambiguous', '1.7.0 available; actual 1.6.0\n'],
    ['reject-buildmeta', '1.7.0+build.9\n'],
    ['reject-vprefix', 'v1.7.0\n'],
    ['reject-two-line', '1.7.0\n1.6.0'],
    ['reject-empty', ''],
    ['reject-whitespace', ' \t\r\n'],
    ['reject-trailing-zero', '1.7.00\n'],
    ['reject-leading-digit', '11.7.0\n'],
  ];
  for (const [name, stdout] of rejectOutputs) {
    const home = mkdtempSync(join(work, `${name}-home-`));
    const pathDir = mkdtempSync(join(work, `${name}-path-`));
    const marker = join(work, `${name}-lifecycle.log`);
    const bin = writeStub(pathDir, 'unused', marker, { stdout });
    const result = runResolver(isolatedEnv(home, pathDir), ['--constrained']);
    assert(`${name} exits 2`, result.status === 2, String(result.status));
    assert(
      `${name} reports expected pin`,
      /expected 1\.7\.0/.test(result.stderr),
      result.stderr,
    );
    assert(
      `${name} prints no invocation`,
      result.stdout.trim() === '',
      result.stdout,
    );
    assert(
      `${name} does not select the rejected candidate`,
      !result.stdout.includes(bin),
      result.stdout,
    );
    assert(`${name} ran no lifecycle`, !existsSync(marker));
  }

  const nonzeroHome = mkdtempSync(join(work, 'nonzero-home-'));
  const nonzeroPath = mkdtempSync(join(work, 'nonzero-path-'));
  const nonzeroMarker = join(work, 'nonzero-lifecycle.log');
  const nonzeroBin = writeStub(nonzeroPath, '1.7.0', nonzeroMarker, {
    stdout: '1.7.0\n',
    exitCode: 1,
  });
  const nonzero = runResolver(isolatedEnv(nonzeroHome, nonzeroPath), [
    '--constrained',
  ]);
  assert(
    'nonzero version exit exits 2',
    nonzero.status === 2,
    String(nonzero.status),
  );
  assert(
    'nonzero version exit prints no invocation',
    nonzero.stdout.trim() === '',
  );
  assert(
    'nonzero version exit does not select the candidate',
    !nonzero.stdout.includes(nonzeroBin),
  );
  assert('nonzero version exit ran no lifecycle', !existsSync(nonzeroMarker));

  const probeHome = mkdtempSync(join(work, 'probe-home-'));
  const probePath = mkdtempSync(join(work, 'probe-path-'));
  const probeMarker = join(work, 'probe-lifecycle.log');
  const probeNpx = join(work, 'probe-npx.log');
  writeStub(probePath, '1.6.0', probeMarker);
  writeNpxStub(probePath, probeNpx);
  const probe = runResolver(isolatedEnv(probeHome, probePath), ['--constrained']);
  assert(
    'constrained mismatch does not fetch',
    !existsSync(probeNpx),
    existsSync(probeNpx) ? 'npx stub ran' : '',
  );
  assert('constrained mismatch exits 2', probe.status === 2, String(probe.status));
  assert('constrained mismatch prints no invocation', probe.stdout.trim() === '');
  assert('constrained mismatch ran no lifecycle', !existsSync(probeMarker));

  const fetchHome = mkdtempSync(join(work, 'fetch-home-'));
  const fetchPath = mkdtempSync(join(work, 'fetch-path-'));
  const fetchNpx = join(work, 'fetch-npx.log');
  mkdirSync(fetchPath, { recursive: true });
  writeNpxStub(fetchPath, fetchNpx);
  const fetch = runResolver(isolatedEnv(fetchHome, fetchPath), ['--constrained']);
  assert('missing with npx stub exits 2', fetch.status === 2, String(fetch.status));
  assert(
    'missing with npx stub reports PATH missing',
    /expected 1\.7\.0/.test(fetch.stderr) && /PATH=missing/.test(fetch.stderr),
    fetch.stderr,
  );
  assert('missing with npx stub prints no invocation', fetch.stdout.trim() === '');
  assert(
    'missing does not fetch via npx',
    !existsSync(fetchNpx),
    existsSync(fetchNpx) ? 'npx stub ran' : '',
  );

  const fbHome = mkdtempSync(join(work, 'fallback-home-'));
  const fbPath = mkdtempSync(join(work, 'fallback-path-'));
  const cacheMarker = join(work, 'fallback-cache-lifecycle.log');
  const pathMarker = join(work, 'fallback-path-lifecycle.log');
  const cacheBin = writeCachedOpenspec(
    fbHome,
    'deadbeef',
    '1.7.0-rc.1',
    cacheMarker,
  );
  const pathBin = writeStub(fbPath, '1.7.0', pathMarker);
  const fallback = runResolver(isolatedEnv(fbHome, fbPath), ['--constrained']);
  assert(
    'fallback does not select invalid first candidate',
    fallback.stdout.trim() !== cacheBin,
    fallback.stdout,
  );
  assert(
    'fallback selects later exact PATH candidate',
    fallback.status === 0 && fallback.stdout.trim() === pathBin,
    `status=${fallback.status} stdout=${fallback.stdout} stderr=${fallback.stderr}`,
  );
  assert(
    'fallback ran no lifecycle',
    !existsSync(cacheMarker) && !existsSync(pathMarker),
  );
} finally {
  rmSync(work, { recursive: true, force: true });
}

const routeFiles = [
  '.cursor/commands/opsx-archive.md',
  '.cursor/skills/openspec-archive-change/SKILL.md',
  '.cursor/commands/opsx-apply.md',
  '.cursor/skills/openspec-apply-change/SKILL.md',
  '.cursor/commands/opsx-update.md',
  '.cursor/skills/openspec-update-change/SKILL.md',
  '.cursor/commands/opsx-explore.md',
  '.cursor/skills/openspec-explore/SKILL.md',
  '.cursor/commands/opsx-propose.md',
  '.cursor/skills/openspec-propose/SKILL.md',
  '.cursor/commands/opsx-sync.md',
  '.cursor/skills/openspec-sync-specs/SKILL.md',
];

for (const rel of routeFiles) {
  const text = readFileSync(join(REPO, rel), 'utf8');
  assert(`${rel} uses shared resolver`, text.includes('scripts/resolve-openspec.mjs'));
  assert(
    `${rel} has no bare openspec lifecycle example`,
    !/(^|\n)openspec (list|status|instructions|validate|archive|new|store)\b/.test(
      text,
    ) && !/`openspec (list|status|instructions|store)/.test(text),
  );
  assert(
    `${rel} keeps generatedBy truthful or has none`,
    !text.includes('generatedBy:') || text.includes('generatedBy: "1.6.0"'),
  );
}

const archiveCommand = readFileSync(
  join(REPO, '.cursor/commands/opsx-archive.md'),
  'utf8',
);
const archiveSkill = readFileSync(
  join(REPO, '.cursor/skills/openspec-archive-change/SKILL.md'),
  'utf8',
);
for (const [label, text] of [
  ['archive command', archiveCommand],
  ['archive skill', archiveSkill],
]) {
  assert(
    `${label} has no warnings success path`,
    !/Archive Complete \(with warnings\)/.test(text) &&
      !/incomplete artifacts\/tasks/.test(text) &&
      !/Archived with \d+ incomplete/.test(text),
  );
  assert(
    `${label} does not archive regardless of sync choice`,
    !/Proceed to archive regardless of choice/.test(text) &&
      !/Archive without syncing/.test(text),
  );
}

const applySkill = readFileSync(
  join(REPO, '.cursor/skills/openspec-apply-change/SKILL.md'),
  'utf8',
);
const applyCommand = readFileSync(
  join(REPO, '.cursor/commands/opsx-apply.md'),
  'utf8',
);
for (const [label, text] of [
  ['apply skill', applySkill],
  ['apply command', applyCommand],
]) {
  assert(
    `${label} stops a single-task request at its boundary`,
    /scoped the request to one task|scopes the request to one task/.test(text),
  );
  assert(
    `${label} leaves skipped or unavailable proof unchecked`,
    /skipped/.test(text) && /unavailable/.test(text),
  );
}

const updateSkill = readFileSync(
  join(REPO, '.cursor/skills/openspec-update-change/SKILL.md'),
  'utf8',
);
assert(
  'update skill does not recommend solely by timestamp',
  !/Mark the most recently modified change as "\(Recommended\)"/.test(updateSkill),
);

const help = readFileSync(
  join(REPO, '.agents/skills/caveman-help/SKILL.md'),
  'utf8',
);
assert(
  'caveman-help does not advertise unavailable slash commands as present',
  !/\| \*\*Lite\*\* \| `\/caveman lite`/.test(help) &&
    /no `\/caveman`/.test(help),
);

if (fail > 0) {
  console.error(`FAILED ${fail}/${ran}`);
  process.exit(1);
}
console.log(`OK ${ran} checks`);
