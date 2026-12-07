/**
  Quote pairing: decide which scanned tokens form pairs, and how deeply nested each pair is.

  Context
  Runs inside identifyQuotePairs (./pairs.js), after apostrophes and primes were identified. A pair never spans a line: a quotation belongs to one paragraph. The kind of mark, double or single, decides only which marks can pair. Once paired, the depth picks the glyphs, so "a 'b' c" and 'a "b" c' both become „a ‚b‘ c“ (cs).
*/

import { SINGLE } from "./scanner.js";
import {
  doubleClosesByText,
  doubleOpensByText,
  engineLooksClosing,
  engineLooksOpening,
  isWordChar,
  looksClosing as looksClosingMark,
  singleOpensBesidePrime,
} from "./shapes.js";

export const OPEN = "open";
export const CLOSE = "close";
export const UNPAIRED = "unpaired";

/* Which way a mark faces, as pairMarks reads it: engineLooksOpening and engineLooksClosing in ./shapes.js. */
const looksOpening = (token) => engineLooksOpening(token.before, token.after);
const looksClosing = (token) => engineLooksClosing(token.before, token.after);

/*
  An unclosed double opening, which adds a level for the rest of its line, see assignDepth. A double mark that closes nothing always becomes a candidate, so an unpaired one was left open.
*/
const opensUnclosedLevel = (token) =>
  token.kind !== SINGLE && isWordChar(token.after) && !isWordChar(token.before);

/*
  For each token, whether a double mark that looks like a closing follows it on the same line. One backward pass, so the lookahead stays linear.
*/
function findClosingDoubleAhead(tokens) {
  const ahead = tokens.map(() => false);

  for (let i = tokens.length - 2; i >= 0; i--) {
    const next = tokens[i + 1];
    if (next.line !== tokens[i].line) continue;
    ahead[i] = ahead[i + 1] || (next.kind !== SINGLE && looksClosing(next));
  }

  return ahead;
}

/**
  Assign a role and a nesting depth to every token.

  Algorithm
  [1] Pair the quote marks with a stack, see pairMarks
  [2] Pair a misread prime with a leftover mark of its kind, see pairMisreadPrimes
  [3] Assign the depth, see assignDepth

  Pairs the caller already knows, such as a quoted number (`"202″`, found by findQuotedNumbers in ./pairs.js), skip [1] and [2] but count in [3], so they nest like any other pair:
  Řekl "slovo "202″ tady" ↓
  Řekl „slovo ‚202‘ tady“ (cs)

  @param {Array<{kind: string, line: number, before: string, after: string, prime?: boolean}>} tokens: from scanQuoteTokens, in document order; prime marks a prime marker
  @param {Array<[number, number]>} knownPairs: indexes of an opening and a closing token already paired, with no quote mark between them
  @returns {Array<{role: string, depth: number|null}>} parallel to tokens: role is OPEN, CLOSE or UNPAIRED; depth is 0-based, null when unpaired. A prime left UNPAIRED stays a prime.
*/
export function pairQuoteTokens(tokens, knownPairs = []) {
  const known = new Set(knownPairs.flat());
  const marks = [];
  tokens.forEach((token, index) => {
    if (!token.prime && !known.has(index)) marks.push(index);
  });

  // [1]
  const paired = pairMarks(marks.map((index) => tokens[index]));
  const results = tokens.map(() => ({ role: UNPAIRED, depth: null }));
  marks.forEach((index, i) => (results[index] = paired.results[i]));
  knownPairs.forEach(([open, close]) => {
    results[open] = { role: OPEN, depth: null };
    results[close] = { role: CLOSE, depth: null };
  });
  const abandoned = new Set([...paired.abandoned].map((i) => marks[i]));

  // [2]
  pairMisreadPrimes(tokens, results);
  // [3]
  assignDepth(tokens, results, abandoned);

  return results;
}

