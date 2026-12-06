import {
  addSpaceBeforeGluedSingleQuote,
  identifyContractedAnd,
  identifyContractedBeginnings,
  identifyContractedEnds,
  identifyInWordContractions,
  identifyContractedYears,
  identifyModifierApostrophe,
  identifyResidualApostrophes,
} from "../../../src/modules/punctuation/quotes/apostrophes.js";
import {
  placeApostrophes,
  placeLocaleInnerQuotes,
} from "../../../src/modules/punctuation/quotes/placement.js";
import { fixQuotes } from "../../../src/modules/punctuation/quotes.js";
import { m } from "../../../src/markers.js";
import { createTestSuite, transformTestSet, t } from "../../test-utils.js";
import Locale, { supportedLocales } from "../../../src/locale/locale.js";

const identifyContractedAndModuleSet = {
  "rock 'n' roll":   "rock ’n’ roll",
  "rock'n'roll":     "rock ’n’ roll",
  "rock 'n'roll":    "rock ’n’ roll",
  "rock'n' roll":    "rock ’n’ roll",
  "rock ‚n‘ roll":   "rock ’n’ roll",
  "rock ’nʼ roll":   "rock ’n’ roll",
  "rock ‛n′ roll":   "rock ’n’ roll",
  "rock ‹n› roll":   "rock ’n’ roll",
  "rock ´n` roll":   "rock ’n’ roll",
  "ROCK 'N' ROLL":   "ROCK ’N’ ROLL",
  "dead 'n' buried": "dead ’n’ buried",
  "drill 'n' bass":  "drill ’n’ bass",
  "drum 'n' bass":   "drum ’n’ bass",
  "pick 'n' mix":    "pick ’n’ mix",
  "fish 'n' chips":  "fish ’n’ chips",
  "salt 'n' shake":  "salt ’n’ shake",
  "mac 'n' cheese":  "mac ’n’ cheese",
  "pork 'n' beans":  "pork ’n’ beans",
  "drag 'n' drop":   "drag ’n’ drop",
  "rake 'n' scrape": "rake ’n’ scrape",
  "hook 'n' kill":   "hook ’n’ kill",
};

