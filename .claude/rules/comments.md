# Writing comments

A comment tells the reader what the code cannot: the typographic rule behind
it, the context it runs in, why it behaves the way it does. It does not retell
the code.

## What to comment

- **Comment what a reader would miss.** Typographic knowledge (why a mark after
  a letter is an apostrophe, why a locale spaces a dash), the place in the
  pipeline (what ran before, what the input already holds), a non-obvious
  order, a trade-off and the case it gives up.
- **Do not restate the logic.** If the comment says what the next lines do,
  delete it. A well-named function needs no comment at all.
- **Not every function gets a JSDoc.** Exported functions and the ones with a
  non-obvious job do. A small helper whose name says it all does not.
- **A complex algorithm gets an introduction**, not a commentary: the idea in a
  few sentences or steps, then the code. Explain a decision once, where it is
  made, and point to it from elsewhere by function name, never by a section
  heading or a phrase from another comment: those change and the pointer
  silently breaks.
- **Brief.** If the comment is longer than the code it describes, it is
  probably retelling it. Cut it to the parts a reader could not work out.
- **No history.** Not how the code used to be, which review or iteration
  settled it, or task numbers. That belongs in the commit message and the
  CHANGELOG. Say what holds now and why.

## Running text, not hard wraps

Write each paragraph as one line and let the editor wrap it. Do not break
lines at 80 characters or any other width: readers have different editor
widths, and forced breaks read as ragged lines. Break a line only where the
structure needs it: a new paragraph, a list item, a section heading, an
example. Prettier does not reflow comments, so nothing undoes this.

## JSDoc

The block has no leading `*` on each line. It starts with one sentence on
what the function does, then optional sections, then the tags.

Between the first sentence and the sections, a short paragraph may say what
the function is about when that is the typographic rule itself, such as why a
quoted word is not a sentence. It is the first thing a reader needs, and no
section fits it: *Context* is about the pipeline, not the typography.

A file header, describing the module as a whole, is a `/** */` block too, in
the same form: one sentence, then sections such as *Context*.

```js
/**
  Identify quote pairs, single and double alike

  Example
  "a 'quoted' word" → “a ‘quoted’ word”

  @param {string} string: input text for identification
  @returns {string} output with identified quote pairs
*/
```

### Sections

All optional. Use one when it helps the reader, not to fill a template. A
section is a heading on its own line, then its text.

| Section | For |
| --- | --- |
| `Example` / `Examples` | input → output, see below |
| `Context` | where the function sits in the pipeline, what its input already holds |
| `Assumptions and Limitations` | what must be true of the input; what the function knowingly gets wrong |
| `Exceptions` | the cases the function deliberately leaves alone, and where they are handled instead |
| `Algorithm` | the steps, numbered `[1]`, `[2]`, …; the code marks each with `// [1]` where it starts |

A step in *Algorithm* may hold several cases with their reasons and examples,
indented under it. The reasons live there, so the code carries only the
`// [n]` marker, not a comment that repeats or points back to the JSDoc.

References: `src/modules/punctuation/quotes/pairing.js` (*Context* in the file
header, *Algorithm* with reasons in `pairMarks()`, *Assumptions and
Limitations*), `fixQuotes()` in `src/modules/punctuation/quotes.js`
(*Algorithm*).

### Examples

- One line when it fits: `"a 'quoted' word" → “a ‘quoted’ word”`.
- When it is longer, put the output on the next line, so the characters line
  up in columns and the difference shows:

  ```
  "a 'quoted' word" ↓
  “a ‘quoted’ word”
  ```

- Keep an example under 50 characters. Cut it to the part that shows the rule.
- Use a cs or de-ch example where the output differs by locale, and name the
  locale: `→ „5 bucks“ (cs)`.
- Show the output, not the input alone, and check it: run the input through
  `fixTypos()` and write what it returns today.

### Tags

`@param {type} name: description` and `@returns {type} description`. Describe
what the type does not already say; one line each where possible.

## Inline comments

Inside a function, a comment marks an algorithm step (`// [2]`) or explains a
line that would otherwise look wrong: an order that matters, a special case.
Keep it to a line or two.