/**
  Pair quote marks with a stack: a mark closes the innermost candidate of its own kind on its line, or becomes a candidate itself. Candidates left at the end stay unpaired.

  Context
  Kind matters only here. With one flat stack, the ' in "a 'b' c" would close the opening ".

  Context never stops a pair from forming, or sloppy spacing such as ` " quoted " ` could not be repaired. It only breaks ties between two possible pairings, in [2] and [3].

  Algorithm
  [1] Find the innermost candidate of the same kind. Stop at a candidate on an earlier line: candidates below it are on earlier lines too.
  [2] Decide whether the mark may open and may close.
      A single mark after a letter or a digit never opens. That is where a word-final apostrophe sits when no contraction rule caught it, and as a candidate it would shift every later pairing on the line:
      Mňa kedys’ zvádzal 'to' svet ↓
      Mňa kedys’ zvádzal „to“ svet (cs)
      It can still close a pair, or stay unpaired and become an apostrophe.
      A single mark that looks like an opening (engineLooksOpening in ./shapes.js) never closes. It is an opening or a word-initial apostrophe, such as a contracted year: In '89 and '90 we moved → In ’89 and ’90 we moved. The earlier mark stays unpaired and becomes an apostrophe.
      A double mark that looks like an opening does not close while a double mark that looks like a closing follows on its line. The line shows nesting, so it opens:
      "He said "hello" to me" ↓
      „He said ‚hello‘ to me“ (cs)
      With none ahead it pairs freely, which repairs sloppy spacing: a" tight open and close "b → a „tight open and close“ b (cs). A mark that faces no clear way (` " hello " `) never counts as one ahead.
  [3] Crossing or nesting. When the match sits below a candidate of the other kind, the mark either closes the outer pair, crossing the inner candidate, or opens a third level. Before a letter or a digit it opens:
      "He said 'the "best" one' yesterday" ↓
      „He said ‚the „best“ one‘ yesterday“ (cs)
      Otherwise it closes, and the crossed candidate becomes an apostrophe:
      She said " a 'good deal " yesterday' ↓
      She said „a ’good deal“ yesterday’ (cs)
  [4] Close the match. Candidates above it were crossed: they are abandoned and do not count in the depth.
  [5] Otherwise, if the mark may open, push it. A candidate on top from an earlier line can never close, so it is dropped first.

  Assumptions and Limitations
  A word-final apostrophe inside a single pair closes it early:
  'bol som tam kedys’ a vravím' ↓
  „bol som tam kedys“ a vravím’ (cs)
  Nothing tells it from a closing quote. Typed as the modifier letter apostrophe (kedysʼ), it is caught before the scan by identifyModifierApostrophe.

  @param {Array} tokens: quote marks only, no primes, no known pairs
  @returns {{results: Array<{role: string, depth: null}>, abandoned: Set<number>}} roles parallel to tokens, and the candidates abandoned in [4]
*/
function pairMarks(tokens) {
  const results = tokens.map(() => ({ role: UNPAIRED, depth: null }));
  const openCandidates = [];
  const closingDoubleAhead = findClosingDoubleAhead(tokens);
  const abandoned = new Set();

  tokens.forEach((token, index) => {
    // [1]
    let matchedAt = -1;
    for (let position = openCandidates.length - 1; position >= 0; position--) {
      const candidate = tokens[openCandidates[position]];
      if (candidate.line !== token.line) break;
      if (candidate.kind === token.kind) {
        matchedAt = position;
        break;
      }
    }

    // [2]
    const canOpen = token.kind !== SINGLE || !isWordChar(token.before);
    const canClose =
      token.kind === SINGLE
        ? !looksOpening(token)
        : !(looksOpening(token) && closingDoubleAhead[index]);
    if (!canClose) matchedAt = -1;

    // [3]
    const wouldCross = matchedAt >= 0 && matchedAt < openCandidates.length - 1;
    if (wouldCross && canOpen && isWordChar(token.after)) matchedAt = -1;

    // [4]
    if (matchedAt >= 0) {
      results[openCandidates[matchedAt]] = { role: OPEN, depth: null };
      results[index] = { role: CLOSE, depth: null };
      openCandidates.slice(matchedAt + 1).forEach((crossed) => abandoned.add(crossed));
      openCandidates.length = matchedAt;
      return;
    }

    // [5]
    if (!canOpen) return;
    const top = openCandidates[openCandidates.length - 1];
    if (top !== undefined && tokens[top].line !== token.line) openCandidates.pop();

    openCandidates.push(index);
  });

  return { results, abandoned };
}

/*
  Which way a leftover mark faces, for pairMisreadPrimes.

  A double mark is read as identifyUnpairedOpeningDoubleQuote and identifyUnpairedClosingDoubleQuote (./leftovers.js) will read it, so it pairs with a prime only where it would have become an unpaired quote anyway.

  A single mark has no later rule to agree with, since a leftover one becomes an apostrophe whichever way it faces. It opens only before a letter, an ellipsis or a bracket (singleOpensBesidePrime). A token knows only the character before it, so a single mark after sentence punctuation counts as closing.
*/
const leftOpen = ({ kind, before, after }) =>
  kind === SINGLE ? singleOpensBesidePrime(before, after) : doubleOpensByText(after);
