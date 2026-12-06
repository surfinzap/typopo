---
name: typopo-update-dependencies
description: >
  Use this skill to update the npm dependencies of typopo on the current branch: a green baseline,
  minor and patch bumps, the full verification, a review of the rebuilt dist/, then majors
  researched from their changelogs with a proposed migration. Triggers include: "update the
  dependencies", "bump the packages", "run ncu", "are there outdated packages",
  "/typopo-update-dependencies". Never switches branches, stages, commits or pushes.
---

# Update dependencies

Bump packages on the branch you are on and prove nothing broke. typopo has only
dev dependencies, so a bump must not change what `fixTypos()` outputs: the
tests, the behaviour snapshot and the diff of `dist/` are the proof.

**Never switch branches, stage, commit or push.** The result stays in the
working tree for the owner. Uncommitted work already there is fine, but name it
in the report so the bump's changes can be told apart.

## Fixed exceptions

None today. `check-deps.mjs` has a `LOCKED` list; when the owner fixes a
package, add it there and here with the reason and the condition for lifting it.

Exact pins (`8.5.31` rather than `^8.5.31`) are not an exception: write every
bumped version as a `^` range.

## 1. Baseline and report

```sh
pnpm install --frozen-lockfile
npm run build
npm test
node tests/tools/behaviour-snapshot.js
node .claude/skills/typopo-update-dependencies/check-deps.mjs
```

The baseline must pass **before** any bump; a red one is not the update's
fault, so stop and report it. Note the test count. The helper is read-only and
needs network; show the owner its output once, unedited. It lists minor/patch
bumps, majors, exact pins, and stale `minimumReleaseAgeExclude` entries. It
honours `minimumReleaseAge` from `pnpm-workspace.yaml` only if the file sets
one (today it does not).

## 2. Apply minor + patch

```sh
ncu -u --target minor        # add --cooldown <n>m and --reject <names> where they apply
pnpm install
```

If `ncu` is missing, use `pnpm dlx npm-check-updates`. Turn every exact pin
from the report into a `^` range by hand. If `pnpm install` rejects a
transitive version as too new, do not add an exclude; report it and leave it.

## 3. Verify

The checks of `verification.md`, in its order. Any failure stops the run until
it is understood. A bump must not change the test count, and the behaviour
snapshot must show no difference (never `--update`). A new lint rule from a
minor bump is a finding to fix or report, never to disable.

- **`dist/`** is committed and Vite is a dev dependency, so a bump can change
  it with no source change. Skim `git diff --stat dist/` and the diff:
  bundler boilerplate and whitespace are fine; any change in the rules'
  regexes or locale data is not. Say in the report that `dist/` changed.
- **Prettier / ESLint bumps** can reformat files. After a formatting run,
  `node tests/tools/charset-audit.js` must report no difference; if it does,
  revert that file rather than updating the census.
- **Node floor.** CI tests on Node 20 and publishes on Node 24. A bump whose
  `engines` excludes Node 20 passes locally and breaks CI: treat it as a
  decision for the owner.

When a failure traces to one package, revert it to its previous range,
reinstall, re-run the failed check, and list it as deferred with the error.

## 4. Majors

Only after step 3 passes. Spawn **one `general-purpose` subagent per major, in
parallel**, so release notes stay out of this context, with this brief:

> Package `<name>`, currently `<from>`, target `<to>`, in the typopo repository (a JavaScript microtypography library built with Vite, tested with Vitest, linted with ESLint, formatted with Prettier). Read its changelog or GitHub release notes for every version between the two. Grep this repository for how the package is used (`vite.config.mjs`, `vitest.config.js`, `eslint.config.mjs`, `.prettierrc`, `package.json` scripts, `.husky/`, `.github/workflows/`). Return at most 15 lines: the breaking changes that touch this repository's usage, the exact migration steps, the minimum Node version, anything that needs a human decision, and a risk rating (low / medium / high). Do not edit files.

Then, one major at a time:

1. Low risk, no decision: bump, migrate, `pnpm install`, re-run step 3.
2. A decision is needed (two reasonable replacements, a dropped feature this
   repo uses, a Node floor above 20): ask with AskUserQuestion, naming the
   package and versions.
3. Cannot be migrated cleanly: revert it and list it as deferred.

A major that changes what a tool covers or how it runs (Vite, Vitest, ESLint,
Prettier, husky, lint-staged) changes the way of working: update
`verification.md` and the map in `structure.md` in the same change.

## 5. Report

- bumped: minor/patch count, each major with its migration in one line
- deferred: each package with the reason
- test count before and after; the behaviour snapshot result
- whether `dist/` changed, and what the diff was
- uncommitted work that was already in the tree
- agent instruction files updated, if any
- suggested commit message: `Update dependencies`
