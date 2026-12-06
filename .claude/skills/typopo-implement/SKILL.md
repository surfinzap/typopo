---
name: typopo-implement
description: >
  Use this skill to fix a typography bug or add a feature in typopo: change a module under src/,
  add its tests and CHANGELOG line, following the repository's rule files instead of improvising.
  Triggers include: "fix this case", "typopo outputs X but should output Y", "implement task NN",
  "add support for X", "/typopo-implement", or any request to change behaviour in src/. Explains
  options and waits for the owner's pick before implementing. Stops before committing.
argument-hint: [the input, today's output and the expected output, or a task file]
---

# Implement

Fix a bug or add a feature in typopo. The rule files are the authority: read
`.claude/rules/implementation.md`, `.claude/rules/verification.md` and
`.claude/rules/structure.md` now, and follow them rather than this summary.

## 1. Reproduce

Run the input through `fixTypos()` for the affected locale (cs or de-ch for
examples) and confirm today's output. Find the module and the step that
produce it; read that module end to end before proposing anything.

If the case cannot be reproduced, stop and say so.

## 2. Explain and prototype

Follow steps 2–3 of `implementation.md`: plain explanation, each option
prototyped on the real code and then reverted, results as one table, a
recommendation with its reasons.

**Stop here and wait for the owner to pick an option.** Do not implement
before that, even when one option looks obvious.

## 3. Implement

The chosen option only, then the tests (unit and pipeline cases) and the
CHANGELOG line, per `implementation.md`, then decide whether `README.md`
changes too (*When the README changes*). Mind the invisible characters in
test files.

## 4. Verify

Run every check in `verification.md`, in order, and follow what it says about
the behaviour snapshot and the charset census.

## 5. Report

Once, at the end:

- files changed
- the table of inputs, old output and new output (cs or de-ch)
- which checks passed, with the test counts, and any snapshot difference
- whether `README.md` changed, or why it did not need to
- which agent instruction files you checked or updated (`structure.md` map)
- the suggested commit message: one imperative line, the first sentence of
  the CHANGELOG line

**Never stage or commit.** Leave the working tree for the owner.
