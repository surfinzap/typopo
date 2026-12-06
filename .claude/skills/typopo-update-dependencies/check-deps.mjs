import { execSync } from 'child_process';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

// Packages that are never bumped by the skill. Keep in step with the
// "Fixed exceptions" table in SKILL.md.
const LOCKED = [];

const run = (command) => execSync(command, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const npmView = (spec, field) => JSON.parse(run(`npm view ${spec} ${field} --json`) || 'null');
const major = (range) =>
  Number(
    String(range)
      .replace(/^[^\d]*/, '')
      .split('.')[0],
  );

// pnpm-workspace.yaml may or may not set a release age; no entry means no cooldown.
const readWorkspace = () => {
  const yaml = readFileSync(path.join(ROOT, 'pnpm-workspace.yaml'), 'utf8');
  const minutes = Number(yaml.match(/^minimumReleaseAge:\s*(\d+)/m)?.[1] ?? 0);
  const block = yaml.split(/^minimumReleaseAgeExclude:\s*$/m)[1] ?? '';
  const excludes = [];
  for (const line of block.split('\n')) {
    const entry = line.match(/^\s+-\s+'?([^'\s]+)'?\s*$/);
    if (entry) excludes.push(entry[1]);
    else if (line.trim() && !line.startsWith(' ')) break;
  }
  return { minutes, excludes };
};

const ncu = (target, cooldown) => {
  const flags = [`--jsonUpgraded`, `--target ${target}`];
  if (cooldown) flags.push(`--cooldown ${cooldown}`);
  if (LOCKED.length) flags.push(`--reject ${LOCKED.join(',')}`);
  return JSON.parse(run(`ncu ${flags.join(' ')}`) || '{}');
};

const readCurrent = () => {
  const { devDependencies = {}, dependencies = {} } = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  return { ...devDependencies, ...dependencies };
};

const findStaleExcludes = ({ minutes, excludes }) => {
  const cutoff = Date.now() - minutes * 60_000;
  return excludes
    .map((entry) => {
      const at = entry.lastIndexOf('@');
      if (at <= 0) return null;
      const name = entry.slice(0, at);
      const version = entry.slice(at + 1);
      const published = npmView(name, 'time')?.[version];
      return published && Date.parse(published) < cutoff ? { entry, published } : null;
    })
    .filter(Boolean);
};

const workspace = readWorkspace();
const cooldown = workspace.minutes ? `${workspace.minutes}m` : '';
const current = readCurrent();
const minor = ncu('minor', cooldown);
const latest = ncu('latest', cooldown);
const majors = Object.fromEntries(
  Object.entries(latest).filter(([name, version]) => major(version) > major(current[name])),
);
const pins = Object.keys(current).filter((name) => /^\d/.test(current[name]));
const stale = workspace.minutes ? findStaleExcludes(workspace) : [];

const line = (name, to) => `  ${name.padEnd(48)} ${String(current[name]).padEnd(12)} → ${to}`;

console.log(`cooldown: ${cooldown || 'none (no minimumReleaseAge in pnpm-workspace.yaml)'}   rejected: ${LOCKED.join(', ') || 'none'}`);
console.log(`\nminor/patch (${Object.keys(minor).length})`);
for (const [name, to] of Object.entries(minor)) console.log(line(name, to));
console.log(`\nmajors (${Object.keys(majors).length})`);
for (const [name, to] of Object.entries(majors)) console.log(line(name, to));
console.log(`\nexact pins to turn into ^ ranges (${pins.length})`);
for (const name of pins) console.log(`  ${name}@${current[name]}`);
console.log(`\nstale minimumReleaseAgeExclude entries (${stale.length} of ${workspace.excludes.length})`);
for (const { entry, published } of stale) console.log(`  ${entry}  published ${published.slice(0, 10)}`);
