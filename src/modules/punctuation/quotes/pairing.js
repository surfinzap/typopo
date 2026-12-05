/**
  Quote pairing: decide which scanned tokens form pairs, and how deeply nested
  each pair is.
*/

import { base } from "../../../const.js";
import { followsOpeningDoubleQuote, precedesClosingDoubleQuote } from "../double-quotes.js";
import { DOUBLE, SINGLE } from "./scanner.js";

export const OPEN = "open";
export const CLOSE = "close";
export const UNPAIRED = "unpaired";

/* What an opening mark is followed by, as identifyUnpairedOpeningDoubleQuote reads it. */
const OPENS_CONTENT = new RegExp(followsOpeningDoubleQuote, "u");

/* What a word-final mark is preceded by. A single mark there is an apostrophe or a closing quote. */
const ENDS_WORD = /[0-9\p{L}]/u;

/* What a word-initial mark is preceded by. A single mark there is an opening quote or an apostrophe. */
const STARTS_WORD = /\s/u;

/* A mark after a space and before a letter or a digit faces forward, as an opening does. */
const looksOpening = (token) => STARTS_WORD.test(token.before) && OPENS_CONTENT.test(token.after);

/* A mark after a non-space and before anything but a letter or a digit faces back, as a closing does. */
const looksClosing = (token) =>
  token.before !== "" && !STARTS_WORD.test(token.before) && !OPENS_CONTENT.test(token.after);

/*
  Whether an unpaired token opens a level for the rest of its line: a double
  mark before a letter or a digit and not after one. Doubles always become
  candidates when they close nothing, so an unpaired one was left open.
  See Depth counts pairs, and unclosed double openings.
*/
const opensUnclosedLevel = (token) =>
  token.kind !== SINGLE && OPENS_CONTENT.test(token.after) && !ENDS_WORD.test(token.before);

