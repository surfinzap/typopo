import { base } from "../../../const.js";
import { m } from "../../../markers.js";
import { endsQuotedText, wordChar } from "./shapes.js";

/**
  Unpaired double marks: a double mark left outside every pair becomes a quote when the text beside it shows which way it faces, and is removed when it stands alone between spaces. A leftover single mark becomes an apostrophe instead, see identifyResidualApostrophes in ./apostrophes.js.

  Context
  Runs in fixQuotes after identifyQuotePairs, which removes the stray double marks inside a pair. Every mark that reaches this file sits outside every pair, so it takes the outer quotes.

  The marks are read by text, as doubleOpensByText and doubleClosesByText in ./shapes.js read them. pairMisreadPrimes in ./pairing.js relies on that: it pairs a leftover mark with a prime only where these rules would have made it a quote anyway, so the two readings must agree.
*/

/**
  Identify an unpaired double mark before a letter or a digit as an opening quote.

  Example
  Řekl "ahoj a odešel. → Řekl „ahoj a odešel. (cs)

  Context
  Runs before identifyUnpairedClosingDoubleQuote, so a mark between two letters opens: slovo"slovo → slovo „slovo (cs).

  @param {string} string: text with quote pairs identified
  @returns {string} with an unpaired opening mark as m.ooqUnpaired
*/
export function identifyUnpairedOpeningDoubleQuote(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `(${base.doubleQuoteAdepts})` +
       `([${wordChar}])`,
       "gu"
    ),
    `${m.ooqUnpaired}$2`
  );
}

//

/**
  Identify an unpaired double mark after a letter, sentence punctuation or an ellipsis as a closing quote.

  Examples
  Řekl ahoj" a odešel. → Řekl ahoj“ a odešel. (cs)
  Řekl ahoj." → Řekl ahoj.“ (cs)

  @param {string} string: text with quote pairs identified
  @returns {string} with an unpaired closing mark as m.coqUnpaired
*/
export function identifyUnpairedClosingDoubleQuote(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `([${endsQuotedText}])` +
       `(${base.doubleQuoteAdepts})`,
       "gu"
    ),
    `$1${m.coqUnpaired}`
  );
}

//

/**
  Remove a double mark that stands alone between spaces, with the space after it. It faces neither way, so it cannot be placed.

  Example
  Řekl " ahoj → Řekl ahoj

  Assumptions and Limitations
  A mark that faces neither way and is not between spaces stays as typed: Řekl ahoj " → Řekl ahoj "

  @param {string} string: text with unpaired double quotes identified
  @returns {string} with the lone marks removed
*/
export function removeUnidentifiedDoubleQuote(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `([${base.spaces}])` +
       `(${base.doubleQuoteAdepts})` +
       `([${base.spaces}])`,
      "gu"
    ),
    "$1"
  );
}
