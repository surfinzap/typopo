import {
  removeExtraPunctuationBeforeQuotes,
  removeExtraPunctuationAfterQuotes,
  removeExtraSpacesAroundQuotes,
  addSpaceBeforeOpeningOuterQuote,
  addSpaceAfterClosingOuterQuote,
  fixDirectSpeechIntro,
  fixQuotedWordPunctuation,
  fixQuotedSentencePunctuation,
} from "../../../src/modules/punctuation/quotes/surroundings.js";
import { fixQuotes } from "../../../src/modules/punctuation/quotes.js";
import { createTestSuite, expandPairVariants, transformTestSet, t, q } from "../../test-utils.js";
import { transformDoubleQuoteSet, expandGroups } from "./helpers.js";
import Locale, { supportedLocales } from "../../../src/locale/locale.js";

/*
  Cases here are written once, with q.o / q.c for the quote pair under test, and
  expanded into variants by expandPairVariants():
  - unit tests run each function with the outer pair and with the inner pair
  - module tests run fixQuotes with the pair at the top level, nested inside the
    outer pair, and typed with plain marks
  See pairVariants in ../../test-utils.js for the full list.
*/

/* The quote pairs for a locale, as ../../../src/modules/punctuation/quotes/surroundings.js expects them */
function outerPair(localeName) {
  const locale = new Locale(localeName);
  return { open: locale.openingOuterQuote, close: locale.closingOuterQuote };
}

function innerPair(localeName) {
  const locale = new Locale(localeName);
  return { open: locale.openingInnerQuote, close: locale.closingInnerQuote };
}

const pairs = { outer: outerPair, inner: innerPair };

/*
  The typedSwapped options that mirror a nested variant's: the same frame and
  overrides, with the outer pair of the frame typed as plain single marks, so
  'a "b" c' is held to the same answer as “a ‘b’ c”
*/
function swappedFrom(nested = {}) {
  const [before, after] = nested.frame ?? [t.ooq, t.coq];
  return {
    ...nested,
    frame: {
      input:    [before.split(t.ooq).join("'"), after.split(t.coq).join("'")],
      expected: [before, after],
    },
  };
}

//

const fixQuotedWordPunctuationModuleSet = {
  /*
  Related source: https://cmosshoptalk.com/2020/10/20/commas-and-periods-with-quotation-marks/

  Fix the punctuation around a quoted word accordingly:
  - move periods `.`, commas `,`, semicolons `;`, colons `:` outside the quoted word (e.g., “word.” → “word”.)
  - keep the position of `!`, `?`, and `…` as is (ambiguous context; we would need contextual information for proper placement: “Wow!” vs. Have you heard about the “bird”?)
  */

  // Single word with period
  [`${q.o}word.${q.c}`]:                       `${q.o}word${q.c}.`,
  [`Look for ${q.o}word.${q.c} In the text.`]: `Look for ${q.o}word${q.c}. In the text.`,
  [`Look for ${q.o}Ian.${q.c} In the text.`]:  `Look for ${q.o}Ian${q.c}. In the text.`,

  // Single word with comma
  [`${q.o}word,${q.c}`]:                     `${q.o}word${q.c},`,
  [`He said ${q.o}hello,${q.c} then left.`]: `He said ${q.o}hello${q.c}, then left.`,

  // Single word with semicolon
  [`${q.o}word;${q.c}`]:                    `${q.o}word${q.c};`,
  [`He used ${q.o}code;${q.c} it worked.`]: `He used ${q.o}code${q.c}; it worked.`,

  // Single word with colon
  [`${q.o}word:${q.c}`]:                           `${q.o}word${q.c}:`,
  [`Consider ${q.o}refactoring:${q.c} it helps.`]: `Consider ${q.o}refactoring${q.c}: it helps.`,

  // Numbers
  [`Version ${q.o}2.0.${q.c} is out.`]:     `Version ${q.o}2.0${q.c}. is out.`,
  [`In ${q.o}2020,${q.c} things changed.`]: `In ${q.o}2020${q.c}, things changed.`,
  [`Number ${q.o}42;${q.c} the answer.`]:   `Number ${q.o}42${q.c}; the answer.`,

  // Hyphenated words
  [`Use ${q.o}well-known.${q.c} for clarity.`]:        `Use ${q.o}well-known${q.c}. for clarity.`,
  [`The ${q.o}state-of-the-art,${q.c} approach.`]:     `The ${q.o}state-of-the-art${q.c}, approach.`,
  [`Try ${q.o}open-source;${q.c} it${t.apos}s free.`]: `Try ${q.o}open-source${q.c}; it${t.apos}s free.`,
};

/*
  An apostrophe inside the quoted word. Pipeline only: fixQuotes places
  apostrophes after this rule (placeApostrophes), so the rule never sees one.
  Given a placed apostrophe, as a unit test would, en-us inner quotes could
  not tell it from the closing quote (both ’).
*/
const fixQuotedWordPunctuationApostropheSet = {
  // Contracted words
  [`Say ${q.o}don${t.apos}t;${q.c} be firm.`]: `Say ${q.o}don${t.apos}t${q.c}; be firm.`,

  // Combinations with numbers and contractions (e.g., 69'ers)
  [`The ${q.o}69${t.apos}ers.${q.c} were famous.`]: `The ${q.o}69${t.apos}ers${q.c}. were famous.`,
  [`Those ${q.o}90${t.apos}s,${q.c} good times.`]:  `Those ${q.o}90${t.apos}s${q.c}, good times.`,
};

const fixQuotedWordPunctuationPipelineSet = {
  ...fixQuotedWordPunctuationModuleSet,
  ...fixQuotedWordPunctuationApostropheSet,
};

const fixQuotedWordPunctuationUnitSet = {
  // False positives - multiple words (should NOT be fixed in this function)
  [`She said ${q.o}hello world.${q.c} and left.`]:  `She said ${q.o}hello world.${q.c} and left.`,
  [`I heard ${q.o}good morning,${q.c} from her.`]:  `I heard ${q.o}good morning,${q.c} from her.`,
  // the same, with a non-breaking space
  [`I heard ${q.o}good morning,${q.c} from her.`]:  `I heard ${q.o}good morning,${q.c} from her.`,
  [`The ${q.o}quick brown fox;${q.c} jumps.`]:      `The ${q.o}quick brown fox;${q.c} jumps.`,
  [`The ${q.o}quick brown fox${q.c}; jumps.`]:      `The ${q.o}quick brown fox${q.c}; jumps.`,
  [`Note ${q.o}some important thing:${q.c} here.`]: `Note ${q.o}some important thing:${q.c} here.`,

  // False positives - exclamation and question marks (should NOT be fixed)
  [`The ${q.o}Wow!${q.c} was loud.`]:         `The ${q.o}Wow!${q.c} was loud.`,
  [`The ${q.o}Wow${q.c}! was loud.`]:         `The ${q.o}Wow${q.c}! was loud.`,
  [`She asked ${q.o}Why?${q.c} repeatedly.`]: `She asked ${q.o}Why?${q.c} repeatedly.`,
  [`She asked ${q.o}Why${q.c}? repeatedly.`]: `She asked ${q.o}Why${q.c}? repeatedly.`,

  // False positives - regnal numbers
  [`Byl to Karel ${q.o}IV.${q.c}, ktery`]: `Byl to Karel ${q.o}IV.${q.c}, ktery`,
  // the same, with a non-breaking space before the quote
  [`Byl to Karel ${q.o}IV.${q.c}, ktery`]: `Byl to Karel ${q.o}IV.${q.c}, ktery`,

  // False positives - already correct
  [`The ${q.o}word${q.c}. is correct.`]:     `The ${q.o}word${q.c}. is correct.`,
  [`He said ${q.o}hello${q.c}, then left.`]: `He said ${q.o}hello${q.c}, then left.`,
};

