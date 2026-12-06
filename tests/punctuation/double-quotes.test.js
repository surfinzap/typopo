import {
  removeExtraPunctuationBeforeQuotes,
  removeExtraPunctuationAfterQuotes,
  removeExtraSpacesAroundQuotes,
  addSpaceBeforeOpeningOuterQuote,
  addSpaceAfterClosingOuterQuote,
  fixDirectSpeechIntro,
} from "../../src/modules/punctuation/quotes/surroundings.js";
import { identifyDoublePrimes } from "../../src/modules/punctuation/quotes/primes.js";
import {
  identifyUnpairedOpeningDoubleQuote,
  identifyUnpairedClosingDoubleQuote,
  removeUnidentifiedDoubleQuote,
} from "../../src/modules/punctuation/quotes/leftovers.js";
import { placeLocaleOuterQuotes } from "../../src/modules/punctuation/quotes/placement.js";
import Locale, { supportedLocales } from "../../src/locale/locale.js";
import { createTestSuite, transformTestSet, t } from "../test-utils.js";
import { m } from "../../src/markers.js";
import { fixQuotes } from "../../src/modules/punctuation/quotes.js";
import { identifyQuotePairs } from "../../src/modules/punctuation/quotes/pairs.js";

const doubleQuotesFalsePositives = {
  "č., s., fol., str.,":                       "č., s., fol., str.,",
  [`Byl to ${t.ooq}Karel IV.${t.coq}, ktery`]: `Byl to ${t.ooq}Karel IV.${t.coq}, ktery`,
  [`Hey.${t.coq}`]:                            `Hey.${t.coq}`,
};

/* Unit tests only; the pipeline cases are in quotes/shared.test.js */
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

/* Unit tests only; the pipeline cases are in quotes/shared.test.js */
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

const doubleQuotePairsUnitSet = {
  '" quoted material "': `${t.ooq} quoted material ${t.coq}`,
  '"quoted material "':  `${t.ooq}quoted material ${t.coq}`,
  '" quoted material"':  `${t.ooq} quoted material${t.coq}`,

  // the pipeline runs these for every kind and nesting, see quotes/shared.test.js
  '"quoted material"':                       `${t.ooq}quoted material${t.coq}`,
  'unquoted "quoted material" material':     `unquoted ${t.ooq}quoted material${t.coq} material`,
  '"quoted material" and "quoted material"': `${t.ooq}quoted material${t.coq} and ${t.ooq}quoted material${t.coq}`,

  // a number before a double prime marker, with a sign or a decimal part
  [`"5${m.doublePrime}`]:                       `${t.ooq}5${t.coq}`,
  [`"-5${m.doublePrime}`]:                      `${t.ooq}-5${t.coq}`,
  [`"+5${m.doublePrime}`]:                      `${t.ooq}+5${t.coq}`,
  [`"−5${m.doublePrime}`]:                      `${t.ooq}−5${t.coq}`,
  [`"±5${m.doublePrime}`]:                      `${t.ooq}±5${t.coq}`,
  [`"5,5${m.doublePrime}`]:                     `${t.ooq}5,5${t.coq}`,
  [`"-5.5${m.doublePrime}`]:                    `${t.ooq}-5.5${t.coq}`,
  [`"-5${m.doublePrime}, "+3${m.doublePrime}`]: `${t.ooq}-5${t.coq}, ${t.ooq}+3${t.coq}`,
};

