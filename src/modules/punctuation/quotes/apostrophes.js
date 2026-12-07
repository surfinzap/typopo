import { base } from "../../../const.js";
import { m } from "../../../markers.js";
import { looksClosing, looksOpening } from "./shapes.js";

/**
  Apostrophes: the single marks that are not quotes.

  Context
  Before pairing, in step [2] of fixQuotes, the contractions and the modifier letter apostrophe are identified, so pairing never sees them. After pairing, in step [5], every single mark still left becomes an apostrophe. They stay markers (m.apos, m.mla) until placeLocaleInnerQuotes and placeApostrophes in ./placement.js.
*/

/**
  Identify ’n’ contractions as apostrophes. Both marks stand for letters left out of “and”, so neither is a quote. The spaces around ’n’ become non-breaking, so the phrase stays on one line.

  Examples
  rock 'n' roll → rock ’n’ roll
  rock'n'roll → rock ’n’ roll

  Exceptions
  Only the listed word pairs are identified. Any other 'n' is left to pairing:
  Press 'N' to continue ↓
  Press „N“ to continue (cs)

  @param {string} string: input text for identification
  @returns {string} output with identified contractions as apostrophes
*/
export function identifyContractedAnd(string) {
  let commonContractions = [
    ["dead", "buried"],
    ["drill", "bass"],
    ["drum", "bass"],
    ["rock", "roll"],
    ["pick", "mix"],
    ["fish", "chips"],
    ["salt", "shake"],
    ["mac", "cheese"],
    ["pork", "beans"],
    ["drag", "drop"],
    ["rake", "scrape"],
    ["hook", "kill"],
  ];

  commonContractions.forEach((item) => {
    // prettier-ignore
    string = string.replace(
      new RegExp(
        `(${item[0]})` +
        `([${base.spaces}]?)` +
        `(${base.singleQuoteAdepts})` +
        `(n)` +
        `(${base.singleQuoteAdepts})` +
        `([${base.spaces}]?)` +
        `(${item[1]})`, 
      "gi"),
      `$1${base.nbsp}${m.apos}$4${m.apos}${base.nbsp}$7`
    );
  });

  return string;
}

//

/**
  Identify common contractions at the beginning of the word as apostrophes, for the words in contractedWords

  Examples
  Find 'em all → Find ’em all
  'Tis the season → ’Tis the season

  Exceptions
  The listed word has to end there. A longer word that starts with one is left to pairing:
  'Email me' she said ↓
  „Email me“ she said (cs)

  @param {string} string: input text for identification
  @returns {string} output with identified contractions as apostrophes
*/
export function identifyContractedBeginnings(string) {
  let contractedWords =
    "cause|em|mid|midst|mongst|prentice|round|sblood|ssdeath|sfoot|sheart|shun|slid|slife|slight|snails|strewth|til|tis|twas|tween|twere|twill|twixt|twould";

  // prettier-ignore
  return string.replace(
    new RegExp(
      `(${base.singleQuoteAdepts})` +
      `(${contractedWords})` +
      `(?!\\p{L})`,
      "giu"
    ),
      `${m.apos}$2`
  );
}

//

/**
  Identify the dropped g of an -ing form as an apostrophe: nothin’, sittin’

  A mark after a word ending in -in is either a dropped g or the closing quote of a text that ends in such a word ('he lives in Berlin'). Walking the single marks of a paragraph in order, it closes the quote only when a single quote is open before it and no closing mark follows before the next opening; otherwise it is an apostrophe. Which way a mark faces is read by looksOpening and looksClosing (./shapes.js).

  Examples
  He was nothin' but trouble → He was nothin’ but trouble
  'Do it again' she said ↓
  „Do it again“ she said (cs)
  'Just sittin' here,' she said ↓
  „Just sittin’ here,“ she said (cs)

  Context
  Runs last of the contraction identifiers, so in-word marks (it's) are already apostrophes and do not count.

  Assumptions and Limitations
  A quote that ends in -in loses its closing mark when another closing mark follows later on the line:
  'Berlin' was nothin' to him ↓
  „Berlin’ was nothin“ to him (cs)

  @param {string} string: input text for identification
  @returns {string} output with identified contractions as apostrophes
*/
export function identifyContractedEnds(string) {
  return string.split("\n").map(identifyContractedEndsInParagraph).join("\n");
}

