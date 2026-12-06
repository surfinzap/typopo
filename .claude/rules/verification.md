# Verifying a change

## The checks, in this order

```
npm run build                               # the integration suite tests dist/ too
npm test
npm run test:id                             # every case must be stable on a second run
node tests/tools/behaviour-snapshot.js      # show any change to the owner
node tests/tools/pool-audit.js
npm run lint
npx prettier --check src/ tests/            # only src/locale/cs.js warns (accepted)
```

- **`behaviour-snapshot.js`** compares quote behaviour against
  `tests/tools/quote-behaviour.snapshot.txt`. Show any difference to the
  owner. Never run it with `--update` without the owner's say-so: the snapshot
  is the record of accepted behaviour.
- **Charset census.** `tests/tools/charset-audit.test.js` guards the
  highest-risk test files (list in `tests/tools/charset-audit.js`). If it
  fails, check that the diff is exactly the characters you added, then run
  `node tests/tools/charset-audit.js --update`.

## What runs without you

- CI (`.github/workflows/run-tests.yml`) runs only `npm test`. Nothing else in
  the list above runs anywhere unless you run it.
- The pre-commit hook runs lint-staged (eslint and prettier on staged files),
  builds, and stages `dist/`. A fix and its rebuilt `dist/` go in the same
  commit.

## Comparing staged and unstaged code

Use `git worktree add` + `git diff --cached | git apply`. Never use
`git stash --keep-index` + pop: it conflicts.
