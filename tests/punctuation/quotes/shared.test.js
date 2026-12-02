import {
  fixQuotedSentencePunctuation,
  fixQuotedWordPunctuation,
} from "../../../src/modules/punctuation/quotes/shared.js";
import { fixQuotes } from "../../../src/modules/punctuation/quotes.js";
import Locale, { supportedLocales } from "../../../src/locale/locale.js";
import { createTestSuite, expandPairVariants, transformTestSet, t, q } from "../../test-utils.js";

/*
  Cases here are written once, with q.o / q.c for the quote pair under test, and
  expanded into variants by expandPairVariants():
  - unit tests run each function with the outer pair and with the inner pair
  - module tests run fixQuotes with the pair at the top level, nested inside the
    outer pair, and typed with plain marks
  See pairVariants in ../../test-utils.js for the full list.
*/

/* The quote pairs for a locale, as ./quotes/shared.js expects them */
function outerPair(localeName) {
  const locale = new Locale(localeName);
  return { open: locale.openingDoubleQuote, close: locale.closingDoubleQuote };
}

function innerPair(localeName) {
  const locale = new Locale(localeName);
  return { open: locale.openingSingleQuote, close: locale.closingSingleQuote };
}

const pairs = { outer: outerPair, inner: innerPair };

/*
  The typedSwapped options that mirror a nested variant's: the same frame and
  overrides, with the outer pair of the frame typed as plain single marks, so
  'a "b" c' is held to the same answer as “a ‘b’ c”
*/
function swappedFrom(nested = {}) {
  const [before, after] = nested.frame ?? [t.odq, t.cdq];
  return {
    ...nested,
    frame: {
      input:    [before.split(t.odq).join("'"), after.split(t.cdq).join("'")],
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

  // Contracted words
  [`Say ${q.o}don${t.apos}t;${q.c} be firm.`]: `Say ${q.o}don${t.apos}t${q.c}; be firm.`,

  // Numbers
  [`Version ${q.o}2.0.${q.c} is out.`]:     `Version ${q.o}2.0${q.c}. is out.`,
  [`In ${q.o}2020,${q.c} things changed.`]: `In ${q.o}2020${q.c}, things changed.`,
  [`Number ${q.o}42;${q.c} the answer.`]:   `Number ${q.o}42${q.c}; the answer.`,

  // Combinations with numbers and contractions (e.g., 69'ers)
  [`The ${q.o}69${t.apos}ers.${q.c} were famous.`]: `The ${q.o}69${t.apos}ers${q.c}. were famous.`,
  [`Those ${q.o}90${t.apos}s,${q.c} good times.`]:  `Those ${q.o}90${t.apos}s${q.c}, good times.`,

  // Hyphenated words
  [`Use ${q.o}well-known.${q.c} for clarity.`]:        `Use ${q.o}well-known${q.c}. for clarity.`,
  [`The ${q.o}state-of-the-art,${q.c} approach.`]:     `The ${q.o}state-of-the-art${q.c}, approach.`,
  [`Try ${q.o}open-source;${q.c} it${t.apos}s free.`]: `Try ${q.o}open-source${q.c}; it${t.apos}s free.`,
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
      [`${q.o}word.${q.c}`]: `${t.odq}${t.osq}word${t.csq}${t.cdq}.`,
      [`${q.o}word,${q.c}`]: `${t.odq}${t.osq}word${t.csq}${t.cdq},`,
      [`${q.o}word;${q.c}`]: `${t.odq}${t.osq}word${t.csq}${t.cdq};`,
      [`${q.o}word:${q.c}`]: `${t.odq}${t.osq}word${t.csq}${t.cdq}:`,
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
      expandPairVariants(fixQuotedWordPunctuationModuleSet, fixQuotedWordPunctuationModuleVariants),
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
  return [`${t.odq}${before}`, `${after}${t.cdq}`];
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
        [`${q.o}(Fully) quoted sentence${q.c}.`]: `${t.odq}${t.osq}(Fully) quoted sentence${t.csq}.${t.cdq}`,
        [`${q.o}Fully quoted (sentence)${q.c}.`]: `${t.odq}${t.osq}Fully quoted (sentence)${t.csq}.${t.cdq}`,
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
        [`It can be a ${q.o}quoted fragment.${q.c}`]: `${t.odq}It can be a ${t.osq}quoted fragment${t.csq}.${t.cdq}`,
        [`It can be a ${q.o}quoted fragment!${q.c}`]: `${t.odq}It can be a ${t.osq}quoted fragment${t.csq}!${t.cdq}`,
        [`It can be a ${q.o}quoted fragment?${q.c}`]: `${t.odq}It can be a ${t.osq}quoted fragment${t.csq}?${t.cdq}`,
        [`It can be a ${q.o}quoted fragment…${q.c}`]: `${t.odq}It can be a ${t.osq}quoted fragment${t.csq}…${t.cdq}`,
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
      [`${q.o}word.${q.c}`]: `${t.odq}${t.osq}word${t.csq}.${t.cdq}`,
    },
  },
};