const fixQuotedWordPunctuationVariants = {
  outer:  {},
  nested: {
    /*
      A quoted word that fills the whole outer quote: the inner pass moves the
      punctuation out of the inner pair, then the outer pass reads the inner
      pair as one quoted word and moves it out of the outer pair too.
    */
    overrides: {
      [`${q.o}word.${q.c}`]: `${t.ooq}${t.oiq}word${t.ciq}${t.coq}.`,
      [`${q.o}word,${q.c}`]: `${t.ooq}${t.oiq}word${t.ciq}${t.coq},`,
      [`${q.o}word;${q.c}`]: `${t.ooq}${t.oiq}word${t.ciq}${t.coq};`,
      [`${q.o}word:${q.c}`]: `${t.ooq}${t.oiq}word${t.ciq}${t.coq}:`,
    },
  },
  typedSingle: {},
};

const fixQuotedWordPunctuationModuleVariants = {
  ...fixQuotedWordPunctuationVariants,
  typedSwapped: swappedFrom(fixQuotedWordPunctuationVariants.nested),
};

Object.entries(pairs).forEach(([pairName, pairOf]) => {
  supportedLocales.forEach((localeName) => {
    createTestSuite(
      `Fix punctuation placement for single-word quoted content (${pairName} pair)`,
      transformTestSet(
        expandPairVariants(
          { ...fixQuotedWordPunctuationUnitSet, ...fixQuotedWordPunctuationModuleSet },
          { [pairName]: {} }
        ),
        localeName
      ),
      (text) => fixQuotedWordPunctuation(text, pairOf(localeName)),
      {},
      null,
      localeName
    );
  });
});

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Fix punctuation placement for single-word quoted content, in the pipeline",
    {},
    null,
    transformTestSet(
      expandPairVariants(
        fixQuotedWordPunctuationPipelineSet,
        fixQuotedWordPunctuationModuleVariants
      ),
      localeName
    ),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

//

/*
  Related source: https://cmosshoptalk.com/2020/10/20/commas-and-periods-with-quotation-marks/

  Fix the punctuation around a quoted sentence or fragment accordingly:
  - move periods `.`, commas `,`, ellipses `…`, exclamation `!` and question marks `?` inside the quoted part
  - move colons `:` and semicolons `;` outside the quoted part

  Nested inside the outer quote, a quoted part that ends the outer quote keeps
  its terminal punctuation outside: “It can be a ‘quoted fragment’.”

  Each group says how its cases nest: `frame` places them mid-sentence in the
  outer quote, otherwise they end it.
*/

/* Frame a case inside the outer quote, with text before and after it */
function insideOuter(before, after) {
  return [`${t.ooq}${before}`, `${after}${t.coq}`];
}

