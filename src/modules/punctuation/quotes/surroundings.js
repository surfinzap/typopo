import { base } from "../../../const.js";
import { addNbspAfterPreposition } from "../../whitespace/nbsp.js";

/*
  Punctuation and spaces around quotes, and the direct speech intro.

  Step [1] of fixQuotes runs on the text as typed; steps [7] to [10] run on the
  locale's characters, after placement.

  A “quote pair” throughout this file is `{ open, close }` holding the
  locale-specific glyphs — e.g. `{ open: "“", close: "”" }` for en-us outer
  quotes, `{ open: "‚", close: "‘" }` for cs inner quotes.
*/

/**
  Remove extra punctuation before a closing quote, double or single

  Example
  “Hey!,” she said → “Hey!” she said
  ‘Hey!,’ she said → ‘Hey!’ she said

  Runs on the text as typed, before quotes are paired. A single mark right
  after punctuation is a quote: an apostrophe or a prime follows a letter or
  a digit, never punctuation.

  Exceptions
  (cs/sk) Byl to “Karel IV.”, ktery neco…
  č., s., fol., str.,

  @param {string} string: input text for identification
  @returns {string} output with removed extra terminal punctuation
*/
export function removeExtraPunctuationBeforeQuotes(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `([^${base.romanNumerals}])` +
       `([${base.sentencePunctuation}])` +
       `([${base.sentencePausePunctuation}])` +
       `(${base.doubleQuoteAdepts}|${base.singleQuoteAdepts})`,
       "g"
    ), 
    "$1$2$4");
}

//

/**
  Remove extra punctuation after a closing quote, double or single

  Example
  “We will continue tomorrow.”. → “We will continue tomorrow.”
  “She said ‘Hey!’, and left.” → “She said ‘Hey!’ and left.”

  Exceptions
  (cs/sk) Byl to “Karel IV.”, ktery neco…
  A fragment’s own ! or ? stays when the punctuation after it ends the outer
  quote: “It can be a ‘quoted fragment!’.” is left as it is. A doubled period
  is still removed there: “She said ‘Stop.’.” → “She said ‘Stop.’”

  Runs on the text as typed, before quotes are paired (see
  removeExtraPunctuationBeforeQuotes).

  @param {string} string: input text for identification
  @returns {string} output with removed extra terminal punctuation
*/
export function removeExtraPunctuationAfterQuotes(string) {
  const quoteMark = `${base.doubleQuoteAdepts}|${base.singleQuoteAdepts}`;
  const startsWithQuoteMark = new RegExp(`^(?:${quoteMark})`);

  // prettier-ignore
  return string.replace(
    new RegExp(
      `([^${base.romanNumerals}])` +
      `([${base.sentencePunctuation}])` +
      `(${quoteMark})` +
      `([${base.sentencePunctuation}])`,
      "g"
    ),
    (match, before, punctuation, closingMark, extra, offset, whole) => {
      const endsTheOuterQuote = startsWithQuoteMark.test(whole.slice(offset + match.length));
      const keepsTheFragmentsOwn = /[!?]/.test(punctuation) && endsTheOuterQuote;

      return before + punctuation + closingMark + (keepsTheFragmentsOwn ? extra : "");
    }
  );
}

//

/**
  Fix punctuation placement for single-word quoted content

  Single word = no spaces inside quotes (includes contractions, hyphenated words, numbers)

  Rules:
  - move periods `.`, commas `,`, semicolons `;`, colons `:` outside the quoted word
  - keep the position of `!`, `?`, and `…` as is (ambiguous context)

  Examples:
  “word.” → “word”.
  “it’s,” → “it’s”,
  “well-known;” → “well-known”;
  “2020:” → “2020”:
  “Wow!” → “Wow!” (unchanged—ambiguous)

  Assumptions and Limitations
  A closing mark after a letter or digit and before a letter is read as an
  apostrophe, part of the word, not as the end of the quote (as in
  identifyInWordContractions). That matters where the closing quote and the
  apostrophe are the same glyph, e.g. en-us single quotes: ‘69’ers.’ → ‘69’ers’.

  @param {string} string: input text for identification
  @param {{open: string, close: string}} pair: quote pair to operate on
  @returns {string} output with corrected punctuation placement
*/
export function fixQuotedWordPunctuation(string, pair) {
  // prettier-ignore
  return string.replace(
    new RegExp(
      `(${pair.open})` +
      `((?:[^${base.spaces}${pair.close}]|(?<=[\\d\\p{L}])${pair.close}(?=\\p{L}))+?)` +
      `([^${base.romanNumerals}${base.sentencePunctuation}])` +
      `([${base.sentencePunctuation}]{1,})` +
      `(${pair.close})`,
      "gu"
    ),
    (match, leftQuote, content, notRoman, punct, rightQuote) => {
      if (punct.length === 1 && /[.,;:]/.test(punct)) {
        return leftQuote + content + notRoman + rightQuote + punct;
      }
      return match; // Return unchanged for everything else
    }
  );
}

