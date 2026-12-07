import { m } from "../../../markers.js";
import { CLOSE, OPEN, pairQuoteTokens } from "./pairing.js";
import { DOUBLE, quoteAndPrimeAdepts, replaceQuoteTokens, scanQuoteTokens } from "./scanner.js";
import { looksOpening } from "./shapes.js";

/**
  Identify quote pairs, single and double alike

  Examples
  "a 'quoted' word" → „a ‚quoted‘ word“ (cs)
  'a "quoted" word' → „a ‚quoted‘ word“ (cs)

  Context
  Step [3] of fixQuotes. Apostrophes and primes are already markers: apostrophes are invisible to the scan, primes are scanned so that a prime that was a quote can be taken back.

  Algorithm
  [1] Find quotes around a number, see findQuotedNumbers. They go to pairQuoteTokens as a known pair, so they nest like any other.
  [2] Pair the rest, see pairQuoteTokens in ./pairing.js. Even depth takes the outer quote markers, odd depth the inner ones.
  [3] Remove a double mark left unpaired inside a pair, a stray: 'He said "hello' and left → „He said hello“ and left (cs). With a space on both sides, one space goes with it, so no double space is left.
      Two commas are the exception: inside a pair, `,,` is a doubled comma rather than a low double quote, so it becomes one comma: 'Well,, I think so' → „Well, I think so“ (cs).

  Exceptions
  A single mark left unpaired becomes an apostrophe in identifyResidualApostrophes. A double mark outside every pair is left to identifyUnpairedOpeningDoubleQuote and identifyUnpairedClosingDoubleQuote (./leftovers.js). A prime left unpaired stays a prime.

  @param {string} string: input text with apostrophe and prime markers
  @returns {string} output with identified quote pairs
*/
export function identifyQuotePairs(string) {
  const tokens = scanQuoteTokens(string, quoteAndPrimeAdepts);

  // [1]
  const quotedNumbers = findQuotedNumbers(string, tokens);

  // [2]
  const roles = pairQuoteTokens(tokens, quotedNumbers);

  /* Pairs never cross and never span a line, so a running count of open pairs tells whether a token sits inside one. */
  let openPairs = 0;
  const spans = [...tokens];
  const replacements = roles.map(({ role, depth }, i) => {
    const outer = depth % 2 === 0;
    if (role === OPEN) {
      openPairs++;
      return outer ? m.ooq : m.oiq;
    }
    if (role === CLOSE) {
      openPairs--;
      return outer ? m.coq : m.ciq;
    }

    // [3]
    const token = tokens[i];
    if (openPairs === 0 || token.kind !== DOUBLE || token.prime) return null;
    if (/^,+$/.test(token.raw)) return ",";
    if (/\s/u.test(token.before) && /\s/u.test(token.after))
      spans[i] = { ...token, end: token.end + 1 };
    return "";
  });

  return replaceQuoteTokens(string, spans, replacements);
}

const QUOTED_NUMBER = /^[-+−±]?\d+(?:[.,]\d+)?$/u;
const ONE_WORD = /^\S+$/u;

/* What a quoted number may look like, by the kind of mark, see findQuotedNumbers. */
const encloses = (open, content) =>
  open.kind === DOUBLE
    ? QUOTED_NUMBER.test(content)
    : ONE_WORD.test(content) && looksOpening(open.before, open.after);

/**
  Find quotes around a number: a mark, the number, then a prime marker of the same kind.

  Context
  identifySinglePrimes and identifyDoublePrimes read the closing mark as a prime after the number. Here it is taken back as the closing quote.

  Examples
  Číslo "202" tady → Číslo „202“ tady (cs)
  Číslo '1/2' tady → Číslo „1/2“ tady (cs)

  Assumptions and Limitations
  The two kinds accept different things:
  - double: any double mark, then a number with an optional sign (-, +, −, ±) and decimal part: "-5" → „-5“, "5,5" → „5,5“ (cs).
  - single: a mark that looks like an opening (looksOpening in ./shapes.js), then one word ending in a digit: '2.0', '12:30', ('12'). The word may hold inches: '5"5' → „5″5“ (cs). A single mark glued to a word is more likely an apostrophe or a contracted year, so it is left alone: Rok x'27' → Rok x’27′ (cs).

  @param {string} string: the string the tokens were scanned from
  @param {Array} tokens: tokens from scanQuoteTokens, primes included
  @returns {Array<[number, number]>} index pairs of opening mark and prime
*/
function findQuotedNumbers(string, tokens) {
  const pairs = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    const open = tokens[i];
    /* A single-quoted word may hold inches: '5″5′ */
    let j = i + 1;
    if (open.kind !== DOUBLE)
      while (j < tokens.length - 1 && tokens[j].prime && tokens[j].kind === DOUBLE) j++;
    const close = tokens[j];
    if (
      open.kind === close.kind &&
      !open.prime &&
      close.prime &&
      encloses(open, string.slice(open.end, close.index))
    ) {
      pairs.push([i, j]);
      i = j;
    }
  }
  return pairs;
}