const singleQuoteMarks = base.singleQuoteAdepts.split("|");

/*
  Which way a single mark faces, and whether it is a closing mark after a word ending in -in, where a dropped g sits.
*/
function classifySingleMark(paragraph, index) {
  const before = paragraph[index - 1];
  const after = paragraph[index + 1];

  const opening = looksOpening(before, after);
  const closing = looksClosing(before, after);
  const afterIn = closing && /\p{L}in$/iu.test(paragraph.slice(0, index));

  return { index, opening, closing, afterIn };
}

function identifyContractedEndsInParagraph(paragraph) {
  const marks = [];
  for (let i = 0; i < paragraph.length; i++) {
    if (singleQuoteMarks.includes(paragraph[i])) marks.push(classifySingleMark(paragraph, i));
  }

  const apostrophes = new Set();
  let quoteOpen = false;

  marks.forEach((mark, k) => {
    if (mark.opening) {
      quoteOpen = true;
    } else if (mark.closing && !mark.afterIn) {
      quoteOpen = false;
    } else if (mark.afterIn) {
      const next = marks.slice(k + 1).find((later) => later.opening || later.closing);
      const closesTheQuote = quoteOpen && !next?.closing;

      if (closesTheQuote) quoteOpen = false;
      else apostrophes.add(mark.index);
    }
  });

  return paragraph
    .split("")
    .map((char, i) => (apostrophes.has(i) ? m.apos : char))
    .join("");
}

//

/**
  Add the missing space before a single quote glued to the previous word

  Example
  It’s a'nice' saying. ↓
  It’s a „nice“ saying. (cs)

  Context
  Runs before identifyInWordContractions, which would take a mark between two letters for an in-word apostrophe (don’t, O’Neill, c’est). The mark is read as a glued opening quote only when all of these hold:
  - the word after it ends in a single mark that is not followed by a letter or a digit, so it opens a one-word quote
  - that word is not a contraction tail (t, s, d, m, ll, re, ve), so can't' and it's' are never split
  - no single quote is open before it on the line, so 'I met O'Neill' and 'I don't' keep their apostrophes

  Assumptions and Limitations
  Only a one-word quote is caught: reaching further would read He's in the boys' room as a quote. A glued closing mark is left alone, since it looks exactly like don't or O'Neill: a 'nice'saying → a ’nice’saying

  @param {string} string: input text for identification
  @returns {string} output with the missing space added
*/
export function addSpaceBeforeGluedSingleQuote(string) {
  // prettier-ignore
  const gluedQuotedWord = new RegExp(
    `(?<=\\p{L})` +
    `(${base.singleQuoteAdepts})` +
    `(\\p{L}+)` +
    `(${base.singleQuoteAdepts})` +
    `(?![\\d\\p{L}])`,
    "gu"
  );

  return string
    .split("\n")
    .map((line) =>
      line.replace(gluedQuotedWord, (match, open, word, close, offset) =>
        contractionTail.test(word) || isSingleQuoteOpenAt(line, offset)
          ? match
          : ` ${open}${word}${close}`
      )
    )
    .join("\n");
}

const contractionTail = /^(?:t|s|d|m|ll|re|ve)$/iu;

/*
  Whether a single quote opened before `offset` on the line is still open, judged by the marks' shapes (classifySingleMark).
*/
function isSingleQuoteOpenAt(line, offset) {
  let open = false;

  for (let i = 0; i < offset; i++) {
    if (!singleQuoteMarks.includes(line[i])) continue;

    const { opening, closing } = classifySingleMark(line, i);
    if (opening) open = true;
    else if (closing) open = false;
  }

  return open;
}

//

