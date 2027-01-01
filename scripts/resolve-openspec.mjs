#!/usr/bin/env node
/**
 * Resolve the repository-pinned OpenSpec CLI.
 *
 * Success: print one invocation prefix to stdout and exit 0.
 * BLOCKED: print expected and observed versions to stderr and exit 2.
 *
 * Usage:
 *   node scripts/resolve-openspec.mjs
 *   node scripts/resolve-openspec.mjs --constrained
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PINNED_PACKAGE = '@fission-ai/openspec';
export const PINNED_VERSION = '1.7.0';
export const PINNED_NPX = `npx --yes ${PINNED_PACKAGE}@${PINNED_VERSION}`;

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

function runVersion(command, args, env) {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    env,
    timeout: 20000,
  });
  const stdout = String(result.stdout ?? '').trim();
  return {
    ok: result.status === 0 && stdout === PINNED_VERSION,
    status: result.status,
    version: stdout,
    output: stdout,
  };
}

function candidateFromPath(binPath, env) {
  if (!binPath || !existsSync(binPath)) return null;
  const probed = runVersion(binPath, ['--version'], env);
  return {
    invocation: binPath,
    version: probed.version,
    ok: probed.ok,
    source: binPath,
  };
}

function pathOpenSpec(env) {
  const pathValue = env.PATH || '';
  for (const dir of pathValue.split(':')) {
    if (!dir) continue;
    const candidate = join(dir, 'openspec');
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

function npmNpxCandidates(env) {
  const home = env.HOME || homedir();
  const roots = [
    join(home, '.npm/_npx'),
    env.npm_config_cache ? join(env.npm_config_cache, '_npx') : null,
  ].filter(Boolean);
  const found = [];
  for (const root of roots) {
    if (!existsSync(root)) continue;
    let entries = [];
    try {
      entries = readdirSync(root);
    } catch {
      continue;
    }
    for (const entry of entries) {
      const pkgJson = join(
        root,
        entry,
        'node_modules',
        '@fission-ai',
        'openspec',
        'package.json',
      );
      const bin = join(root, entry, 'node_modules', '.bin', 'openspec');
      if (!existsSync(pkgJson) || !existsSync(bin)) continue;
      try {
        const version = JSON.parse(readFileSync(pkgJson, 'utf8')).version;
        if (version === PINNED_VERSION) found.push(bin);
      } catch {
        // Ignore unreadable cache entries; they are not a verified pin.
      }
    }
  }
  return found;
}

function observe(label, version) {
  return `${label}=${version || 'unavailable'}`;
}

export function resolveOpenSpec({
  constrained = false,
  env = process.env,
  root = ROOT,
} = {}) {
  const observed = [];
  const explicit = env.OPENSPEC_BIN;
  if (explicit) {
    const candidate = candidateFromPath(explicit, env);
    if (candidate?.ok) {
      return { ok: true, invocation: candidate.invocation, version: PINNED_VERSION };
    }
    observed.push(observe('OPENSPEC_BIN', candidate?.version ?? 'missing'));
    return blocked(constrained, observed);
  }

  const localBin = join(root, 'node_modules', '.bin', 'openspec');
  const local = candidateFromPath(localBin, env);
  if (local) {
    observed.push(observe('local', local.version));
    if (local.ok) {
      return { ok: true, invocation: local.invocation, version: PINNED_VERSION };
    }
  }

  for (const cached of npmNpxCandidates(env)) {
    const candidate = candidateFromPath(cached, env);
    if (!candidate) continue;
    observed.push(observe('npm-cache', candidate.version));
    if (candidate.ok) {
      return { ok: true, invocation: candidate.invocation, version: PINNED_VERSION };
    }
  }

  const pathBin = pathOpenSpec(env);
  if (pathBin) {
    const candidate = candidateFromPath(pathBin, env);
    observed.push(observe('PATH', candidate?.version ?? 'unreadable'));
    if (candidate?.ok) {
      return { ok: true, invocation: candidate.invocation, version: PINNED_VERSION };
    }
  } else {
    observed.push('PATH=missing');
  }

  if (!constrained) {
    const probed = runVersion(
      'npx',
      ['--yes', `${PINNED_PACKAGE}@${PINNED_VERSION}`, '--version'],
      env,
    );
    observed.push(observe('npx-pin', probed.ok ? probed.version : 'unavailable'));
    if (probed.ok) {
      return { ok: true, invocation: PINNED_NPX, version: PINNED_VERSION };
    }
  }

  return blocked(constrained, observed);
}

function blocked(constrained, observed) {
  return {
    ok: false,
    expected: PINNED_VERSION,
    observed: observed.join(', ') || 'none',
    constrained,
  };
}

function main() {
  const constrained = process.argv.includes('--constrained');
  const result = resolveOpenSpec({ constrained });
  if (!result.ok) {
    console.error(
      `BLOCKED OpenSpec CLI: expected ${PINNED_VERSION}; observed ${result.observed}`,
    );
    process.exit(2);
  }
  process.stdout.write(`${result.invocation}\n`);
}

const isDirect =
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirect) main();