/*
  Punctuation after the later of two quotes is placed by that quote alone: a
  single word keeps it outside, whatever comes before
*/
const laterQuotePunctuationSet = {
  [`Is it "yes", or "no".`]:       `Is it ${t.odq}yes${t.cdq}, or ${t.odq}no${t.cdq}.`,
  [`Is it 'yes', or 'no'.`]:       `Is it ${t.odq}yes${t.cdq}, or ${t.odq}no${t.cdq}.`,
  [`Is it "yes", or "no", then?`]: `Is it ${t.odq}yes${t.cdq}, or ${t.odq}no${t.cdq}, then?`,
  [`Is it "2", or "3".`]:          `Is it ${t.odq}2${t.cdq}, or ${t.odq}3${t.cdq}.`,
  [`Is it '2', or '3'.`]:          `Is it ${t.odq}2${t.cdq}, or ${t.odq}3${t.cdq}.`,
  [`Is it "yes", or "3".`]:        `Is it ${t.odq}yes${t.cdq}, or ${t.odq}3${t.cdq}.`,
  [`Is it "big dog", or "cat".`]:  `Is it ${t.odq}big dog,${t.cdq} or ${t.odq}cat${t.cdq}.`,
  [`"Been there". Then "left".`]:  `${t.odq}Been there.${t.cdq} Then ${t.odq}left${t.cdq}.`,
  [`Is it "yes" or
only "no".`]: `Is it ${t.odq}yes${t.cdq} or
only ${t.odq}no${t.cdq}.`,
};

/* Nested only: no counterpart at the top level */
const fixQuotedSentencePunctuationNestedSet = {
  // terminal punctuation moves outside when the quoted fragment ends the outer quote
  [`${t.odq}Sentence ${t.osq}quoted fragment.${t.csq}${t.cdq}`]: `${t.odq}Sentence ${t.osq}quoted fragment${t.csq}.${t.cdq}`,
  [`${t.odq}Sentence ${t.osq}quoted fragment!${t.csq}${t.cdq}`]: `${t.odq}Sentence ${t.osq}quoted fragment${t.csq}!${t.cdq}`,

  // a fragment's own !, ? or … stays inside, the sentence's period outside
  [`${t.odq}It can be a ${t.osq}quoted fragment!${t.csq}.${t.cdq}`]: `${t.odq}It can be a ${t.osq}quoted fragment!${t.csq}.${t.cdq}`,
  [`${t.odq}It can be a ${t.osq}quoted fragment?${t.csq}.${t.cdq}`]: `${t.odq}It can be a ${t.osq}quoted fragment?${t.csq}.${t.cdq}`,
  [`${t.odq}It can be a ${t.osq}quoted fragment…${t.csq}.${t.cdq}`]: `${t.odq}It can be a ${t.osq}quoted fragment…${t.csq}.${t.cdq}`,

  // nbsp
  [`${t.odq}It can be ${t.osq}a banana${t.csq}, right.${t.cdq}`]: `${t.odq}It can be ${t.osq}a banana,${t.csq} right.${t.cdq}`,
};

