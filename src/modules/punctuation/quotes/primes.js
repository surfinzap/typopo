import { base } from "../../../const.js";
import { m } from "../../../markers.js";
import { removeExtraSpaceBefore } from "./surroundings.js";
import { openingAfter, openingBefore } from "./shapes.js";

/*
  Primes after a number: inches, arcseconds (12″) and feet, arcminutes (12′).

  Identified before pairing (step [2] of fixQuotes). A guess: pairing takes
  back a prime that was a closing quote, see Misread primes in ./pairing.js
  and findQuotedNumbers in ./pairs.js.
*/

const singleQuoteMarks = base.singleQuoteAdepts.split("|");

/**
  Identify inches, arcseconds, seconds following a 1–3 numbers

  Algorithm
  [1] // swap quote adepts so they're not identified as a doble prime
  {quote adept} sentence 12{quote adept}. 
  {quote adept} sentence 12.{quote adept}
  The sentence holds no quote adept, so it cannot run from one quote into the next.
  The opening adept looks like an opening (see ./shapes.js), so a
  closing mark is not taken for one:
  "velký" monitor 27". keeps its inches.
  The sentence holds a space: a single quoted word ("2020"!) keeps its
  punctuation outside, as fixQuotedWordPunctuation places it.

  [2] // identify inches following a number
  12′ 45" → 
  12′ 45″
  A mark with a space before it and an opening bracket right after it opens a
  quote, e.g. Strana 5 "(viz níže)": inches go with the number before them,
  never glued to the next word. Glued to the number, 12"(asi) stays inches.

  Pairing impact
  Function falsely identifies inches, where we are expecting quotes, e.g.	
  "Konference 2020" in quotes → 
  “Konference 2020” in quotes 
  → pairing takes it back, see Misread primes in ./pairing.js

  Implementation note
  We’re not using base.doubleQuoteAdepts variable
  as commas, low-positioned quotes, guillemets are ommited

  @param {string} string: input text for identification
  @returns {string} output with identified double primes as a temporary variable string, e.g. ${m.doublePrime}
*/
export function identifyDoublePrimes(string) {
  // [1]
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `(${openingBefore(base.doubleQuoteAdepts)})` +
      `(${base.doubleQuoteAdepts})` +
      `(${openingAfter}(?:(?!${base.doubleQuoteAdepts}).)*?[${base.spaces}](?:(?!${base.doubleQuoteAdepts}).)*?)` +
      `(\\d+)` +
      `(${base.doubleQuoteAdepts})` +
      `([${base.terminalPunctuation}${base.ellipsis}])`,
      "gu"
    ),
      `$1` +
      `$2` +
      `$3` +
      `$4` +
      `$6` +
      `$5`
  )

  // [2]
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `(\\b\\d{1,3})` +
      `(?:([${base.spaces}])(?!(?:${base.doubleQuoteAdepts})[${base.openingBrackets}])|())` +
      `(${base.doubleQuoteAdepts})` +
      `([^\\p{L}]|\\B)`,
      "gu"
    ),
      `$1` +
      `$2$3` +
      `${m.doublePrime}` +
      `$5`
  )

  return string;
}

//

/**
  Identify feet and arcminutes following a 1–3 numbers

  Example
  12' 45″ → 
  12′ 45″

  A mark that closes a one-word quote is not a prime, e.g. '2', '12', '2.0'
  or '3,14': the word starts with an opening mark, where a quote may open,
  and runs to the mark without a space or another quote mark. It is left for
  pairing, which picks the glyphs by depth.

  A mark with a space before it and a letter or an opening bracket right after
  it is not a prime either, e.g. 30 'bucks or 30 '(bucks): a prime goes with
  the number before it, never glued to the next word, so the mark opens a
  quote. It is left for pairing too.

  Pairing impact
  Function falsely identifies feet, where we are expecting quotes, e.g.
  'Konference 2020' in quotes →
  ‘Konference 2020’ in quotes
  → pairing takes it back, see Misread primes in ./pairing.js

  Implementation note
  We’re not using base.singleQuoteAdepts variable as commas and low-positioned quotes are ommited

  @param {string} string: input text for identification
  @returns {string} output with identified single primes as a temporary variable string, e.g. ${m.singlePrime}
*/
const singleQuoteMarkClass = singleQuoteMarks.join("");

// prettier-ignore
const closesOneWordQuote =
  `(?<!${openingBefore(`${base.singleQuoteAdepts}|,`)}` +
  `(?:${base.singleQuoteAdepts}|,)` +
  `[^${base.spaces}${singleQuoteMarkClass}]*)`;

const primeMark = "['‘’‛′]";

export function identifySinglePrimes(string) {
  return string.replace(
    new RegExp(
      `${closesOneWordQuote}(\\d)(?:( )(?!${primeMark}[\\p{L}${base.openingBrackets}])|())${primeMark}`,
      "gu"
    ),
    `$1$2${m.singlePrime}`
  );
}

//

/**
  Remove extra space around a single prime

  Example
  12 ′ 45″ →
  12′ 45″


  Assumptions and Limitations
  The functions runs after all single quotes and single primes have been identified. 


  @param {string} string: input text for identification
  @returns {string} output with adjusted spacing around single quotes and single primes
*/
export function removeExtraSpaceAroundSinglePrime(string) {
  return removeExtraSpaceBefore(string, base.singlePrime);
}