const doubleQuotePairsModuleSet = {
  '„quoted material"':     `${t.ooq}quoted material${t.coq}`,
  "«quoted material«":     `${t.ooq}quoted material${t.coq}`,
  "’’quoted material''":   `${t.ooq}quoted material${t.coq}`,
  "‹‹quoted material››":   `${t.ooq}quoted material${t.coq}`,
  ",,quoted material,,":   `${t.ooq}quoted material${t.coq}`,
  "‘‘quoted material‘‘":   `${t.ooq}quoted material${t.coq}`,
  "‘‘‘quoted material‘‘‘": `${t.ooq}quoted material${t.coq}`,
  "´´quoted material´´":   `${t.ooq}quoted material${t.coq}`,
  "``quoted material``":   `${t.ooq}quoted material${t.coq}`,
  "“quoted material”":     `${t.ooq}quoted material${t.coq}`,
  "„quoted material“":     `${t.ooq}quoted material${t.coq}`,
  "«quoted material»":     `${t.ooq}quoted material${t.coq}`,

  // primes × double quotes
  '"Conference 2020" and "something in quotes."': `${t.ooq}Conference 2020${t.coq} and ${t.ooq}something in quotes.${t.coq}`,
  [`"Gone in 60${m.doublePrime}"`]:               `${t.ooq}Gone in 60″${t.coq}`,

  '"2020"': `${t.ooq}2020${t.coq}`,
  '"202"':  `${t.ooq}202${t.coq}`,

  // a number with a sign or a decimal part
  'Teplota "-5" stupňů':               `Teplota ${t.ooq}-5${t.coq} stupňů`,
  'Teplota "+5" stupňů':               `Teplota ${t.ooq}+5${t.coq} stupňů`,
  'Teplota "−5" stupňů':               `Teplota ${t.ooq}−5${t.coq} stupňů`,
  'Teplota "±5" stupňů':               `Teplota ${t.ooq}±5${t.coq} stupňů`,
  'Teplota "-5,5" stupňů':             `Teplota ${t.ooq}-5,5${t.coq} stupňů`,
  'Teplota "-5.5" stupňů':             `Teplota ${t.ooq}-5.5${t.coq} stupňů`,
  '"-5" stupňů':                       `${t.ooq}-5${t.coq} stupňů`,
  'Nejdřív "-5", potom "+3" stupňů':   `Nejdřív ${t.ooq}-5${t.coq}, potom ${t.ooq}+3${t.coq} stupňů`,
  'Nejdřív "5,5", potom "6,5" stupňů': `Nejdřív ${t.ooq}5,5${t.coq}, potom ${t.ooq}6,5${t.coq} stupňů`,

  // a word with a bracketed part stays one word, its punctuation outside
  'Roku 2020 "(ne)bezpečí" rostlo': `Roku 2020 ${t.ooq}(ne)bezpečí${t.coq} rostlo`,
  'Bylo to "(ne)bezpečí".':         `Bylo to ${t.ooq}(ne)bezpečí${t.coq}.`,

  // false positive
  [`"starting quotes, primes 90${m.doublePrime}, ending quotes"`]: `${t.ooq}starting quotes, primes 90″, ending quotes${t.coq}`,

  //jibberish inside quotes
  ",,idjsa; frilj f0d, if9,,": `${t.ooq}idjsa; frilj f0d, if9${t.coq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify double quote pairs",
    transformDoubleQuoteSet(
      { ...doubleQuotePairsUnitSet, ...doubleQuotePairsModuleSet },
      localeName
    ),
    (text) => placeLocaleOuterQuotes(identifyQuotePairs(text), new Locale(localeName)),
    transformDoubleQuoteSet(doubleQuotePairsModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

// a quoted number takes its glyphs from the depth, as any other pair
const quotedNumberDepthUnitSet = {
  [`"a "202${m.doublePrime} b"`]:  `${m.ooq}a ${m.oiq}202${m.ciq} b${m.coq}`,
  [`'a "202${m.doublePrime} b'`]:  `${m.ooq}a ${m.oiq}202${m.ciq} b${m.coq}`,
  [`"a "-5,5${m.doublePrime} b"`]: `${m.ooq}a ${m.oiq}-5,5${m.ciq} b${m.coq}`,
  [`"a "202${m.doublePrime} b`]:   `"a ${m.oiq}202${m.ciq} b`,
  [`"202${m.doublePrime} a "b`]:   `${m.ooq}202${m.coq} a "b`,
};