//

/**
  Fix punctuation placement for quoted sentence or fragment of words

  Rules:
  - move periods `.`, commas `,`, semicolons `;`, ellipses `…`exclamation `!` and question marks `?` inside the quoted part
  - move colons `:` and semicolons `;` outside the quoted part
  - the quoted part never runs over another opening quote of the same pair, so
    the punctuation after one quote is not moved on account of an earlier one

  Nesting
  When `outerClose` is given, the quoted part is treated as possibly nested
  inside another quote pair (single quotes inside double quotes). Two extra
  rules then apply:
  - the move-inside rule does not fire when the outer closing quote follows,
    since that case is handled by the rule below instead
  - terminal punctuation moves back outside when the quoted fragment ends a
    quoted sentence, e.g. `…fragment.’”` → `…fragment’.”`

  Omitting `outerClose` yields the plain, non-nested behaviour.

  @param {string} string: input text for identification
  @param {{open: string, close: string}} pair: quote pair to operate on
  @param {string} [outerClose]: closing quote of the enclosing pair, if any
  @returns {string} output with corrected punctuation placement
 */
export function fixQuotedSentencePunctuation(string, pair, outerClose) {
  const isNested = typeof outerClose !== "undefined";

  // move everything inside
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `(${pair.open})` +
      `((?:(?!${pair.open}).)+)` +
      `([${base.spaces}])` +
      `([^${base.romanNumerals}${pair.open}]{2,})` +
      `(${pair.close})` +
      `([${base.sentencePunctuation}${base.ellipsis}])` +
      (isNested ? `([^${outerClose}])` : ``),
      "g"
    ),
    `$1` +
    `$2` +
    `$3` +
    `$4` +
    `$6` +
    `$5` +
    (isNested ? `$7` : ``)
  );

  // move colons and semicolons outside
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([:;])` +
      `(${pair.close})`,
      "g"
    ),
    `$2$1`
  );

  // move terminal punctuation (.?!…) outside when quoted fragment is at the end of a quoted sentence
  if (isNested) {
    // prettier-ignore
    string = string.replace(
      new RegExp(
        `([${base.terminalPunctuation}${base.ellipsis}])` +
        `(${pair.close})` +
        `(${outerClose})`,
        "g"
      ),
      `$2$1$3`
    );
  }

  return string;
}

//

/**
  Remove extra spaces around quotes and primes

  Example
  “ English ” →
  “English”

  12′ 45 ″ →
  12′ 45″

  Assumptions and Limitations
  The functions runs after all double quotes and double primes have been identified. 


  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} output with adjusted spacing around outer quotes and double primes
*/
export function removeExtraSpacesAroundQuotes(string, locale) {
  string = removeExtraSpaceAfter(string, locale.openingOuterQuote);
  string = removeExtraSpaceBefore(string, locale.closingOuterQuote);
  string = removeExtraSpaceBefore(string, base.doublePrime);

  return string;
}

//

/**
  Add a missing space before an opening outer quote

  Example
  It’s a“nice” saying. →
  It’s a “nice” saying. // also fix nbsp after “a”

  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} output with added space before an opening outer quote
*/
export function addSpaceBeforeOpeningOuterQuote(string, locale) {
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([${base.sentencePunctuation}\\p{L}])` +
      `([${locale.openingOuterQuote}])`,
    "gu"),
    `$1 $2`
  );

  string = addNbspAfterPreposition(string, locale);

  return string;
}

