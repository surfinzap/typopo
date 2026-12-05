import { base } from "../../const.js";
import { addNbspAfterPreposition } from "../whitespace/nbsp.js";
import { m } from "../../markers.js";
import {
  placeLocaleQuotes,
  removeExtraSpaceAfter,
  removeExtraSpaceBefore,
} from "./quotes/shared.js";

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
  Identify inches, arcseconds, seconds following a 1–3 numbers

  Algorithm
  [1] // swap quote adepts so they're not identified as a doble prime
  {quote adept} sentence 12{quote adept}. 
  {quote adept} sentence 12.{quote adept}
  The sentence holds no quote adept, so it cannot run from one quote into the next.
  The opening adept follows a line start, a space or a bracket and is followed
  by a non-space, so a closing mark is not taken for one:
  "velký" monitor 27". keeps its inches.
  The sentence holds a space: a single quoted word ("2020"!) keeps its
  punctuation outside, as fixQuotedWordPunctuation places it.

  [2] // identify inches following a number
  12′ 45" → 
  12′ 45″
  A mark with a space before it and an opening bracket right after it opens a
  quote, e.g. Strana 5 "(viz níže)": inches go with the number before them,
  never glued to the next word. Glued to the number, 12"(asi) stays inches.

  Double-quotes module impact
  Function falsely identifies inches, where we are expecting quotes, e.g.	
  "Konference 2020" in quotes → 
  “Konference 2020” in quotes 
  → pairing takes it back, see Misread primes in ./quotes/pairing.js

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
      `([${base.spaces}${base.openingBrackets}]|^)` +
      `(${base.doubleQuoteAdepts})` +
      `((?![${base.spaces}])(?:(?!${base.doubleQuoteAdepts}).)*?[${base.spaces}](?:(?!${base.doubleQuoteAdepts}).)*?)` +
      `(\\d+)` +
      `(${base.doubleQuoteAdepts})` +
      `([${base.terminalPunctuation}${base.ellipsis}])`,
      "g"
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

/*
  What an unpaired double mark is read by, as regex character classes: an
  opening is followed by a letter or a digit, a closing is preceded by a
  letter, sentence punctuation or an ellipsis. Pairing reads leftover marks
  and the direction a mark faces the same way, see ./quotes/pairing.js.
*/
export const followsOpeningDoubleQuote = "[0-9\\p{L}]";
export const precedesClosingDoubleQuote = `[\\p{L}${base.sentencePunctuation}${base.ellipsis}]`;

/**
  After identifying double quote pairs, identify unpaired left double quotes.

  Example
  There is a "unpaired left quote. →
  There is a “unpaired left quote.

  Assumptions and Limitations
  Double quote pairs have been identified in the analysed text already

  @param {string} string: input text for identification
  @returns {string} output with identified unpaired left double quotes
*/
export function identifyUnpairedOpeningDoubleQuote(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `(${base.doubleQuoteAdepts})` +
       `(${followsOpeningDoubleQuote})`,
       "gu"
    ),
    `${m.odqUnpaired}$2`
  );
}

//

/**
  After identifying double quote pairs, identify unpaired right double quotes.

  Example
  There is a unpaired" right quote. →
  There is a unpaired” right quote.

  Assumptions and Limitations
  Double quote pairs have been identified in the analysed text already

  @param {string} string: input text for identification
  @returns {string} output with identified unpaired right double quotes
*/
export function identifyUnpairedClosingDoubleQuote(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `(${precedesClosingDoubleQuote})` +
       `(${base.doubleQuoteAdepts})`,
       "gu"
    ),
    `$1${m.cdqUnpaired}`
  );
}

//

