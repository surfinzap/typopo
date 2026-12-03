import { m } from "../../markers.js";
import { CLOSE, OPEN, pairQuoteTokens } from "./quotes/pairing.js";
import {
  DOUBLE,
  quoteAndPrimeAdepts,
  replaceQuoteTokens,
  scanQuoteTokens,
} from "./quotes/scanner.js";
import { fixQuotedSentencePunctuation, fixQuotedWordPunctuation } from "./quotes/shared.js";
import {
  addSpaceBeforeGluedSingleQuote,
  identifyContractedAnd,
  identifyContractedBeginnings,
  identifyContractedEnds,
  identifyContractedYears,
  identifyInWordContractions,
  identifyModifierApostrophe,
  identifyResidualApostrophes,
  identifySinglePrimes,
  identifyUnpairedClosingSingleQuote,
  identifyUnpairedOpeningSingleQuote,
  placeLocaleSingleQuotes,
  removeExtraSpaceAroundSinglePrime,
} from "./single-quotes.js";
import {
  addSpaceAfterclosingDoubleQuote,
  addSpaceBeforeopeningDoubleQuote,
  fixDirectSpeechIntro,
  identifyDoublePrimes,
  identifyUnpairedClosingDoubleQuote,
  identifyUnpairedOpeningDoubleQuote,
  placeLocaleDoubleQuotes,
  removeExtraPunctuationAfterQuotes,
  removeExtraPunctuationBeforeQuotes,
  removeExtraSpacesAroundQuotes,
  removeUnidentifiedDoubleQuote,
} from "./double-quotes.js";

/**
  Identify quote pairs, single and double alike

  Example
  "a 'quoted' word" → “a ‘quoted’ word”
  'a "quoted" word' → “a ‘quoted’ word”

  Assumptions and Limitations
  We assume that apostrophes and primes were identified in the previous run,
  so the markers they left are invisible to the scan.

  Algorithm
  [1] double quotes around a number followed by an identified double prime
      are a quote pair, e.g. "202″ → “202”. The number may carry a sign
      (-, +, −, ±) and a decimal part: "-5″ → “-5”, "5,5″ → “5,5”.
      The pair is found by a local pattern, not a pairing decision, but it
      is handed to the pairing engine (step [2]) already paired, so it
      nests like any other pair: Řekl "slovo "202″ tady" → Řekl „slovo
      ‚202‘ tady“ (cs). See findQuotedNumbers.
  [2] everything else is paired by scanning the remaining adepts of both kinds
      into one token stream and matching them with a stack (./quotes/scanner.js,
      ./quotes/pairing.js). The kind the author typed only decides which marks
      can pair; the nesting depth picks the glyphs: even depth takes the double
      quote markers, odd depth the single ones.
      The prime markers are scanned too: a prime left beside an unpaired mark
      of its kind was a quote, and pairs with it, e.g. Here are 30 '5 bucks' →
      Here are 30 „5 bucks“ (cs). See Misread primes in ./quotes/pairing.js.
  [3] a double mark left unpaired inside a pair is a stray and is removed:
      'He said "hello' and left → “He said hello” and left. With a space on
      both sides, one space goes with it. Two commas are the exception: typed
      inside a pair, `,,` is a doubled comma rather than a low double quote,
      so it becomes one comma: 'Well,, I think so' → “Well, I think so”.
      Single marks left unpaired are untouched, as they may be apostrophes;
      so are double marks outside any pair. The unpaired-quote rules deal
      with both next.

  @param {string} string: input text for identification
  @returns {string} output with identified quote pairs
*/
export function identifyQuotePairs(string) {
  const tokens = scanQuoteTokens(string, quoteAndPrimeAdepts);

  // [1] double quotes around a number
  const quotedNumbers = findQuotedNumbers(string, tokens);

  // [2] generic rule
  const roles = pairQuoteTokens(tokens, quotedNumbers);

  /*
    Pairs never cross and never span a line, so a running count of open
    pairs tells whether a token sits inside one.
  */
  let openPairs = 0;
  const spans = [...tokens];
  const replacements = roles.map(({ role, depth }, i) => {
    const outer = depth % 2 === 0;
    if (role === OPEN) {
      openPairs++;
      return outer ? m.odq : m.osq;
    }
    if (role === CLOSE) {
      openPairs--;
      return outer ? m.cdq : m.csq;
    }

    // [3] a stray double mark inside a pair; a prime stays a prime
    const token = tokens[i];
    if (openPairs === 0 || token.kind !== DOUBLE || token.prime) return null;
    if (/^,+$/.test(token.raw)) return ",";
    if (/\s/u.test(token.before) && /\s/u.test(token.after))
      spans[i] = { ...token, end: token.end + 1 };
    return "";
  });

  return replaceQuoteTokens(string, spans, replacements);
}

