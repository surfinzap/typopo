import { base } from "../../../const.js";
import { m } from "../../../markers.js";
import { removeExtraSpaceBefore } from "./surroundings.js";
import { openingAfter, openingBefore } from "./shapes.js";

/*
  Primes after a number: inches, arcseconds (12″) and feet, arcminutes (12′).

  Prime or quote? A mark right after a number is decided in this order (cs):
  [1] Not taken for a prime, here:
      - a quote of several words ending in a number, before sentence
        punctuation: the punctuation goes inside first, so the mark no longer
        follows the number. "Je to velký monitor 27". → „Je to velký monitor 27.“
        (identifyDoublePrimes [1])
      - a mark with a space before it and a word or a bracket right after it
        opens a quote: Tady je 30 'korun' → 30 „korun“, Strana 5 "(viz níže)"
        → 5 „(viz níže)“
  [2] Every other mark after a number is taken for a prime, here:
      Monitor má 27" → 27″, Je vysoký 6' 2" → 6′ 2″
  [3] Taken back before pairing, when the prime closes a quoted number:
      Číslo "202" → „202“, Číslo '1/2' → „1/2“ (findQuotedNumbers in ./pairs.js,
      which lists what each kind accepts)
  [4] Taken back after pairing, when a quote mark of its kind is left over
      beside it on the line: Prodal 'Konference 2020' včera → „Konference
      2020“ (Misread primes in ./pairing.js)
  [5] Otherwise it stays a prime: In '89, he was 6' tall → 6′ tall
  [3] runs before the other quotes are paired: two quoted numbers on a line,
  "5,5", potom "6,5", would otherwise pair across the gap between them.
*/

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
  → pairing takes it back, see Prime or quote? above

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
  );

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
  );

  return string;
}

//

/**
  Identify feet and arcminutes following a 1–3 numbers

  Example
  12' 45″ → 
  12′ 45″

  A mark that closes a one-word quote, e.g. '2', '12', '2.0' or '3,14', is
  read as a prime too; pairing takes it back, see findQuotedNumbers in
  ./pairs.js.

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
const primeMark = "['‘’‛′]";

export function identifySinglePrimes(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
      `(\\d)` +
      `(?:` +
        `( )(?!${primeMark}[\\p{L}${base.openingBrackets}])` +
        `|` +
        `()` +
      `)` +
      `${primeMark}`,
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
