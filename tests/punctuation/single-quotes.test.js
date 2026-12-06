import {
  addSpaceBeforeGluedSingleQuote,
  identifyContractedAnd,
  identifyContractedBeginnings,
  identifyContractedEnds,
  identifyInWordContractions,
  identifyContractedYears,
  identifyModifierApostrophe,
  identifyResidualApostrophes,
} from "../../src/modules/punctuation/quotes/apostrophes.js";
import {
  identifySinglePrimes,
  removeExtraSpaceAroundSinglePrime,
} from "../../src/modules/punctuation/quotes/primes.js";
import { placeLocaleInnerQuotes } from "../../src/modules/punctuation/quotes/placement.js";
import Locale, { supportedLocales } from "../../src/locale/locale.js";
import { createTestSuite, transformTestSet, t } from "../test-utils.js";
import { m } from "../../src/markers.js";
import { fixQuotes } from "../../src/modules/punctuation/quotes.js";
import { identifyQuotePairs } from "../../src/modules/punctuation/quotes/pairs.js";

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
    (text) => placeLocaleInnerQuotes(identifyContractedAnd(text), new Locale(localeName)),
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
    (text) => placeLocaleInnerQuotes(identifyContractedBeginnings(text), new Locale(localeName)),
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
    (text) => placeLocaleInnerQuotes(identifyContractedEnds(text), new Locale(localeName)),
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
    (text) => placeLocaleInnerQuotes(identifyInWordContractions(text), new Locale(localeName)),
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
    (text) => placeLocaleInnerQuotes(identifyContractedYears(text), new Locale(localeName)),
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
  "Press '2' to continue":                   `Press ${t.ooq}2${t.coq} to continue`,
  "Room '12' is free":                       `Room ${t.ooq}12${t.coq} is free`,
  "Version '2.0' is out":                    `Version ${t.ooq}2.0${t.coq} is out`,
  "Pi is '3,14' or so":                      `Pi is ${t.ooq}3,14${t.coq} or so`,
  "Teplota '-5' stupňů":                     `Teplota ${t.ooq}-5${t.coq} stupňů`,
  "Teplota '+5' stupňů":                     `Teplota ${t.ooq}+5${t.coq} stupňů`,
  "Measure '12' and '14'":                   `Measure ${t.ooq}12${t.coq} and ${t.ooq}14${t.coq}`,
  "(Press '2')":                             `(Press ${t.ooq}2${t.coq})`,
  // glued to the word before by a hyphen or a comma, as after a space
  "Řekl-'89' včera":                         `Řekl${t.directSpeechIntro} ${t.ooq}89${t.coq} včera`,
  "Řekl,'89' včera":                         `Řekl${t.directSpeechIntro} ${t.ooq}89${t.coq} včera`,
  [`${t.ooq}Press '2' to continue${t.coq}`]: `${t.ooq}Press ${t.oiq}2${t.ciq} to continue${t.coq}`,
  [`${t.ooq}Measure '12' and '14'${t.coq}`]: `${t.ooq}Measure ${t.oiq}12${t.ciq} and ${t.oiq}14${t.ciq}${t.coq}`,
  // the quoted part has more than one word, so these stay primes
  "In '89, he was 6' tall":                  `In ${t.apos}89, he was 6′ tall`,
  "Boards '6' and 8' long":                  `Boards ${t.ooq}6${t.coq} and 8′ long`,
  // a space before the mark and a letter after it: it opens a quote, not a prime
  "It was 6 'tall":                          `It was 6 ${t.apos}tall`,
  "He said 'here are 30 'bucks'":            `He said ${t.apos}here are 30 ${t.ooq}bucks${t.coq}`,
  "\"He said 'here are 30 'bucks'":          `${t.ooq}He said ${t.apos}here are 30 ${t.oiq}bucks${t.ciq}`,
  "\"He said 'here are 30 'bucks":           `${t.ooq}He said ${t.apos}here are 30 ${t.apos}bucks`,
  "Tady je 30 '(korun)'":                    `Tady je 30 ${t.ooq}(korun)${t.coq}`,
  "Tady je 30 '[korun]'":                    `Tady je 30 ${t.ooq}[korun]${t.coq}`,
  "\"Tady je 30 '(korun)' navíc\"":          `${t.ooq}Tady je 30 ${t.oiq}(korun)${t.ciq} navíc${t.coq}`,
  // a prime with the space after it stays a prime
  "\"He said 'here are 30' bucks'":          `${t.ooq}He said ${t.oiq}here are 30′ bucks${t.ciq}`,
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
  "x-'12'":         "x-'12'",
  "x,'12'":         "x,'12'",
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
    (text) => placeLocaleInnerQuotes(identifySinglePrimes(text), new Locale(localeName)),
    transformTestSet(identifySinglePrimesModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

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

const misreadSinglePrimeModuleSet = {
  [`He said${t.directSpeechIntro} ${t.ooq}What about 'Localhost 3000', is that good?${t.coq}`]: `He said${t.directSpeechIntro} ${t.ooq}What about ${t.oiq}Localhost 3000,${t.ciq} is that good?${t.coq}`,

  [`He said${t.directSpeechIntro} ${t.ooq}Here are 30 'bucks'${t.coq}`]: `He said${t.directSpeechIntro} ${t.ooq}Here are 30 ${t.oiq}bucks${t.ciq}${t.coq}`,

  // the rebuilt pair takes its glyphs from the depth, as any other pair
  "He sold 'Konference 2020' today":                          `He sold ${t.ooq}Konference 2020${t.coq} today`,
  "Here are 30 'bucks'":                                      `Here are 30 ${t.ooq}bucks${t.coq}`,
  "Here are 30 'big bucks' and 5' rope":                      `Here are 30 ${t.ooq}big bucks${t.coq} and 5′ rope`,
  "What about 'Localhost 3000', is that good?":               `What about ${t.ooq}Localhost 3000,${t.coq} is that good?`,
  [`${t.ooq}I sold 'Konference 2020' today${t.coq}`]:         `${t.ooq}I sold ${t.oiq}Konference 2020${t.ciq} today${t.coq}`,
  // a pair inside the rebuilt one goes one level deeper
  "He sold 'Konference \"Praha\" 2020' today":                `He sold ${t.ooq}Konference ${t.oiq}Praha${t.ciq} 2020${t.coq} today`,
  [`${t.ooq}I sold 'Konference "Praha" 2020' today${t.coq}`]: `${t.ooq}I sold ${t.oiq}Konference ${t.ooq}Praha${t.coq} 2020${t.ciq} today${t.coq}`,
  // at the start of a later line, as at the start of the text: a line is a paragraph
  "'Konference 2020' is today":                               `${t.ooq}Konference 2020${t.coq} is today`,
  "Intro\n'Konference 2020' is today":                        `Intro\n${t.ooq}Konference 2020${t.coq} is today`,
  "Intro\n'Konference 2020'":                                 `Intro\n${t.ooq}Konference 2020${t.coq}`,
  "Intro\n\"I sold 'Konference 2020' today\"":                `Intro\n${t.ooq}I sold ${t.oiq}Konference 2020${t.ciq} today${t.coq}`,
  // right after an opening double quote or a bracket
  "\"'Konference 2020' is today\"":                           `${t.ooq}${t.oiq}Konference 2020${t.ciq} is today${t.coq}`,
  "('Konference 2020')":                                      `(${t.ooq}Konference 2020${t.coq})`,
  "['Konference 2020']":                                      `[${t.ooq}Konference 2020${t.coq}]`,
  "{'Konference 2020'}":                                      `{${t.ooq}Konference 2020${t.coq}}`,
  "\"('Konference 2020')\"":                                  `${t.ooq}(${t.oiq}Konference 2020${t.ciq})${t.coq}`,
  // glued to the word before by a hyphen or a comma, as after a space
  "Řekl-'ahoj 2020' včera":                                   `Řekl${t.directSpeechIntro} ${t.ooq}ahoj 2020${t.coq} včera`,
  "Řekl,'ahoj 2020' včera":                                   `Řekl${t.directSpeechIntro} ${t.ooq}ahoj 2020${t.coq} včera`,
  // a comma or a dash before a mark that is followed by punctuation ends the quote
  "Řekl 'ano,') včera":                                       `Řekl ${t.ooq}ano${t.coq},) včera`,
  "Řekl 'slovo –'. včera":                                    `Řekl ${t.ooq}slovo –${t.coq}. včera`,
};

// raw marks around a prime marker, as identifyQuotePairs sees them
const misreadSinglePrimeUnitSet = {
  [`'word${m.singlePrime}`]: `${m.ooq}word${m.coq}`,
  [`${m.singlePrime}word'`]: `${m.ooq}word${m.coq}`,

  // depth: inside a pair, after a closed pair, after an unclosed double opening, on a new line
  [`"a 'word${m.singlePrime} b"`]:   `${m.ooq}a ${m.oiq}word${m.ciq} b${m.coq}`,
  [`"a" 'word${m.singlePrime}`]:     `${m.ooq}a${m.coq} ${m.ooq}word${m.coq}`,
  [`"a 'word${m.singlePrime}`]:      `"a ${m.oiq}word${m.ciq}`,
  [`"a\nx 'word${m.singlePrime}`]:   `"a\nx ${m.ooq}word${m.coq}`,
  // a mark at the start of a later line opens, as at the start of the text
  [`a\n'word${m.singlePrime}`]:      `a\n${m.ooq}word${m.coq}`,
  [`a\r\n'word${m.singlePrime}`]:    `a\r\n${m.ooq}word${m.coq}`,
  // a pair inside the rebuilt one goes one level deeper
  [`'a "b" 2020${m.singlePrime}`]:   `${m.ooq}a ${m.oiq}b${m.ciq} 2020${m.coq}`,
  // a rebuilt pair never crosses a pair: the prime stays a prime
  [`'a "b 2020${m.singlePrime} c"`]: `'a ${m.ooq}b 2020${m.singlePrime} c${m.coq}`,
  // no leftover mark beside it: a prime
  [`6${m.singlePrime} tall`]:        `6${m.singlePrime} tall`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Pair a misread single prime with a single quote",
    transformTestSet(misreadSinglePrimeUnitSet, localeName),
    (text) => identifyQuotePairs(text),
    transformTestSet(misreadSinglePrimeModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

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
    (text) => placeLocaleInnerQuotes(identifyResidualApostrophes(text), localeName),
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
  ...leftoverOpeningSingleMarkModuleSet,
  ...leftoverClosingSingleMarkModuleSet,
  ...misreadSinglePrimeModuleSet,
  ...identifyResidualApostrophesSet,
  ...removeExtraSpaceAroundSinglePrimeSet,

  // a word-final modifier letter apostrophe (jesʼ) is kept out of pairing, see identifyModifierApostrophe.
  // typed as a plain ' instead, nothing tells it from a closing quote and it closes the pair early
  // (accepted limitation, pinned in quotes/pairing.test.js)
  [`Hej${t.directSpeechIntro} ${t.ooq}Vin mu povil, 'ta de jesʼ take vidil' i neviril${t.coq}`]: `Hej${t.directSpeechIntro} ${t.ooq}Vin mu povil, ${t.oiq}ta de jesʼ take vidil${t.ciq} i neviril${t.coq}`,
};
