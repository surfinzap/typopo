import {
  identifyDoublePrimes,
  identifySinglePrimes,
  removeExtraSpaceAroundSinglePrime,
} from "../../../src/modules/punctuation/quotes/primes.js";
import {
  placeLocaleOuterQuotes,
  placeLocaleInnerQuotes,
} from "../../../src/modules/punctuation/quotes/placement.js";
import { fixQuotes } from "../../../src/modules/punctuation/quotes.js";
import { createTestSuite, transformTestSet, t } from "../../test-utils.js";
import { transformDoubleQuoteSet } from "./helpers.js";
import Locale, { supportedLocales } from "../../../src/locale/locale.js";

const identifyDoublePrimesUnitSet = {
  // tbd later inches only as double digits
  '12′ 45 "':  "12′ 45 ″",
  "12′ 45 “":  "12′ 45 ″",
  "12′ 45 ”":  "12′ 45 ″",
  "12′ 45 ″":  "12′ 45 ″",
  "12′ 45 ‘‘": "12′ 45 ″",
  "12′ 45 ’’": "12′ 45 ″",
  "12′ 45 ''": "12′ 45 ″",
  "12′ 45 ′′": "12′ 45 ″",
  "12 ''":     "12 ″",

  // false positive to exclude long numbers (temporary)
  '“Conference 2020" and “something in quotes.”': '“Conference 2020" and “something in quotes.”',

  // identify swapped inches with terminal punctuation
  '"He was 12".': '"He was 12."',

  // a closing mark after the punctuation: the mark after the number is inches
  '"Měřil 6′ 2"."':        '"Měřil 6′ 2″."',
  '"Měřil 2"!" a odešel.': '"Měřil 2″!" a odešel.',

  // false positive, punctuation is not swapped across another quote
  '"2", not "3".': '"2″, not "3″.',

  // a closing mark is not an opening, so inches after a quote stay inches
  'Je to "velký" monitor 27".': 'Je to "velký" monitor 27″.',
  'Je to "aha", má 12".':       'Je to "aha", má 12″.',

  // a single quoted word keeps its punctuation outside
  'Je to "2020"!':      'Je to "2020"!',
  'Je to "Windows11"?': 'Je to "Windows11"?',

  // a space before the mark and an opening bracket after it: it opens a quote, not inches
  'Strana 5 "(viz níže)" chybí': 'Strana 5 "(viz níže)" chybí',
  'Bod 3 "[sic]" platí':         'Bod 3 "[sic]" platí',
  'Délka 12 "(asi)':             'Délka 12 "(asi)',
  'Délka 12"(asi)':              "Délka 12″(asi)",

  // an opening mark after a bracket
  '("He was 12".)': '("He was 12.")',

  // an opening mark at the start of a later line, or after a dash
  'Intro\n"(Je to) monitor 27".': 'Intro\n"(Je to) monitor 27."',
  'Pak –"(Je to) monitor 27".':   'Pak –"(Je to) monitor 27."',

  // false positive, not a double prime
  // tbd better identification of spaces
  'Level 3 "with" word': 'Level 3 "with" word',

  // false positive
  'He was 12".':     "He was 12″.",
  '"He was 12."':    '"He was 12."',
  'It’s 12" x 12".': "It’s 12″ x 12″.",
  'It’s 12" × 12".': "It’s 12″ × 12″.",
};