/*
  For each token, whether a double mark that looks like a closing follows it
  on the same line. One backward pass, so the lookahead stays linear.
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
  Walk the tokens in document order, keeping a stack of candidate openings.
  A token closes the innermost candidate of its own kind; otherwise it becomes
  a new candidate. Whatever is still on the stack at the end is unpaired.

  Why kind matters here, and only here
  Pairing needs to know a double from a single, or a flat stack would close the
  opening " with the opening ' in `"a 'b' c"`. Once the pair is formed the kind
  is discarded: the glyphs are chosen from the depth, so `"a 'b' c"` and
  `'a "b" c'` render identically.

  Crossing, and how it is told apart from a deeper nesting
  A mark whose match sits below a candidate of the other kind is ambiguous. It
  can close the outer pair, crossing over the inner candidate:

    She said " a 'good deal " yesterday'

  or it can open a third level, which the match below it will close later:

    "He said 'the "best" one' yesterday"

  Position alone cannot separate the two, so the tie is broken on what follows
  the mark: a letter or a digit reads as an opening and nests, anything else
  closes the outer pair and abandons the candidates it crossed. The class is
  the one identifyUnpairedOpeningDoubleQuote already uses for the same
  judgement.

  Pairing never refuses to pair on context alone — the Iteration 2 review
  established that, or ` " quoted material " ` would not be repaired. What it
  does is break ties between two possible pairings, here and in Double marks
  nest when the line shows it, below.

  Single marks need evidence to open
  A single mark right after a letter or a digit never opens. That is where a
  word-final apostrophe sits (`kedys’`, `jes’`) whenever no contraction rule
  caught it, and as an opening candidate it would shift every pairing after it
  on the line:

    Mňa kedys’ zvádzal 'to' svet

  Such a mark can still close a pair, or stay unpaired and degrade to an
  apostrophe. Double marks are not held to this: the sloppy-spacing repair
  above depends on them pairing freely, and no apostrophe is ever one.

  The cost is a word-final apostrophe inside a single pair, which closes it
  early — `'bol som tam kedys’ a vravím'`. Nothing in the text tells it apart
  from a closing quote. Typed as the modifier letter apostrophe instead
  (`kedysʼ`, `kincʼa`), it never reaches pairing: identifyModifierApostrophe marks it
  before the scan.

  Single marks need evidence to close
  The mirror image: a single mark after a space and before a letter or a digit
  never closes. It reads as an opening, or as a word-initial apostrophe such as
  a contracted year that no rule caught:

    In '89 and '90 we moved
    INCHEBA '89 was a 'year'

  Letting the second mark close would pair `'89 and '` in the first line, and
  pair `'89 … '` in the second, leaving the final mark stray. Instead it opens;
  the earlier mark is left unpaired and degrades to an apostrophe. Double marks
  are held to this only when the line shows it, see the next section.

  Double marks nest when the line shows it
  A double mark that looks like an opening (after a space, before a letter or
  a digit) does not close while a double mark that looks like a closing
  (after a non-space, before anything but a letter or a digit) follows later
  on the same line. It opens a nested pair instead, as a single mark would:

    "He said "hello" to me"   → “He said ‘hello’ to me”, not “He said” hello “to me”

  With no such mark ahead, the line gives no evidence of nesting, so the mark
  pairs freely and the sloppy-spacing repair still works:

    "a "b c                   → “a” b c
    a" tight open and close "b → a “tight open and close” b

  Marks that face no clear way, such as ` " hello " `, never count as
  evidence, so `"He said " hello " to me"` still pairs flat.

  Depth counts pairs, and unclosed double openings
  A candidate abandoned by a crossing pair does not enclose anything, so it
  does not count towards the depth of a pair formed above it on the stack.
  Depth is therefore assigned once pairing is done.

  A double mark that opens and is never closed does enclose the rest of its
  line: the writer opened a quote and forgot to close it. A pair after it on
  the same line is one level deeper, so it takes the inner glyphs:

    "He said "hello" and left   → “He said ‘hello’ and left
    "He said 'hello' and left   → “He said ‘hello’ and left

  It counts only when it looks like an opening: before a letter or a digit
  and not after one. A stray closing mark (`He said hello" and "world"`)
  encloses nothing.

  Single marks do not count. An unclosed single mark may be an apostrophe no
  contraction rule caught (`'89 then 'year'`, `'Bout time we said "yes"`),
  and it degrades to one, so `'He said "hello" and left` stays
  ’He said “hello” and left rather than nesting inside a quote that is not
  shown. To revisit for a locale whose outer quotes are single: there an
  unclosed single mark before a word is more likely a quote.

  Line boundaries
  A pair never spans a line break: a quotation belongs to one paragraph.
  Candidates are pushed in document order, so their lines never decrease going
  up the stack; once a candidate on an earlier line is on top, nothing below it
  can be on this line either, and the search stops there.

  Misread primes
  A mark after a number was taken for a prime before pairing (identifySinglePrimes,
  identifyDoublePrimes), so it takes no part in the stack above. When a mark
  of its kind is left over beside it, it was a quote after all, and the two
  are paired in a second pass, see pairMisreadPrimes. Depth is assigned after
  both passes, so such a pair nests like any other:

    Here are 30 '5 bucks'        → Here are 30 „5 bucks“ (cs)
    "Here are 30 '5 bucks'"      → „Here are 30 ‚5 bucks‘“

  Pairs found before pairing
  A caller can pass pairs it already knows, such as a quoted number
  (`"202″`, step [1] of identifyQuotePairs). They take no part in the stack
  pass, so they pair exactly as given, but they count in the depth: a pair
  with no mark inside it crosses nothing, and nests like any other.

    Řekl "slovo "202″ tady"     → Řekl „slovo ‚202‘ tady“ (cs)

  @param {Array<{kind: string, line: number, before: string, after: string, prime?: boolean}>} tokens:
    tokens from scanQuoteTokens, in document order; prime marks a prime marker
  @param {Array<[number, number]>} knownPairs: index pairs of opening and
    closing token already paired by the caller, with no token between them
  @returns {Array<{role: string, depth: number|null}>} parallel to tokens.
    role is OPEN, CLOSE or UNPAIRED; depth is the 0-based nesting level of the
    pair, null for an unpaired token. A prime left UNPAIRED stays a prime.
*/
export function pairQuoteTokens(tokens, knownPairs = []) {
  const known = new Set(knownPairs.flat());
  const marks = [];
  tokens.forEach((token, index) => {
    if (!token.prime && !known.has(index)) marks.push(index);
  });

  const paired = pairMarks(marks.map((index) => tokens[index]));
  const results = tokens.map(() => ({ role: UNPAIRED, depth: null }));
  marks.forEach((index, i) => (results[index] = paired.results[i]));
  knownPairs.forEach(([open, close]) => {
    results[open] = { role: OPEN, depth: null };
    results[close] = { role: CLOSE, depth: null };
  });
  const abandoned = new Set([...paired.abandoned].map((i) => marks[i]));

  pairMisreadPrimes(tokens, results);
  assignDepth(tokens, results, abandoned);

  return results;
}