const leftClosing = ({ kind, before, after }) =>
  kind === SINGLE
    ? looksClosingMark(before, after)
    : !leftOpen({ kind, after }) && doubleClosesByText(before);

/**
  Pair a misread prime with a leftover mark of its kind on the same line.

  Context
  identifySinglePrimes and identifyDoublePrimes read a mark after a number as a prime, so pairMarks never saw it. When a leftover mark of its kind sits on the same line, the prime was a quote after all.

  Algorithm
  [1] A leftover opening mark pairs with the nearest prime after it: He sold 'Konference 2020' → He sold „Konference 2020“ (cs)
  [2] A prime still left pairs with the nearest leftover closing mark after it: Here are 30 '5 bucks' → Here are 30 „5 bucks“ (cs)
  The search resumes after each pair. A pair that would cross one already formed is not made: the prime stays a prime, and the mark is left to the unpaired-quote rules.

  @param {Array} tokens: all tokens, primes included
  @param {Array<{role: string}>} results: roles from pairMarks, updated in place
*/
function pairMisreadPrimes(tokens, results) {
  const leftover = (index, kind, test) =>
    !tokens[index].prime &&
    results[index].role === UNPAIRED &&
    tokens[index].kind === kind &&
    test(tokens[index]);
  const prime = (index, kind) =>
    tokens[index].prime && results[index].role === UNPAIRED && tokens[index].kind === kind;

  const pairForward = (isStart, isEnd) => {
    for (let start = 0; start < tokens.length; start++) {
      if (!isStart(start)) continue;
      const { kind, line } = tokens[start];

      let end = start + 1;
      while (end < tokens.length && tokens[end].line === line && !isEnd(end, kind)) end++;
      if (end === tokens.length || tokens[end].line !== line) continue;
      if (!enclosesWholePairs(results, start, end)) continue;

      results[start] = { role: OPEN, depth: null };
      results[end] = { role: CLOSE, depth: null };
      start = end;
    }
  };

  // [1]
  pairForward(
    (i) => leftover(i, tokens[i].kind, leftOpen),
    (i, kind) => prime(i, kind)
  );
  // [2]
  pairForward(
    (i) => prime(i, tokens[i].kind),
    (i, kind) => leftover(i, kind, leftClosing)
  );
}

/* Whether the tokens strictly between start and end hold only whole pairs. */
function enclosesWholePairs(results, start, end) {
  let open = 0;
  for (let i = start + 1; i < end; i++) {
    if (results[i].role === OPEN) open++;
    else if (results[i].role === CLOSE && --open < 0) return false;
  }
  return open === 0;
}

/*
  Pairs never cross and never span a line, so the depth is a running count of open pairs. It runs after both pairing passes, so a candidate abandoned by a crossing pair, which encloses nothing, does not count.

  A double mark that opens and is never closed encloses the rest of its line: the writer forgot to close it. A pair after it goes one level deeper:
  "He said "hello" and left ↓
  „He said ‚hello‘ and left (cs)
  A stray closing mark (He said hello" and "world") encloses nothing, see opensUnclosedLevel.

  An unclosed single mark does not count: it may be an apostrophe no rule caught ('Bout time we said "yes"), and it becomes one. Revisit for a locale whose outer quotes are single, where it is more likely a quote.

  Only unclosed openings outside every pair count. pairMarks never leaves one inside a pair, but pairMisreadPrimes can ('a "b 2020'), and identifyQuotePairs then removes it as a stray.
*/
function assignDepth(tokens, results, abandoned) {
  let openPairs = 0;
  let unclosedOpenings = 0;
  let line = null;
  results.forEach((result, index) => {
    const token = tokens[index];
    if (token.line !== line) {
      line = token.line;
      unclosedOpenings = 0;
    }

    if (result.role === OPEN) result.depth = unclosedOpenings + openPairs++;
    else if (result.role === CLOSE) result.depth = unclosedOpenings + --openPairs;
    else if (openPairs === 0 && !token.prime && opensUnclosedLevel(token) && !abandoned.has(index))
      unclosedOpenings++;
  });
}
