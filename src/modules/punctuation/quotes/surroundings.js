import { base } from "../../../const.js";
import { addNbspAfterPreposition } from "../../whitespace/nbsp.js";

/**
  Punctuation and spaces around quotes, and the direct speech intro.

  Context
  removeExtraPunctuationBeforeQuotes and removeExtraPunctuationAfterQuotes run at step [1] of fixQuotes, on the text as typed. Everything else runs at steps [7] to [10], on the locale's quote characters. Apostrophes are still markers then, placed last by placeApostrophes, so a closing quote here is never an apostrophe, even in en-us where both are ’.

  A quote pair throughout this file is `{ open, close }` holding the locale's characters, e.g. `{ open: "„", close: "“" }` for cs outer quotes, `{ open: "‚", close: "‘" }` for cs inner quotes.
*/

/**
  Remove a comma, colon or semicolon between sentence punctuation and a closing quote, double or single

  Example
  "Ahoj!," řekla → „Ahoj!“ řekla (cs)

  Context
  Runs at step [1] of fixQuotes, before quotes are identified, so it matches any quote mark. A single mark right after punctuation can only be a quote: an apostrophe or a prime follows a letter or a digit, never punctuation.

  Exceptions
  A period after a roman numeral is part of the numeral, so the comma after it stays:
  Byl to "Karel IV.," který ↓
  Byl to „Karel IV.,“ který (cs)

  Assumptions and Limitations
  The period of any other abbreviation reads as sentence punctuation, so the comma after it goes: Viz "str.," řekl → Viz „str“. řekl (cs)

  @param {string} string: input text for identification
  @returns {string} output with removed extra punctuation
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
  Remove extra punctuation after a closing quote, double or single, when sentence punctuation already precedes the quote

  Examples
  "Zítra pokračujeme.". → „Zítra pokračujeme.“ (cs)
  "Řekla 'Ahoj!', a odešla." ↓
  „Řekla ‚Ahoj!‘ a odešla.“ (cs)

  Context
  Runs at step [1] of fixQuotes with removeExtraPunctuationBeforeQuotes, which explains why a single mark here is a quote.

  Exceptions
  A period after a roman numeral is part of the numeral, so the punctuation after the quote stays:
  Byl to "Karel IV.", který ↓
  Byl to „Karel IV.“, který (cs)

  A fragment's own ! or ? stays when the punctuation after it ends the outer quote, since the two belong to different sentences:
  "To je 'fragment!'." → „To je ‚fragment!‘.“ (cs)
  A doubled period still goes:
  "Řekla 'Stop.'." → „Řekla ‚Stop‘.“ (cs)

  @param {string} string: input text for identification
  @returns {string} output with removed extra punctuation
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
  Move a period, comma, semicolon or colon out of a quoted single word

  A quoted word is not a sentence, so the punctuation after it belongs to the surrounding sentence. A single word has no space inside: a contraction, a hyphenated word and a number count. A single !, ? or … stays where it is, since it can belong to the word itself.

  Examples
  "slovo." → „slovo“. (cs)
  "2020:" → „2020“: (cs)
  "Wort." → «Wort». (de-ch)
  "Wow!" → „Wow!“ (cs)

  Context
  Runs at step [7] of fixQuotes for the inner pair and at step [10] for the outer pair.

  Exceptions
  A period after a roman numeral is part of the numeral: "IV." → „IV.“ (cs)

  @param {string} string: input text for identification
  @param {{open: string, close: string}} pair: quote pair to operate on
  @returns {string} output with corrected punctuation placement
*/
export function fixQuotedWordPunctuation(string, pair) {
  // prettier-ignore
  return string.replace(
    new RegExp(
      `(${pair.open})` +
      `([^${base.spaces}${pair.close}]+?)` +
      `([^${base.romanNumerals}${base.sentencePunctuation}])` +
      `([${base.sentencePunctuation}]{1,})` +
      `(${pair.close})`,
      "gu"
    ),
    (match, leftQuote, content, notRoman, punct, rightQuote) => {
      if (punct.length === 1 && /[.,;:]/.test(punct)) {
        return leftQuote + content + notRoman + rightQuote + punct;
      }
      return match;
    }
  );
}

//

