import { base } from "../../../const.js";
import { m } from "../../../markers.js";
import { looksClosing, looksOpening } from "./shapes.js";

/*
  Single marks that are not quotes: apostrophes.

  Before pairing (step [2] of fixQuotes), contractions and the modifier letter
  apostrophe are identified, so pairing never sees them. After pairing
  (step [5]), every single mark still left becomes an apostrophe.
*/

/**
  Identify ’n’ contractions as apostrophes

  Example
  rock 'n' roll → rock ’n’ roll
  fish 'n' chips → fish ’n’ chips


  Exceptions
  Press 'N' to continue (should be identified as single quotes)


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
  Identify common contractions at the beginning of the word as apostrophes

  Example
  ’em, ’cause,… see list of words in the function

  The listed word has to end there: 'em all → ’em all, but 'Email stays
  untouched, so it can still pair as a quote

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
  Identify common contractions at the ends of the word as apostrophes

  Example
  contraction of an -ing form, e.g. nottin’

  A mark after a word ending in -in is either a dropped g (nothin’) or the
  closing quote of a text that ends in such a word ('he lives in Berlin').
  It closes the quote only when a single quote is open before it and no other
  closing mark follows before the quote ends; otherwise it is an apostrophe:
    He was nothin' but trouble            → nothin’ (no quote is open)
    'Do it again' she said                → again' closes the quote
    'We were sittin' and talkin' all day,' → sittin’, talkin’; day,' closes

  Known limit: in 'Berlin' was nothin' to him, nothin' is the last closing
  mark, so it closes the quote and Berlin’ becomes an apostrophe.

  Implementation note
  Each paragraph is scanned on its own. A mark's role is read from its
  neighbours, see opening and closing in ./shapes.js. In-word marks
  (It's) are neither.

  @param {string} string: input text for identification
  @returns {string} output with identified contractions as apostrophes
*/
export function identifyContractedEnds(string) {
  return string.split("\n").map(identifyContractedEndsInParagraph).join("\n");
}

const singleQuoteMarks = base.singleQuoteAdepts.split("|");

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
  It’s a'nice' saying. → It’s a 'nice' saying.

  A mark between two letters reads as an in-word apostrophe (don’t, O’Neill,
  c’est), so the glued opening of a quote would be taken for one. It is read
  as a quote only when all of these hold:
  [1] it opens a single quoted word: the word after it ends in a single mark
      that is not followed by a letter or a digit
  [2] that word is not a contraction tail (t, s, d, m, ll, re, ve), so
      can't' or it's' are never split
  [3] no single quote is open before it on the line, so 'I met O'Neill' and
      'I don't' keep their apostrophes

  Only a one-word quote is caught: reaching further would read
  He's in the boys' room as a quote. A glued closing mark ('nice'saying) is
  left alone: it looks exactly like don't, cat's or O'Neill.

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
  Whether a single quote opened before `offset` on the line is still open,
  judged by the marks' shapes (see classifySingleMark).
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
  Identify in-word contractions as apostrophes

  Examples
  Don’t, I’m, O’Doole, 69’ers,…

  Implementation note
  "ʼ" MLA (U+02BC) is a letter to \p{L}, so it is kept out of both neighbours. It may
  still be the contraction mark (Paulʼs → Paul’s), but in a run such as
  `wordʼʼ` one U+02BC must not pass for the letter beside the other: the run
  is a double quote.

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

  Example
  in ’70s, the ’90s, Q1 ’23

  Assumptions and Limitations
  Only the two shapes that cannot be a quote are identified here:
  [1] a decade, '90s, which takes precedence over any quote reading
  [2] a year after a quarter or a similar code, Q1 '23, which would otherwise
      read as a wrongly spaced prime (12 '45″)

  Any other contracted year, INCHEBA '89, is left to pairing: if a mark later
  on the line closes it, it is a quote ('90 bottles' → ‘90 bottles’); if not,
  it is unpaired and degrades to an apostrophe (INCHEBA ’89).
  See Single marks need evidence to close in ./pairing.js.

  Exceptions
  12 '45″ // when there is a wrongly spaced feet

  @param {string} string: input text for identification
  @returns {string} output with identified contractions as apostrophes
*/
export function identifyContractedYears(string) {
  // [1] decades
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

  // [2] a year after a capital letter and a digit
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
  Identify the modifier letter apostrophe (U+02BC) as itself

  Example
  ta de jesʼ take → ta de jesʼ take
  kincʼa → kincʼa
  'ta de jesʼ take vidil' → ‚ta de jesʼ take vidil‘

  Scope
  U+02BC is on no keyboard layout, so it is typed on purpose almost only in
  transliteration, where it follows a letter: inside a word (kincʼa) or at its
  end (jesʼ, kedysʼ). Only those positions are identified. Anywhere else, e.g.
  at the start of a word, it is far more likely a mistyped quote, and it is
  left as a single quote adept for the rest of the algorithm.

  \p{L} matches U+02BC itself (category Lm), so the preceding letter excludes
  it explicitly.

  Ordering
  Runs right after identifyContractedAnd, which claims the mark in rock ’nʼ roll
  for an apostrophe, and before the other contraction identifiers, which would
  otherwise turn an in-word or word-final U+02BC into ’ (Paulʼs, nottinʼ).

  Runs of two or more are left alone: base.doubleQuoteAdepts treats a run of adepts as a double quote, which is the sloppy-input case that rule exists for, so wordʼʼ stays a double quote candidate.

  @param {string} string: input text for identification
  @returns {string} output with a modifier letter apostrophe after a letter identified
*/
export function identifyModifierApostrophe(string) {
  return string.replace(/(?<!ʼ)(?<=\p{L})ʼ(?!ʼ)/gu, m.mla);
}

//

/**
  Identify residual apostrophes

  Finds remaining single quote adepts and changes them to apostrophes.

  A single mark that pairing left unpaired ends up here, whichever way it
  faces: an unpaired opening (’word) and an unpaired closing (word’) both
  become an apostrophe, so they need not be told apart.

  Limitation
  This function runs as last in the row identification function as it catches what’s left.

  @param {string} string: input text for identification
  @returns {string} output with identified single quote pairs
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
