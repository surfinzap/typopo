# typopo

A JavaScript library that fixes microtypography in English, German (de-de, de-ch), Slovak, Czech and Rusyn: punctuation, whitespace, symbols and words. `fixTypos()` in `src/typopo.js` is the entry point. It ships as `dist/` (ES, CJS, UMD), which is committed.

## Rules

Rules live in `.claude/rules/`, one file per task. Read the ones that match what you are about to do, not all of them.

| File | Read it when |
| --- | --- |
| `structure.md` | deciding where a change goes, adding a module, test set or locale, or changing a file the agent instructions describe |
| `implementation.md` | changing anything in `src/` or `tests/`: the process, writing tests, markers, the commit message |
| `comments.md` | writing or changing a comment or JSDoc in `src/`: what to comment, the sections, the examples |
| `verification.md` | finishing a change: the checks in order, the other commands, what runs without you |

## Skills

| Skill | Use it when |
| --- | --- |
| `typopo-implement` | fixing a bug or adding a feature. Reads the rules above, stops for the owner's pick before implementing, and stops before committing |
| `typopo-update-dependencies` | bumping npm packages. On the current branch: a green baseline, minor and patch bumps, the full verification, a review of the rebuilt `dist/`, then majors one at a time. Stops before committing |
| `typopo-release-notes` | shaping the current version's CHANGELOG section before a release: drops edge cases, groups the fixes, an en-us and a cs example per item, then a summary. Stops for the owner's pick on the triage and before committing |

## Gotchas

These fail silently: nothing errors, the result is just wrong.

- **`npm test` tests `dist/` as well as `src/`.** `tests/integration/typopo.test.js` loads the CJS and UMD builds unless `SOURCE_ONLY` is set. Run `npm run build` first, or a stale build fails (or passes) for the wrong reason.
- **Test files hold invisible characters** (U+00A0, U+200A, U+202F, U+02BC, primes) that look like ASCII. See `implementation.md` before editing one.
- **Line endings are CRLF** (`.prettierrc`, `.editorconfig`). A script or heredoc that writes LF needs `npx prettier --write <file>` afterwards.
- **PUA markers:** input that already contains U+E000–U+F8FF characters collides with the markers in `src/markers.js`. More exceptions (emails, URLs, filenames) than the exception range holds throws an error.
- **Backticks are typed quotes on purpose** (`` `word` `` → a quote pair). Markdown code is kept away from typopo by the typopo-vscode extension.
- `m.mla` is the one marker that restores the same character (U+02BC); every other marker stands for a character chosen later.

## Working agreements

- **A change includes its agent instructions.** When a change makes `AGENTS.md`, a rule or a skill untrue, updating it is part of that change, not a follow-up. `structure.md` (*Agent instructions*) maps source files to the instructions that describe them.
- **Running text, not hard wraps**, in `AGENTS.md` and the markdown in `.claude/` as in comments: one line per paragraph or list item, broken only where the structure needs it. The reasons are in `comments.md` (*Running text, not hard wraps*).
- **Never stage, commit or push** unless asked. Leave the working tree for the owner.
- Investigation notes and one-off scripts go in `temp/` (gitignored).
