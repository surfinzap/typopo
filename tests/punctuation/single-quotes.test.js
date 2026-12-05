import {
  addSpaceBeforeGluedSingleQuote,
  identifyContractedAnd,
  identifyContractedBeginnings,
  identifyContractedEnds,
  identifyInWordContractions,
  identifyContractedYears,
  identifyModifierApostrophe,
  identifySinglePrimes,
  identifyUnpairedOpeningSingleQuote,
  identifyUnpairedClosingSingleQuote,
  identifyResidualApostrophes,
  placeLocaleSingleQuotes,
  removeExtraSpaceAroundSinglePrime,
} from "../../src/modules/punctuation/single-quotes.js";
import Locale, { supportedLocales } from "../../src/locale/locale.js";
import { createTestSuite, transformTestSet, t } from "../test-utils.js";
import { m } from "../../src/markers.js";
import { fixQuotes, identifyQuotePairs } from "../../src/modules/punctuation/quotes.js";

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
    (text) => placeLocaleSingleQuotes(identifyContractedAnd(text), new Locale(localeName)),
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
  "'Email me' she said":   `${t.odq}Email me${t.cdq} she said`,
  "'Emma came' she said":  `${t.odq}Emma came${t.cdq} she said`,
  "'Emília' she said":     `${t.odq}Emília${t.cdq} she said`,
  "'Middle ground' it is": `${t.odq}Middle ground${t.cdq} it is`,
  "'Tilt it' she said":    `${t.odq}Tilt it${t.cdq} she said`,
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
    (text) => placeLocaleSingleQuotes(identifyContractedBeginnings(text), new Locale(localeName)),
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

  "'he lives in Berlin' she said":    `${t.odq}he lives in Berlin${t.cdq} she said`,
  "'Do it again' she said":           `${t.odq}Do it again${t.cdq} she said`,
  "'Berlin' and 'Turin' are cities.": `${t.odq}Berlin${t.cdq} and ${t.odq}Turin${t.cdq} are cities.`,
  "I'm sittin' in 'the cabin' now.":  `I’m sittin’ in ${t.odq}the cabin${t.cdq} now.`,
  "'He's goin' to Berlin' she said":  `${t.odq}He’s goin’ to Berlin${t.cdq} she said`,

  "'We were sittin' and talkin' all day,' she said": `${t.odq}We were sittin’ and talkin’ all day,${t.cdq} she said`,

  "'I was nothin' she said": `${t.odq}I was nothin${t.cdq} she said`,

  // known limit, see the unit set
  "'Berlin' was nothin' to him": `${t.odq}Berlin’ was nothin${t.cdq} to him`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify common contractions at the end of the word as apostrophes",
    transformTestSet(identifyContractedEndsUnitSet, localeName),
    (text) => placeLocaleSingleQuotes(identifyContractedEnds(text), new Locale(localeName)),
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
  "He said'nice' and left.":                       `He said ${t.odq}nice${t.cdq} and left.`,
  "'I met O'Neill' she said":                      `${t.odq}I met O’Neill${t.cdq} she said`,
  "He's in the boys' room":                        "He’s in the boys’ room",
  [`${t.odq}She called it'nice' at once${t.cdq}`]: `${t.odq}She called it ${t.osq}nice${t.csq} at once${t.cdq}`,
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
    (text) => placeLocaleSingleQuotes(identifyInWordContractions(text), new Locale(localeName)),
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyContractedYearsModuleSet = {
  "INCHEBA '89":             "INCHEBA ’89",
  "in '70s":                 "in ’70s",
  "the '90s were 'great'":   `the ’90s were ${t.odq}great${t.cdq}`,
  "Q1 '23":                  "Q1 ’23",
  // any other year is left to pairing; an odd mark out degrades to an apostrophe
  "INCHEBA '89, the 'year'": `INCHEBA ’89, the ${t.odq}year${t.cdq}`,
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
    (text) => placeLocaleSingleQuotes(identifyContractedYears(text), new Locale(localeName)),
    transformTestSet(identifyContractedYearsModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

/*
  Module only, not part of singleQuotesSet: fixTypos adds a non-breaking space
  after a two-digit number (between 90 and bottles), so the integration run
  would not match.
  The full pipeline is covered by the behaviour snapshot.
*/
const contractedYearOrQuotePairModuleSet = {
  "He sold '90 bottles' today":  `He sold ${t.odq}90 bottles${t.cdq} today`,
  "'90 bottles' were sold":      `${t.odq}90 bottles${t.cdq} were sold`,
  "INCHEBA '89 was the year":    "INCHEBA ’89 was the year",
  "INCHEBA '89 was the 'year'":  `INCHEBA ’89 was the ${t.odq}year${t.cdq}`,
  // the second mark sits after a letter, so it closes; nothing in the text says otherwise
  "INCHEBA '89 was' the 'year'": `INCHEBA ${t.odq}89 was${t.cdq} the ${t.odq}year${t.cdq}`,
  "In '89 and '90 we moved":     "In ’89 and ’90 we moved",

  [`He said${t.directSpeechIntro} ${t.odq}We sold '90 bottles' today${t.cdq}`]: `He said${t.directSpeechIntro} ${t.odq}We sold ${t.osq}90 bottles${t.csq} today${t.cdq}`,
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

const identifySinglePrimesModuleSet = {
  "12 ' 45″": "12′ 45″",
  "12 ‘ 45″": "12′ 45″",
  "12 ’ 45″": "12′ 45″",
  "12 ‛ 45″": "12′ 45″",
  "12 ′ 45″": "12′ 45″",
  "12 ‛45″":  "12′45″",
  //this is identified wrongly as 8217, right quotation mark in module tests
  "12 '45″":  "12′45″",

  // a mark closing a one-word quote is a quote, not a prime
  "Press '2' to continue":                   `Press ${t.odq}2${t.cdq} to continue`,
  "Room '12' is free":                       `Room ${t.odq}12${t.cdq} is free`,
  "Version '2.0' is out":                    `Version ${t.odq}2.0${t.cdq} is out`,
  "Pi is '3,14' or so":                      `Pi is ${t.odq}3,14${t.cdq} or so`,
  "Teplota '-5' stupňů":                     `Teplota ${t.odq}-5${t.cdq} stupňů`,
  "Teplota '+5' stupňů":                     `Teplota ${t.odq}+5${t.cdq} stupňů`,
  "Measure '12' and '14'":                   `Measure ${t.odq}12${t.cdq} and ${t.odq}14${t.cdq}`,
  "(Press '2')":                             `(Press ${t.odq}2${t.cdq})`,
  [`${t.odq}Press '2' to continue${t.cdq}`]: `${t.odq}Press ${t.osq}2${t.csq} to continue${t.cdq}`,
  [`${t.odq}Measure '12' and '14'${t.cdq}`]: `${t.odq}Measure ${t.osq}12${t.csq} and ${t.osq}14${t.csq}${t.cdq}`,
  // the quoted part has more than one word, so these stay primes
  "In '89, he was 6' tall":                  `In ${t.apos}89, he was 6′ tall`,
  "Boards '6' and 8' long":                  `Boards ${t.odq}6${t.cdq} and 8′ long`,
  // a space before the mark and a letter after it: it opens a quote, not a prime
  "It was 6 'tall":                          `It was 6 ${t.apos}tall`,
  "He said 'here are 30 'bucks'":            `He said ${t.apos}here are 30 ${t.odq}bucks${t.cdq}`,
  "\"He said 'here are 30 'bucks'":          `${t.odq}He said ${t.apos}here are 30 ${t.osq}bucks${t.csq}`,
  "\"He said 'here are 30 'bucks":           `${t.odq}He said ${t.apos}here are 30 ${t.apos}bucks`,
  "Tady je 30 '(korun)'":                    `Tady je 30 ${t.odq}(korun)${t.cdq}`,
  "Tady je 30 '[korun]'":                    `Tady je 30 ${t.odq}[korun]${t.cdq}`,
  "\"Tady je 30 '(korun)' navíc\"":          `${t.odq}Tady je 30 ${t.osq}(korun)${t.csq} navíc${t.cdq}`,
  // a prime with the space after it stays a prime
  "\"He said 'here are 30' bucks'":          `${t.odq}He said ${t.osq}here are 30′ bucks${t.csq}`,
};

const identifySinglePrimesUnitSet = {
  "12' 45″":  "12′ 45″",
  "12‘ 45″":  "12′ 45″",
  "12’ 45″":  "12′ 45″",
  "12‛ 45″":  "12′ 45″",
  "12′ 45″":  "12′ 45″",
  "12 ′ 45″": "12 ′ 45″",
  "12'45″":   "12′45″",
  "12 '45″":  "12 ′45″",

  // a mark closing a one-word quote is left for pairing
  "'2'":            "'2'",
  "x '12'":         "x '12'",
  "x '2.0'":        "x '2.0'",
  "x '3,14'":       "x '3,14'",
  "x ‚12‘":         "x ‚12‘",
  "x (‘12’)":       "x (‘12’)",
  "x „‚12‘“":       "x „‚12‘“",
  // not one word, or glued to a word: still a prime
  "'1 and 2'":      "'1 and 2′",
  "'89 or 6'":      "'89 or 6′",
  "a'2'":           "a'2′",
  "x 6'":           "x 6′",
  // a space before the mark and a letter after it: left for pairing
  "x 30 'bucks'":   "x 30 'bucks'",
  "x 6 ‘tall":      "x 6 ‘tall",
  "x 6 ′tall":      "x 6 ′tall",
  // or an opening bracket after it
  "x 30 '(bucks)'": "x 30 '(bucks)'",
  "x 30 '[bucks]'": "x 30 '[bucks]'",
  "x 6'(tall)":     "x 6′(tall)",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify feet and arcminutes following a 1–3 numbers",
    transformTestSet(identifySinglePrimesUnitSet, localeName),
    (text) => placeLocaleSingleQuotes(identifySinglePrimes(text), new Locale(localeName)),
    transformTestSet(identifySinglePrimesModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyUnpairedOpeningSingleQuoteModuleSet = {
  // heads up! since it’s a unpaired quote it’s fixed as apostrophe within a module
  [`${t.odq}‘word${t.cdq}`]:  `${t.odq}’word${t.cdq}`,
  [`${t.odq}–‘word${t.cdq}`]: `${t.odq}–’word${t.cdq}`,
  [`${t.odq}—‘word${t.cdq}`]: `${t.odq}—’word${t.cdq}`,
  [`${t.odq}ʼword${t.cdq}`]:  `${t.odq}’word${t.cdq}`,
  [`${t.odq}‛word${t.cdq}`]:  `${t.odq}’word${t.cdq}`,
  [`${t.odq}´word${t.cdq}`]:  `${t.odq}’word${t.cdq}`,
  [`${t.odq}\`word${t.cdq}`]: `${t.odq}’word${t.cdq}`,
  [`${t.odq}′word${t.cdq}`]:  `${t.odq}’word${t.cdq}`,
  [`${t.odq}‹word${t.cdq}`]:  `${t.odq}’word${t.cdq}`,
  [`${t.odq}›word${t.cdq}`]:  `${t.odq}’word${t.cdq}`,
};

const identifyUnpairedOpeningSingleQuoteUnitSet = {
  '" \'word"': `" ${m.osqUnpaired}word"`,
  '" ‚word"':  `" ${m.osqUnpaired}word"`,
  " ‘word":    ` ${m.osqUnpaired}word`,
  "–‘word":    `–${m.osqUnpaired}word`,
  "—‘word":    `—${m.osqUnpaired}word`,
  " ʼword":    ` ${m.osqUnpaired}word`,
  " ‛word":    ` ${m.osqUnpaired}word`,
  " ´word":    ` ${m.osqUnpaired}word`,
  " `word":    ` ${m.osqUnpaired}word`,
  " ′word":    ` ${m.osqUnpaired}word`,
  " ‹word":    ` ${m.osqUnpaired}word`,
  " ›word":    ` ${m.osqUnpaired}word`,

  // the start of a later line counts as the start of the text: a line is a paragraph
  "‘word":      `${m.osqUnpaired}word`,
  "a\n‘word":   `a\n${m.osqUnpaired}word`,
  "a\r\n‘word": `a\r\n${m.osqUnpaired}word`,
};
supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify unpaired left single quote",
    transformTestSet(identifyUnpairedOpeningSingleQuoteUnitSet, localeName),
    (text) => identifyUnpairedOpeningSingleQuote(text),
    transformTestSet(identifyUnpairedOpeningSingleQuoteModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyUnpairedClosingSingleQuoteModuleSet = {
  // heads up! since it’s a unpaired quote it’s fixed as apostrophe within a module
  // except a word-final U+02BC: a modifier letter is kept as itself, see identifyModifierApostrophe
  [`${t.odq}word'${t.cdq}`]:  `${t.odq}word’${t.cdq}`,
  [`${t.odq}word‚${t.cdq}`]:  `${t.odq}word’${t.cdq}`,
  [`${t.odq}word‘${t.cdq}`]:  `${t.odq}word’${t.cdq}`,
  [`${t.odq}wordʼ${t.cdq}`]:  `${t.odq}wordʼ${t.cdq}`,
  [`${t.odq}word‛${t.cdq}`]:  `${t.odq}word’${t.cdq}`,
  [`${t.odq}word´${t.cdq}`]:  `${t.odq}word’${t.cdq}`,
  [`${t.odq}word\`${t.cdq}`]: `${t.odq}word’${t.cdq}`,
  [`${t.odq}word′${t.cdq}`]:  `${t.odq}word’${t.cdq}`,
  [`${t.odq}word‹${t.cdq}`]:  `${t.odq}word’${t.cdq}`,
  [`${t.odq}word›${t.cdq}`]:  `${t.odq}word’${t.cdq}`,
};

const identifyUnpairedClosingSingleQuoteUnitSet = {
  [`${t.odq}word!'${t.cdq}`]: `${t.odq}word!${m.csqUnpaired}${t.cdq}`,
  [`${t.odq}word.'${t.cdq}`]: `${t.odq}word.${m.csqUnpaired}${t.cdq}`,
  [`${t.odq}word':${t.cdq}`]: `${t.odq}word${m.csqUnpaired}:${t.cdq}`,
  [`${t.odq}word',${t.cdq}`]: `${t.odq}word${m.csqUnpaired},${t.cdq}`,
  '"word\'"':                 `"word${m.csqUnpaired}"`,
  '"word‚"':                  `"word${m.csqUnpaired}"`,
  "word‘":                    `word${m.csqUnpaired}`,
  "wordʼ":                    `word${m.csqUnpaired}`,
  "word‛":                    `word${m.csqUnpaired}`,
  "word´":                    `word${m.csqUnpaired}`,
  "word`":                    `word${m.csqUnpaired}`,
  "word′":                    `word${m.csqUnpaired}`,
  "word‹":                    `word${m.csqUnpaired}`,
  "word›":                    `word${m.csqUnpaired}`,
  "word.'":                   `word.${m.csqUnpaired}`,
  "word!'":                   `word!${m.csqUnpaired}`,
  "word':":                   `word${m.csqUnpaired}:`,
  "word',":                   `word${m.csqUnpaired},`,
  "word' ":                   `word${m.csqUnpaired} `,
  "3000› ":                   `3000${m.csqUnpaired} `,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify unpaired right single quote",
    transformTestSet(identifyUnpairedClosingSingleQuoteUnitSet, localeName),
    (text) => identifyUnpairedClosingSingleQuote(text),
    transformTestSet(identifyUnpairedClosingSingleQuoteModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const replaceSinglePrimeWSingleQuoteModuleSet = {
  [`He said${t.directSpeechIntro} ${t.odq}What about 'Localhost 3000', is that good?${t.cdq}`]: `He said${t.directSpeechIntro} ${t.odq}What about ${t.osq}Localhost 3000,${t.csq} is that good?${t.cdq}`,

  [`He said${t.directSpeechIntro} ${t.odq}Here are 30 'bucks'${t.cdq}`]: `He said${t.directSpeechIntro} ${t.odq}Here are 30 ${t.osq}bucks${t.csq}${t.cdq}`,

  // the rebuilt pair takes its glyphs from the depth, as any other pair
  "He sold 'Konference 2020' today":                          `He sold ${t.odq}Konference 2020${t.cdq} today`,
  "Here are 30 'bucks'":                                      `Here are 30 ${t.odq}bucks${t.cdq}`,
  "Here are 30 'big bucks' and 5' rope":                      `Here are 30 ${t.odq}big bucks${t.cdq} and 5′ rope`,
  "What about 'Localhost 3000', is that good?":               `What about ${t.odq}Localhost 3000,${t.cdq} is that good?`,
  [`${t.odq}I sold 'Konference 2020' today${t.cdq}`]:         `${t.odq}I sold ${t.osq}Konference 2020${t.csq} today${t.cdq}`,
  // a pair inside the rebuilt one goes one level deeper
  "He sold 'Konference \"Praha\" 2020' today":                `He sold ${t.odq}Konference ${t.osq}Praha${t.csq} 2020${t.cdq} today`,
  [`${t.odq}I sold 'Konference "Praha" 2020' today${t.cdq}`]: `${t.odq}I sold ${t.osq}Konference ${t.odq}Praha${t.cdq} 2020${t.csq} today${t.cdq}`,
  // at the start of a later line, as at the start of the text: a line is a paragraph
  "'Konference 2020' is today":                               `${t.odq}Konference 2020${t.cdq} is today`,
  "Intro\n'Konference 2020' is today":                        `Intro\n${t.odq}Konference 2020${t.cdq} is today`,
  "Intro\n'Konference 2020'":                                 `Intro\n${t.odq}Konference 2020${t.cdq}`,
  "Intro\n\"I sold 'Konference 2020' today\"":                `Intro\n${t.odq}I sold ${t.osq}Konference 2020${t.csq} today${t.cdq}`,
  // right after an opening double quote or a bracket
  "\"'Konference 2020' is today\"":                           `${t.odq}${t.osq}Konference 2020${t.csq} is today${t.cdq}`,
  "('Konference 2020')":                                      `(${t.odq}Konference 2020${t.cdq})`,
  "['Konference 2020']":                                      `[${t.odq}Konference 2020${t.cdq}]`,
  "{'Konference 2020'}":                                      `{${t.odq}Konference 2020${t.cdq}}`,
  "\"('Konference 2020')\"":                                  `${t.odq}(${t.osq}Konference 2020${t.csq})${t.cdq}`,
};

// raw marks around a prime marker, as identifyQuotePairs sees them
const replaceSinglePrimeWSingleQuoteUnitSet = {
  [`'word${m.singlePrime}`]: `${m.odq}word${m.cdq}`,
  [`${m.singlePrime}word'`]: `${m.odq}word${m.cdq}`,

  // depth: inside a pair, after a closed pair, after an unclosed double opening, on a new line
  [`"a 'word${m.singlePrime} b"`]:   `${m.odq}a ${m.osq}word${m.csq} b${m.cdq}`,
  [`"a" 'word${m.singlePrime}`]:     `${m.odq}a${m.cdq} ${m.odq}word${m.cdq}`,
  [`"a 'word${m.singlePrime}`]:      `"a ${m.osq}word${m.csq}`,
  [`"a\nx 'word${m.singlePrime}`]:   `"a\nx ${m.odq}word${m.cdq}`,
  // a mark at the start of a later line opens, as at the start of the text
  [`a\n'word${m.singlePrime}`]:      `a\n${m.odq}word${m.cdq}`,
  [`a\r\n'word${m.singlePrime}`]:    `a\r\n${m.odq}word${m.cdq}`,
  // a pair inside the rebuilt one goes one level deeper
  [`'a "b" 2020${m.singlePrime}`]:   `${m.odq}a ${m.osq}b${m.csq} 2020${m.cdq}`,
  // a rebuilt pair never crosses a pair: the prime stays a prime
  [`'a "b 2020${m.singlePrime} c"`]: `'a ${m.odq}b 2020${m.singlePrime} c${m.cdq}`,
  // no leftover mark beside it: a prime
  [`6${m.singlePrime} tall`]:        `6${m.singlePrime} tall`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Pair a misread single prime with a single quote",
    transformTestSet(replaceSinglePrimeWSingleQuoteUnitSet, localeName),
    (text) => identifyQuotePairs(text),
    transformTestSet(replaceSinglePrimeWSingleQuoteModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyResidualApostrophesSet = {
  "Hers'": "Hers’",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify residual apostrophes",
    transformTestSet(identifyResidualApostrophesSet, localeName),
    (text) => placeLocaleSingleQuotes(identifyResidualApostrophes(text), localeName),
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const removeExtraSpaceAroundSinglePrimeSet = {
  "12 ′ 45″": "12′ 45″",
  "12 ′45″":  "12′45″",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Remove extra space around a single prime",
    transformTestSet(removeExtraSpaceAroundSinglePrimeSet, localeName),
    (text) => removeExtraSpaceAroundSinglePrime(text),
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

export const singleQuotesSet = {
  ...identifyContractedAndModuleSet,
  ...identifyContractedBeginningsSet,
  ...identifyContractedBeginningsFalsePositivesModuleSet,
  ...identifyContractedEndsModuleSet,
  ...addSpaceBeforeGluedSingleQuoteModuleSet,
  ...identifyInWordContractionsSet,
  ...identifyContractedYearsModuleSet,
  ...identifyModifierApostropheModuleSet,
  ...identifySinglePrimesModuleSet,
  ...identifyUnpairedOpeningSingleQuoteModuleSet,
  ...identifyUnpairedClosingSingleQuoteModuleSet,
  ...replaceSinglePrimeWSingleQuoteModuleSet,
  ...identifyResidualApostrophesSet,
  ...removeExtraSpaceAroundSinglePrimeSet,

  // a word-final modifier letter apostrophe (jesʼ) is kept out of pairing, see identifyModifierApostrophe.
  // typed as a plain ' instead, nothing tells it from a closing quote and it closes the pair early
  // (accepted limitation, pinned in quotes/pairing.test.js)
  [`Hej${t.directSpeechIntro} ${t.odq}Vin mu povil, 'ta de jesʼ take vidil' i neviril${t.cdq}`]: `Hej${t.directSpeechIntro} ${t.odq}Vin mu povil, ${t.osq}ta de jesʼ take vidil${t.csq} i neviril${t.cdq}`,
};
