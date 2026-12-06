# Repository structure

Where code goes, what has to be registered for it to run, and which files
describe other files and must change with them.

## Where a change goes

| The change is | Where |
| --- | --- |
| A fix in one area of typography | the module in `src/modules/punctuation/`, `whitespace/`, `symbols/` or `words/` |
| Quote logic | `src/modules/punctuation/quotes.js`, which drives `quotes/` (scanner, pairing, shapes, shared) |
| A language's characters or spacing | `src/locale/<locale>.js` |
| A temporary placeholder character | `src/markers.js`; the allocation is in its header |
| Shared characters and regex fragments | `src/const.js` |

The order of the fixes is the order of the calls in `fixTypos()`
(`src/typopo.js`). Read it there; a module that runs too early or too late
gets input it does not expect.

## Registering new code

- **A new module** needs an import and a call in `fixTypos()`. Nothing else
  picks it up.
- **A new test set** needs exporting from its test file and adding to
  `getTestModules()` in `tests/integration/typopo.test.js`. Until then its
  cases skip the full-pipeline, CJS, UMD and second-run suites, and nothing
  reports it.
- **A new locale** needs:
  - a file in `src/locale/`
  - an entry in `SUPPORTED_LOCALES` (`src/locale/locale.js`)
  - the `TypopoLocale` type in `index.d.ts`
  - the JSDoc of `fixTypos()`
  - the locale lists in `README.md`

  The integration and idempotency suites loop over `supportedLocales`, so a
  locale's tests appear by themselves; the type and docs do not.

## Where everything else lives

| Path | Contents |
| --- | --- |
| `tests/` | mirrors `src/modules/`; `tests/test-utils.js` holds `createTestSuite()` and the test tokens |
| `tests/integration/typopo.test.js` | every module's set through `fixTypos()`, for every locale, against source, CJS and UMD |
| `tests/idempotency.test.js` | the same sets, run twice |
| `tests/tools/` | guard tools: `charset-audit` (invisible characters), `behaviour-snapshot` + `quote-corpus` (quote behaviour on unpinned inputs), `pool-audit` (quote pairing) |
| `tests/debug/` | `npm run debug`, `debug:dq`, `debug:regex`: harnesses for one input |
| `dist/` | build output, **committed**. Never edit; change `src/` and rebuild. The pre-commit hook rebuilds and stages it |
| `index.d.ts` | public types, hand-written |
| `CHANGELOG.md` | one line per fix or feature, under the current version |
| `README.md` | public summary: features, locales, install, API. When it changes: `implementation.md` (*When the README changes*) |
| `temp/` | gitignored scratch: investigation notes, task files, one-off scripts |

## Agent instructions

`AGENTS.md` (loaded on every task, `CLAUDE.md` points at it), the rule files in
`.claude/rules/` (one per task) and the skills in `.claude/skills/` describe
this repo. Several of them restate source files, and they rot silently
because they sit apart from the code they describe. When you change a file
on the left, check the file on the right in the same change:

| Changing | Check |
| --- | --- |
| the calls in `fixTypos()` (`src/typopo.js`) | this file: *Where a change goes* |
| `src/markers.js` | `implementation.md`: *Markers*; `AGENTS.md`: the `m.mla` gotcha |
| `src/locale/locale.js`, adding a locale | this file: *Registering new code* |
| `tests/test-utils.js`, `tests/integration/typopo.test.js`, `tests/idempotency.test.js` | `implementation.md`: *Writing tests*; this file |
| anything in `tests/tools/` | `verification.md`, this file |
| `package.json` scripts | `verification.md`: the commands; `typopo-update-dependencies` (it runs the checks) |
| `.husky/*`, `package.json` lint-staged, `.prettierrc`, `.editorconfig`, `eslint.config.mjs` | `verification.md`: *What runs without you*; `AGENTS.md`: CRLF |
| `.github/workflows/*` | `verification.md`: *What runs without you* |
| a rule or skill file renamed or added | the table in `AGENTS.md`; `typopo-implement` if it reads that file |

Also update them when the owner settles a convention in conversation, and when
a rule turns out to be wrong: record it rather than quietly stop following it.
One rule, one file. Where it seems to belong in two, it goes in the one whose
task needs it, and the other gets a pointer. Verify each claim against the
source, not against another document.
