import { base } from "../../../const.js";
import { m } from "../../../markers.js";

/**
  Turn the quote, prime and apostrophe markers into the locale's characters: step [6] and step [11] of fixQuotes.

  Context
  By step [6] of fixQuotes every quote mark, prime and apostrophe is a marker. Outer and inner stand for the nesting depth pairQuoteTokens assigned, not for the mark that was typed, so a lone single pair takes the outer quotes: Řekl 'ahoj' svět → Řekl „ahoj“ svět (cs)

  Example
  "Řekl 'ahoj' 12" kabel" ↓
  „Řekl ‚ahoj‘ 12″ kabel“ (cs)
*/

/**
  Replace each marker pattern with its character

  @param {string} string: text holding markers
  @param {Array<{pattern: string, replacement: string}>} replacements: a regex pattern of markers → the character it becomes, applied in order
  @returns {string} the text with those markers replaced
*/
export function placeLocaleQuotes(string, replacements) {
  return replacements.reduce(
    (text, { pattern, replacement }) => text.replace(new RegExp(pattern, "gu"), replacement),
    string
  );
}

//

/**
  Place the outer quotes and double primes

  Context
  An unpaired double mark, left by identifyUnpairedOpeningDoubleQuote or identifyUnpairedClosingDoubleQuote, takes the outer quote of the way it faces: Řekl "ahoj → Řekl „ahoj (cs)

  @param {string} string: text holding markers
  @param {object} locale: locale option, for its outer quotes
  @returns {string} output with outer quotes and double primes
*/
export function placeLocaleOuterQuotes(string, locale) {
  return placeLocaleQuotes(string, [
    { pattern: m.doublePrime, replacement: base.doublePrime },
    { pattern: `[${m.ooq}${m.ooqUnpaired}]`, replacement: locale.openingOuterQuote },
    { pattern: `[${m.coq}${m.coqUnpaired}]`, replacement: locale.closingOuterQuote },
  ]);
}

//

/**
  Place the inner quotes, single primes and the modifier letter apostrophe

  Context
  There is no unpaired inner quote: identifyResidualApostrophes made every leftover single mark an apostrophe, and placeApostrophes places those.

  The modifier letter apostrophe (ʼ, U+02BC) was typed as such and comes back unchanged: kedysʼ 'to' svet → kedysʼ „to“ svet (cs). It is not ’, so unlike the apostrophe it cannot be taken for a closing quote, and it is placed here.

  @param {string} string: text holding markers
  @param {object} locale: locale option, for its inner quotes
  @returns {string} output with inner quotes, single primes and modifier letter apostrophes
*/
export function placeLocaleInnerQuotes(string, locale) {
  return placeLocaleQuotes(string, [
    { pattern: m.singlePrime, replacement: base.singlePrime },
    { pattern: m.mla, replacement: base.modifierLetterApostrophe },
    { pattern: m.oiq, replacement: locale.openingInnerQuote },
    { pattern: m.ciq, replacement: locale.closingInnerQuote },
  ]);
}

//

/**
  Place the apostrophes

  Context
  Step [11] of fixQuotes, after steps [7] to [10], which work on the locale's quote characters. In en-us the apostrophe and the closing inner quote are the same glyph (’). Placed any earlier, an apostrophe would read as the end of a quote, and fixQuotedSentencePunctuation would move the period in front of it (en-us):
  "She read 'Hamlet' at the Joneses'. Then…" ↓
  “She read ‘Hamlet’ at the Joneses’. Then…”, not “…Joneses.’ Then…”

  @param {string} string: text holding apostrophe markers
  @returns {string} output with apostrophes
*/
export function placeApostrophes(string) {
  return placeLocaleQuotes(string, [{ pattern: m.apos, replacement: base.apostrophe }]);
}