/**
  Fix punctuation placement for a quoted sentence or a fragment of several words

  Context
  Runs at step [7] of fixQuotes for the inner pair, with outerClose, and at step [10] for the outer pair, without it. A quoted single word is left to fixQuotedWordPunctuation, which runs just before.

  Algorithm
  [1] Move a period, comma, ellipsis, ! or ? after the closing quote inside it, as the quoted sentence ends with it:
      Řekl "to je ono". A → Řekl „to je ono.“ A (cs)
      The match never runs over another opening quote of the same pair. Otherwise it would start at an earlier quote and move the period after a quoted single word:
      Řekl "ano" a "ne". → Řekl „ano“ a „ne“. (cs)
      With outerClose, nothing moves when the outer closing quote follows: the punctuation ends the outer sentence and stays after the inner quote, see [3].
  [2] Move a colon or a semicolon outside: it never ends the quoted part.
      Řekl "to je ono:" a → Řekl „to je ono“: a (cs)
  [3] With outerClose, move terminal punctuation out of an inner quote that ends the outer one: it ends the outer sentence, not the fragment.
      "Řekl 'to je ono.'" → „Řekl ‚to je ono‘.“ (cs)

  Assumptions and Limitations
  [1] needs a last word of two or more characters with none of I, V, X, L, C, D, M, meant to skip a roman numeral. A capitalised last word with one of those letters keeps the punctuation outside:
  Řekl "to je Mirek". A → Řekl „to je Mirek“. A (cs)

  @param {string} string: input text for identification
  @param {{open: string, close: string}} pair: quote pair to operate on
  @param {string} [outerClose]: closing quote of the enclosing pair, if any
  @returns {string} output with corrected punctuation placement
*/
export function fixQuotedSentencePunctuation(string, pair, outerClose) {
  const isNested = typeof outerClose !== "undefined";

  // [1]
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

  // [2]
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([:;])` +
      `(${pair.close})`,
      "g"
    ),
    `$2$1`
  );

  // [3]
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
  Remove a space inside outer quotes and before a double prime

  Examples
  " Ahoj " → „Ahoj“ (cs)
  12' 45 " → 12′ 45″

  Context
  Runs at step [8] of fixQuotes, after the locale's outer quotes and the double primes are placed, so which way each mark faces is known.

  @param {string} string: input text for identification
  @param {object} locale: locale option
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
  Add a missing space before an opening outer quote, after a letter or sentence punctuation

  Example
  Je to"pěkné" rčení. → Je to „pěkné“ rčení. (cs)

  A space added after a one-letter word must be a nbsp, so the line cannot break after the word. addNbspAfterPreposition turns it into one: Je to a"pěkné" → Je to a „pěkné“ (cs), with a nbsp after a.

  @param {string} string: input text for identification
  @param {object} locale: locale option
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
  Add a missing space between a closing outer quote and a letter

  Example
  Je to "pěkné"rčení. → Je to „pěkné“ rčení. (cs)

  Punctuation after the quote stays where it is: Je to "pěkné",rčení. → Je to „pěkné“,rčení. (cs)

  @param {string} string: input text for identification
  @param {object} locale: locale option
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

  Assumptions and Limitations
  The character goes into the regex as it is, so it must not be a regex metacharacter.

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

  Assumptions and Limitations
  The character goes into the regex as it is, so it must not be a regex metacharacter.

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
  Fix the direct speech intro: the mark between the speaker and the quoted speech

  Direct speech is marked by quotes or by dashes, not both, so a dash beside quoted speech goes. The speech is introduced by the locale's directSpeechIntro: a colon in cs, sk, rue, de-de and de-ch, a comma in en-us.

  Example
  Řekla - "Ahoj" - a odešla. ↓
  Řekla: „Ahoj“ a odešla. (cs)

  Context
  Runs at step [9] of fixQuotes, after step [8] fixed the spaces around the outer quotes.

  Algorithm
  [1] A dash between a word and an opening quote becomes the intro, an intro typed before the dash included: Řekla -"Ahoj" → Řekla: „Ahoj“ (cs)
  [2] An intro of any locale between a word and an opening quote becomes the locale's, followed by one space: Řekla,"Ahoj" → Řekla: „Ahoj“ (cs)
  [3] A dash between a closing quote and a word goes: "Ahoj" - řekla. → „Ahoj“ řekla. (cs)
  [4] A dash before an opening quote at the start of a line goes: - "Ahoj" řekla. → „Ahoj“ řekla. (cs)
  [5] A dash before an opening quote after terminal punctuation goes: Odešla. - "Ahoj" → Odešla. „Ahoj“ (cs)

  Assumptions and Limitations
  Every comma or colon between a word and an opening quote reads as a direct speech intro, so [2] changes one that is not:
  Jak řekl Novák, "to je ono" ↓
  Jak řekl Novák: „to je ono“ (cs)

  @param {string} string: input text for identification
  @param {object} locale: locale option
  @returns {string} output with fixed direct speech introduction
*/
export function fixDirectSpeechIntro(string, locale) {
  const dashes = `${base.hyphen}${base.enDash}${base.emDash}`;

  // [1]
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

  // [2]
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

  // [3]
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

  // [4]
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

  // [5]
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
