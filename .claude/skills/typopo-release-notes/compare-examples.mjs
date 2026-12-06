// Run release-note examples through the last release and the current build.
//
// Usage: node .claude/skills/typopo-release-notes/compare-examples.mjs <cases.json> [ref]
//   cases.json: [["en-us", "input"], ["cs", "input"], …]
//   ref: the release to compare against, the latest tag by default
//
// The current build is dist/typopo.cjs: run `npm run build` first.
// Prints one block per case and flags those whose output did not change.

import { execSync } from 'child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { createRequire } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const run = (command) => execSync(command, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 });

const [casesFile, refArg] = process.argv.slice(2);
if (!casesFile) {
  console.error('Usage: compare-examples.mjs <cases.json> [ref]');
  process.exit(1);
}

const ref = refArg ?? run('git describe --tags --abbrev=0').trim();
const tempDir = path.join(ROOT, 'temp', 'release-notes');
mkdirSync(tempDir, { recursive: true });
const oldPath = path.join(tempDir, `typopo-${ref.replace(/[^\w.-]/g, '_')}.cjs`);
writeFileSync(oldPath, run(`git show ${ref}:dist/typopo.cjs`));

const require = createRequire(import.meta.url);
const released = require(oldPath);
const current = require(path.join(ROOT, 'dist', 'typopo.cjs'));

const cases = JSON.parse(readFileSync(path.resolve(casesFile), 'utf8'));
let unchanged = 0;
for (const [locale, input] of cases) {
  const before = released.fixTypos(input, locale);
  const now = current.fixTypos(input, locale);
  const flag = before === now ? 'UNCHANGED' : 'fixed';
  if (before === now) unchanged++;
  console.log(`${flag} ${locale} ${JSON.stringify(input)}`);
  console.log(`  ${ref}: ${JSON.stringify(before)}`);
  console.log(`  now:   ${JSON.stringify(now)}`);
}
console.log(`\n${cases.length} cases against ${ref}, ${unchanged} unchanged`);