const identifyDoublePrimesModuleSet = {
  '12′ 45"':  "12′ 45″",
  "12′ 45“":  "12′ 45″",
  "12′ 45”":  "12′ 45″",
  "12′ 45″":  "12′ 45″",
  "12′ 45‘‘": "12′ 45″",
  "12′ 45’’": "12′ 45″",
  "12′ 45''": "12′ 45″",
  "12′ 45′′": "12′ 45″",
  "12′ 45′’": "12′ 45″",
  "12''":     "12″",
  "12′′":     "12″",

  '3° 5′ 30"': "3° 5′ 30″",
  '12"3′00°':  "12″3′00°",

  [`So it${t.apos}s 12" × 12", right?`]:                         `So it${t.apos}s 12″ × 12″, right?`,
  [`She said${t.directSpeechIntro} “It${t.apos}s a 12" inch!”`]: `She said${t.directSpeechIntro} ${t.ooq}It${t.apos}s a 12″ inch!${t.coq}`,
  [`It${t.apos}s 12" × 12".`]:                                   `It${t.apos}s 12″ × 12″.`,

  // identify swapped inches with terminal punctuation
  '"He was 12".':   `${t.ooq}He was 12.${t.coq}`,
  'He was 12".':    "He was 12″.", // failing on singleQuotes
  '("He was 12".)': `(${t.ooq}He was 12.${t.coq})`,

  // a closing mark after the punctuation: the mark after the number is inches
  [`"Řekl 'ahoj' v '89, měřil 6' 2"."`]: `${t.ooq}Řekl ${t.oiq}ahoj${t.ciq} v ${t.apos}89, měřil 6′ 2″.${t.coq}`,
  '"Měřil 2"!" a odešel.':               `${t.ooq}Měřil 2″!${t.coq} a odešel.`,
  [`"Řekl, měřil 6' 2"…"`]:              `${t.ooq}Řekl, měřil 6′ 2″…${t.coq}`,

  // an opening mark at the start of a later line, or after a dash
  'Intro\n"(Je to) monitor 27".': `Intro\n${t.ooq}(Je to) monitor 27.${t.coq}`,
  'Pak –"(Je to) monitor 27".':   `Pak${t.directSpeechIntro} ${t.ooq}(Je to) monitor 27.${t.coq}`,

  // a closing mark is not an opening, so inches after a quote stay inches
  'Je to "velký" monitor 27".': `Je to ${t.ooq}velký${t.coq} monitor 27″.`,
  'Je to "aha", má 12".':       `Je to ${t.ooq}aha${t.coq}, má 12″.`,

  // a space before the mark and an opening bracket after it: it opens a quote, not inches
  'Strana 5 "(viz níže)" chybí':          `Strana 5 ${t.ooq}(viz níže)${t.coq} chybí`,
  'Bod 3 "[sic]" platí':                  `Bod 3 ${t.ooq}[sic]${t.coq} platí`,
  'Sada 2 "{a, b}" stačí':                `Sada 2 ${t.ooq}{a, b}${t.coq} stačí`,
  [`Tady je 30 ${t.ooq}(korun)${t.coq}`]: `Tady je 30 ${t.ooq}(korun)${t.coq}`,
  'Délka 12"(asi)':                       "Délka 12″(asi)",
  'Monitor 27" (velký)':                  "Monitor 27″ (velký)",

  // a single quoted word keeps its punctuation outside
  'Je to "2020"!':      `Je to ${t.ooq}2020${t.coq}!`,
  'Je to "Windows11"?': `Je to ${t.ooq}Windows11${t.coq}?`,

  //false positive
  'Level 3 "with" multiple': `Level 3 ${t.ooq}with${t.coq} multiple`,

  // a sign or a range between inches is not a quoted number
  'Rozsah 12"-15" je dost': "Rozsah 12″-15″ je dost",
  'Rám 5"+3" navíc':        "Rám 5″+3″ navíc",
  'Posun -5" vlevo':        "Posun -5″ vlevo",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify inches, arcseconds, seconds following a 1–3 numbers",
    transformDoubleQuoteSet(identifyDoublePrimesUnitSet, localeName),
    (text) => placeLocaleOuterQuotes(identifyDoublePrimes(text), new Locale(localeName)),
    transformDoubleQuoteSet(identifyDoublePrimesModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

//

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
  "Je to '1/2' tady":                        `Je to ${t.ooq}1/2${t.coq} tady`,
  "Začátek '12:30' dnes":                    `Začátek ${t.ooq}12:30${t.coq} dnes`,
  // closed with two marks: one closes the quote, the other is an apostrophe
  "Je to '2020'' dnes.":                     `Je to ${t.ooq}2020${t.coq}${t.apos} dnes.`,
  // in a quote typed with two commas, a mark after a number is feet
  "Je to ,,12'\" dnes.":                     `Je to ${t.ooq}12′${t.coq} dnes.`,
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

  // a mark closing a one-word quote is a prime here; pairing takes it back
  "'2'":            "'2′",
  "x '12'":         "x '12′",
  "x '2.0'":        "x '2.0′",
  "x '3,14'":       "x '3,14′",
  "x ‚12‘":         "x ‚12′",
  "x (‘12’)":       "x (‘12′)",
  "x-'12'":         "x-'12′",
  "x,'12'":         "x,'12′",
  "x „‚12‘“":       "x „‚12′“",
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

//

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

export const primesSet = {
  ...identifyDoublePrimesModuleSet,
  ...identifySinglePrimesModuleSet,
  ...removeExtraSpaceAroundSinglePrimeSet,
};