/**
  Remove double quotes that cannot be identified whether they are left or right double quotes. 

  Example
  word " word → word word

  @param {string} string: input text for identification
  @returns {string} output with removed unidentified double quotes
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

//

/**
  Replace all identified punctuation with appropriate punctuation in given language

  Context
  In double-quotes module, we first identify double quote and double prime adepts, and replace them temporaririly with labels as “${m.doublePrime}”. 
  This is the function in the sequence to swap temporary labels to desired quotes.


  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} an output with locale-specific double quotes and double primes
*/
export function placeLocaleDoubleQuotes(string, locale) {
  return placeLocaleQuotes(string, [
    { pattern: m.doublePrime, replacement: base.doublePrime },
    { pattern: `[${m.odq}${m.odqUnpaired}]`, replacement: locale.openingDoubleQuote },
    { pattern: `[${m.cdq}${m.cdqUnpaired}]`, replacement: locale.closingDoubleQuote },
  ]);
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
  @returns {string} output with adjusted spacing around double quotes and double primes
*/
export function removeExtraSpacesAroundQuotes(string, locale) {
  string = removeExtraSpaceAfter(string, locale.openingDoubleQuote);
  string = removeExtraSpaceBefore(string, locale.closingDoubleQuote);
  string = removeExtraSpaceBefore(string, base.doublePrime);

  return string;
}

//

/**
  Add a missing space before a left double quote

  Example
  It’s a“nice” saying. →
  It’s a “nice” saying. // also fix nbsp after “a”

  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} output with added space before left double quote
*/
export function addSpaceBeforeopeningDoubleQuote(string, locale) {
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([${base.sentencePunctuation}\\p{L}])` +
      `([${locale.openingDoubleQuote}])`,
    "gu"),
    `$1 $2`
  );

  string = addNbspAfterPreposition(string, locale);

  return string;
}

//

/**
  Add a missing space after a right double quote

  Example
  It’s a “nice”saying. →
  It’s a “nice” saying.

  @param {string} string: input text for identification
  @param {string} locale: locale option
  @returns {string} output with added space after a right double quote
*/
export function addSpaceAfterclosingDoubleQuote(string, locale) {
  // prettier-ignore
  return string.replace(
    new RegExp(
      `([${locale.closingDoubleQuote}])` +
      `([\\p{L}])`,
    "gu"),
    `$1 $2`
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
  2. Fix extra spacing between direct speech intro and opening double quotes
  3. Remove trailing dashes after closing quotes
  4. Remove dashes before opening double quotes at the start of a paragraph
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
      `([${locale.openingDoubleQuote}].+?[${locale.closingDoubleQuote}])`,
      "gu"
    ),
    `$1${locale.directSpeechIntro} $2`
  );

  // 2. Fix extra spacing between direct speech intro and opening double quotes
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([\\p{L}])` +
      `[${locale.directSpeechIntroAdepts}]` +
      `[${base.spaces}]*` +
      `([${locale.openingDoubleQuote}].+?[${locale.closingDoubleQuote}])`,
      "gu"
    ),
    `$1${locale.directSpeechIntro} $2`
  );

  // 3. Remove trailing dashes after closing quotes
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([${locale.openingDoubleQuote}].+?[${locale.closingDoubleQuote}])` +
      `[${base.spaces}]*` +
      `[${dashes}]` +
      `[${base.spaces}]*` +
      `([\\p{L}])`,
      "gu"
    ),
    `$1 $2`
  );

  // 4. At the beginning of the paragraph, remove dashes before opening double quotes
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `^` +
      `[${base.spaces}]*` +
      `[${dashes}]` +
      `[${base.spaces}]*` +
      `([${locale.openingDoubleQuote}].+?[${locale.closingDoubleQuote}])`,
      "gm"
    ),
    `$1`
  );

  // 5. Following the terminal punctuation, remove dashes before opening double quotes
  // . - “word” → . “word”
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `([${base.terminalPunctuation}${base.ellipsis}])` +
      `[${base.spaces}]+` +
      `[${dashes}]` +
      `[${base.spaces}]*` +
      `([${locale.openingDoubleQuote}].+?[${locale.closingDoubleQuote}])`,
      "g"
    ),
    `$1 $2`
  );

  return string;
}
