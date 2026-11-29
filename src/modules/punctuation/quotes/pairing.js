/**
  Quote pairing: decide which scanned tokens form pairs, and how deeply nested
  each pair is.
*/

import { SINGLE } from "./scanner.js";

export const OPEN = "open";
export const CLOSE = "close";
export const UNPAIRED = "unpaired";

/* What an opening mark is followed by, as identifyUnpairedOpeningDoubleQuote reads it. */
const OPENS_CONTENT = /[0-9\p{L}]/u;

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

  @param {Array<{kind: string, line: number, before: string, after: string}>} tokens: tokens from scanQuoteTokens, in document order
  @returns {Array<{role: string, depth: number|null}>} parallel to tokens.
    role is OPEN, CLOSE or UNPAIRED; depth is the 0-based nesting level of the
    pair, null for an unpaired token.
*/
export function pairQuoteTokens(tokens) {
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

  /*
    Pairs never cross and never span a line, so in document order every CLOSE
    ends the innermost pair still open: a running count of open pairs is the
    depth. Unclosed double openings add to it until the end of their line.
    An unclosed opening never sits inside a pair: one that did would have been
    crossed by that pair's closing mark, and so abandoned.
  */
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
    else if (opensUnclosedLevel(token) && !abandoned.has(index)) unclosedOpenings++;
  });

  return results;
}
