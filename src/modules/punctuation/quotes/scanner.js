/**
  Quote scanning: turn a string into a list of quote adept tokens, and rebuild it once the tokens are decided.

  An adept is a mark that may be a quote, as listed in base.doubleQuoteAdepts and base.singleQuoteAdepts (src/const.js).

  Context
  identifyQuotePairs (./pairs.js) scans with quoteAndPrimeAdepts after apostrophes and primes were identified. The markers they left are not adepts, so the scan skips them, except the prime markers, which it scans on purpose. pairQuoteTokens (./pairing.js) decides the pairs from the tokens alone, and replaceQuoteTokens writes them back.
*/

import { base } from "../../../const.js";
import { m } from "../../../markers.js";

export const DOUBLE = "double";
export const SINGLE = "single";

/**
  Double and single adepts in one pattern, so both kinds scan as one stream.

  The double alternatives come first on purpose. JS alternation tries its alternatives in order at every position, so a run such as `''`, `,,` or ``` `` ``` is one double token, and only a lone mark falls through to the single alternative. With the single adepts first, every run would split into separate single marks.
*/
export const quoteAdepts = `(?:${base.doubleQuoteAdepts})|(?:${base.singleQuoteAdepts})`;

/*
  A token is double when its whole raw text is a double adept. The kind comes from the matched text, not from which alternative matched, so scanQuoteTokens works with any adept pattern, including one kind alone.
*/
const DOUBLE_ADEPT = new RegExp(`^(?:${base.doubleQuoteAdepts})$`, "u");

const PRIME_KINDS = { [m.singlePrime]: SINGLE, [m.doublePrime]: DOUBLE };

/**
  quoteAdepts and the prime markers, the pattern identifyQuotePairs scans with.

  identifySinglePrimes and identifyDoublePrimes read a mark after a number as a prime, and some of them were closing quotes. Scanning the prime markers lets findQuotedNumbers (./pairs.js) and pairMisreadPrimes (./pairing.js) take such a mark back:
  Here are 30 '5 bucks' → Here are 30 „5 bucks“ (cs)
*/
export const quoteAndPrimeAdepts = `${quoteAdepts}|[${m.singlePrime}${m.doublePrime}]`;

/**
  Find every quote adept in a string, as a token.

  Example
  ''a'' 'b' → '' double, '' double, ' single, ' single

  A token is all that pairing knows of a mark:
  - kind: DOUBLE or SINGLE
  - line: 0-based, since a pair never spans a line
  - before, after: the characters next to the mark, "" at the string edges, a line break included. They are the only context ./shapes.js reads to tell which way a mark faces.
  - prime: true for a prime marker, whose kind is the kind of its prime

  @param {string} string: text to scan
  @param {string} adeptPattern: alternation of adepts, such as quoteAndPrimeAdepts, or base.doubleQuoteAdepts for doubles alone
  @returns {Array<{index: number, raw: string, end: number, kind: string, line: number, before: string, after: string, prime?: true}>} tokens in document order; index and end delimit raw in string
*/
export function scanQuoteTokens(string, adeptPattern) {
  const regex = new RegExp(adeptPattern, "gu");
  const tokens = [];

  let line = 0;
  let scannedUpTo = 0;

  for (const match of string.matchAll(regex)) {
    const index = match.index;
    const raw = match[0];

    for (let i = scannedUpTo; i < index; i++) {
      const character = string[i];
      if (character === "\r") {
        line++;
        if (string[i + 1] === "\n") i++;
      } else if (character === "\n" || character === "\u2028" || character === "\u2029") {
        line++;
      }
    }

    const end = index + raw.length;
    const primeKind = PRIME_KINDS[raw];
    tokens.push({
      index,
      raw,
      end,
      kind:   primeKind ?? (DOUBLE_ADEPT.test(raw) ? DOUBLE : SINGLE),
      line,
      before: index > 0 ? string[index - 1] : "",
      after:  end < string.length ? string[end] : "",
      ...(primeKind && { prime: true }),
    });

    scannedUpTo = end;
  }

  return tokens;
}

/**
  Rebuild a string with tokens replaced. Indexes refer to the original string, so a replacement of any length never shifts a later token.

  @param {string} string: the string the tokens were scanned from
  @param {Array<{index: number, end: number}>} tokens: in document order, never overlapping. A caller may widen a span, as identifyQuotePairs does to remove a space along with a stray mark.
  @param {Array<string|null>} replacements: parallel to tokens; a string replaces the token, "" removes it, null or undefined leaves it as it is
  @returns {string} the rewritten string
*/
export function replaceQuoteTokens(string, tokens, replacements) {
  let out = "";
  let copiedUpTo = 0;

  tokens.forEach((token, i) => {
    const replacement = replacements[i];
    if (replacement === null || replacement === undefined) return;

    out += string.slice(copiedUpTo, token.index) + replacement;
    copiedUpTo = token.end;
  });

  return out + string.slice(copiedUpTo);
}