/**
  Identify in-word contractions as apostrophes. A run of marks inside a word is one apostrophe typed twice.

  Examples
  don't, O'Doole, 69'ers → don’t, O’Doole, 69’ers
  don''t → don’t

  Exceptions
  The modifier letter apostrophe (U+02BC) is a letter to \p{L}, so it is kept out of both neighbours: in wordʼʼ, one U+02BC must not pass for the letter beside the other, since the run is a double quote. A single U+02BC after a letter never gets here, identifyModifierApostrophe marked it.

  @param {string} string: input text for identification
  @returns {string} output with identified contractions as apostrophes
*/
export function identifyInWordContractions(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
        `((?!${base.modifierLetterApostrophe})[\\d\\p{L}])` +
        `(${base.singleQuoteAdepts})+` +
        `((?!${base.modifierLetterApostrophe})[\\p{L}])`,
      "gu"
    ),
      `$1${m.apos}$3`
  );
}

//

/**
  Identify contracted years

  Examples
  in '70s → in ’70s
  Q1 '23 → Q1 ’23

  Algorithm
  Only the two shapes that cannot be a quote are identified here:
  [1] A decade ('90s) at the start of a line or after a space or a parenthesis, which takes precedence over any quote reading
  [2] A year after a quarter or a similar code (a capital letter and a digit). identifySinglePrimes would otherwise read it as a wrongly spaced prime: 12 '45″ → 12′45″

  Exceptions
  Any other contracted year is left to pairing (pairMarks in ./pairing.js). If a mark later on the line closes it, it is a quote; if not, it stays unpaired and becomes an apostrophe:
  '90 bottles' sold → „90 bottles“ sold (cs)
  INCHEBA '89 → INCHEBA ’89

  @param {string} string: input text for identification
  @returns {string} output with identified contractions as apostrophes
*/
export function identifyContractedYears(string) {
  // [1]
  // prettier-ignore
  string = string.replace(
    new RegExp(
      `(?<![^\\s(])` +
      `(${base.singleQuoteAdepts})` +
      `(\\d0s)`,
      "gu"
    ),
      `${m.apos}$2`
  );

  // [2]
  // prettier-ignore
  return string.replace(
    new RegExp(
      `([A-Z][0-9])` +
      `([${base.spaces}])` +
      `(${base.singleQuoteAdepts})` +
      `([\\d]{2})`,
      "gu"
    ),
      `$1$2${m.apos}$4`
  );
}

//

/**
  Identify the modifier letter apostrophe (U+02BC) after a letter as itself. It is on no keyboard layout, so it is typed on purpose, almost only in transliteration, where it follows a letter: inside a word (kincʼa) or at its end (jesʼ, kedysʼ). Anywhere else, e.g. at the start of a word, it is far more likely a mistyped quote and is left to the other rules.

  Examples
  kincʼa → kincʼa
  'ta de jesʼ take vidil' ↓
  „ta de jesʼ take vidil“ (cs)

  Context
  Runs right after identifyContractedAnd, which claims the mark in rock ’nʼ roll for an apostrophe, and before the other contraction identifiers, which would turn an in-word or word-final U+02BC into ’ (Paulʼs, nottinʼ). Marked here, it never reaches pairing, so a word-final one cannot close a quote early (pairMarks in ./pairing.js).

  Exceptions
  A run of two or more is left alone: base.doubleQuoteAdepts reads a run of single marks as a sloppy double quote, wordʼʼ → word“ (cs). \p{L} matches U+02BC itself (category Lm), so the run is excluded on both sides explicitly.

  @param {string} string: input text for identification
  @returns {string} output with a modifier letter apostrophe after a letter identified
*/
export function identifyModifierApostrophe(string) {
  return string.replace(/(?<!ʼ)(?<=\p{L})ʼ(?!ʼ)/gu, m.mla);
}

//

/**
  Identify residual apostrophes: every single mark still left becomes one

  Examples
  Hers' → Hers’
  He said 'word and left → He said ’word and left

  Context
  Step [5] of fixQuotes, after pairing and the unpaired double quote rules. A single mark that pairing left unpaired ends up here whichever way it faces, so an unpaired opening and an unpaired closing need not be told apart.

  @param {string} string: input text for identification
  @returns {string} output with identified apostrophes
*/
export function identifyResidualApostrophes(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
      `(${base.singleQuoteAdepts})`,
      "g"
    ),
      `${m.apos}`
  );
}
