# AGENTS.md

Typopo is a JavaScript library that fixes microtypography in English, German
(de-de, de-ch), Slovak, Czech and Rusyn: punctuation, whitespace, symbols and
words. `fixTypos()` in `src/typopo.js` is the entry point; the order of the
fixes is the order of the calls in that function.

## Where a change goes

- `src/modules/punctuation/`, `whitespace/`, `symbols/`, `words/`: one module
  per fix; quote logic is split under `src/modules/punctuation/quotes/`
- `src/locale/`: per-language characters and rules; `supportedLocales` in
  `src/locale/locale.js` lists the locales
- `src/markers.js`: temporary Private Use Area markers (allocation in its header)
- `tests/` mirrors `src/modules/`; `tests/tools/` holds guard tools

## Commands

- `npm run build`: Vite builds `dist/typopo.es.js`, `.cjs`, `.umd.js` (`vite.config.mjs`)
- `npm test`: all tests except the idempotency suite
- `npm run test:dev`: watch mode on source only (`SOURCE_ONLY=true`, no build needed)
- `npm run test:module`: watch mode without the integration and idempotency suites
- `npm run test:id`: idempotency suite (every case must be stable on a second run)
- `npm run test:perf`: performance harness (plain node)
- `npm run lint` / `npm run lint:fix`, `npm run format`
- `npm run debug`, `debug:dq`, `debug:regex`: harnesses in `tests/debug/`

## Gotchas that fail silently

- **`npm test` tests `dist/` as well as `src/`.** `tests/integration/typopo.test.js`
  loads the CJS and UMD builds unless `SOURCE_ONLY` is set. Run `npm run build`
  first, or a stale build fails (or passes) for the wrong reason.
- **Test files hold invisible characters** (U+00A0, U+200A, U+202F, U+02BC,
  primes) that look like ASCII. See `.claude/rules/implementation.md` before
  editing one.
- **Line endings are CRLF** (`.prettierrc`, `.editorconfig`). A script or
  heredoc that writes LF needs `npx prettier --write <file>` afterwards.
- **PUA markers:** input that already contains U+E000–U+F8FF characters
  collides with the markers in `src/markers.js`. More exceptions (emails, URLs,
  filenames) than the exception range holds throws an error.
- **Backticks are typed quotes on purpose** (`` `word` `` → a quote pair).
  Markdown code is kept away from typopo by the typopo-vscode extension.
- `m.mla` is the one marker that restores the same character (U+02BC); every
  other marker stands for a character chosen later.

## Rules and skills

Rules live in `.claude/rules/`. Read the ones that match the task.

| File | Read it when |
| --- | --- |
| `implementation.md` | changing anything in `src/` or `tests/`: the process, writing tests, markers, the commit message |
| `verification.md` | finishing a change: the checks, in order, and what runs without you |

The `typopo-implement` skill (`.claude/skills/`) walks through both for a
bug fix or a feature, and stops for the owner's pick before implementing.