const fixQuotedSentencePunctuationGroups = {
  fragmentAtTheEndOfSentence: {
    cases: {
      [`It can be a ${q.o}quoted fragment${q.c}.`]: `It can be a ${q.o}quoted fragment.${q.c}`,
      [`It can be a ${q.o}quoted fragment${q.c},`]: `It can be a ${q.o}quoted fragment,${q.c}`,
      [`It can be a ${q.o}quoted fragment${q.c}!`]: `It can be a ${q.o}quoted fragment!${q.c}`,
      [`It can be a ${q.o}quoted fragment${q.c}?`]: `It can be a ${q.o}quoted fragment?${q.c}`,
      [`It can be a ${q.o}quoted fragment${q.c}…`]: `It can be a ${q.o}quoted fragment…${q.c}`,

      // nbsp
      [`It can be ${q.o}a banana${q.c}.`]: `It can be ${q.o}a banana.${q.c}`,
    },
    nested: { frame: insideOuter("", " fill") },
  },

  quotedSentence: {
    cases: {
      [`${q.o}Fully quoted sentence${q.c}.`]: `${q.o}Fully quoted sentence.${q.c}`,
      [`${q.o}Fully quoted sentence${q.c},`]: `${q.o}Fully quoted sentence,${q.c}`,
      [`${q.o}Fully quoted sentence${q.c}!`]: `${q.o}Fully quoted sentence!${q.c}`,
      [`${q.o}Fully quoted sentence${q.c}?`]: `${q.o}Fully quoted sentence?${q.c}`,
      [`${q.o}Fully quoted sentence${q.c}…`]: `${q.o}Fully quoted sentence…${q.c}`,
    },
    nested: { frame: insideOuter("fill ", " fill") },
  },

  lessCommonBoundaries: {
    cases: {
      [`${q.o}(Fully) quoted sentence${q.c}.`]: `${q.o}(Fully) quoted sentence.${q.c}`,
      [`${q.o}Fully quoted (sentence)${q.c}.`]: `${q.o}Fully quoted (sentence).${q.c}`,
    },
    nested: {
      // ending the outer quote, the period stays outside the inner pair
      overrides: {
        [`${q.o}(Fully) quoted sentence${q.c}.`]: `${t.ooq}${t.oiq}(Fully) quoted sentence${t.ciq}.${t.coq}`,
        [`${q.o}Fully quoted (sentence)${q.c}.`]: `${t.ooq}${t.oiq}Fully quoted (sentence)${t.ciq}.${t.coq}`,
      },
    },
  },

  consecutiveQuotes: {
    // false positive
    cases: {
      [`${q.o}word${q.c} ${q.o}word${q.c},`]: `${q.o}word${q.c} ${q.o}word${q.c},`,
    },
    nested: { frame: insideOuter("fill ", " fill.") },
  },

  colonAndSemicolon: {
    // placed outside the quotes
    cases: {
      [`${q.o}quoted fragment:${q.c} sentence continues`]:   `${q.o}quoted fragment${q.c}: sentence continues`,
      [`${q.o}quoted fragment;${q.c} sentence continues`]:   `${q.o}quoted fragment${q.c}; sentence continues`,
      [`${q.o}(quoted) fragment:${q.c} sentence continues`]: `${q.o}(quoted) fragment${q.c}: sentence continues`,
      [`${q.o}quoted (fragment);${q.c} sentence continues`]: `${q.o}quoted (fragment)${q.c}; sentence continues`,
    },
  },

  correctPlacement: {
    cases: {
      [`It can be a ${q.o}quoted fragment.${q.c}`]: `It can be a ${q.o}quoted fragment.${q.c}`,
      [`It can be a ${q.o}quoted fragment,${q.c}`]: `It can be a ${q.o}quoted fragment,${q.c}`,
      [`It can be a ${q.o}quoted fragment!${q.c}`]: `It can be a ${q.o}quoted fragment!${q.c}`,
      [`It can be a ${q.o}quoted fragment?${q.c}`]: `It can be a ${q.o}quoted fragment?${q.c}`,
      [`It can be a ${q.o}quoted fragment…${q.c}`]: `It can be a ${q.o}quoted fragment…${q.c}`,
    },
    nested: {
      // ending the outer quote, terminal punctuation moves outside the inner pair; a comma stays
      overrides: {
        [`It can be a ${q.o}quoted fragment.${q.c}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment${t.ciq}.${t.coq}`,
        [`It can be a ${q.o}quoted fragment!${q.c}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment${t.ciq}!${t.coq}`,
        [`It can be a ${q.o}quoted fragment?${q.c}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment${t.ciq}?${t.coq}`,
        [`It can be a ${q.o}quoted fragment…${q.c}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment${t.ciq}…${t.coq}`,
      },
    },
  },
};

/* Unit tests only: what fixQuotedSentencePunctuation leaves to fixQuotedWordPunctuation or skips */
const fixQuotedSentencePunctuationUnitGroup = {
  cases: {
    // Exception. skip fixing name with regnal number
    [`It was ${q.o}Charles IV${q.c},`]: `It was ${q.o}Charles IV${q.c},`,
    [`It was ${q.o}Charles IV${q.c},`]: `It was ${q.o}Charles IV${q.c},`,

    // False positives - single word (should NOT be fixed in this function)
    [`Look for ${q.o}word.${q.c} In the text.`]: `Look for ${q.o}word.${q.c} In the text.`,
    [`${q.o}word.${q.c}`]:                       `${q.o}word.${q.c}`,
  },
  nested: {
    // ending the outer quote, the period moves outside the inner pair, even for a single word
    overrides: {
      [`${q.o}word.${q.c}`]: `${t.ooq}${t.oiq}word${t.ciq}.${t.coq}`,
    },
  },
};

/*
  Punctuation after the later of two quotes is placed by that quote alone: a
  single word keeps it outside, whatever comes before
*/
const laterQuotePunctuationSet = {
  [`Is it "yes", or "no".`]:       `Is it ${t.ooq}yes${t.coq}, or ${t.ooq}no${t.coq}.`,
  [`Is it 'yes', or 'no'.`]:       `Is it ${t.ooq}yes${t.coq}, or ${t.ooq}no${t.coq}.`,
  [`Is it "yes", or "no", then?`]: `Is it ${t.ooq}yes${t.coq}, or ${t.ooq}no${t.coq}, then?`,
  [`Is it "2", or "3".`]:          `Is it ${t.ooq}2${t.coq}, or ${t.ooq}3${t.coq}.`,
  [`Is it '2', or '3'.`]:          `Is it ${t.ooq}2${t.coq}, or ${t.ooq}3${t.coq}.`,
  [`Is it "yes", or "3".`]:        `Is it ${t.ooq}yes${t.coq}, or ${t.ooq}3${t.coq}.`,
  [`Is it "big dog", or "cat".`]:  `Is it ${t.ooq}big dog,${t.coq} or ${t.ooq}cat${t.coq}.`,
  [`"Been there". Then "left".`]:  `${t.ooq}Been there.${t.coq} Then ${t.ooq}left${t.coq}.`,
  [`Is it "yes" or
only "no".`]:                      `Is it ${t.ooq}yes${t.coq} or
only ${t.ooq}no${t.coq}.`,
};

/* Nested only: no counterpart at the top level */
const fixQuotedSentencePunctuationNestedSet = {
  // terminal punctuation moves outside when the quoted fragment ends the outer quote
  [`${t.ooq}Sentence ${t.oiq}quoted fragment.${t.ciq}${t.coq}`]: `${t.ooq}Sentence ${t.oiq}quoted fragment${t.ciq}.${t.coq}`,
  [`${t.ooq}Sentence ${t.oiq}quoted fragment!${t.ciq}${t.coq}`]: `${t.ooq}Sentence ${t.oiq}quoted fragment${t.ciq}!${t.coq}`,

  // a fragment's own !, ? or … stays inside, the sentence's period outside
  [`${t.ooq}It can be a ${t.oiq}quoted fragment!${t.ciq}.${t.coq}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment!${t.ciq}.${t.coq}`,
  [`${t.ooq}It can be a ${t.oiq}quoted fragment?${t.ciq}.${t.coq}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment?${t.ciq}.${t.coq}`,
  [`${t.ooq}It can be a ${t.oiq}quoted fragment…${t.ciq}.${t.coq}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment…${t.ciq}.${t.coq}`,

  // nbsp
  [`${t.ooq}It can be ${t.oiq}a banana${t.ciq}, right.${t.coq}`]: `${t.ooq}It can be ${t.oiq}a banana,${t.ciq} right.${t.coq}`,
};

/*
  An apostrophe before punctuation, after an inner pair: the punctuation stays
  after the apostrophe. In en-us the apostrophe and the closing inner quote
  are both ’, so the inner pair's rule must not see a placed apostrophe.
*/
const apostropheAfterInnerPairSet = {
  [`"She read 'Hamlet' at the Joneses'. Then she left."`]: `${t.ooq}She read ${t.oiq}Hamlet${t.ciq} at the Joneses${t.apos}. Then she left.${t.coq}`,
  [`"She read 'Hamlet' at the Joneses', then left."`]:     `${t.ooq}She read ${t.oiq}Hamlet${t.ciq} at the Joneses${t.apos}, then left.${t.coq}`,
  [`"She read 'Hamlet' at the Joneses'! Then she left."`]: `${t.ooq}She read ${t.oiq}Hamlet${t.ciq} at the Joneses${t.apos}! Then she left.${t.coq}`,
};

/* Both kinds typed: the outer pair's rule, with an inner pair inside */
const fixQuotedSentencePunctuationCombinationSet = {
  [`${t.ooq}Sentence ${t.oiq}quoted fragment${t.ciq}${t.coq}.`]: `${t.ooq}Sentence ${t.oiq}quoted fragment${t.ciq}.${t.coq}`,
};

const sentenceGroups = Object.values(fixQuotedSentencePunctuationGroups);

const fixQuotedSentencePunctuationModuleSet = {
  ...expandGroups(
    sentenceGroups.map((group) => ({ ...group, typedSwapped: swappedFrom(group.nested) })),
    ["outer", "nested", "typedSingle", "typedSwapped"]
  ),
  ...fixQuotedSentencePunctuationNestedSet,
  ...fixQuotedSentencePunctuationCombinationSet,
  ...apostropheAfterInnerPairSet,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Fix punctuation placement for quoted sentence or fragment (outer pair)",
    transformTestSet(
      {
        ...expandGroups([...sentenceGroups, fixQuotedSentencePunctuationUnitGroup], ["outer"]),
        ...fixQuotedSentencePunctuationCombinationSet,
      },
      localeName
    ),
    (text) => fixQuotedSentencePunctuation(text, outerPair(localeName)),
    {},
    null,
    localeName
  );

  createTestSuite(
    "Fix punctuation placement for quoted sentence or fragment (inner pair, nested)",
    transformTestSet(
      {
        ...expandGroups([...sentenceGroups, fixQuotedSentencePunctuationUnitGroup], ["nested"]),
        ...fixQuotedSentencePunctuationNestedSet,
      },
      localeName
    ),
    (text) =>
      fixQuotedSentencePunctuation(
        text,
        innerPair(localeName),
        new Locale(localeName).closingOuterQuote
      ),
    {},
    null,
    localeName
  );

  createTestSuite(
    "Fix punctuation placement for quoted sentence or fragment, in the pipeline",
    {},
    null,
    transformTestSet(fixQuotedSentencePunctuationModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

//

/* Unit tests only; the pipeline runs these for every kind, see the pipeline cases below */
const fixDirectSpeechIntroSet = {
  // Problem Type 1: Using hyphen, en dash, or em dash instead of proper introduction

  // Hyphen with spaces
  [`She said - ${t.ooq}Hello${t.coq} - and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said - ${t.ooq}Hello${t.coq} and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said -${t.ooq}Hello${t.coq} - and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said-${t.ooq}Hello${t.coq} - and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // En dash with spaces
  [`She said – ${t.ooq}Hello${t.coq} – and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said – ${t.ooq}Hello${t.coq} and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said –${t.ooq}Hello${t.coq} – and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said–${t.ooq}Hello${t.coq} – and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // Em dash with spaces
  [`She said — ${t.ooq}Hello${t.coq} — and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said — ${t.ooq}Hello${t.coq} and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said —${t.ooq}Hello${t.coq} — and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said—${t.ooq}Hello${t.coq} — and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // Problem Type 2: Combination of proper and wrong direct speech introduction

  // Colon/comma + hyphen
  [`She said: - ${t.ooq}Hello${t.coq} - and left.`]:                      `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said: -${t.ooq}Hello${t.coq} - and left.`]:                       `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:- ${t.ooq}Hello${t.coq} - and left.`]:                       `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:-${t.ooq}Hello${t.coq} - and left.`]:                        `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said${t.directSpeechIntro} - ${t.ooq}Hello${t.coq} - and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // Colon/comma + en dash
  [`She said: – ${t.ooq}Hello${t.coq} – and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said: –${t.ooq}Hello${t.coq} – and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:– ${t.ooq}Hello${t.coq} – and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:–${t.ooq}Hello${t.coq} – and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // Colon/comma + em dash
  [`She said: — ${t.ooq}Hello${t.coq} — and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said: —${t.ooq}Hello${t.coq} — and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:— ${t.ooq}Hello${t.coq} — and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:—${t.ooq}Hello${t.coq} — and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // Problem Type 3: Extra spaces between introduction and quote

  [`She said:${t.ooq}Hello${t.coq} and left.`]:      `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said,${t.ooq}Hello${t.coq} and left.`]:      `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:  ${t.ooq}Hello${t.coq} and left.`]:    `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:   ${t.ooq}Hello${t.coq} and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:    ${t.ooq}Hello${t.coq} and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said:     ${t.ooq}Hello${t.coq} and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said,     ${t.ooq}Hello${t.coq} and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // Combination: wrong intro + extra spaces
  [`She said: -  ${t.ooq}Hello${t.coq} - and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said: –   ${t.ooq}Hello${t.coq} – and left.`]:  `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said: —    ${t.ooq}Hello${t.coq} — and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // Multiple spaces around dashes
  [`She said  -  ${t.ooq}Hello${t.coq}  -  and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said  –  ${t.ooq}Hello${t.coq}  –  and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
  [`She said  —  ${t.ooq}Hello${t.coq}  —  and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,

  // Edge cases: No ending sentence (quote at end)
  [`She said - ${t.ooq}Hello${t.coq}`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq}`,
  [`She said – ${t.ooq}Hello${t.coq}`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq}`,
  [`She said — ${t.ooq}Hello${t.coq}`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq}`,

  // // Varied content between quotes: punctuation, numbers, special chars, etc.
  [`She said - ${t.ooq}Hello, world!${t.coq} - and left.`]:         `She said${t.directSpeechIntro} ${t.ooq}Hello, world!${t.coq} and left.`,
  [`She said - ${t.ooq}Hello! How are you?${t.coq} - and left.`]:   `She said${t.directSpeechIntro} ${t.ooq}Hello! How are you?${t.coq} and left.`,
  // [`She said – ${t.ooq}It${t.apos}s 12″ × 12″.${t.coq} – and left.`]: `She said${t.directSpeechIntro} ${t.ooq}It${t.apos}s 12″ × 12″.${t.coq} and left.`,
  [`She said — ${t.ooq}Numbers: 123, 456.78…${t.coq} — and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Numbers: 123, 456.78…${t.coq} and left.`,

  [`She said — ${t.ooq}URL: http://example.com/path${t.coq} — and left.`]:                                                                              `She said${t.directSpeechIntro} ${t.ooq}URL: http://example.com/path${t.coq} and left.`,
  [`She said - ${t.ooq}Email: test@example.com${t.coq} - and left.`]:                                                                                   `She said${t.directSpeechIntro} ${t.ooq}Email: test@example.com${t.coq} and left.`,
  [`She said – ${t.ooq}Quote with: colon, semicolon; comma, dot.${t.coq} – and left.`]:                                                                 `She said${t.directSpeechIntro} ${t.ooq}Quote with: colon, semicolon; comma, dot.${t.coq} and left.`,
  [`She said — ${t.ooq}A very long sentence with many words and punctuation marks, including commas, periods, and other symbols!${t.coq} — and left.`]: `She said${t.directSpeechIntro} ${t.ooq}A very long sentence with many words and punctuation marks, including commas, periods, and other symbols!${t.coq} and left.`,

  // Edge cases: Paragraph starts with a quote introduced with a dash
  [`- ${t.ooq}Hello${t.coq} - she said.`]:   `${t.ooq}Hello${t.coq} she said.`,
  [`-${t.ooq}Hello${t.coq} - she said.`]:    `${t.ooq}Hello${t.coq} she said.`,
  [` - ${t.ooq}Hello${t.coq} - she said.`]:  `${t.ooq}Hello${t.coq} she said.`,
  [`-   ${t.ooq}Hello${t.coq} - she said.`]: `${t.ooq}Hello${t.coq} she said.`,
  [`– ${t.ooq}Hello${t.coq} – she said.`]:   `${t.ooq}Hello${t.coq} she said.`,
  [`— ${t.ooq}Hello${t.coq} — she said.`]:   `${t.ooq}Hello${t.coq} she said.`,

  // Edge cases: The following quoted sentence is introduced with a dash
  [`ends. - ${t.ooq}Hello${t.coq} - she said.`]:   `ends. ${t.ooq}Hello${t.coq} she said.`,
  [`ends. -${t.ooq}Hello${t.coq} - she said.`]:    `ends. ${t.ooq}Hello${t.coq} she said.`,
  [`ends.  - ${t.ooq}Hello${t.coq} - she said.`]:  `ends. ${t.ooq}Hello${t.coq} she said.`,
  [`ends. -   ${t.ooq}Hello${t.coq} - she said.`]: `ends. ${t.ooq}Hello${t.coq} she said.`,
  [`ends. – ${t.ooq}Hello${t.coq} – she said.`]:   `ends. ${t.ooq}Hello${t.coq} she said.`,
  [`ends. — ${t.ooq}Hello${t.coq} — she said.`]:   `ends. ${t.ooq}Hello${t.coq} she said.`,
  [`ends? - ${t.ooq}Hello${t.coq} - she said.`]:   `ends? ${t.ooq}Hello${t.coq} she said.`,
  [`ends? -${t.ooq}Hello${t.coq} - she said.`]:    `ends? ${t.ooq}Hello${t.coq} she said.`,
  [`ends?  - ${t.ooq}Hello${t.coq} - she said.`]:  `ends? ${t.ooq}Hello${t.coq} she said.`,
  [`ends? -   ${t.ooq}Hello${t.coq} - she said.`]: `ends? ${t.ooq}Hello${t.coq} she said.`,
  [`ends? – ${t.ooq}Hello${t.coq} – she said.`]:   `ends? ${t.ooq}Hello${t.coq} she said.`,
  [`ends? — ${t.ooq}Hello${t.coq} — she said.`]:   `ends? ${t.ooq}Hello${t.coq} she said.`,
  [`ends! - ${t.ooq}Hello${t.coq} - she said.`]:   `ends! ${t.ooq}Hello${t.coq} she said.`,
  [`ends! -${t.ooq}Hello${t.coq} - she said.`]:    `ends! ${t.ooq}Hello${t.coq} she said.`,
  [`ends!  - ${t.ooq}Hello${t.coq} - she said.`]:  `ends! ${t.ooq}Hello${t.coq} she said.`,
  [`ends! -   ${t.ooq}Hello${t.coq} - she said.`]: `ends! ${t.ooq}Hello${t.coq} she said.`,
  [`ends! – ${t.ooq}Hello${t.coq} – she said.`]:   `ends! ${t.ooq}Hello${t.coq} she said.`,
  [`ends! — ${t.ooq}Hello${t.coq} — she said.`]:   `ends! ${t.ooq}Hello${t.coq} she said.`,
  [`ends… - ${t.ooq}Hello${t.coq} - she said.`]:   `ends… ${t.ooq}Hello${t.coq} she said.`,
  [`ends… -${t.ooq}Hello${t.coq} - she said.`]:    `ends… ${t.ooq}Hello${t.coq} she said.`,
  [`ends…  - ${t.ooq}Hello${t.coq} - she said.`]:  `ends… ${t.ooq}Hello${t.coq} she said.`,
  [`ends… -   ${t.ooq}Hello${t.coq} - she said.`]: `ends… ${t.ooq}Hello${t.coq} she said.`,
  [`ends… – ${t.ooq}Hello${t.coq} – she said.`]:   `ends… ${t.ooq}Hello${t.coq} she said.`,
  [`ends… — ${t.ooq}Hello${t.coq} — she said.`]:   `ends… ${t.ooq}Hello${t.coq} she said.`,

  // Problem Type 4: the dash before a quote at the start of a paragraph is
  // removed on any line, as at the start of the text (see Edge cases above)
  [`Intro\n- ${t.ooq}Hello${t.coq} - she said.`]:   `Intro\n${t.ooq}Hello${t.coq} she said.`,
  [`Intro\r\n– ${t.ooq}Hello${t.coq} – she said.`]: `Intro\r\n${t.ooq}Hello${t.coq} she said.`,

  // False positives: Already correct (should not change)
  [`She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`]: `She said${t.directSpeechIntro} ${t.ooq}Hello${t.coq} and left.`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Fix direct speech introduction",
    transformDoubleQuoteSet(fixDirectSpeechIntroSet, localeName),
    (text) => fixDirectSpeechIntro(text, new Locale(localeName)),
    {},
    null,
    localeName
  );
});

//

/*
  Fix direct speech introduction

  Direct speech is a top-level quote, so these run for the outer pair and for
  both kinds typed with plain marks, not nested. The unit tests for
  fixDirectSpeechIntro are above.
*/

const fixDirectSpeechIntroCases = {
  // Problem Type 1: Using hyphen, en dash, or em dash instead of proper introduction

  // Hyphen with spaces
  [`She said - ${q.o}Hello${q.c} - and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said - ${q.o}Hello${q.c} and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said -${q.o}Hello${q.c} - and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said-${q.o}Hello${q.c} - and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // En dash with spaces
  [`She said – ${q.o}Hello${q.c} – and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said – ${q.o}Hello${q.c} and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said –${q.o}Hello${q.c} – and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said–${q.o}Hello${q.c} – and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // Em dash with spaces
  [`She said — ${q.o}Hello${q.c} — and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said — ${q.o}Hello${q.c} and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said —${q.o}Hello${q.c} — and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said—${q.o}Hello${q.c} — and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // Problem Type 2: Combination of proper and wrong direct speech introduction

  // Colon/comma + hyphen
  [`She said: - ${q.o}Hello${q.c} - and left.`]:                      `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said: -${q.o}Hello${q.c} - and left.`]:                       `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:- ${q.o}Hello${q.c} - and left.`]:                       `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:-${q.o}Hello${q.c} - and left.`]:                        `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said${t.directSpeechIntro} - ${q.o}Hello${q.c} - and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // Colon/comma + en dash
  [`She said: – ${q.o}Hello${q.c} – and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said: –${q.o}Hello${q.c} – and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:– ${q.o}Hello${q.c} – and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:–${q.o}Hello${q.c} – and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // Colon/comma + em dash
  [`She said: — ${q.o}Hello${q.c} — and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said: —${q.o}Hello${q.c} — and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:— ${q.o}Hello${q.c} — and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:—${q.o}Hello${q.c} — and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // Problem Type 3: Extra spaces between introduction and quote

  [`She said:${q.o}Hello${q.c} and left.`]:      `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said,${q.o}Hello${q.c} and left.`]:      `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:  ${q.o}Hello${q.c} and left.`]:    `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:   ${q.o}Hello${q.c} and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:    ${q.o}Hello${q.c} and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said:     ${q.o}Hello${q.c} and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said,     ${q.o}Hello${q.c} and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // Combination: wrong intro + extra spaces
  [`She said: -  ${q.o}Hello${q.c} - and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said: –   ${q.o}Hello${q.c} – and left.`]:  `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said: —    ${q.o}Hello${q.c} — and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // Multiple spaces around dashes
  [`She said  -  ${q.o}Hello${q.c}  -  and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said  –  ${q.o}Hello${q.c}  –  and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
  [`She said  —  ${q.o}Hello${q.c}  —  and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,

  // Edge cases: No ending sentence (quote at end)
  [`She said - ${q.o}Hello${q.c}`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c}`,
  [`She said – ${q.o}Hello${q.c}`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c}`,
  [`She said — ${q.o}Hello${q.c}`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c}`,

  // // Varied content between quotes: punctuation, numbers, special chars, etc.
  [`She said - ${q.o}Hello, world!${q.c} - and left.`]:         `She said${t.directSpeechIntro} ${q.o}Hello, world!${q.c} and left.`,
  [`She said - ${q.o}Hello! How are you?${q.c} - and left.`]:   `She said${t.directSpeechIntro} ${q.o}Hello! How are you?${q.c} and left.`,
  // [`She said – ${q.o}It${t.apos}s 12″ × 12″.${q.c} – and left.`]: `She said${t.directSpeechIntro} ${q.o}It${t.apos}s 12″ × 12″.${q.c} and left.`,
  [`She said — ${q.o}Numbers: 123, 456.78…${q.c} — and left.`]: `She said${t.directSpeechIntro} ${q.o}Numbers: 123, 456.78…${q.c} and left.`,

  [`She said — ${q.o}URL: http://example.com/path${q.c} — and left.`]:                                                                              `She said${t.directSpeechIntro} ${q.o}URL: http://example.com/path${q.c} and left.`,
  [`She said - ${q.o}Email: test@example.com${q.c} - and left.`]:                                                                                   `She said${t.directSpeechIntro} ${q.o}Email: test@example.com${q.c} and left.`,
  [`She said – ${q.o}Quote with: colon, semicolon; comma, dot.${q.c} – and left.`]:                                                                 `She said${t.directSpeechIntro} ${q.o}Quote with: colon, semicolon; comma, dot.${q.c} and left.`,
  [`She said — ${q.o}A very long sentence with many words and punctuation marks, including commas, periods, and other symbols!${q.c} — and left.`]: `She said${t.directSpeechIntro} ${q.o}A very long sentence with many words and punctuation marks, including commas, periods, and other symbols!${q.c} and left.`,

  // Edge cases: Paragraph starts with a quote introduced with a dash
  [`- ${q.o}Hello${q.c} - she said.`]:        `${q.o}Hello${q.c} she said.`,
  [`-${q.o}Hello${q.c} - she said.`]:         `${q.o}Hello${q.c} she said.`,
  [` - ${q.o}Hello${q.c} - she said.`]:       `${q.o}Hello${q.c} she said.`,
  [`-   ${q.o}Hello${q.c} - she said.`]:      `${q.o}Hello${q.c} she said.`,
  [`– ${q.o}Hello${q.c} – she said.`]:        `${q.o}Hello${q.c} she said.`,
  [`— ${q.o}Hello${q.c} — she said.`]:        `${q.o}Hello${q.c} she said.`,
  // on a later line too: a line is a paragraph
  [`Intro\n- ${q.o}Hello${q.c} - she said.`]: `Intro\n${q.o}Hello${q.c} she said.`,
  [`Intro\n— ${q.o}Hello${q.c} — she said.`]: `Intro\n${q.o}Hello${q.c} she said.`,

  // Edge cases: The following quoted sentence is introduced with a dash
  [`ends. - ${q.o}Hello${q.c} - she said.`]:   `ends. ${q.o}Hello${q.c} she said.`,
  [`ends. -${q.o}Hello${q.c} - she said.`]:    `ends. ${q.o}Hello${q.c} she said.`,
  [`ends.  - ${q.o}Hello${q.c} - she said.`]:  `ends. ${q.o}Hello${q.c} she said.`,
  [`ends. -   ${q.o}Hello${q.c} - she said.`]: `ends. ${q.o}Hello${q.c} she said.`,
  [`ends. – ${q.o}Hello${q.c} – she said.`]:   `ends. ${q.o}Hello${q.c} she said.`,
  [`ends. — ${q.o}Hello${q.c} — she said.`]:   `ends. ${q.o}Hello${q.c} she said.`,
  [`ends? - ${q.o}Hello${q.c} - she said.`]:   `ends? ${q.o}Hello${q.c} she said.`,
  [`ends? -${q.o}Hello${q.c} - she said.`]:    `ends? ${q.o}Hello${q.c} she said.`,
  [`ends?  - ${q.o}Hello${q.c} - she said.`]:  `ends? ${q.o}Hello${q.c} she said.`,
  [`ends? -   ${q.o}Hello${q.c} - she said.`]: `ends? ${q.o}Hello${q.c} she said.`,
  [`ends? – ${q.o}Hello${q.c} – she said.`]:   `ends? ${q.o}Hello${q.c} she said.`,
  [`ends? — ${q.o}Hello${q.c} — she said.`]:   `ends? ${q.o}Hello${q.c} she said.`,
  [`ends! - ${q.o}Hello${q.c} - she said.`]:   `ends! ${q.o}Hello${q.c} she said.`,
  [`ends! -${q.o}Hello${q.c} - she said.`]:    `ends! ${q.o}Hello${q.c} she said.`,
  [`ends!  - ${q.o}Hello${q.c} - she said.`]:  `ends! ${q.o}Hello${q.c} she said.`,
  [`ends! -   ${q.o}Hello${q.c} - she said.`]: `ends! ${q.o}Hello${q.c} she said.`,
  [`ends! – ${q.o}Hello${q.c} – she said.`]:   `ends! ${q.o}Hello${q.c} she said.`,
  [`ends! — ${q.o}Hello${q.c} — she said.`]:   `ends! ${q.o}Hello${q.c} she said.`,
  [`ends… - ${q.o}Hello${q.c} - she said.`]:   `ends… ${q.o}Hello${q.c} she said.`,
  [`ends… -${q.o}Hello${q.c} - she said.`]:    `ends… ${q.o}Hello${q.c} she said.`,
  [`ends…  - ${q.o}Hello${q.c} - she said.`]:  `ends… ${q.o}Hello${q.c} she said.`,
  [`ends… -   ${q.o}Hello${q.c} - she said.`]: `ends… ${q.o}Hello${q.c} she said.`,
  [`ends… – ${q.o}Hello${q.c} – she said.`]:   `ends… ${q.o}Hello${q.c} she said.`,
  [`ends… — ${q.o}Hello${q.c} — she said.`]:   `ends… ${q.o}Hello${q.c} she said.`,

  // False positives: Already correct (should not change)
  [`She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`]: `She said${t.directSpeechIntro} ${q.o}Hello${q.c} and left.`,
};

const fixDirectSpeechIntroVariants = {
  outer:       {},
  typedDouble: {},
  typedSingle: {},
};

const fixDirectSpeechIntroModuleSet = expandPairVariants(
  fixDirectSpeechIntroCases,
  fixDirectSpeechIntroVariants
);

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Fix direct speech introduction, in the pipeline",
    {},
    null,
    transformTestSet(fixDirectSpeechIntroModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

//

const removeExtraSpacesAroundDoublePrimesSet = {
  "12′ 45 ″":       "12′ 45″",
  "3° 5′ 30 ″":     "3° 5′ 30″",
  "3° 5′ 30 ″ and": "3° 5′ 30″ and",
};

/* The quote cases run in the pipeline for every kind, see Spacing around quotes below */
const removeExtraSpacesAroundQuotesSet = {
  [`${t.ooq} extra space at the beginning${t.coq}`]: `${t.ooq}extra space at the beginning${t.coq}`,
  [`${t.ooq}extra space at the end ${t.coq}`]:       `${t.ooq}extra space at the end${t.coq}`,
  [`${t.ooq}Sentence and… ${t.coq}`]:                `${t.ooq}Sentence and…${t.coq}`,

  ...removeExtraSpacesAroundDoublePrimesSet,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Remove extra spaces around quotes and primes",
    transformDoubleQuoteSet(removeExtraSpacesAroundQuotesSet, localeName),
    (text) => removeExtraSpacesAroundQuotes(text, new Locale(localeName)),
    transformDoubleQuoteSet(removeExtraSpacesAroundDoublePrimesSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

/* Unit tests only; the pipeline runs these for every kind, see Spacing around quotes below */
const addSpaceBeforeOpeningOuterQuoteSet = {
  [`It’s a very ${t.ooq}nice${t.coq} saying.`]:               `It’s a very ${t.ooq}nice${t.coq} saying.`,
  [`It’s a${t.ooq}nice${t.coq} saying.`]:                     `It’s a ${t.ooq}nice${t.coq} saying.`, //add nbsp;
  [`An unquoted sentence.${t.ooq}And a quoted one.${t.coq}`]: `An unquoted sentence. ${t.ooq}And a quoted one.${t.coq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Add a missing space before a left double quote",
    transformDoubleQuoteSet(addSpaceBeforeOpeningOuterQuoteSet, localeName),
    (text) => addSpaceBeforeOpeningOuterQuote(text, new Locale(localeName)),
    {},
    null,
    localeName
  );
});

/* Unit tests only; the pipeline runs these for every kind, see Spacing around quotes below */
const addSpaceAfterClosingOuterQuoteSet = {
  [`It’s a ${t.ooq}nice${t.coq}saying.`]:                     `It’s a ${t.ooq}nice${t.coq} saying.`,
  [`${t.ooq}A quoted sentence.${t.coq}And an unquoted one.`]: `${t.ooq}A quoted sentence.${t.coq} And an unquoted one.`,
  [`${t.ooq}A quoted sentence!${t.coq}And an unquoted one.`]: `${t.ooq}A quoted sentence!${t.coq} And an unquoted one.`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Add a missing space after a right double quote",
    transformDoubleQuoteSet(addSpaceAfterClosingOuterQuoteSet, localeName),
    (text) => addSpaceAfterClosingOuterQuote(text, new Locale(localeName)),
    {},
    null,
    localeName
  );
});

//

/*
  Spacing around quotes

  Remove extra spaces inside the pair, add a missing space before the opening
  and after the closing mark. Top-level variants only. The unit tests, and the
  double prime cases, are above.
*/

const quoteSpacingCases = {
  // extra spaces inside the pair
  [`${q.o} extra space at the beginning${q.c}`]: `${q.o}extra space at the beginning${q.c}`,
  [`${q.o}extra space at the end ${q.c}`]:       `${q.o}extra space at the end${q.c}`,
  [`${q.o}Sentence and… ${q.c}`]:                `${q.o}Sentence and…${q.c}`,

  // a missing space before the opening mark
  [`It’s a very ${q.o}nice${q.c} saying.`]:               `It’s a very ${q.o}nice${q.c} saying.`,
  [`It’s a${q.o}nice${q.c} saying.`]:                     `It’s a ${q.o}nice${q.c} saying.`,
  [`An unquoted sentence.${q.o}And a quoted one.${q.c}`]: `An unquoted sentence. ${q.o}And a quoted one.${q.c}`,

  // a missing space after the closing mark
  [`It’s a ${q.o}nice${q.c}saying.`]:                     `It’s a ${q.o}nice${q.c} saying.`,
  [`${q.o}A quoted sentence.${q.c}And an unquoted one.`]: `${q.o}A quoted sentence.${q.c} And an unquoted one.`,
  [`${q.o}A quoted sentence!${q.c}And an unquoted one.`]: `${q.o}A quoted sentence!${q.c} And an unquoted one.`,
};

const quoteSpacingVariants = {
  outer:       {},
  typedDouble: {},
  typedSingle: {
    overrides: {
      /*
        Won't fix: a glued closing mark (e's) looks exactly like an in-word
        apostrophe (don't, cat's, O'Neill), see addSpaceBeforeGluedSingleQuote
      */
      [`It’s a ${q.o}nice${q.c}saying.`]: null,
    },
  },
};

const quoteSpacingModuleSet = expandPairVariants(quoteSpacingCases, quoteSpacingVariants);

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Fix spacing around quotes, in the pipeline",
    {},
    null,
    transformTestSet(quoteSpacingModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

//

/* Unit tests only; the pipeline cases follow below */
const removePunctuationBeforeQuotesUnitSet = {
  /* extra comma after terminal punctuation, 
     as it it happens in direct speech */
  [`${t.ooq}Hey!,${t.coq} she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?,${t.coq} she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.,${t.coq} she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey:,${t.coq} she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;,${t.coq} she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,,${t.coq} she said`]: `${t.ooq}Hey,${t.coq} she said`,

  [`${t.ooq}Hey!:${t.coq} she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?:${t.coq} she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.:${t.coq} she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey::${t.coq} she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;:${t.coq} she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,:${t.coq} she said`]: `${t.ooq}Hey,${t.coq} she said`,

  [`${t.ooq}Hey!;${t.coq} she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?;${t.coq} she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.;${t.coq} she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey:;${t.coq} she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;;${t.coq} she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,;${t.coq} she said`]: `${t.ooq}Hey,${t.coq} she said`,

  // false positive
  [`${t.ooq}Hey!!${t.coq} she said`]: `${t.ooq}Hey!!${t.coq} she said`,
  [`${t.ooq}Hey?!${t.coq} she said`]: `${t.ooq}Hey?!${t.coq} she said`,
  [`${t.ooq}Hey.!${t.coq} she said`]: `${t.ooq}Hey.!${t.coq} she said`,
  [`${t.ooq}Hey:!${t.coq} she said`]: `${t.ooq}Hey:!${t.coq} she said`,
  [`${t.ooq}Hey;!${t.coq} she said`]: `${t.ooq}Hey;!${t.coq} she said`,
  [`${t.ooq}Hey,!${t.coq} she said`]: `${t.ooq}Hey,!${t.coq} she said`,

  [`${t.ooq}Hey!?${t.coq} she said`]: `${t.ooq}Hey!?${t.coq} she said`,
  [`${t.ooq}Hey??${t.coq} she said`]: `${t.ooq}Hey??${t.coq} she said`,
  [`${t.ooq}Hey.?${t.coq} she said`]: `${t.ooq}Hey.?${t.coq} she said`,
  [`${t.ooq}Hey:?${t.coq} she said`]: `${t.ooq}Hey:?${t.coq} she said`,
  [`${t.ooq}Hey;?${t.coq} she said`]: `${t.ooq}Hey;?${t.coq} she said`,
  [`${t.ooq}Hey,?${t.coq} she said`]: `${t.ooq}Hey,?${t.coq} she said`,

  [`${t.ooq}Hey!.${t.coq} she said`]: `${t.ooq}Hey!.${t.coq} she said`,
  [`${t.ooq}Hey?.${t.coq} she said`]: `${t.ooq}Hey?.${t.coq} she said`,
  [`${t.ooq}Hey:.${t.coq} she said`]: `${t.ooq}Hey:.${t.coq} she said`,
  [`${t.ooq}Hey;.${t.coq} she said`]: `${t.ooq}Hey;.${t.coq} she said`,
  [`${t.ooq}Hey,.${t.coq} she said`]: `${t.ooq}Hey,.${t.coq} she said`,

  // single quotes, typed or in locale glyphs
  "'Hey!,' she said":                                 "'Hey!' she said",
  "'Hey,,' she said":                                 "'Hey,' she said",
  [`${t.ooq}${t.oiq}Hey!,${t.ciq} she said${t.coq}`]: `${t.ooq}${t.oiq}Hey!${t.ciq} she said${t.coq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Remove an extra punctuation before a closing quote",
    transformDoubleQuoteSet(removePunctuationBeforeQuotesUnitSet, localeName),
    removeExtraPunctuationBeforeQuotes,
    {},
    null,
    localeName
  );
});

/* Unit tests only; the pipeline cases follow below */
const removePunctuationAfterQuotesUnitSet = {
  [`${t.ooq}Hey!${t.coq}, she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?${t.coq}, she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.${t.coq}, she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey:${t.coq}, she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;${t.coq}, she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,${t.coq}, she said`]: `${t.ooq}Hey,${t.coq} she said`,

  [`${t.ooq}Hey!${t.coq}: she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?${t.coq}: she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.${t.coq}: she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey:${t.coq}: she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;${t.coq}: she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,${t.coq}: she said`]: `${t.ooq}Hey,${t.coq} she said`,

  [`${t.ooq}Hey!${t.coq}; she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?${t.coq}; she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.${t.coq}; she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey:${t.coq}; she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;${t.coq}; she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,${t.coq}; she said`]: `${t.ooq}Hey,${t.coq} she said`,

  [`${t.ooq}Hey!${t.coq}. she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?${t.coq}. she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.${t.coq}. she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey:${t.coq}. she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;${t.coq}. she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,${t.coq}. she said`]: `${t.ooq}Hey,${t.coq} she said`,

  [`${t.ooq}Hey!${t.coq}? she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?${t.coq}? she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.${t.coq}? she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey:${t.coq}? she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;${t.coq}? she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,${t.coq}? she said`]: `${t.ooq}Hey,${t.coq} she said`,

  [`${t.ooq}Hey!${t.coq}! she said`]: `${t.ooq}Hey!${t.coq} she said`,
  [`${t.ooq}Hey?${t.coq}! she said`]: `${t.ooq}Hey?${t.coq} she said`,
  [`${t.ooq}Hey.${t.coq}! she said`]: `${t.ooq}Hey.${t.coq} she said`,
  [`${t.ooq}Hey:${t.coq}! she said`]: `${t.ooq}Hey:${t.coq} she said`,
  [`${t.ooq}Hey;${t.coq}! she said`]: `${t.ooq}Hey;${t.coq} she said`,
  [`${t.ooq}Hey,${t.coq}! she said`]: `${t.ooq}Hey,${t.coq} she said`,

  // single quotes, typed or in locale glyphs
  "'Hey!', she said":                                           "'Hey!' she said",
  "'Hey.'. she said":                                           "'Hey.' she said",
  [`${t.ooq}She said ${t.oiq}Hey!${t.ciq}, and left.${t.coq}`]: `${t.ooq}She said ${t.oiq}Hey!${t.ciq} and left.${t.coq}`,

  // a fragment's own ! or ? stays when the punctuation after it ends the outer quote
  [`${t.ooq}It can be a ${t.oiq}quoted fragment!${t.ciq}.${t.coq}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment!${t.ciq}.${t.coq}`,
  [`${t.ooq}It can be a ${t.oiq}quoted fragment?${t.ciq}.${t.coq}`]: `${t.ooq}It can be a ${t.oiq}quoted fragment?${t.ciq}.${t.coq}`,
  [`"She said 'Stop!'."`]:                                           `"She said 'Stop!'."`,
  [`'He said "Stop!".'`]:                                            `'He said "Stop!".'`,
  // but a doubled period goes
  [`"She said 'Stop.'."`]:                                           `"She said 'Stop.'"`,

  // false positive
  [`Byl to ${t.ooq}Karel IV.${t.coq}, ktery`]: `Byl to ${t.ooq}Karel IV.${t.coq}, ktery`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Remove extra punctuation after a closing quote",
    transformDoubleQuoteSet(removePunctuationAfterQuotesUnitSet, localeName),
    removeExtraPunctuationAfterQuotes,
    {},
    null,
    localeName
  );
});

//

/*
  Remove extra punctuation at a quote

  Punctuation doubled at the closing mark, as it happens in direct speech:
  “Hey!,” she said → “Hey!” she said; “Hey!”, she said → “Hey!” she said.
  A period, colon, semicolon or comma left after that moves out of the quoted
  word (see fixQuotedWordPunctuation above): “Hey.,” → “Hey”.
  The unit tests are above.
*/

const extraPunctuationGroups = {
  beforeTheClosingMark: {
    cases: {
      [`${q.o}Hey!,${q.c} she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?,${q.c} she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.,${q.c} she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey:,${q.c} she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;,${q.c} she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,,${q.c} she said`]: `${q.o}Hey${q.c}, she said`,

      [`${q.o}Hey!:${q.c} she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?:${q.c} she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.:${q.c} she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey::${q.c} she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;:${q.c} she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,:${q.c} she said`]: `${q.o}Hey${q.c}, she said`,

      [`${q.o}Hey!;${q.c} she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?;${q.c} she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.;${q.c} she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey:;${q.c} she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;;${q.c} she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,;${q.c} she said`]: `${q.o}Hey${q.c}, she said`,
    },
  },

  afterTheClosingMark: {
    cases: {
      [`${q.o}Hey!${q.c}, she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?${q.c}, she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.${q.c}, she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey:${q.c}, she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;${q.c}, she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,${q.c}, she said`]: `${q.o}Hey${q.c}, she said`,

      [`${q.o}Hey!${q.c}: she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?${q.c}: she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.${q.c}: she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey:${q.c}: she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;${q.c}: she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,${q.c}: she said`]: `${q.o}Hey${q.c}, she said`,

      [`${q.o}Hey!${q.c}; she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?${q.c}; she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.${q.c}; she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey:${q.c}; she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;${q.c}; she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,${q.c}; she said`]: `${q.o}Hey${q.c}, she said`,

      [`${q.o}Hey!${q.c}. she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?${q.c}. she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.${q.c}. she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey:${q.c}. she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;${q.c}. she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,${q.c}. she said`]: `${q.o}Hey${q.c}, she said`,

      [`${q.o}Hey!${q.c}? she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?${q.c}? she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.${q.c}? she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey:${q.c}? she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;${q.c}? she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,${q.c}? she said`]: `${q.o}Hey${q.c}, she said`,

      [`${q.o}Hey!${q.c}! she said`]: `${q.o}Hey!${q.c} she said`,
      [`${q.o}Hey?${q.c}! she said`]: `${q.o}Hey?${q.c} she said`,
      [`${q.o}Hey.${q.c}! she said`]: `${q.o}Hey${q.c}. she said`,
      [`${q.o}Hey:${q.c}! she said`]: `${q.o}Hey${q.c}: she said`,
      [`${q.o}Hey;${q.c}! she said`]: `${q.o}Hey${q.c}; she said`,
      [`${q.o}Hey,${q.c}! she said`]: `${q.o}Hey${q.c}, she said`,
    },
  },

  // false positives: nothing to remove
  falsePositives: {
    cases: {
      [`${q.o}Hey!!${q.c} she said`]: `${q.o}Hey!!${q.c} she said`,
      [`${q.o}Hey?!${q.c} she said`]: `${q.o}Hey?!${q.c} she said`,
      [`${q.o}Hey.!${q.c} she said`]: `${q.o}Hey.!${q.c} she said`,
      [`${q.o}Hey:!${q.c} she said`]: `${q.o}Hey:!${q.c} she said`,
      [`${q.o}Hey;!${q.c} she said`]: `${q.o}Hey;!${q.c} she said`,
      [`${q.o}Hey,!${q.c} she said`]: `${q.o}Hey,!${q.c} she said`,

      [`${q.o}Hey!?${q.c} she said`]: `${q.o}Hey!?${q.c} she said`,
      [`${q.o}Hey??${q.c} she said`]: `${q.o}Hey??${q.c} she said`,
      [`${q.o}Hey.?${q.c} she said`]: `${q.o}Hey.?${q.c} she said`,
      [`${q.o}Hey:?${q.c} she said`]: `${q.o}Hey:?${q.c} she said`,
      [`${q.o}Hey;?${q.c} she said`]: `${q.o}Hey;?${q.c} she said`,
      [`${q.o}Hey,?${q.c} she said`]: `${q.o}Hey,?${q.c} she said`,

      [`${q.o}Hey!.${q.c} she said`]: `${q.o}Hey!.${q.c} she said`,
      [`${q.o}Hey?.${q.c} she said`]: `${q.o}Hey?.${q.c} she said`,
      [`${q.o}Hey:.${q.c} she said`]: `${q.o}Hey:.${q.c} she said`,
      [`${q.o}Hey;.${q.c} she said`]: `${q.o}Hey;.${q.c} she said`,
      [`${q.o}Hey,.${q.c} she said`]: `${q.o}Hey,.${q.c} she said`,

      [`Byl to ${q.o}Karel IV.${q.c}, ktery`]: `Byl to ${q.o}Karel IV.${q.c}, ktery`,
    },
  },
};

const extraPunctuationModuleSet = expandGroups(Object.values(extraPunctuationGroups), [
  "outer",
  "typedDouble",
  "typedSingle",
  "nested",
  "nestedTyped",
]);

/*
  Punctuation after a closing mark that ends the outer quote: a fragment's own
  ! or ? stays, with the sentence's period after it; a doubled period goes.
  At the top level, a period after ! or ? goes, for either kind.
*/
const extraPunctuationAtTheOuterCloseSet = {
  [`"She said 'Stop!'."`]: `${t.ooq}She said ${t.oiq}Stop!${t.ciq}.${t.coq}`,
  [`"She said 'Stop?'."`]: `${t.ooq}She said ${t.oiq}Stop?${t.ciq}.${t.coq}`,
  [`'He said "Stop!".'`]:  `${t.ooq}He said ${t.oiq}Stop!${t.ciq}.${t.coq}`,
  [`"She said 'Stop.'."`]: `${t.ooq}She said ${t.oiq}Stop${t.ciq}.${t.coq}`,

  [`"Hey!". She left.`]: `${t.ooq}Hey!${t.coq} She left.`,
  [`'Hey!'. She left.`]: `${t.ooq}Hey!${t.coq} She left.`,
};

const extraPunctuationPipelineSet = {
  ...extraPunctuationModuleSet,
  ...extraPunctuationAtTheOuterCloseSet,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Remove extra punctuation at a quote, in the pipeline",
    {},
    null,
    transformTestSet(extraPunctuationPipelineSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Place punctuation after the later of two quotes, in the pipeline",
    {},
    null,
    transformTestSet(laterQuotePunctuationSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

/* Module cases, in t.* tokens, for the integration and idempotency suites */
export const surroundingsSet = {
  ...removeExtraSpacesAroundDoublePrimesSet,
  ...expandPairVariants(
    fixQuotedWordPunctuationPipelineSet,
    fixQuotedWordPunctuationModuleVariants
  ),
  ...fixQuotedSentencePunctuationModuleSet,
  ...fixDirectSpeechIntroModuleSet,
  ...quoteSpacingModuleSet,
  ...extraPunctuationPipelineSet,
  ...laterQuotePunctuationSet,
};
