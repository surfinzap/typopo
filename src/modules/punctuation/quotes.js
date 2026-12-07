import {
  identifyContractedAnd,
  identifyContractedBeginnings,
  identifyContractedEnds,
  identifyContractedYears,
  identifyInWordContractions,
  identifyModifierApostrophe,
  identifyResidualApostrophes,
  addSpaceBeforeGluedSingleQuote,
} from "./quotes/apostrophes.js";
import {
  identifyDoublePrimes,
  identifySinglePrimes,
  removeExtraSpaceAroundSinglePrime,
} from "./quotes/primes.js";
import { identifyQuotePairs } from "./quotes/pairs.js";
import {
  identifyUnpairedClosingDoubleQuote,
  identifyUnpairedOpeningDoubleQuote,
  removeUnidentifiedDoubleQuote,
} from "./quotes/leftovers.js";
import {
  placeApostrophes,
  placeLocaleInnerQuotes,
  placeLocaleOuterQuotes,
} from "./quotes/placement.js";
import {
  addSpaceAfterClosingOuterQuote,
  addSpaceBeforeOpeningOuterQuote,
  fixDirectSpeechIntro,
  fixQuotedSentencePunctuation,
  fixQuotedWordPunctuation,
  removeExtraPunctuationAfterQuotes,
  removeExtraPunctuationBeforeQuotes,
  removeExtraSpacesAroundQuotes,
} from "./quotes/surroundings.js";

/**
  Correct improper use of quotes, primes and apostrophes

  Example
  Řekl: "It's 'nice'" a měřil 6' 2". ↓
  Řekl: „It’s ‚nice‘“ a měřil 6′ 2″. (cs)

  Assumptions and Limitations
  A quotation belongs to one paragraph, so quotes are paired within a line. A single mark right after a letter is taken for an apostrophe unless it closes a pair, see pairMarks in ./quotes/pairing.js.

  Algorithm
  [1] Remove extra punctuation around quotes, on the text as typed
  [2] Identify what is not a quote: apostrophes, a modifier letter apostrophe after a letter, primes
  [3] Identify quote pairs, both kinds in one pass, taking back a prime that was a quote
  [4] Identify unpaired double quotes
  [5] Identify residual apostrophes: every single mark still left, an unpaired single quote too, becomes an apostrophe
  [6] Place the locale's quotes and primes, apostrophes excepted
  [7] Fix punctuation placement for the inner pair, remove a space before a single prime
  [8] Fix spaces around outer quotes and double primes
  [9] Fix the direct speech intro
  [10] Fix punctuation placement for the outer pair
  [11] Place apostrophes

  Steps [7] to [10] work on the locale's quote characters, so apostrophes stay markers until [11]: in en-us the apostrophe and the closing inner quote are both ’, and an apostrophe would read as the end of a quote.

  @param {string} string: input text for identification
  @param {object} locale: locale option
  @returns {string} corrected output
*/
export function fixQuotes(string, locale) {
  const outerPair = { open: locale.openingOuterQuote, close: locale.closingOuterQuote };
  const innerPair = { open: locale.openingInnerQuote, close: locale.closingInnerQuote };

  // [1]
  string = removeExtraPunctuationBeforeQuotes(string);
  string = removeExtraPunctuationAfterQuotes(string);

  // [2]
  string = identifyContractedAnd(string);
  /* Before the other contraction identifiers, or they would turn U+02BC into ’ */
  string = identifyModifierApostrophe(string);
  string = identifyContractedBeginnings(string);
  /* Before in-word contractions, or a glued quote mark would read as an apostrophe */
  string = addSpaceBeforeGluedSingleQuote(string);
  string = identifyInWordContractions(string);
  string = identifyContractedYears(string);
  string = identifyContractedEnds(string);
  /* Double primes before single ones: a run such as `12''` is a double prime, and a single prime marker would split it before the run could be read. */
  string = identifyDoublePrimes(string);
  string = identifySinglePrimes(string);

  // [3]
  string = identifyQuotePairs(string);

  // [4]
  string = identifyUnpairedOpeningDoubleQuote(string);
  string = identifyUnpairedClosingDoubleQuote(string);
  string = removeUnidentifiedDoubleQuote(string);

  // [5]
  string = identifyResidualApostrophes(string);

  // [6]
  string = placeLocaleOuterQuotes(string, locale);
  string = placeLocaleInnerQuotes(string, locale);

  // [7]
  string = fixQuotedWordPunctuation(string, innerPair);
  string = fixQuotedSentencePunctuation(string, innerPair, outerPair.close);
  string = removeExtraSpaceAroundSinglePrime(string);

  // [8]
  string = removeExtraSpacesAroundQuotes(string, locale);
  string = addSpaceBeforeOpeningOuterQuote(string, locale);
  string = addSpaceAfterClosingOuterQuote(string, locale);

  // [9]
  string = fixDirectSpeechIntro(string, locale);

  // [10]
  string = fixQuotedWordPunctuation(string, outerPair);
  string = fixQuotedSentencePunctuation(string, outerPair);

  // [11]
  string = placeApostrophes(string);

  return string;
}