//

/**
  Add a missing space after a closing outer quote

  Example
  It’s a “nice”saying. →
  It’s a “nice” saying.

  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} output with added space after a closing outer quote
*/
export function addSpaceAfterClosingOuterQuote(string, locale) {
  // prettier-ignore
  return string.replace(
    new RegExp(
      `([${locale.closingOuterQuote}])` +
      `([\\p{L}])`,
    "gu"),
    `$1 $2`
  );
}

//

/**
  Remove a space before a given character

  Example
  12′ 45 ″ →
  12′ 45″

  Assumptions and Limitations
  Runs after all quotes and primes have been identified.

  @param {string} string: input text for identification
  @param {string} character: the character a preceding space is removed from
  @returns {string} output with adjusted spacing
*/
export function removeExtraSpaceBefore(string, character) {
  // prettier-ignore
  return string.replace(
    new RegExp(
      `([${base.spaces}])` +
      `(${character})`,
    "g"),
    `$2`
  );
}

//

/**
  Remove a space after a given character

  Example
  “ English” →
  “English”

  @param {string} string: input text for identification
  @param {string} character: the character a following space is removed from
  @returns {string} output with adjusted spacing
*/
export function removeExtraSpaceAfter(string, character) {
  // prettier-ignore
  return string.replace(
    new RegExp(
      `(${character})` +
      `([${base.spaces}])`,
    "g"),
    `$1`
  );
}

//

/**
  Fix direct speech introduction

  Example
  She said - “Hello” - and left. →
  She said: “Hello” and left. (cs/sk/de-de)
  She said, “Hello” and left. (en-us)

  1. Consolidate the use of dashes (hyphen, en dash, em dash) and direct speech introduction
  2. Fix extra spacing between direct speech intro and opening outer quotes
  3. Remove trailing dashes after closing quotes
  4. Remove dashes before opening outer quotes at the start of a paragraph
     (any line, the "m" flag), not just at the start of the text

  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} output with fixed direct speech introduction
*/
export function fixDirectSpeechIntro(string, locale) {
  const dashes = `${base.hyphen}${base.enDash}${base.emDash}`;

  // 1. Consolidate the use of dashes (hyphen, en dash, em dash) and direct speech introduction
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([\\p{L}])` +
      `[${locale.directSpeechIntroAdepts}]?` +
      `[${base.spaces}]*` +
      `[${dashes}]` +
      `[${base.spaces}]*` +
      `([${locale.openingOuterQuote}].+?[${locale.closingOuterQuote}])`,
      "gu"
    ),
    `$1${locale.directSpeechIntro} $2`
  );

  // 2. Fix extra spacing between direct speech intro and opening outer quotes
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([\\p{L}])` +
      `[${locale.directSpeechIntroAdepts}]` +
      `[${base.spaces}]*` +
      `([${locale.openingOuterQuote}].+?[${locale.closingOuterQuote}])`,
      "gu"
    ),
    `$1${locale.directSpeechIntro} $2`
  );

  // 3. Remove trailing dashes after closing quotes
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([${locale.openingOuterQuote}].+?[${locale.closingOuterQuote}])` +
      `[${base.spaces}]*` +
      `[${dashes}]` +
      `[${base.spaces}]*` +
      `([\\p{L}])`,
      "gu"
    ),
    `$1 $2`
  );

  // 4. At the beginning of the paragraph, remove dashes before opening outer quotes
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `^` +
      `[${base.spaces}]*` +
      `[${dashes}]` +
      `[${base.spaces}]*` +
      `([${locale.openingOuterQuote}].+?[${locale.closingOuterQuote}])`,
      "gm"
    ),
    `$1`
  );

  // 5. Following the terminal punctuation, remove dashes before opening outer quotes
  // . - “word” → . “word”
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([${base.terminalPunctuation}${base.ellipsis}])` +
      `[${base.spaces}]+` +
      `[${dashes}]` +
      `[${base.spaces}]*` +
      `([${locale.openingOuterQuote}].+?[${locale.closingOuterQuote}])`,
      "g"
    ),
    `$1 $2`
  );

  return string;
}
