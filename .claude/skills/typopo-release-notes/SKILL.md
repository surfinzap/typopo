---
name: typopo-release-notes
description: >
  Use this skill to turn the current version's section in CHANGELOG.md into release notes before a
  release: drop the edge cases, group the fixes, rewrite every item as a short title with an en-us
  and a cs example, keep only the maintenance users notice, then add a summary. Triggers include:
  "prepare the release notes", "shape the changelog for X.Y.Z", "clean up the changelog before
  release", "/typopo-release-notes". Stops for the owner's pick on the triage. Never stages or commits.
argument-hint: [version, the top section of CHANGELOG.md by default]
---

# Release notes

During development every fix gets its own CHANGELOG line (`implementation.md`, step 6): a full sentence with the input, the old output and the new output, plus the limits of the fix. That is the raw material. Before a release this skill reshapes the current version's section into notes a user can skim.

**Touch only the current version's section.** Released versions stay as they are, even when their style differs.

## 1. Triage

Read the section and sort every item into keep or drop. Show it as one table (item, the CHANGELOG line it came from, keep/drop, the group it goes in) and **stop for the owner's answer**.

Drop:

- **Edge cases**: input people rarely type, such as an inch or feet mark inside a quote (`,,12'"`), a quote that starts with a bracket after a number, a word closed with two marks (`'2020''`).
- **Input that is already broken** beyond a typo: a stray mark in the middle of a quote, `'here are 30 'bucks'`.
- **Narrow variants** of a kept item: the same fix in a further context (after a bracket, after a hyphen, on a later line after a dash). The kept item covers them.

Keep what people type in ordinary text, and fixes to the public API or types. Mark a borderline item as such and let the owner decide.

## 2. Cut what users do not need

From every kept item, cut:

- the limits of the fix: "…is still left as it is", "a prime that ends… is left as before", "badly spaced quotes are still repaired"
- idempotency remarks: "no longer changes on a second run"
- internal names: markers, module and function names

A behaviour that is gone (not only a limit) is worth naming to the owner in the triage, even when the notes then leave it out.

## 3. Group

Under 🐛 Fixes, group the items under `####` subheadings by what the user sees, e.g. *Quotes*, *Punctuation at quotes*, *Quoted numbers and inches*, *Spacing*, *Other*. Merge items that are nuanced variations of one fix into one item. ✨ New features and 🔨 Maintenance need no subheadings unless they are long.

## 4. Write each item

A short title that says what works now, a backslash for a line break, then one example line per locale:

```md
- Double quotes nested inside double quotes get the inner quotes\
  en-us: `"He said "hello" to me"` → `“He said ‘hello’ to me”`\
  cs: `"Řekl mi "ahoj" včera"` → `„Řekl mi ‚ahoj‘ včera“`
```

- **en-us first, then cs**, each with a sentence in its own language. These are the two largest user groups. This overrides the cs/de-ch rule in `implementation.md`, which is for explaining options to the owner.
- **Input → output only.** The title says it was wrong before; the old output is noise.
- **One example per locale.** When an item merged two cases, give one case to en-us and the other to cs rather than adding lines.
- **Keep an example short**, under about 50 characters where possible.
- **Locale-specific fixes** say so in the title, e.g. `(en-us only)`, and give that locale's line alone.
- **No example** where there is nothing to show (types, packaging).
- When the input stays as it is, still write `input → output`; do not switch to prose.

## 5. Check every example

Every example must be fixed by this release, and its output must be what typopo returns now, character for character.

```
npm run build
node .claude/skills/typopo-release-notes/compare-examples.mjs temp/release-cases.json
```

The cases file is a JSON array of `["locale", "input"]`. The script compares the last release tag (or a ref passed as the second argument) with the current `dist/`. Replace any example marked `UNCHANGED`: it does not show the fix in that locale. Copy the outputs from the script, never retype them: quotes, primes and spaces differ by locale and some are invisible.

## 6. Maintenance

- Keep `Update dev dependencies to their latest versions` as it is, if the section has it.
- Keep other maintenance only when a user notices it directly, such as a smaller package. Check such a claim before writing it (e.g. compare the size of `dist/` with the last release tag).
- Drop the rest: refactors, renames, internal markers, test changes.

## 7. Summary

Last, once the owner has agreed to everything else. When the release has more than a handful of items, add a short paragraph under the version heading, as 2.8.0, 3.0.0 and 3.2.0 have: two or three sentences on what the user gets, no internal names, no examples.

Write it for rhythm, not for coverage. Open with one sentence on the theme of the release, then short sentences with one idea each, saying what holds now. Do not list every item in one long sentence: the lists below do that. Pick the two or three changes users notice most and leave the rest to the lists.

```md
This release reworks how Typopo tells quotes apart from apostrophes, primes and inch marks. A quote inside a quote now gets the inner marks. A quoted number stays a quote, not a prime. And every paragraph is fixed the same way as the first one.
```

## 8. Finish

- Write the section with the file's CRLF line endings.
- Report what was dropped, what was merged, and any example that changed from the raw lines (an old output that described an intermediate state of the branch rather than the last release is a common one).
- **Never stage or commit.** Leave the working tree for the owner.
