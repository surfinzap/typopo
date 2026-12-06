import { base } from "../../../const.js";
import { m } from "../../../markers.js";
import { removeExtraSpaceBefore } from "./surroundings.js";
import { openingAfter, openingBefore } from "./shapes.js";

/**
  Primes after a number: feet and arcminutes (12′), inches and arcseconds (12″). Typed as ' and ", they look like closing quotes, and only the text around them tells the two apart.

  Context
  A mark after a number is decided in several places of fixQuotes, in this order:
  - Not taken for a prime here when the punctuation of a double quote moves inside first (identifyDoublePrimes [1]), or when a space comes before the mark and a word or a bracket after it, so it opens a quote:
    Tady je 30 'korun' → Tady je 30 „korun“ (cs)
  - Taken for a prime here otherwise:
    Je vysoký 6' 2" → Je vysoký 6′ 2″
  - Taken back before the other quotes are paired when it closes a quoted number, see findQuotedNumbers in ./pairs.js. It goes first, or two quoted numbers on a line ("5,5", potom "6,5") would pair across the gap between them:
    Číslo '1/2' → Číslo „1/2“ (cs)
  - Taken back after pairing when a quote mark of its kind is left over beside it on the line, see pairMisreadPrimes in ./pairing.js:
    Prodal 'Konference 2020' včera ↓
    Prodal „Konference 2020“ včera (cs)
  - Otherwise it stays a prime:
    In '89, he was 6' tall → In ’89, he was 6′ tall
*/

/**
  Identify inches and arcseconds: a double mark after a number of one to three digits.

  Algorithm
  [1] Move the sentence punctuation inside a double quote of several words that ends in a number, so its closing mark no longer follows the number:
      "Je to velký monitor 27". ↓
      „Je to velký monitor 27.“ (cs)
      The quoted text holds no other double mark, so the match cannot run from one quote into the next. Its opening mark must look like one (openingBefore and openingAfter in ./shapes.js), so a closing mark does not pass for it:
      Je to "velký" monitor 27". ↓
      Je to „velký“ monitor 27″. (cs)
      The quoted text must hold a space: a quoted word keeps its punctuation outside, where fixQuotedWordPunctuation puts it:
      Je to "2020"! → Je to „2020“! (cs)
      A double mark right after the punctuation closes the quote, so the mark after the number is inches:
      "Měřil 6' 2"." → „Měřil 6′ 2″.“ (cs)
  [2] Take a double mark after a number for inches, unless a letter follows it: 12′ 45" → 12′ 45″
      A mark with a space before it and an opening bracket after it opens a quote, since inches stay with the number before them:
      Strana 5 "(viz níže)" ↓
      Strana 5 „(viz níže)“ (cs)
      Glued to the number, it stays inches: Délka 12"(asi) → Délka 12″(asi)

  Assumptions and Limitations
  A number of four or more digits takes no inches. A quoted year stays a quote, "Konference 2020" → „Konference 2020“ (cs), but Monitor 1234" keeps its straight mark.
  A shorter number that closes a quote is read as inches. Pairing takes the mark back, see findQuotedNumbers in ./pairs.js and pairMisreadPrimes in ./pairing.js:
  "Monitor 27" je velký → „Monitor 27“ je velký (cs)

  @param {string} string: input text for identification
  @returns {string} output with double primes as m.doublePrime markers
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
      `([${base.terminalPunctuation}${base.ellipsis}])` +
      `(?!${base.doubleQuoteAdepts})`,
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

/* Narrower than base.singleQuoteAdepts: a low ‚, the modifier letter apostrophe, ´, ` and ‹ › after a number are not taken for a prime. */
const primeMark = "['‘’‛′]";

/**
  Identify feet and arcminutes: a single mark after a number.

  Example
  12' 45″ → 12′ 45″

  Exceptions
  A mark with a space before it and a letter or an opening bracket after it opens a quote, since a prime stays with the number before it. It is left for pairing:
  Tady je 30 'korun' → Tady je 30 „korun“ (cs)

  Assumptions and Limitations
  Unlike inches, feet follow a number of any length, so a mark that closes a quote ending in a number is read as a prime. Pairing takes it back, see findQuotedNumbers in ./pairs.js and pairMisreadPrimes in ./pairing.js:
  Prodal 'Konference 2020' včera ↓
  Prodal „Konference 2020“ včera (cs)

  @param {string} string: input text for identification
  @returns {string} output with single primes as m.singlePrime markers
*/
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
  Remove a space before a single prime: 12 ' 45″ → 12′ 45″

  Context
  identifySinglePrimes keeps the space before the mark, since pairing may still take the prime back as an opening quote: Tady je 30 '5 korun' → Tady je 30 „5 korun“ (cs). This runs once the primes are final and placed as ′. removeExtraSpacesAroundQuotes in ./surroundings.js does the same for inches.

  @param {string} string: input text
  @returns {string} output without a space before a single prime
*/
export function removeExtraSpaceAroundSinglePrime(string) {
  return removeExtraSpaceBefore(string, base.singlePrime);
}