const quotedNumberDepthModuleSet = {
  'Řekl "slovo "202" tady" konec':    `Řekl ${t.ooq}slovo ${t.oiq}202${t.ciq} tady${t.coq} konec`,
  'Řekl "slovo "202″ tady" konec':    `Řekl ${t.ooq}slovo ${t.oiq}202${t.ciq} tady${t.coq} konec`,
  "Řekl 'slovo \"202\" tady' konec":  `Řekl ${t.ooq}slovo ${t.oiq}202${t.ciq} tady${t.coq} konec`,
  'Řekl "cena "-5,5" tady" konec':    `Řekl ${t.ooq}cena ${t.oiq}-5,5${t.ciq} tady${t.coq} konec`,
  '"Vyhrál "5" potom "6" bodů" řekl': `${t.ooq}Vyhrál ${t.oiq}5${t.ciq} potom ${t.oiq}6${t.ciq} bodů${t.coq} řekl`,
  '"Řekl "202" potom odešel':         `${t.ooq}Řekl ${t.oiq}202${t.ciq} potom odešel`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Nest a quoted number",
    transformTestSet(quotedNumberDepthUnitSet, localeName),
    (text) => identifyQuotePairs(text),
    transformDoubleQuoteSet(quotedNumberDepthModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

// backticks are typed quotes, not code: code spans are the caller’s job (typopo-vscode skips them)
const backtickQuotesModuleSet = {
  "Použij `kód` tady":       `Použij ${t.ooq}kód${t.coq} tady`,
  "Použij `kód' tady":       `Použij ${t.ooq}kód${t.coq} tady`,
  "`kód` nebo `test`":       `${t.ooq}kód${t.coq} nebo ${t.ooq}test${t.coq}`,
  'Řekl "slovo `kód` tady"': `Řekl ${t.ooq}slovo ${t.oiq}kód${t.ciq} tady${t.coq}`,
  "Použij ``kód'' tady":     `Použij ${t.ooq}kód${t.coq} tady`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Backticks become quotes",
    transformDoubleQuoteSet(backtickQuotesModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    {},
    null,
    localeName
  );
});

const identifyUnpairedOpeningDoubleQuoteSet = {
  '"unpaired left quote.':    `${t.ooq}unpaired left quote.`,
  "«unpaired left quote.":    `${t.ooq}unpaired left quote.`,
  "„unpaired left quote.":    `${t.ooq}unpaired left quote.`,
  ",,unpaired left quote.":   `${t.ooq}unpaired left quote.`,
  "‹‹unpaired left quote.":   `${t.ooq}unpaired left quote.`,
  "‘‘unpaired left quote.":   `${t.ooq}unpaired left quote.`,
  '"Unpaired left quote.':    `${t.ooq}Unpaired left quote.`,
  "“Unpaired left quote.":    `${t.ooq}Unpaired left quote.`,
  "«Unpaired left quote.":    `${t.ooq}Unpaired left quote.`,
  "„Unpaired left quote.":    `${t.ooq}Unpaired left quote.`,
  ",,Unpaired left quote.":   `${t.ooq}Unpaired left quote.`,
  "‹‹Unpaired left quote.":   `${t.ooq}Unpaired left quote.`,
  "‘‘Unpaired left quote.":   `${t.ooq}Unpaired left quote.`,
  "‘‘1 unpaired left quote.": `${t.ooq}1 unpaired left quote.`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify unpaired left double quote",
    transformDoubleQuoteSet(identifyUnpairedOpeningDoubleQuoteSet, localeName),
    (text) =>
      placeLocaleOuterQuotes(identifyUnpairedOpeningDoubleQuote(text), new Locale(localeName)),
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyUnpairedClosingDoubleQuoteSet = {
  'unpaired" right quote.':  `unpaired${t.coq} right quote.`,
  "unpaired« right quote.":  `unpaired${t.coq} right quote.`,
  "unpaired„ right quote.":  `unpaired${t.coq} right quote.`,
  "unpaired” right quote.":  `unpaired${t.coq} right quote.`,
  "unpaired“ right quote.":  `unpaired${t.coq} right quote.`,
  "unpaired,, right quote.": `unpaired${t.coq} right quote.`,
  "unpaired›› right quote.": `unpaired${t.coq} right quote.`,
  "unpaired‘‘ right quote.": `unpaired${t.coq} right quote.`,
  'UNPAIRED" right quote.':  `UNPAIRED${t.coq} right quote.`,
  'unpaired right quote."':  `unpaired right quote.${t.coq}`,
  'unpaired right quote…"':  `unpaired right quote…${t.coq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify unpaired right double quote",
    transformDoubleQuoteSet(identifyUnpairedClosingDoubleQuoteSet, localeName),
    (text) =>
      placeLocaleOuterQuotes(identifyUnpairedClosingDoubleQuote(text), new Locale(localeName)),
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const removeUnidentifiedDoubleQuoteSet = {
  "word „ word":  "word word",
  "word “ word":  "word word",
  "word ” word":  "word word",
  'word " word':  "word word",
  "word « word":  "word word",
  "word » word":  "word word",
  "word ″ word":  "word word",
  "word ‘‘ word": "word word",
  "word ‚‚ word": "word word",
  "word ’’ word": "word word",
  "word '' word": "word word",
  "word ‹‹ word": "word word",
  "word ›› word": "word word",
  "word ′′ word": "word word",
  "word ´´ word": "word word",
  "word `` word": "word word",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Remove unidentified double quotes",
    transformDoubleQuoteSet(removeUnidentifiedDoubleQuoteSet, localeName),
    removeUnidentifiedDoubleQuote,
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

// raw marks around a prime marker, as identifyQuotePairs sees them
const misreadDoublePrimeUnitSet = {
  [`"word${m.doublePrime}`]: `${m.ooq}word${m.coq}`,
  [`${m.doublePrime}word"`]: `${m.ooq}word${m.coq}`,

  // the rebuilt pair takes its glyphs from the depth, as any other pair
  [`'a "word${m.doublePrime} b'`]: `${m.ooq}a ${m.oiq}word${m.ciq} b${m.coq}`,
  [`"a 'b' 2020${m.doublePrime}`]: `${m.ooq}a ${m.oiq}b${m.ciq} 2020${m.coq}`,
};

const misreadDoublePrimeModuleSet = {
  'It’s called "Localhost 3000" and it’s pretty fast.': `It’s called ${t.ooq}Localhost 3000${t.coq} and it’s pretty fast.`,
  'Here are 30 "bucks"':                                `Here are 30 ${t.ooq}bucks${t.coq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Pair a misread double prime with a double quote",
    transformTestSet(misreadDoublePrimeUnitSet, localeName),
    (text) => identifyQuotePairs(text),
    transformDoubleQuoteSet(misreadDoublePrimeModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const removeExtraSpacesAroundDoublePrimesSet = {
  "12′ 45 ″":       "12′ 45″",
  "3° 5′ 30 ″":     "3° 5′ 30″",
  "3° 5′ 30 ″ and": "3° 5′ 30″ and",
};

/* The quote cases run in the pipeline for every kind, see quotes/shared.test.js */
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

/* Unit tests only; the pipeline runs these for every kind, see quotes/shared.test.js */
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

/* Unit tests only; the pipeline runs these for every kind, see quotes/shared.test.js */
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

/* Unit tests only; the pipeline runs these for every kind, see quotes/shared.test.js */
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

export const doubleQuotesSet = {
  ...identifyDoublePrimesModuleSet,
  ...doubleQuotePairsModuleSet,
  ...quotedNumberDepthModuleSet,
  ...backtickQuotesModuleSet,
  ...identifyUnpairedOpeningDoubleQuoteSet,
  ...identifyUnpairedClosingDoubleQuoteSet,
  ...removeUnidentifiedDoubleQuoteSet,
  ...misreadDoublePrimeModuleSet,
  ...removeExtraSpacesAroundDoublePrimesSet,
};

export function transformDoubleQuoteSet(testSet, localeName) {
  return transformTestSet(testSet, localeName, {
    additionalSets: [doubleQuotesFalsePositives],
  });
}