/* A number as step [1] of identifyQuotePairs accepts it: an optional sign, digits, an optional decimal part. */
const QUOTED_NUMBER = /^[-+−±]?\d+(?:[.,]\d+)?$/u;

/**
  Find double quotes around a number, step [1] of identifyQuotePairs.

  A double mark, then a number and nothing else, then a double prime marker.
  identifyDoublePrimes read the closing mark as a prime after the number;
  here it is taken back as the closing quote.

  @param {string} string: the string the tokens were scanned from
  @param {Array} tokens: tokens from scanQuoteTokens, primes included
  @returns {Array<[number, number]>} index pairs of opening mark and prime
*/
function findQuotedNumbers(string, tokens) {
  const pairs = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    const open = tokens[i];
    const close = tokens[i + 1];
    if (
      open.kind === DOUBLE &&
      !open.prime &&
      close.kind === DOUBLE &&
      close.prime &&
      QUOTED_NUMBER.test(string.slice(open.end, close.index))
    ) {
      pairs.push([i, i + 1]);
      i++;
    }
  }
  return pairs;
}

//

/**
  Correct improper use of quotes, primes and apostrophes

  Assumptions and Limitations
  A quotation belongs to one paragraph, so quotes are paired within a line.
  A single mark right after a letter is taken for an apostrophe unless it
  closes a pair, see ./quotes/pairing.js.

  Algorithm
  [1] Remove extra terminal punctuation around double quotes
  [2] Identify what is not a quote: apostrophes, a modifier letter apostrophe
      after a letter, primes
  [3] Identify quote pairs, both kinds in one pass, taking back a prime that
      was a quote
  [4] Identify unpaired quotes
  [5] Identify residual apostrophes
  [6] Replace all identified punctuation with appropriate punctuation in given language
  [7] Fix punctuation placement for the inner pair, consolidate spaces around
      single primes
  [8] Consolidate spaces around double quotes and primes
  [9] Fix direct speech introduction
  [10] Fix punctuation placement for the outer pair

  Steps [7] to [10] keep the order the single and double quote passes ran in
  before they were merged.

  @param {string} string: input text for identification
  @param {object} locale: locale option
  @returns {string} corrected output
*/
export function fixQuotes(string, locale) {
  const outerPair = { open: locale.openingDoubleQuote, close: locale.closingDoubleQuote };
  const innerPair = { open: locale.openingSingleQuote, close: locale.closingSingleQuote };

  /* [1] Remove extra terminal punctuation around double quotes */
  string = removeExtraPunctuationBeforeQuotes(string);
  string = removeExtraPunctuationAfterQuotes(string);

  /* [2] Identify what is not a quote */
  string = identifyContractedAnd(string);
  /* Before the other contraction identifiers, or they would turn U+02BC into ’ */
  string = identifyModifierApostrophe(string);
  string = identifyContractedBeginnings(string);
  /* Before in-word contractions, or a glued quote mark would read as an apostrophe */
  string = addSpaceBeforeGluedSingleQuote(string);
  string = identifyInWordContractions(string);
  string = identifyContractedYears(string);
  string = identifyContractedEnds(string);
  /*
    Double primes before single ones: a run such as `12''` is a double prime,
    and a single prime marker would split it before the run could be read.
  */
  string = identifyDoublePrimes(string);
  string = identifySinglePrimes(string);

  /* [3] Identify quote pairs */
  string = identifyQuotePairs(string);

  /* [4] Identify unpaired quotes */
  string = identifyUnpairedOpeningDoubleQuote(string);
  string = identifyUnpairedClosingDoubleQuote(string);
  string = removeUnidentifiedDoubleQuote(string);
  string = identifyUnpairedOpeningSingleQuote(string);
  string = identifyUnpairedClosingSingleQuote(string);

  /* [5] Identify residual apostrophes */
  string = identifyResidualApostrophes(string);

  /* [6] Replace all identified punctuation with appropriate punctuation in given language */
  string = placeLocaleDoubleQuotes(string, locale);
  string = placeLocaleSingleQuotes(string, locale);

  /* [7] Fix punctuation placement for the inner pair, consolidate spaces around single primes */
  string = fixQuotedWordPunctuation(string, innerPair);
  string = fixQuotedSentencePunctuation(string, innerPair, outerPair.close);
  string = removeExtraSpaceAroundSinglePrime(string);

  /* [8] Consolidate spaces around double quotes and primes */
  string = removeExtraSpacesAroundQuotes(string, locale);
  string = addSpaceBeforeopeningDoubleQuote(string, locale);
  string = addSpaceAfterclosingDoubleQuote(string, locale);

  /* [9] Fix direct speech introduction */
  string = fixDirectSpeechIntro(string, locale);

  /* [10] Fix punctuation placement for the outer pair */
  string = fixQuotedWordPunctuation(string, outerPair);
  string = fixQuotedSentencePunctuation(string, outerPair);

  return string;
}
