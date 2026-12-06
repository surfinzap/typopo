import { base } from "../../../const.js";
import { m } from "../../../markers.js";

/*
  Markers to the locale's characters (step [6] of fixQuotes).
*/

/**
  Replace all identified punctuation with appropriate punctuation in given language

  Context
  The quote modules first identify quote and prime adepts and replace them
  temporarily with processing markers. This applies the swap from those
  markers to the desired characters, in order.

  @param {string} string: input text for identification
  @param {Array<{pattern: string, replacement: string}>} replacements: marker pattern → output character, applied in order
  @returns {string} an output with locale-specific quotes and primes
*/
export function placeLocaleQuotes(string, replacements) {
  return replacements.reduce(
    (text, { pattern, replacement }) => text.replace(new RegExp(pattern, "gu"), replacement),
    string
  );
}

//

/**
  Replace all identified punctuation with appropriate punctuation in given language

  Context
  The double quote and double prime adepts were replaced with markers earlier, as “${m.doublePrime}”. 
  This is the function in the sequence to swap temporary labels to desired quotes.


  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} an output with locale-specific outer quotes and double primes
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
  Replace all identified punctuation with appropriate punctuation in given language

  Context
  The single quote, single prime and apostrophe adepts were replaced with markers earlier, as “${m.singlePrime}”. 
  This is the function in the sequence to swap temporary labels to desired quotes.
  

  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} an output with locale-specific inner quotes and single primes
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
  Replace apostrophe markers with the apostrophe

  Context
  Runs last in fixQuotes, after the rules that work on the locale's quote
  characters (steps [7] to [10]). In en-us the apostrophe and the closing
  inner quote are the same glyph (’), and those rules would take an
  apostrophe for the end of a quote:
  “She read ‘Hamlet’ at the Joneses’. Then…” would become “…Joneses.’ Then…”

  @param {string} string: input text for identification
  @returns {string} an output with apostrophes
*/
export function placeApostrophes(string) {
  return placeLocaleQuotes(string, [{ pattern: m.apos, replacement: base.apostrophe }]);
}
