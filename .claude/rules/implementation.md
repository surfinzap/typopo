# Implementing a fix or a feature

## The process

1. **One issue at a time.** Do not bundle a second fix into the first, even
   when it sits in the same function.
2. **Explain before choosing.** State the problem and the options in plain
   terms: input → what typopo outputs today → what it should be. Use real
   examples in **cs or de-ch**, never en-us. Say what each option is for and
   what it changes (behaviour, test count, diff size); no internal labels.
3. **Prototype, then revert.** Try each option on the real code, run the
   examples and the suite, then revert. Show the results as one table: each
   input as a row, a column for today's output and one per option. Add a line
   on inch, prime and apostrophe cases that must not change. The owner leans
   towards the narrowest fix when a broader one risks side effects.
4. **Implement only the option the owner picks.**
5. **Tests:** a unit case and a pipeline case. See *Writing tests* below.
6. **CHANGELOG:** a line in the current version under 🐛 Fixes, ✨ New features
   or 🔨 Maintenance. Show the input, the old output and the new output with a
   cs or de-ch example, and the limits of the fix. This is raw material:
   before a release, `typopo-release-notes` reshapes the whole section into
   short items with en-us and cs examples, so a released section looks
   different from these lines.
7. **README:** check whether the change makes `README.md` untrue or
   incomplete. See *When the README changes* below. Most fixes do not touch it.
8. **Verify** per `verification.md`. That includes checking the agent
   instructions that `structure.md` maps to the files you changed.
9. **Suggest a commit message** at the end: one imperative line, the first
   sentence of the CHANGELOG line, e.g. `Fix a quoted number with a sign`.

## When the README changes

`README.md` is the public summary: the *Features* list, the locale lists, the
install snippets and the *API* section (options, types). A bug fix almost
never changes it. Update it when the change:

- **adds or removes a user-visible capability.** A new kind of fix belongs in
  *Features* under its group (punctuation, whitespace, words, symbols), in the
  style of the neighbouring lines. A fix that only widens a case an existing
  line already covers does not.
- **adds a locale.** The lists are in `structure.md` (*Registering new code*).
- **changes the public API.** A new or removed option or export means
  `fixTypos()`, the configuration block, the TypeScript example in the README
  and `index.d.ts` must agree. A type fixed in `index.d.ts` (e.g. the
  `TypopoLocale` union) means the README comment that lists it is checked
  too.
- **changes the install or usage:** build formats, entry points, the package
  name.

Check the CHANGELOG line you just wrote: if it adds a feature or touches
types, options or locales, the README probably changes with it. Verify the
README claim against the source, not against the CHANGELOG.

## Writing tests

- A test file exports object maps of input → expected output.
  `createTestSuite()` in `tests/test-utils.js` turns them into tests for the
  locales passed to it (`"en-us"` when none are).
- Locale-dependent expectations use PUA test tokens (`t.ooq`, `t.oiq`, …).
  `transformTestSet()` swaps them for each locale's characters.
- `tests/integration/typopo.test.js` imports every module's exported set and
  runs it through `fixTypos()` for every locale in `supportedLocales`, against
  the source and the CJS and UMD builds. That is why it re-registers those
  suites and why the total test count is large. It also re-runs every
  single-line quote case after a preceding paragraph: quote pairing is per
  line, and every line start must behave like the start of the text.
- `tests/idempotency.test.js` reuses `getTestModules()` from the integration
  file, so every pipeline case must also be stable on a second run.

### Invisible characters

Test files contain literal U+00A0, U+200A, U+202F, U+02BC and primes that look
like ASCII on screen.

- An Edit can miss a line that looks right because a space in it is U+00A0.
  Edit around such characters instead of retyping them.
- Reflowing, copy-pasting or reformatting a case can silently drop one.
- The Edit and Write tools turn a typed line-separator escape (backslash, u,
  2028) into the invisible character itself. Double the backslash, or build it
  with `String.fromCharCode(0x2028)`.
- In Git Bash, backslashes in `node -e '…'` and heredocs get eaten. Use the
  Edit tool for regex edits.
- Python edit scripts: files are CRLF, and a `\n` meant to stay literal in the
  file comes out as a real line break. Check the result.

## Writing regexes

Build a regex with two or more groups, or with large groups, as
`new RegExp()` over template literals (backticks), not as a `/…/` literal.
Reference: `fixDashesBetweenWords()` in `src/modules/punctuation/dash.js`,
where the second group is complex enough to span several lines.

- One group per line, concatenated with `+`. A complex group may span
  several lines, with its alternatives (`|`) and inner parts indented.
- Flags go in the second argument (`"gu"`), and `\\` is doubled in a
  template literal.
- Shared pieces come from `base` (`src/const.js`) and markers from `m`
  (`src/markers.js`), interpolated as `${base.spaces}`.
- Put `// prettier-ignore` on the line before the statement. Prettier would
  reflow the layout, so the comment keeps it.
- A short single-group regex does not need this.

## Comments

How to write comments and JSDoc: `comments.md`.

## Markers

The marker allocation lives in the header of `src/markers.js`; read it there.
A freed code point stays free and is not renumbered (U+E105, U+E106, U+E10C).
Test tokens use U+E000–U+E0FF (`tests/test-utils.js`). Where new code goes and
what it must be registered in: `structure.md`.