const identifyContractedAndUnitSet = {
  ...identifyContractedAndModuleSet,
  //false positives
  "Press ‘n’ button": "Press ‘n’ button",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify contracted and (’n’) as apostrophes",
    transformTestSet(identifyContractedAndUnitSet, localeName),
    (text) =>
      placeApostrophes(placeLocaleInnerQuotes(identifyContractedAnd(text), new Locale(localeName))),
    transformTestSet(identifyContractedAndModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyContractedBeginningsSet = {
  "Just 'cause we wanna.":              "Just ’cause we wanna.",
  "'Tis the season":                    "’Tis the season",
  "'sblood":                            "’sblood",
  "'mongst":                            "’mongst",
  "'prentice":                          "’prentice",
  "'slight":                            "’slight",
  "'Strewth":                           "’Strewth",
  "'Twixt":                             "’Twixt",
  "'shun":                              "’shun",
  "'slid":                              "’slid",
  "Find 'em!":                          "Find ’em!",
  "Find 'em all.":                      "Find ’em all.",
  "Wait 'til then.":                    "Wait ’til then.",
  "'Twas the Night Before Christmas":   "’Twas the Night Before Christmas",
  "'Til The Season Comes 'Round Again": "’Til The Season Comes ’Round Again",
};

/*
  A listed word only counts when it ends there, so a word that merely starts
  with one is left for quote pairing: 'Email, not ’em + ail
*/
const identifyContractedBeginningsFalsePositivesUnitSet = {
  "'Email":      "'Email",
  "'Emma":       "'Emma",
  "'Emília":     "'Emília",
  "'Middle":     "'Middle",
  "'Midnight":   "'Midnight",
  "'Tilt":       "'Tilt",
  "'Tisket":     "'Tisket",
  "'Roundabout": "'Roundabout",
  "'Causeway":   "'Causeway",
};

const identifyContractedBeginningsFalsePositivesModuleSet = {
  "'Email me' she said":   `${t.ooq}Email me${t.coq} she said`,
  "'Emma came' she said":  `${t.ooq}Emma came${t.coq} she said`,
  "'Emília' she said":     `${t.ooq}Emília${t.coq} she said`,
  "'Middle ground' it is": `${t.ooq}Middle ground${t.coq} it is`,
  "'Tilt it' she said":    `${t.ooq}Tilt it${t.coq} she said`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify common contractions at the beginning of the word, false positives",
    identifyContractedBeginningsFalsePositivesUnitSet,
    identifyContractedBeginnings,
    transformTestSet(identifyContractedBeginningsFalsePositivesModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify common contractions at the beginning of the word as apostrophes",
    transformTestSet(identifyContractedBeginningsSet, localeName),
    (text) =>
      placeApostrophes(
        placeLocaleInnerQuotes(identifyContractedBeginnings(text), new Locale(localeName))
      ),
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

/* Dropped g, with no single quote open: always an apostrophe */
const identifyContractedEndsApostropheSet = {
  "nottin'":                     "nottin’",
  "gettin'":                     "gettin’",
  "NOTTIN'":                     "NOTTIN’",
  "GETTIN'":                     "GETTIN’",
  "He was nothin' but trouble.": "He was nothin’ but trouble.",
  "Just sittin' and talkin'.":   "Just sittin’ and talkin’.",
};

/*
  A mark after -in inside a single quote: it closes the quote when it is the
  last closing mark, otherwise it is an apostrophe. The unit tests leave the
  quote marks as typed; the module tests pair them.
*/
const identifyContractedEndsUnitSet = {
  ...identifyContractedEndsApostropheSet,
  // false positive, when it’s not a contracted word
  "'something in'": "'something in'",

  // the closing quote after a word ending in -in
  "'he lives in Berlin' she said":    "'he lives in Berlin' she said",
  "'Do it again' she said":           "'Do it again' she said",
  "'Berlin' and 'Turin' are cities.": "'Berlin' and 'Turin' are cities.",
  "He said: 'I was in Turin', then.": "He said: 'I was in Turin', then.",
  "I'm sittin' in 'the cabin' now.":  "I'm sittin’ in 'the cabin' now.",
  "'He's goin' to Berlin' she said":  "'He's goin’ to Berlin' she said",

  // dropped g inside the quote, which another mark closes
  "'We were sittin' and talkin' all day,' she said":
    "'We were sittin’ and talkin’ all day,' she said",

  // ambiguous: a dropped g at the end of the quote is read as the closing quote
  "'I was nothin' she said": "'I was nothin' she said",

  // known limit: the last mark closes the quote, so Berlin' becomes an apostrophe
  "'Berlin' was nothin' to him": "'Berlin’ was nothin' to him",
};

const identifyContractedEndsModuleSet = {
  ...identifyContractedEndsApostropheSet,

  "'he lives in Berlin' she said":    `${t.ooq}he lives in Berlin${t.coq} she said`,
  "'Do it again' she said":           `${t.ooq}Do it again${t.coq} she said`,
  "'Berlin' and 'Turin' are cities.": `${t.ooq}Berlin${t.coq} and ${t.ooq}Turin${t.coq} are cities.`,
  "I'm sittin' in 'the cabin' now.":  `I’m sittin’ in ${t.ooq}the cabin${t.coq} now.`,
  "'He's goin' to Berlin' she said":  `${t.ooq}He’s goin’ to Berlin${t.coq} she said`,

  "'We were sittin' and talkin' all day,' she said": `${t.ooq}We were sittin’ and talkin’ all day,${t.coq} she said`,

  "'I was nothin' she said": `${t.ooq}I was nothin${t.coq} she said`,

  // known limit, see the unit set
  "'Berlin' was nothin' to him": `${t.ooq}Berlin’ was nothin${t.coq} to him`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify common contractions at the end of the word as apostrophes",
    transformTestSet(identifyContractedEndsUnitSet, localeName),
    (text) =>
      placeApostrophes(
        placeLocaleInnerQuotes(identifyContractedEnds(text), new Locale(localeName))
      ),
    transformTestSet(identifyContractedEndsModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

/*
  A single quote glued to the previous word: the missing space is added when
  the mark opens a one-word quote, no contraction tail follows, and no single
  quote is open before it on the line
*/
const addSpaceBeforeGluedSingleQuoteUnitSet = {
  "It’s a'nice' saying.":    "It’s a 'nice' saying.",
  "He said'nice' and left.": "He said 'nice' and left.",
  "It’s a'nice', right?":    "It’s a 'nice', right?",

  // false positives: apostrophes, and what is left alone on purpose
  "I can't' she said":             "I can't' she said",
  "'I met O'Neill' she said":      "'I met O'Neill' she said",
  "'I don't' she said":            "'I don't' she said",
  "She said 'c'est la vie' then":  "She said 'c'est la vie' then",
  "He's in the boys' room":        "He's in the boys' room",
  "fo'c's'le":                     "fo'c's'le",
  "It’s a'very nice' saying.":     "It’s a'very nice' saying.",
  "It’s a 'nice'saying.":          "It’s a 'nice'saying.",
  "first line\n'I met O'Neill' x": "first line\n'I met O'Neill' x",
};

const addSpaceBeforeGluedSingleQuoteModuleSet = {
  "He said'nice' and left.":                       `He said ${t.ooq}nice${t.coq} and left.`,
  "'I met O'Neill' she said":                      `${t.ooq}I met O’Neill${t.coq} she said`,
  "He's in the boys' room":                        "He’s in the boys’ room",
  [`${t.ooq}She called it'nice' at once${t.coq}`]: `${t.ooq}She called it ${t.oiq}nice${t.ciq} at once${t.coq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Add the missing space before a single quote glued to the previous word",
    addSpaceBeforeGluedSingleQuoteUnitSet,
    addSpaceBeforeGluedSingleQuote,
    transformTestSet(addSpaceBeforeGluedSingleQuoteModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyInWordContractionsSet = {
  "69'ers":       "69’ers",
  "iPhone6's":    "iPhone6’s",
  "1990's":       "1990’s",
  "don't":        "don’t",
  "don''t":       "don’t",
  "don''’t":      "don’t",
  "Paul‘s Diner": "Paul’s Diner",
  "Paul’s Diner": "Paul’s Diner",
  "Paul‛s Diner": "Paul’s Diner",
  "Paul`s Diner": "Paul’s Diner",
  "Paul‚s Diner": "Paul’s Diner",
  "Paul´s Diner": "Paul’s Diner",
  "I''''m":       "I’m",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify in-word contractions as apostrophes",
    transformTestSet(identifyInWordContractionsSet, localeName),
    (text) =>
      placeApostrophes(
        placeLocaleInnerQuotes(identifyInWordContractions(text), new Locale(localeName))
      ),
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyContractedYearsModuleSet = {
  "INCHEBA '89":             "INCHEBA ’89",
  "in '70s":                 "in ’70s",
  "the '90s were 'great'":   `the ’90s were ${t.ooq}great${t.coq}`,
  "Q1 '23":                  "Q1 ’23",
  // any other year is left to pairing; an odd mark out degrades to an apostrophe
  "INCHEBA '89, the 'year'": `INCHEBA ’89, the ${t.ooq}year${t.coq}`,
  "In '89, '90, we moved":   "In ’89, ’90, we moved",
};

const identifyContractedYearsUnitSet = {
  ...identifyContractedYearsModuleSet,
  // false positive, when there is a wrongly spaced feet
  "12 '45″":                 "12 '45″",
  // false positives, these are left to pairing, see the module sets
  "INCHEBA '89":             "INCHEBA '89",
  "INCHEBA '89, the 'year'": "INCHEBA '89, the 'year'",
  "In '89, '90, we moved":   "In '89, '90, we moved",
  "the '90s were 'great'":   "the ’90s were 'great'",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify contracted years as apostrophes",
    transformTestSet(identifyContractedYearsUnitSet, localeName),
    (text) =>
      placeApostrophes(
        placeLocaleInnerQuotes(identifyContractedYears(text), new Locale(localeName))
      ),
    transformTestSet(identifyContractedYearsModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

/*
  Module only, not part of apostrophesSet: fixTypos adds a non-breaking space
  after a two-digit number (between 90 and bottles), so the integration run
  would not match.
  The full pipeline is covered by the behaviour snapshot.
*/
const contractedYearOrQuotePairModuleSet = {
  "He sold '90 bottles' today":  `He sold ${t.ooq}90 bottles${t.coq} today`,
  "'90 bottles' were sold":      `${t.ooq}90 bottles${t.coq} were sold`,
  "INCHEBA '89 was the year":    "INCHEBA ’89 was the year",
  "INCHEBA '89 was the 'year'":  `INCHEBA ’89 was the ${t.ooq}year${t.coq}`,
  // the second mark sits after a letter, so it closes; nothing in the text says otherwise
  "INCHEBA '89 was' the 'year'": `INCHEBA ${t.ooq}89 was${t.coq} the ${t.ooq}year${t.coq}`,
  "In '89 and '90 we moved":     "In ’89 and ’90 we moved",

  [`He said${t.directSpeechIntro} ${t.ooq}We sold '90 bottles' today${t.coq}`]: `He said${t.directSpeechIntro} ${t.ooq}We sold ${t.oiq}90 bottles${t.ciq} today${t.coq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Tell a contracted year from an opening single quote",
    {},
    null,
    transformTestSet(contractedYearOrQuotePairModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyModifierApostropheModuleSet = {
  // preserved: a character you have to go out of your way to type is not a typo
  "ta de jesʼ take": "ta de jesʼ take",
  "kincʼa":          "kincʼa",
  "Paulʼs Diner":    "Paulʼs Diner",
};

const identifyModifierApostropheUnitSet = {
  // a modifier letter apostrophe after a letter, word-final or in-word, is marked as itself
  "jesʼ":         `jes${m.mla}`,
  "jesʼ, kedysʼ": `jes${m.mla}, kedys${m.mla}`,
  "aʼb":          `a${m.mla}b`,
  // false positives, anywhere else it is taken for a mistyped single quote adept
  "ʼword":        "ʼword",
  " ʼword":       " ʼword",
  // false positives, a run of two or more is left for base.doubleQuoteAdepts to read as a double quote, so it must come through here untouched
  "wordʼʼ":       "wordʼʼ",
  "ʼʼword":       "ʼʼword",
  "ʼʼʼ":          "ʼʼʼ",
  // false positives, every other single quote adept will be handled by other functions
  "word'":        "word'",
  "word’":        "word’",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify the modifier letter apostrophe as itself",
    transformTestSet(identifyModifierApostropheUnitSet, localeName),
    (text) => identifyModifierApostrophe(text),
    transformTestSet(identifyModifierApostropheModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

//

const leftoverOpeningSingleMarkModuleSet = {
  // a single mark left unpaired becomes an apostrophe, whichever way it faces
  [`${t.ooq}‘word${t.coq}`]:  `${t.ooq}’word${t.coq}`,
  [`${t.ooq}–‘word${t.coq}`]: `${t.ooq}–’word${t.coq}`,
  [`${t.ooq}—‘word${t.coq}`]: `${t.ooq}—’word${t.coq}`,
  [`${t.ooq}ʼword${t.coq}`]:  `${t.ooq}’word${t.coq}`,
  [`${t.ooq}‛word${t.coq}`]:  `${t.ooq}’word${t.coq}`,
  [`${t.ooq}´word${t.coq}`]:  `${t.ooq}’word${t.coq}`,
  [`${t.ooq}\`word${t.coq}`]: `${t.ooq}’word${t.coq}`,
  [`${t.ooq}′word${t.coq}`]:  `${t.ooq}’word${t.coq}`,
  [`${t.ooq}‹word${t.coq}`]:  `${t.ooq}’word${t.coq}`,
  [`${t.ooq}›word${t.coq}`]:  `${t.ooq}’word${t.coq}`,
};

const leftoverOpeningSingleMarkUnitSet = {
  '" \'word"': `" ’word"`,
  '" ‚word"':  `" ’word"`,
  " ‘word":    ` ’word`,
  "–‘word":    `–’word`,
  "—‘word":    `—’word`,
  " ʼword":    ` ’word`,
  " ‛word":    ` ’word`,
  " ´word":    ` ’word`,
  " `word":    ` ’word`,
  " ′word":    ` ’word`,
  " ‹word":    ` ’word`,
  " ›word":    ` ’word`,

  // the start of a later line counts as the start of the text: a line is a paragraph
  "‘word":      `’word`,
  "a\n‘word":   `a\n’word`,
  "a\r\n‘word": `a\r\n’word`,
};

const leftoverClosingSingleMarkModuleSet = {
  // a single mark left unpaired becomes an apostrophe, whichever way it faces
  // except a word-final U+02BC: a modifier letter is kept as itself, see identifyModifierApostrophe
  [`${t.ooq}word'${t.coq}`]:  `${t.ooq}word’${t.coq}`,
  [`${t.ooq}word‚${t.coq}`]:  `${t.ooq}word’${t.coq}`,
  [`${t.ooq}word‘${t.coq}`]:  `${t.ooq}word’${t.coq}`,
  [`${t.ooq}wordʼ${t.coq}`]:  `${t.ooq}wordʼ${t.coq}`,
  [`${t.ooq}word‛${t.coq}`]:  `${t.ooq}word’${t.coq}`,
  [`${t.ooq}word´${t.coq}`]:  `${t.ooq}word’${t.coq}`,
  [`${t.ooq}word\`${t.coq}`]: `${t.ooq}word’${t.coq}`,
  [`${t.ooq}word′${t.coq}`]:  `${t.ooq}word’${t.coq}`,
  [`${t.ooq}word‹${t.coq}`]:  `${t.ooq}word’${t.coq}`,
  [`${t.ooq}word›${t.coq}`]:  `${t.ooq}word’${t.coq}`,
};

const leftoverClosingSingleMarkUnitSet = {
  [`${t.ooq}word!'${t.coq}`]: `${t.ooq}word!’${t.coq}`,
  [`${t.ooq}word.'${t.coq}`]: `${t.ooq}word.’${t.coq}`,
  [`${t.ooq}word':${t.coq}`]: `${t.ooq}word’:${t.coq}`,
  [`${t.ooq}word',${t.coq}`]: `${t.ooq}word’,${t.coq}`,
  '"word\'"':                 `"word’"`,
  '"word‚"':                  `"word’"`,
  "word‘":                    `word’`,
  "wordʼ":                    `word’`,
  "word‛":                    `word’`,
  "word´":                    `word’`,
  "word`":                    `word’`,
  "word′":                    `word’`,
  "word‹":                    `word’`,
  "word›":                    `word’`,
  "word.'":                   `word.’`,
  "word!'":                   `word!’`,
  "word':":                   `word’:`,
  "word',":                   `word’,`,
  "word' ":                   `word’ `,
  "3000› ":                   `3000’ `,
};

//

const identifyResidualApostrophesSet = {
  "Hers'": "Hers’",
};

// a single mark left unpaired is an apostrophe too, whichever way it faces
supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify residual apostrophes",
    transformTestSet(
      {
        ...identifyResidualApostrophesSet,
        ...leftoverOpeningSingleMarkUnitSet,
        ...leftoverClosingSingleMarkUnitSet,
      },
      localeName
    ),
    (text) =>
      placeApostrophes(placeLocaleInnerQuotes(identifyResidualApostrophes(text), localeName)),
    transformTestSet(
      {
        ...identifyResidualApostrophesSet,
        ...leftoverOpeningSingleMarkModuleSet,
        ...leftoverClosingSingleMarkModuleSet,
      },
      localeName
    ),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

export const apostrophesSet = {
  ...identifyContractedAndModuleSet,
  ...identifyContractedBeginningsSet,
  ...identifyContractedBeginningsFalsePositivesModuleSet,
  ...identifyContractedEndsModuleSet,
  ...addSpaceBeforeGluedSingleQuoteModuleSet,
  ...identifyInWordContractionsSet,
  ...identifyContractedYearsModuleSet,
  ...identifyModifierApostropheModuleSet,
  ...leftoverOpeningSingleMarkModuleSet,
  ...leftoverClosingSingleMarkModuleSet,
  ...identifyResidualApostrophesSet,

  // a word-final modifier letter apostrophe (jesʼ) is kept out of pairing, see identifyModifierApostrophe.
  // typed as a plain ' instead, nothing tells it from a closing quote and it closes the pair early
  // (accepted limitation, pinned in quotes/pairing.test.js)
  [`Hej${t.directSpeechIntro} ${t.ooq}Vin mu povil, 'ta de jesʼ take vidil' i neviril${t.coq}`]: `Hej${t.directSpeechIntro} ${t.ooq}Vin mu povil, ${t.oiq}ta de jesʼ take vidil${t.ciq} i neviril${t.coq}`,
};