/*
  The stack pass described above, over quote marks alone.
  Returns their roles and the candidates abandoned by a crossing pair.
*/
function pairMarks(tokens) {
  const results = tokens.map(() => ({ role: UNPAIRED, depth: null }));
  const openCandidates = [];
  const closingDoubleAhead = findClosingDoubleAhead(tokens);
  const abandoned = new Set();

  tokens.forEach((token, index) => {
    /*
      Look for the innermost candidate this token can close: same line, same
      kind. Stop at the first candidate on another line — see Line boundaries.
    */
    let matchedAt = -1;
    for (let position = openCandidates.length - 1; position >= 0; position--) {
      const candidate = tokens[openCandidates[position]];
      if (candidate.line !== token.line) break;
      if (candidate.kind === token.kind) {
        matchedAt = position;
        break;
      }
    }

    /*
      See Single marks need evidence to open and to close, and Double marks
      nest when the line shows it, above.
    */
    const canOpen = token.kind !== SINGLE || !ENDS_WORD.test(token.before);
    const canClose =
      token.kind === SINGLE
        ? !looksOpening(token)
        : !(looksOpening(token) && closingDoubleAhead[index]);
    if (!canClose) matchedAt = -1;

    /*
      The match is buried under a candidate of the other kind, so closing it
      would abandon that candidate. Break the tie: a mark that reads as an
      opening starts a deeper level instead — see Crossing above.
    */
    const wouldCross = matchedAt >= 0 && matchedAt < openCandidates.length - 1;
    if (wouldCross && canOpen && OPENS_CONTENT.test(token.after)) matchedAt = -1;

    if (matchedAt >= 0) {
      /*
        Any candidate above the match crossed this pair and is abandoned
        unpaired. Depth is assigned below, see Depth counts pairs, and
        unclosed double openings.
      */
      results[openCandidates[matchedAt]] = { role: OPEN, depth: null };
      results[index] = { role: CLOSE, depth: null };
      openCandidates.slice(matchedAt + 1).forEach((crossed) => abandoned.add(crossed));
      openCandidates.length = matchedAt;
      return;
    }

    /* A mark that cannot open stays unpaired. */
    if (!canOpen) return;

    /*
      Nothing to close. A candidate left on top from an earlier line can never
      be closed, since every remaining token is on this line or later: abandon
      it and leave it to the unpaired-quote rules.
    */
    const top = openCandidates[openCandidates.length - 1];
    if (top !== undefined && tokens[top].line !== token.line) openCandidates.pop();

    openCandidates.push(index);
  });

  return { results, abandoned };
}

/*
  What a leftover mark must look like to pair with a misread prime.

  A double mark is read as the unpaired double quote rules read it later
  (identifyUnpairedOpeningDoubleQuote, identifyUnpairedClosingDoubleQuote),
  so it pairs with a prime when it would have become an unpaired opening or
  closing quote. Both use the same classes from ../double-quotes.js.

  A single mark has no later rule to agree with: a leftover single mark
  becomes an apostrophe whichever way it faces. Its tests here are the ones
  the unpaired single quote rules used before they were removed, widened by
  a few openings:
  A line terminator before a mark is the start of a paragraph, which counts as
  the start of the text, see Line boundaries.
  A single mark may also open right after a bracket or after a double mark, as
  in a nested quote typed as `"'`. The comma is the second half of a `,,` mark.
  One shortcut: a token knows only the character before it, so a single mark
  after sentence punctuation counts as closing whatever precedes the
  punctuation.
*/
const AFTER_OPENING = {
  [SINGLE]: new RegExp(`[\\p{L}${base.ellipsis}${base.openingBrackets}]`, "u"),
  [DOUBLE]: new RegExp(followsOpeningDoubleQuote, "u"),
};
const BEFORE_OPENING = {
  [SINGLE]: new RegExp(
    `^$|[\\n\\r\\u2028\\u2029${base.spaces}${base.emDash}${base.enDash}„“”"«»,${base.openingBrackets}]`,
    "u"
  ),
  [DOUBLE]: /(?:)/u,
};
const BEFORE_CLOSING = {
  [SINGLE]: new RegExp(
    `[\\p{L}\\d${base.closingBrackets}${base.sentencePunctuation}${base.ellipsis}]`,
    "u"
  ),
  [DOUBLE]: new RegExp(precedesClosingDoubleQuote, "u"),
};

const leftOpen = (token) =>
  BEFORE_OPENING[token.kind].test(token.before) && AFTER_OPENING[token.kind].test(token.after);
const leftClosing = (token) => !leftOpen(token) && BEFORE_CLOSING[token.kind].test(token.before);

/**
  Pair a misread prime with a leftover mark of its kind on the same line.

  Algorithm
  [1] A leftover opening mark pairs with the nearest prime after it:
        He sold 'Konference 2020' today
  [2] Then a prime that is left pairs with the nearest leftover closing mark
      after it:
        Here are 30 '5 bucks'
  Either way the search resumes after the pair, left to right.
  A pair that would cross a pair already formed is not made: the prime stays
  a prime, the mark is left to the unpaired-quote rules.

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
  Pairs never cross and never span a line, so in document order every CLOSE
  ends the innermost pair still open: a running count of open pairs is the
  depth. Unclosed double openings add to it until the end of their line.
  An unclosed opening left by pairMarks never sits inside a pair: one that did
  would have been crossed by that pair's closing mark, and so abandoned. A
  pair rebuilt from a prime can enclose one (`'a "b 2020'`); it is then a
  stray that identifyQuotePairs removes, so only openings outside every pair
  count. A prime never opens a level.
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
