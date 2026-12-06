import { m } from "../../../markers.js";
import { CLOSE, OPEN, pairQuoteTokens } from "./pairing.js";
import { DOUBLE, quoteAndPrimeAdepts, replaceQuoteTokens, scanQuoteTokens } from "./scanner.js";
import { looksOpening } from "./shapes.js";

/**
  Identify quote pairs, single and double alike

  Example
  "a 'quoted' word" → “a ‘quoted’ word”
  'a "quoted" word' → “a ‘quoted’ word”

  Assumptions and Limitations
  We assume that apostrophes and primes were identified in the previous run,
  so the markers they left are invisible to the scan.

  Algorithm
  [1] quotes around a number followed by an identified prime of their kind
      are a quote pair, e.g. "202″ → “202”, '1/2′ → “1/2”. A double-quoted
      number may carry a sign (-, +, −, ±) and a decimal part: "-5″ → “-5”,
      "5,5″ → “5,5”; a single-quoted one is any word ending in a digit.
      The pair is found by a local pattern, not a pairing decision, but it
      is handed to the pairing engine (step [2]) already paired, so it
      nests like any other pair: Řekl "slovo "202″ tady" → Řekl „slovo
      ‚202‘ tady“ (cs). See findQuotedNumbers.
  [2] everything else is paired by scanning the remaining adepts of both kinds
      into one token stream and matching them with a stack (./scanner.js,
      ./pairing.js). The kind the author typed only decides which marks
      can pair; the nesting depth picks the glyphs: even depth takes the outer
      quote markers, odd depth the inner ones.
      The prime markers are scanned too: a prime left beside an unpaired mark
      of its kind was a quote, and pairs with it, e.g. Here are 30 '5 bucks' →
      Here are 30 „5 bucks“ (cs). See Misread primes in ./pairing.js.
  [3] a double mark left unpaired inside a pair is a stray and is removed:
      'He said "hello' and left → “He said hello” and left. With a space on
      both sides, one space goes with it. Two commas are the exception: typed
      inside a pair, `,,` is a doubled comma rather than a low double quote,
      so it becomes one comma: 'Well,, I think so' → “Well, I think so”.
      Single marks left unpaired are untouched; they become apostrophes
      later (identifyResidualApostrophes). So are double marks outside any
      pair; the unpaired double quote rules deal with them next.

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
      return outer ? m.ooq : m.oiq;
    }
    if (role === CLOSE) {
      openPairs--;
      return outer ? m.coq : m.ciq;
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
const ONE_WORD = /^\S+$/u;

/*
  What a quoted number may look like, by the kind of mark, see findQuotedNumbers.
*/
const encloses = (open, content) =>
  open.kind === DOUBLE
    ? QUOTED_NUMBER.test(content)
    : ONE_WORD.test(content) && looksOpening(open.before, open.after);

/**
  Find quotes around a number, step [1] of identifyQuotePairs.

  A mark, then a number, then a prime marker of the same kind.
  identifySinglePrimes or identifyDoublePrimes read the closing mark as a
  prime after the number; here it is taken back as the closing quote.

  The two kinds accept different things:
  - double: any double mark before a number and nothing else, e.g. "202″,
    x"-5″, "5,5″ (a sign and a decimal part allowed).
  - single: a mark that looks like an opening (./shapes.js) before one word
    ending in a digit, e.g. '2′, '2.0′, '1/2′, '12:30′, (‘12′); inches may
    sit inside, '5″5′. A single mark glued to a word is more likely an
    apostrophe or a contracted year, so x'27′ and Řekl/'89′ stay as they are.
  Each kind keeps the shapes it was recognised in before both were handled
  here; widening either changes output.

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