/* Both kinds typed: the outer pair's rule, with an inner pair inside */
const fixQuotedSentencePunctuationCombinationSet = {
  [`${t.odq}Sentence ${t.osq}quoted fragment${t.csq}${t.cdq}.`]: `${t.odq}Sentence ${t.osq}quoted fragment${t.csq}.${t.cdq}`,
};

/*
  Expand each group into the given variants, with the group's own options for each;
  a group leaves a variant out with `variantName: null`
*/
function expandGroups(groups, variantNames) {
  return Object.assign(
    {},
    ...groups.map((group) =>
      expandPairVariants(
        group.cases,
        Object.fromEntries(
          variantNames
            .filter((name) => group[name] !== null)
            .map((name) => [name, group[name] ?? {}])
        )
      )
    )
  );
}

const sentenceGroups = Object.values(fixQuotedSentencePunctuationGroups);

const fixQuotedSentencePunctuationModuleSet = {
  ...expandGroups(
    sentenceGroups.map((group) => ({ ...group, typedSwapped: swappedFrom(group.nested) })),
    ["outer", "nested", "typedSingle", "typedSwapped"]
  ),
  ...fixQuotedSentencePunctuationNestedSet,
  ...fixQuotedSentencePunctuationCombinationSet,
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
        new Locale(localeName).closingDoubleQuote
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

/*
  Identify quote pairs

  Which marks pair up does not depend on the kind typed: a pair typed with
  double or single marks renders with the outer glyphs at the top level, and
  with the inner glyphs one level down. So 'a "b" c' gives the same as "a 'b' c"
  (the typedSwapped variant).
*/

const directSpeech = [`He said${t.directSpeechIntro} ${t.odq}`, t.cdq];

/* The same frame typed with single marks, for the swapped kinds */
const directSpeechTyped = {
  input:    [`He said${t.directSpeechIntro} '`, "'"],
  expected: directSpeech,
};

/* Ending the outer quote, the question mark stays outside the inner pair */
const endsTheOuterQuote = {
  [`What about ${q.o}name${q.c} and ${q.o}other name${q.c}?`]: `He said${t.directSpeechIntro} ${t.odq}What about ${t.osq}name${t.csq} and ${t.osq}other name${t.csq}?${t.cdq}`,
};

const identifyQuotePairsGroups = {
  standalone: {
    cases: {
      [`${q.o}quoted material${q.c}`]:                                 `${q.o}quoted material${q.c}`,
      [`unquoted ${q.o}quoted material${q.c} material`]:               `unquoted ${q.o}quoted material${q.c} material`,
      [`${q.o}quoted material${q.c} and ${q.o}quoted material${q.c}`]: `${q.o}quoted material${q.c} and ${q.o}quoted material${q.c}`,
      [`double quotes ${q.o}and single quotes${q.c} within`]:          `double quotes ${q.o}and single quotes${q.c} within`,

      // single word
      [`${q.o}word${q.c}`]:                   `${q.o}word${q.c}`,
      [`${q.o}word${q.c} ${q.o}word${q.c}`]:  `${q.o}word${q.c} ${q.o}word${q.c}`,
      [`Press ${q.o}N${q.c} to get started`]: `Press ${q.o}N${q.c} to get started`,
    },
    typedSwapped: {},
  },

  inDirectSpeech: {
    cases: {
      [`What about ${q.o}word${q.c}, is that good?`]:                            `What about ${q.o}word${q.c}, is that good?`,
      [`What about ${q.o}word${q.c} ${q.o}word${q.c}, is that good?`]:           `What about ${q.o}word${q.c} ${q.o}word${q.c}, is that good?`,
      [`What about ${q.o}word word${q.c}, is that good?`]:                       `What about ${q.o}word word,${q.c} is that good?`,
      [`What about ${q.o}word word${q.c} ${q.o}word word${q.c}, is that good?`]: `What about ${q.o}word word${q.c} ${q.o}word word,${q.c} is that good?`,
      [`What about ${q.o}name${q.c} and ${q.o}other name${q.c}?`]:               `What about ${q.o}name${q.c} and ${q.o}other name?${q.c}`,
    },
    nested:       { frame: directSpeech, overrides: endsTheOuterQuote },
    nestedTyped:  { frame: directSpeech, overrides: endsTheOuterQuote },
    typedSwapped: { frame: directSpeechTyped, overrides: endsTheOuterQuote },
  },

  inASentence: {
    cases: {
      [`there are single ${q.o}quotes with mix’d punctuation,${q.c} you see.`]: `there are single ${q.o}quotes with mix’d punctuation,${q.c} you see.`,
    },
    nested:       { frame: [`Within double quotes ${t.odq}`, t.cdq] },
    nestedTyped:  { frame: [`Within double quotes ${t.odq}`, t.cdq] },
    typedSwapped: {
      frame: {
        input:    ["Within single quotes '", "'"],
        expected: [`Within single quotes ${t.odq}`, t.cdq],
      },
    },
  },
};

/* Nested only: mixed marks, and a frame that is itself corrected */
const identifyQuotePairsNestedSet = {
  [`${t.odq}double quotes 'and single quotes’ within${t.cdq}`]: `${t.odq}double quotes ${t.osq}and single quotes${t.csq} within${t.cdq}`,
  [`${t.odq}double quotes ‚and single quotes' within${t.cdq}`]: `${t.odq}double quotes ${t.osq}and single quotes${t.csq} within${t.cdq}`,

  [`Let's test this${t.directSpeechIntro} ${t.odq}however, 'quote this or nottin' rock 'n' roll this will be corrected for 69'ers,' he said${t.cdq}`]: `Let’s test this${t.directSpeechIntro} ${t.odq}however, ${t.osq}quote this or nottin’ rock ’n’ roll this will be corrected for 69’ers,${t.csq} he said${t.cdq}`,
};

/* Both kinds typed on purpose: depth, not kind, picks the glyphs */
const identifyQuotePairsCombinationSet = {
  // each kind outside in turn, in one text
  [`'one "two" three' and "four 'five' six"`]: `${t.odq}one ${t.osq}two${t.csq} three${t.cdq} and ${t.odq}four ${t.osq}five${t.csq} six${t.cdq}`,

  // three levels: the third takes the outer glyphs again, whichever kind starts
  [`'one "two 'three' four" five'`]: `${t.odq}one ${t.osq}two ${t.odq}three${t.cdq} four${t.csq} five${t.cdq}`,
  [`"one 'two "three" four' five"`]: `${t.odq}one ${t.osq}two ${t.odq}three${t.cdq} four${t.csq} five${t.cdq}`,

  // the same kind nested, typed by someone who doesn't alternate the kinds
  [`"He said "hello" to me"`]:        `${t.odq}He said ${t.osq}hello${t.csq} to me${t.cdq}`,
  [`'He said 'hello' to me'`]:        `${t.odq}He said ${t.osq}hello${t.csq} to me${t.cdq}`,
  [`"Read "Dune" and "Emma" today"`]: `${t.odq}Read ${t.osq}Dune${t.csq} and ${t.osq}Emma${t.csq} today${t.cdq}`,
};

/*
  A double mark left unpaired inside a pair is a stray: it is removed, and two
  commas become one. A stray single mark stays, as it may be an apostrophe.
*/
const identifyQuotePairsStraySet = {
  [`'He said "hello' and left`]:       `${t.odq}He said hello${t.cdq} and left`,
  [`'He said hello" and left'`]:       `${t.odq}He said hello and left${t.cdq}`,
  [`'He said " hello' and left`]:      `${t.odq}He said hello${t.cdq} and left`,
  [`"She said 'Stop "now' and left"`]: `${t.odq}She said ${t.osq}Stop now${t.csq} and left${t.cdq}`,
  [`'He said "hello' and 'bye' then`]: `${t.odq}He said hello${t.cdq} and ${t.odq}bye${t.cdq} then`,
  [`'The "best' "one"`]:               `${t.odq}The best${t.cdq} ${t.odq}one${t.cdq}`,
  [`'Well,, we think so' she said`]:   `${t.odq}Well, we think so${t.cdq} she said`,

  // not a stray: a double prime, a single mark, a mark outside any pair
  [`'It is 5" long' she said`]:  `${t.odq}It is 5″ long${t.cdq} she said`,
  [`"He said 'hello" and left`]: `${t.odq}He said ’hello${t.cdq} and left`,
  [`He said "hello and left`]:   `He said ${t.odq}hello and left`,
};

/*
  A double opening that is never closed encloses the rest of its line, so a
  pair after it takes the inner glyphs. An unclosed single mark does not: it
  may be an apostrophe.
*/
const identifyQuotePairsUnclosedSet = {
  [`"He said "hello" and left`]:              `${t.odq}He said ${t.osq}hello${t.csq} and left`,
  [`"He said 'hello' and left`]:              `${t.odq}He said ${t.osq}hello${t.csq} and left`,
  [`He said "hello "world" bye`]:             `He said ${t.odq}hello ${t.osq}world${t.csq} bye`,
  [`He said "look at 'this' and 'that' now`]: `He said ${t.odq}look at ${t.osq}this${t.csq} and ${t.osq}that${t.csq} now`,
  [`"Unclosed, then "one" and "two" here`]:   `${t.odq}Unclosed, then ${t.osq}one${t.csq} and ${t.osq}two${t.csq} here`,
  [`"Hey" he said "stop and 'go'`]:           `${t.odq}Hey${t.cdq} he said ${t.odq}stop and ${t.osq}go${t.csq}`,

  // no level: a stray closing mark, an unclosed single mark
  [`He said hello" and "world" here`]: `He said hello${t.cdq} and ${t.odq}world${t.cdq} here`,
  [`'He said "hello" and left`]:       `’He said ${t.odq}hello${t.cdq} and left`,
};

const identifyQuotePairsModuleSet = {
  ...expandGroups(Object.values(identifyQuotePairsGroups), [
    "outer",
    "typedDouble",
    "typedSingle",
    "nested",
    "nestedTyped",
    "typedSwapped",
  ]),
  ...identifyQuotePairsNestedSet,
  ...identifyQuotePairsCombinationSet,
  ...identifyQuotePairsStraySet,
  ...identifyQuotePairsUnclosedSet,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify quote pairs, in the pipeline",
    {},
    null,
    transformTestSet(identifyQuotePairsModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

//

/*
  Fix direct speech introduction

  Direct speech is a top-level quote, so these run for the outer pair and for
  both kinds typed with plain marks, not nested. The unit tests for
  fixDirectSpeechIntro stay in ../double-quotes.test.js.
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

/*
  Spacing around quotes

  Remove extra spaces inside the pair, add a missing space before the opening
  and after the closing mark. Top-level variants only. The unit tests, and the
  double prime cases, stay in ../double-quotes.test.js.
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

/*
  Remove extra punctuation at a quote

  Punctuation doubled at the closing mark, as it happens in direct speech:
  “Hey!,” she said → “Hey!” she said; “Hey!”, she said → “Hey!” she said.
  A period, colon, semicolon or comma left after that moves out of the quoted
  word (see fixQuotedWordPunctuation above): “Hey.,” → “Hey”.
  The unit tests stay in ../double-quotes.test.js.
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
  [`"She said 'Stop!'."`]: `${t.odq}She said ${t.osq}Stop!${t.csq}.${t.cdq}`,
  [`"She said 'Stop?'."`]: `${t.odq}She said ${t.osq}Stop?${t.csq}.${t.cdq}`,
  [`'He said "Stop!".'`]:  `${t.odq}He said ${t.osq}Stop!${t.csq}.${t.cdq}`,
  [`"She said 'Stop.'."`]: `${t.odq}She said ${t.osq}Stop${t.csq}.${t.cdq}`,

  [`"Hey!". She left.`]: `${t.odq}Hey!${t.cdq} She left.`,
  [`'Hey!'. She left.`]: `${t.odq}Hey!${t.cdq} She left.`,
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
export const quotesSet = {
  ...expandPairVariants(fixQuotedWordPunctuationModuleSet, fixQuotedWordPunctuationModuleVariants),
  ...fixQuotedSentencePunctuationModuleSet,
  ...identifyQuotePairsModuleSet,
  ...fixDirectSpeechIntroModuleSet,
  ...quoteSpacingModuleSet,
  ...extraPunctuationPipelineSet,
  ...laterQuotePunctuationSet,
};
