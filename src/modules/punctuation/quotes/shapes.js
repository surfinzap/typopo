/**
  Mark shapes: which way a quote mark faces, read from the characters right before and after it.

  Context
  Several rules ask whether a mark looks like an opening or a closing quote, at different stages and with different information:
  - before pairing, as a guess: identifyContractedEnds and addSpaceBeforeGluedSingleQuote (looksOpening, looksClosing), findQuotedNumbers (looksOpening), identifyDoublePrimes (openingBefore, openingAfter)
  - inside pairing, only to break ties: pairMarks (engineLooksOpening, engineLooksClosing)
  - after pairing, to sort the leftovers: pairMisreadPrimes, identifyUnpairedOpeningDoubleQuote and identifyUnpairedClosingDoubleQuote
  They all read a mark with the character groups below, so they agree on it. A rule that needs a different reading has its own helper, with the reason: engineLooksOpening, singleOpensBesidePrime, doubleOpensByText and doubleClosesByText.
*/

import { base } from "../../../const.js";

const quoteMarks = `"„“”«»‹›`;

/* Regex class bodies, to compose into larger expressions. */

/*
  A mark opens after whitespace, an opening bracket, another quote mark or a dash, and at the start of the text. A line break is whitespace, so every paragraph start counts as a start.
*/
const opensAfter = `\\s${base.openingBrackets}${quoteMarks}${base.enDash}${base.emDash}`;
/*
  A hyphen or a comma glued to the word before. A mark after one opens only before a letter or a digit: a missing space, or the second half of a typed ,, mark. Before anything else the comma ends the quoted text, so the mark closes:
  Ona 'ano,' řekla → Ona „ano“, řekla (cs)
*/
const gluedOpensAfter = `\\${base.hyphen},`;
/*
  A letter or a digit. A mark between two of them is in-word (don't, O'Neill): it neither opens nor closes.
*/
export const wordChar = "\\p{L}\\d";
/*
  What a quoted text ends with before its closing double mark. Not a digit: after a number a double mark is more likely inches than a closing quote, see identifyDoublePrimes.
*/
export const endsQuotedText = `\\p{L}${base.sentencePunctuation}${base.ellipsis}`;

/*
  A quote opens on its content: a word, a number, a sign, a bracket or an ellipsis. Before whitespace, sentence punctuation or a closing bracket a mark does not open, even after a dash:
  Řekl 'slovo –'. Pak → Řekl „slovo –“. Pak (cs)
*/
const notStartsQuotedText = `\\s${base.sentencePunctuation}${base.closingBrackets}`;

/*
  looksOpening as regexes, for a mark matched by markPattern. Neither consumes the mark. Needs the u flag:
  openingBefore(markPattern) + markPattern + openingAfter
*/
export const openingBefore = (markPattern) =>
  `(?:^|[${opensAfter}]|[${gluedOpensAfter}](?=(?:${markPattern})[${wordChar}]))`;
export const openingAfter = `(?=[^${notStartsQuotedText}])`;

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
  Predicates on the characters right before and after a mark. Either is "" or undefined at an edge of the text.
*/
export const isWordChar = (char) => !!char && WORD_CHAR.test(char);
const isNonSpace = (char) => !!char && !SPACE.test(char);
const canOpenBetween = (before, after) =>
  !before || OPENS_AFTER.test(before) || (GLUED_OPENS_AFTER.test(before) && isWordChar(after));

const startsQuotedText = (char) => !!char && !NOT_STARTS_QUOTED_TEXT.test(char);

/*
  A mark can be neither: in-word (don't) or alone between spaces. One that could read both ways, such as after a quote mark and before a bracket, opens.
*/
export const looksOpening = (before, after) =>
  startsQuotedText(after) && canOpenBetween(before, after);

export const looksClosing = (before, after) =>
  !looksOpening(before, after) && isNonSpace(before) && !isWordChar(after);

/*
  Opening and closing as pairMarks reads them: a mark right after another quote mark does not open. The two readings differ only on doubled marks typed by mistake, where both go wrong:
  Pak""ahoj" → Pak „“ ahoj“ (cs)
*/
export const engineLooksOpening = (before, after) =>
  !QUOTE_MARK.test(before ?? "") && looksOpening(before, after);

export const engineLooksClosing = (before, after) =>
  !engineLooksOpening(before, after) && isNonSpace(before) && !isWordChar(after);

/*
  Whether a leftover single mark opens a pair with a misread prime, for pairMisreadPrimes. Not before a digit: there the mark is a contracted year, and the prime after the next number stays feet:
  In '89, he was 6' tall → In ’89, he was 6′ tall
*/
export const singleOpensBesidePrime = (before, after) =>
  !!after && SINGLE_OPENS_RESCUE.test(after) && canOpenBetween(before, after);

/*
  A leftover double mark read by the text next to it, as identifyUnpairedOpeningDoubleQuote and identifyUnpairedClosingDoubleQuote read it. It opens before a letter or a digit wherever it stands, and closes after endsQuotedText. A stray double mark becomes a quote only when the text says so:
  Řekl "ahoj → Řekl „ahoj (cs)
  ahoj" řekl → ahoj“ řekl (cs)
*/
export const doubleOpensByText = (after) => isWordChar(after);
export const doubleClosesByText = (before) => !!before && ENDS_QUOTED_TEXT.test(before);
