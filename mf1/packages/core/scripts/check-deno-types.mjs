// Type-check an ES module consumer of the packed package with `deno check`.
//
// Deno resolves npm packages through their `exports`, so this exercises the
// same entry points as a Node.js ESM consumer would get. Requires `deno` on
// PATH and a prior `npm run build`.
//
// Usage: npm run check:deno-types
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgDir = fileURLToPath(new URL('..', import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'mf-core-deno-types-'));
const run = (cmd, args) =>
  execFileSync(cmd, args, { cwd: dir, stdio: 'inherit' });

const packed = execFileSync(
  'npm',
  ['pack', '--silent', '--pack-destination', dir],
  { cwd: pkgDir, encoding: 'utf8' }
)
  .trim()
  .split('\n')
  .pop();

const project = {
  name: 'mf-core-deno-types',
  private: true,
  type: 'module',
  dependencies: { '@messageformat/core': `file:./${packed}` }
};
writeFileSync(join(dir, 'package.json'), JSON.stringify(project, null, 2));
writeFileSync(join(dir, 'deno.json'), '{ "nodeModulesDir": "manual" }\n');
writeFileSync(
  join(dir, 'main.ts'),
  readFileSync(join(pkgDir, 'deno-types', 'main.ts'), 'utf8')
);

run('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts']);
run('deno', ['check', 'main.ts']);
