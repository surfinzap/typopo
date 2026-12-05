/**
  Mark shapes: which way a quote mark faces, read from its neighbours.

  Several rules ask whether a mark looks like an opening or a closing quote.
  They ask at different stages, with different information:
  - before pairing, as a guess: the contraction rules (identifyContractedEnds,
    addSpaceBeforeGluedSingleQuote), the prime rules (identifySinglePrimes,
    identifyDoublePrimes)
  - inside pairing, only to break ties: pairMarks in ./pairing.js
  - after pairing, to sort the leftovers: pairMisreadPrimes in ./pairing.js,
    the unpaired double quote rules in ../double-quotes.js
  They all read the neighbours with the groups below. Where a rule needs a
  different reading, it is listed under Exceptions, with the reason.

  The groups
  - opensAfter: a mark can open right after whitespace (a line break
    included, so every paragraph start counts as a start), an opening
    bracket, another quote mark or a dash, or at the start of the text.
  - gluedOpensAfter: a hyphen or a comma, glued to the word before. A mark
    after one opens only when a letter or a digit follows it: Řekl-'89',
    Řekl,'ahoj' (a missing space, or the second half of a typed ,, mark).
    Otherwise the comma ends the quoted text: 'ano,') closes.
  - startsQuotedText: anything but whitespace, sentence punctuation or a
    closing bracket. A quote opens on its content: a word, a number, a sign
    (-5), a bracket ((Je to) …) or an ellipsis. A mark before a period ends
    a text: 'slovo –'. closes.
  - opening: after opensAfter and before startsQuotedText, or after
    gluedOpensAfter and before a wordChar. As regexes: openingBefore,
    openingAfter.
  - closing: not an opening, after anything but whitespace, before anything
    but a letter or a digit.
  - wordChar: a letter or a digit. A mark between two of them is in-word
    (don't, O'Neill), so it neither opens nor closes.
  - endsQuotedText: a letter, sentence punctuation or an ellipsis, what a
    quoted text ends with before its closing double mark.

  Exceptions
  [1] The engine (looksOpening in ./pairing.js) does not count a quote mark
      before a mark: `Pak""ahoj"`. Only doubled marks typed by mistake
      differ, and both readings give a wrong result; left as it was.
  [2] A leftover single mark pairs with a misread prime as an opening only
      before a letter, an ellipsis or an opening bracket (singleOpensRescue),
      not before a digit: in In '89, he was 6' tall, the '89 is a year and
      6' is feet.
  [3] Unpaired double marks and leftover double marks are read by text:
      an opening before a wordChar, wherever it stands; a closing after
      endsQuotedText. A stray double mark becomes a quote only when the text
      next to it says so.
*/

import { base } from "../../../const.js";

const quoteMarks = `"„“”«»‹›`;

/* Regex class bodies, to compose into larger expressions. */
const opensAfter = `\\s${base.openingBrackets}${quoteMarks}${base.enDash}${base.emDash}`;
const gluedOpensAfter = `\\${base.hyphen},`;
export const wordChar = "\\p{L}\\d";
export const endsQuotedText = `\\p{L}${base.sentencePunctuation}${base.ellipsis}`;

const notStartsQuotedText = `\\s${base.sentencePunctuation}${base.closingBrackets}`;

/*
  Opening as regexes, around a mark matched by markPattern:
    openingBefore(markPattern) + markPattern + openingAfter
  Neither consumes the mark. Needs the u flag.
*/
export const openingBefore = (markPattern) =>
  `(?:^|[${opensAfter}]|[${gluedOpensAfter}](?=(?:${markPattern})[${wordChar}]))`;
export const openingAfter = `(?=[^${notStartsQuotedText}])`;

/* Exception [2]. */
const singleOpensRescue = `\\p{L}${base.ellipsis}${base.openingBrackets}`;

const OPENS_AFTER = new RegExp(`[${opensAfter}]`, "u");
const GLUED_OPENS_AFTER = new RegExp(`[${gluedOpensAfter}]`, "u");
const QUOTE_MARK = new RegExp(`[${quoteMarks}]`, "u");
const WORD_CHAR = new RegExp(`[${wordChar}]`, "u");
const ENDS_QUOTED_TEXT = new RegExp(`[${endsQuotedText}]`, "u");
const SINGLE_OPENS_RESCUE = new RegExp(`[${singleOpensRescue}]`, "u");
const SPACE = /\s/u;
const NOT_STARTS_QUOTED_TEXT = new RegExp(`[${notStartsQuotedText}]`, "u");

/*
  Predicates on the characters right before and after a mark. Either is ""
  or undefined at an edge of the text.
*/
export const isWordChar = (char) => !!char && WORD_CHAR.test(char);
const isNonSpace = (char) => !!char && !SPACE.test(char);
const canOpenBetween = (before, after) =>
  !before || OPENS_AFTER.test(before) || (GLUED_OPENS_AFTER.test(before) && isWordChar(after));

const startsQuotedText = (char) => !!char && !NOT_STARTS_QUOTED_TEXT.test(char);

export const looksOpening = (before, after) =>
  startsQuotedText(after) && canOpenBetween(before, after);

export const looksClosing = (before, after) =>
  !looksOpening(before, after) && isNonSpace(before) && !isWordChar(after);

/* Exception [1]. */
export const engineLooksOpening = (before, after) =>
  !QUOTE_MARK.test(before ?? "") && looksOpening(before, after);

export const engineLooksClosing = (before, after) =>
  !engineLooksOpening(before, after) && isNonSpace(before) && !isWordChar(after);

/* Exceptions [2] and [3]. */
export const singleOpensBesidePrime = (before, after) =>
  !!after && SINGLE_OPENS_RESCUE.test(after) && canOpenBetween(before, after);

export const doubleOpensByText = (after) => isWordChar(after);
export const doubleClosesByText = (before) => !!before && ENDS_QUOTED_TEXT.test(before);
