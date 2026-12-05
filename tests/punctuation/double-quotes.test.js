import {
  removeExtraPunctuationBeforeQuotes,
  removeExtraPunctuationAfterQuotes,
  identifyDoublePrimes,
  identifyUnpairedOpeningDoubleQuote,
  identifyUnpairedClosingDoubleQuote,
  removeUnidentifiedDoubleQuote,
  placeLocaleDoubleQuotes,
  removeExtraSpacesAroundQuotes,
  addSpaceBeforeopeningDoubleQuote,
  addSpaceAfterclosingDoubleQuote,
  fixDirectSpeechIntro,
} from "../../src/modules/punctuation/double-quotes.js";
import Locale, { supportedLocales } from "../../src/locale/locale.js";
import { createTestSuite, transformTestSet, t } from "../test-utils.js";
import { m } from "../../src/markers.js";
import { fixQuotes, identifyQuotePairs } from "../../src/modules/punctuation/quotes.js";

const doubleQuotesFalsePositives = {
  "č., s., fol., str.,":                       "č., s., fol., str.,",
  [`Byl to ${t.odq}Karel IV.${t.cdq}, ktery`]: `Byl to ${t.odq}Karel IV.${t.cdq}, ktery`,
  [`Hey.${t.cdq}`]:                            `Hey.${t.cdq}`,
};

/* Unit tests only; the pipeline cases are in quotes/shared.test.js */
const removePunctuationBeforeQuotesUnitSet = {
  /* extra comma after terminal punctuation, 
     as it it happens in direct speech */
  [`${t.odq}Hey!,${t.cdq} she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?,${t.cdq} she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.,${t.cdq} she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey:,${t.cdq} she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;,${t.cdq} she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,,${t.cdq} she said`]: `${t.odq}Hey,${t.cdq} she said`,

  [`${t.odq}Hey!:${t.cdq} she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?:${t.cdq} she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.:${t.cdq} she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey::${t.cdq} she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;:${t.cdq} she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,:${t.cdq} she said`]: `${t.odq}Hey,${t.cdq} she said`,

  [`${t.odq}Hey!;${t.cdq} she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?;${t.cdq} she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.;${t.cdq} she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey:;${t.cdq} she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;;${t.cdq} she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,;${t.cdq} she said`]: `${t.odq}Hey,${t.cdq} she said`,

  // false positive
  [`${t.odq}Hey!!${t.cdq} she said`]: `${t.odq}Hey!!${t.cdq} she said`,
  [`${t.odq}Hey?!${t.cdq} she said`]: `${t.odq}Hey?!${t.cdq} she said`,
  [`${t.odq}Hey.!${t.cdq} she said`]: `${t.odq}Hey.!${t.cdq} she said`,
  [`${t.odq}Hey:!${t.cdq} she said`]: `${t.odq}Hey:!${t.cdq} she said`,
  [`${t.odq}Hey;!${t.cdq} she said`]: `${t.odq}Hey;!${t.cdq} she said`,
  [`${t.odq}Hey,!${t.cdq} she said`]: `${t.odq}Hey,!${t.cdq} she said`,

  [`${t.odq}Hey!?${t.cdq} she said`]: `${t.odq}Hey!?${t.cdq} she said`,
  [`${t.odq}Hey??${t.cdq} she said`]: `${t.odq}Hey??${t.cdq} she said`,
  [`${t.odq}Hey.?${t.cdq} she said`]: `${t.odq}Hey.?${t.cdq} she said`,
  [`${t.odq}Hey:?${t.cdq} she said`]: `${t.odq}Hey:?${t.cdq} she said`,
  [`${t.odq}Hey;?${t.cdq} she said`]: `${t.odq}Hey;?${t.cdq} she said`,
  [`${t.odq}Hey,?${t.cdq} she said`]: `${t.odq}Hey,?${t.cdq} she said`,

  [`${t.odq}Hey!.${t.cdq} she said`]: `${t.odq}Hey!.${t.cdq} she said`,
  [`${t.odq}Hey?.${t.cdq} she said`]: `${t.odq}Hey?.${t.cdq} she said`,
  [`${t.odq}Hey:.${t.cdq} she said`]: `${t.odq}Hey:.${t.cdq} she said`,
  [`${t.odq}Hey;.${t.cdq} she said`]: `${t.odq}Hey;.${t.cdq} she said`,
  [`${t.odq}Hey,.${t.cdq} she said`]: `${t.odq}Hey,.${t.cdq} she said`,

  // single quotes, typed or in locale glyphs
  "'Hey!,' she said":                                 "'Hey!' she said",
  "'Hey,,' she said":                                 "'Hey,' she said",
  [`${t.odq}${t.osq}Hey!,${t.csq} she said${t.cdq}`]: `${t.odq}${t.osq}Hey!${t.csq} she said${t.cdq}`,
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
  [`${t.odq}Hey!${t.cdq}, she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?${t.cdq}, she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.${t.cdq}, she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey:${t.cdq}, she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;${t.cdq}, she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,${t.cdq}, she said`]: `${t.odq}Hey,${t.cdq} she said`,

  [`${t.odq}Hey!${t.cdq}: she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?${t.cdq}: she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.${t.cdq}: she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey:${t.cdq}: she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;${t.cdq}: she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,${t.cdq}: she said`]: `${t.odq}Hey,${t.cdq} she said`,

  [`${t.odq}Hey!${t.cdq}; she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?${t.cdq}; she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.${t.cdq}; she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey:${t.cdq}; she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;${t.cdq}; she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,${t.cdq}; she said`]: `${t.odq}Hey,${t.cdq} she said`,

  [`${t.odq}Hey!${t.cdq}. she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?${t.cdq}. she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.${t.cdq}. she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey:${t.cdq}. she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;${t.cdq}. she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,${t.cdq}. she said`]: `${t.odq}Hey,${t.cdq} she said`,

  [`${t.odq}Hey!${t.cdq}? she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?${t.cdq}? she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.${t.cdq}? she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey:${t.cdq}? she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;${t.cdq}? she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,${t.cdq}? she said`]: `${t.odq}Hey,${t.cdq} she said`,

  [`${t.odq}Hey!${t.cdq}! she said`]: `${t.odq}Hey!${t.cdq} she said`,
  [`${t.odq}Hey?${t.cdq}! she said`]: `${t.odq}Hey?${t.cdq} she said`,
  [`${t.odq}Hey.${t.cdq}! she said`]: `${t.odq}Hey.${t.cdq} she said`,
  [`${t.odq}Hey:${t.cdq}! she said`]: `${t.odq}Hey:${t.cdq} she said`,
  [`${t.odq}Hey;${t.cdq}! she said`]: `${t.odq}Hey;${t.cdq} she said`,
  [`${t.odq}Hey,${t.cdq}! she said`]: `${t.odq}Hey,${t.cdq} she said`,

  // single quotes, typed or in locale glyphs
  "'Hey!', she said":                                           "'Hey!' she said",
  "'Hey.'. she said":                                           "'Hey.' she said",
  [`${t.odq}She said ${t.osq}Hey!${t.csq}, and left.${t.cdq}`]: `${t.odq}She said ${t.osq}Hey!${t.csq} and left.${t.cdq}`,

  // a fragment's own ! or ? stays when the punctuation after it ends the outer quote
  [`${t.odq}It can be a ${t.osq}quoted fragment!${t.csq}.${t.cdq}`]: `${t.odq}It can be a ${t.osq}quoted fragment!${t.csq}.${t.cdq}`,
  [`${t.odq}It can be a ${t.osq}quoted fragment?${t.csq}.${t.cdq}`]: `${t.odq}It can be a ${t.osq}quoted fragment?${t.csq}.${t.cdq}`,
  [`"She said 'Stop!'."`]:                                           `"She said 'Stop!'."`,
  [`'He said "Stop!".'`]:                                            `'He said "Stop!".'`,
  // but a doubled period goes
  [`"She said 'Stop.'."`]:                                           `"She said 'Stop.'"`,

  // false positive
  [`Byl to ${t.odq}Karel IV.${t.cdq}, ktery`]: `Byl to ${t.odq}Karel IV.${t.cdq}, ktery`,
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
  [`She said${t.directSpeechIntro} “It${t.apos}s a 12" inch!”`]: `She said${t.directSpeechIntro} ${t.odq}It${t.apos}s a 12″ inch!${t.cdq}`,
  [`It${t.apos}s 12" × 12".`]:                                   `It${t.apos}s 12″ × 12″.`,

  // identify swapped inches with terminal punctuation
  '"He was 12".':   `${t.odq}He was 12.${t.cdq}`,
  'He was 12".':    "He was 12″.", // failing on singleQuotes
  '("He was 12".)': `(${t.odq}He was 12.${t.cdq})`,

  // an opening mark at the start of a later line, or after a dash
  'Intro\n"(Je to) monitor 27".': `Intro\n${t.odq}(Je to) monitor 27.${t.cdq}`,
  'Pak –"(Je to) monitor 27".':   `Pak${t.directSpeechIntro} ${t.odq}(Je to) monitor 27.${t.cdq}`,

  // a closing mark is not an opening, so inches after a quote stay inches
  'Je to "velký" monitor 27".': `Je to ${t.odq}velký${t.cdq} monitor 27″.`,
  'Je to "aha", má 12".':       `Je to ${t.odq}aha${t.cdq}, má 12″.`,

  // a space before the mark and an opening bracket after it: it opens a quote, not inches
  'Strana 5 "(viz níže)" chybí':          `Strana 5 ${t.odq}(viz níže)${t.cdq} chybí`,
  'Bod 3 "[sic]" platí':                  `Bod 3 ${t.odq}[sic]${t.cdq} platí`,
  'Sada 2 "{a, b}" stačí':                `Sada 2 ${t.odq}{a, b}${t.cdq} stačí`,
  [`Tady je 30 ${t.odq}(korun)${t.cdq}`]: `Tady je 30 ${t.odq}(korun)${t.cdq}`,
  'Délka 12"(asi)':                       "Délka 12″(asi)",
  'Monitor 27" (velký)':                  "Monitor 27″ (velký)",

  // a single quoted word keeps its punctuation outside
  'Je to "2020"!':      `Je to ${t.odq}2020${t.cdq}!`,
  'Je to "Windows11"?': `Je to ${t.odq}Windows11${t.cdq}?`,

  //false positive
  'Level 3 "with" multiple': `Level 3 ${t.odq}with${t.cdq} multiple`,

  // a sign or a range between inches is not a quoted number
  'Rozsah 12"-15" je dost': "Rozsah 12″-15″ je dost",
  'Rám 5"+3" navíc':        "Rám 5″+3″ navíc",
  'Posun -5" vlevo':        "Posun -5″ vlevo",
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify inches, arcseconds, seconds following a 1–3 numbers",
    transformDoubleQuoteSet(identifyDoublePrimesUnitSet, localeName),
    (text) => placeLocaleDoubleQuotes(identifyDoublePrimes(text), new Locale(localeName)),
    transformDoubleQuoteSet(identifyDoublePrimesModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const doubleQuotePairsUnitSet = {
  '" quoted material "': `${t.odq} quoted material ${t.cdq}`,
  '"quoted material "':  `${t.odq}quoted material ${t.cdq}`,
  '" quoted material"':  `${t.odq} quoted material${t.cdq}`,

  // the pipeline runs these for every kind and nesting, see quotes/shared.test.js
  '"quoted material"':                       `${t.odq}quoted material${t.cdq}`,
  'unquoted "quoted material" material':     `unquoted ${t.odq}quoted material${t.cdq} material`,
  '"quoted material" and "quoted material"': `${t.odq}quoted material${t.cdq} and ${t.odq}quoted material${t.cdq}`,

  // a number before a double prime marker, with a sign or a decimal part
  [`"5${m.doublePrime}`]:                       `${t.odq}5${t.cdq}`,
  [`"-5${m.doublePrime}`]:                      `${t.odq}-5${t.cdq}`,
  [`"+5${m.doublePrime}`]:                      `${t.odq}+5${t.cdq}`,
  [`"−5${m.doublePrime}`]:                      `${t.odq}−5${t.cdq}`,
  [`"±5${m.doublePrime}`]:                      `${t.odq}±5${t.cdq}`,
  [`"5,5${m.doublePrime}`]:                     `${t.odq}5,5${t.cdq}`,
  [`"-5.5${m.doublePrime}`]:                    `${t.odq}-5.5${t.cdq}`,
  [`"-5${m.doublePrime}, "+3${m.doublePrime}`]: `${t.odq}-5${t.cdq}, ${t.odq}+3${t.cdq}`,
};

const doubleQuotePairsModuleSet = {
  '„quoted material"':     `${t.odq}quoted material${t.cdq}`,
  "«quoted material«":     `${t.odq}quoted material${t.cdq}`,
  "’’quoted material''":   `${t.odq}quoted material${t.cdq}`,
  "‹‹quoted material››":   `${t.odq}quoted material${t.cdq}`,
  ",,quoted material,,":   `${t.odq}quoted material${t.cdq}`,
  "‘‘quoted material‘‘":   `${t.odq}quoted material${t.cdq}`,
  "‘‘‘quoted material‘‘‘": `${t.odq}quoted material${t.cdq}`,
  "´´quoted material´´":   `${t.odq}quoted material${t.cdq}`,
  "``quoted material``":   `${t.odq}quoted material${t.cdq}`,
  "“quoted material”":     `${t.odq}quoted material${t.cdq}`,
  "„quoted material“":     `${t.odq}quoted material${t.cdq}`,
  "«quoted material»":     `${t.odq}quoted material${t.cdq}`,

  // primes × double quotes
  '"Conference 2020" and "something in quotes."': `${t.odq}Conference 2020${t.cdq} and ${t.odq}something in quotes.${t.cdq}`,
  [`"Gone in 60${m.doublePrime}"`]:               `${t.odq}Gone in 60″${t.cdq}`,

  '"2020"': `${t.odq}2020${t.cdq}`,
  '"202"':  `${t.odq}202${t.cdq}`,

  // a number with a sign or a decimal part
  'Teplota "-5" stupňů':               `Teplota ${t.odq}-5${t.cdq} stupňů`,
  'Teplota "+5" stupňů':               `Teplota ${t.odq}+5${t.cdq} stupňů`,
  'Teplota "−5" stupňů':               `Teplota ${t.odq}−5${t.cdq} stupňů`,
  'Teplota "±5" stupňů':               `Teplota ${t.odq}±5${t.cdq} stupňů`,
  'Teplota "-5,5" stupňů':             `Teplota ${t.odq}-5,5${t.cdq} stupňů`,
  'Teplota "-5.5" stupňů':             `Teplota ${t.odq}-5.5${t.cdq} stupňů`,
  '"-5" stupňů':                       `${t.odq}-5${t.cdq} stupňů`,
  'Nejdřív "-5", potom "+3" stupňů':   `Nejdřív ${t.odq}-5${t.cdq}, potom ${t.odq}+3${t.cdq} stupňů`,
  'Nejdřív "5,5", potom "6,5" stupňů': `Nejdřív ${t.odq}5,5${t.cdq}, potom ${t.odq}6,5${t.cdq} stupňů`,

  // a word with a bracketed part stays one word, its punctuation outside
  'Roku 2020 "(ne)bezpečí" rostlo': `Roku 2020 ${t.odq}(ne)bezpečí${t.cdq} rostlo`,
  'Bylo to "(ne)bezpečí".':         `Bylo to ${t.odq}(ne)bezpečí${t.cdq}.`,

  // false positive
  [`"starting quotes, primes 90${m.doublePrime}, ending quotes"`]: `${t.odq}starting quotes, primes 90″, ending quotes${t.cdq}`,

  //jibberish inside quotes
  ",,idjsa; frilj f0d, if9,,": `${t.odq}idjsa; frilj f0d, if9${t.cdq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify double quote pairs",
    transformDoubleQuoteSet(
      { ...doubleQuotePairsUnitSet, ...doubleQuotePairsModuleSet },
      localeName
    ),
    (text) => placeLocaleDoubleQuotes(identifyQuotePairs(text), new Locale(localeName)),
    transformDoubleQuoteSet(doubleQuotePairsModuleSet, localeName),
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

// a quoted number takes its glyphs from the depth, as any other pair
const quotedNumberDepthUnitSet = {
  [`"a "202${m.doublePrime} b"`]:  `${m.odq}a ${m.osq}202${m.csq} b${m.cdq}`,
  [`'a "202${m.doublePrime} b'`]:  `${m.odq}a ${m.osq}202${m.csq} b${m.cdq}`,
  [`"a "-5,5${m.doublePrime} b"`]: `${m.odq}a ${m.osq}-5,5${m.csq} b${m.cdq}`,
  [`"a "202${m.doublePrime} b`]:   `"a ${m.osq}202${m.csq} b`,
  [`"202${m.doublePrime} a "b`]:   `${m.odq}202${m.cdq} a "b`,
};

const quotedNumberDepthModuleSet = {
  'Řekl "slovo "202" tady" konec':    `Řekl ${t.odq}slovo ${t.osq}202${t.csq} tady${t.cdq} konec`,
  'Řekl "slovo "202″ tady" konec':    `Řekl ${t.odq}slovo ${t.osq}202${t.csq} tady${t.cdq} konec`,
  "Řekl 'slovo \"202\" tady' konec":  `Řekl ${t.odq}slovo ${t.osq}202${t.csq} tady${t.cdq} konec`,
  'Řekl "cena "-5,5" tady" konec':    `Řekl ${t.odq}cena ${t.osq}-5,5${t.csq} tady${t.cdq} konec`,
  '"Vyhrál "5" potom "6" bodů" řekl': `${t.odq}Vyhrál ${t.osq}5${t.csq} potom ${t.osq}6${t.csq} bodů${t.cdq} řekl`,
  '"Řekl "202" potom odešel':         `${t.odq}Řekl ${t.osq}202${t.csq} potom odešel`,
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
  "Použij `kód` tady":       `Použij ${t.odq}kód${t.cdq} tady`,
  "Použij `kód' tady":       `Použij ${t.odq}kód${t.cdq} tady`,
  "`kód` nebo `test`":       `${t.odq}kód${t.cdq} nebo ${t.odq}test${t.cdq}`,
  'Řekl "slovo `kód` tady"': `Řekl ${t.odq}slovo ${t.osq}kód${t.csq} tady${t.cdq}`,
  "Použij ``kód'' tady":     `Použij ${t.odq}kód${t.cdq} tady`,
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
  '"unpaired left quote.':    `${t.odq}unpaired left quote.`,
  "«unpaired left quote.":    `${t.odq}unpaired left quote.`,
  "„unpaired left quote.":    `${t.odq}unpaired left quote.`,
  ",,unpaired left quote.":   `${t.odq}unpaired left quote.`,
  "‹‹unpaired left quote.":   `${t.odq}unpaired left quote.`,
  "‘‘unpaired left quote.":   `${t.odq}unpaired left quote.`,
  '"Unpaired left quote.':    `${t.odq}Unpaired left quote.`,
  "“Unpaired left quote.":    `${t.odq}Unpaired left quote.`,
  "«Unpaired left quote.":    `${t.odq}Unpaired left quote.`,
  "„Unpaired left quote.":    `${t.odq}Unpaired left quote.`,
  ",,Unpaired left quote.":   `${t.odq}Unpaired left quote.`,
  "‹‹Unpaired left quote.":   `${t.odq}Unpaired left quote.`,
  "‘‘Unpaired left quote.":   `${t.odq}Unpaired left quote.`,
  "‘‘1 unpaired left quote.": `${t.odq}1 unpaired left quote.`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify unpaired left double quote",
    transformDoubleQuoteSet(identifyUnpairedOpeningDoubleQuoteSet, localeName),
    (text) =>
      placeLocaleDoubleQuotes(identifyUnpairedOpeningDoubleQuote(text), new Locale(localeName)),
    {},
    (text) => fixQuotes(text, new Locale(localeName)),
    localeName
  );
});

const identifyUnpairedClosingDoubleQuoteSet = {
  'unpaired" right quote.':  `unpaired${t.cdq} right quote.`,
  "unpaired« right quote.":  `unpaired${t.cdq} right quote.`,
  "unpaired„ right quote.":  `unpaired${t.cdq} right quote.`,
  "unpaired” right quote.":  `unpaired${t.cdq} right quote.`,
  "unpaired“ right quote.":  `unpaired${t.cdq} right quote.`,
  "unpaired,, right quote.": `unpaired${t.cdq} right quote.`,
  "unpaired›› right quote.": `unpaired${t.cdq} right quote.`,
  "unpaired‘‘ right quote.": `unpaired${t.cdq} right quote.`,
  'UNPAIRED" right quote.':  `UNPAIRED${t.cdq} right quote.`,
  'unpaired right quote."':  `unpaired right quote.${t.cdq}`,
  'unpaired right quote…"':  `unpaired right quote…${t.cdq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Identify unpaired right double quote",
    transformDoubleQuoteSet(identifyUnpairedClosingDoubleQuoteSet, localeName),
    (text) =>
      placeLocaleDoubleQuotes(identifyUnpairedClosingDoubleQuote(text), new Locale(localeName)),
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
const replaceDoublePrimeWDoubleQuoteUnitSet = {
  [`"word${m.doublePrime}`]: `${m.odq}word${m.cdq}`,
  [`${m.doublePrime}word"`]: `${m.odq}word${m.cdq}`,

  // the rebuilt pair takes its glyphs from the depth, as any other pair
  [`'a "word${m.doublePrime} b'`]: `${m.odq}a ${m.osq}word${m.csq} b${m.cdq}`,
  [`"a 'b' 2020${m.doublePrime}`]: `${m.odq}a ${m.osq}b${m.csq} 2020${m.cdq}`,
};

const replaceDoublePrimeWDoubleQuoteModuleSet = {
  'It’s called "Localhost 3000" and it’s pretty fast.': `It’s called ${t.odq}Localhost 3000${t.cdq} and it’s pretty fast.`,
  'Here are 30 "bucks"':                                `Here are 30 ${t.odq}bucks${t.cdq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Pair a misread double prime with a double quote",
    transformTestSet(replaceDoublePrimeWDoubleQuoteUnitSet, localeName),
    (text) => identifyQuotePairs(text),
    transformDoubleQuoteSet(replaceDoublePrimeWDoubleQuoteModuleSet, localeName),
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
  [`${t.odq} extra space at the beginning${t.cdq}`]: `${t.odq}extra space at the beginning${t.cdq}`,
  [`${t.odq}extra space at the end ${t.cdq}`]:       `${t.odq}extra space at the end${t.cdq}`,
  [`${t.odq}Sentence and… ${t.cdq}`]:                `${t.odq}Sentence and…${t.cdq}`,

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
const addSpaceBeforeopeningDoubleQuoteSet = {
  [`It’s a very ${t.odq}nice${t.cdq} saying.`]:               `It’s a very ${t.odq}nice${t.cdq} saying.`,
  [`It’s a${t.odq}nice${t.cdq} saying.`]:                     `It’s a ${t.odq}nice${t.cdq} saying.`, //add nbsp;
  [`An unquoted sentence.${t.odq}And a quoted one.${t.cdq}`]: `An unquoted sentence. ${t.odq}And a quoted one.${t.cdq}`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Add a missing space before a left double quote",
    transformDoubleQuoteSet(addSpaceBeforeopeningDoubleQuoteSet, localeName),
    (text) => addSpaceBeforeopeningDoubleQuote(text, new Locale(localeName)),
    {},
    null,
    localeName
  );
});

/* Unit tests only; the pipeline runs these for every kind, see quotes/shared.test.js */
const addSpaceAfterclosingDoubleQuoteSet = {
  [`It’s a ${t.odq}nice${t.cdq}saying.`]:                     `It’s a ${t.odq}nice${t.cdq} saying.`,
  [`${t.odq}A quoted sentence.${t.cdq}And an unquoted one.`]: `${t.odq}A quoted sentence.${t.cdq} And an unquoted one.`,
  [`${t.odq}A quoted sentence!${t.cdq}And an unquoted one.`]: `${t.odq}A quoted sentence!${t.cdq} And an unquoted one.`,
};

supportedLocales.forEach((localeName) => {
  createTestSuite(
    "Add a missing space after a right double quote",
    transformDoubleQuoteSet(addSpaceAfterclosingDoubleQuoteSet, localeName),
    (text) => addSpaceAfterclosingDoubleQuote(text, new Locale(localeName)),
    {},
    null,
    localeName
  );
});

/* Unit tests only; the pipeline runs these for every kind, see quotes/shared.test.js */
const fixDirectSpeechIntroSet = {
  // Problem Type 1: Using hyphen, en dash, or em dash instead of proper introduction

  // Hyphen with spaces
  [`She said - ${t.odq}Hello${t.cdq} - and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said - ${t.odq}Hello${t.cdq} and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said -${t.odq}Hello${t.cdq} - and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said-${t.odq}Hello${t.cdq} - and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // En dash with spaces
  [`She said – ${t.odq}Hello${t.cdq} – and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said – ${t.odq}Hello${t.cdq} and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said –${t.odq}Hello${t.cdq} – and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said–${t.odq}Hello${t.cdq} – and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // Em dash with spaces
  [`She said — ${t.odq}Hello${t.cdq} — and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said — ${t.odq}Hello${t.cdq} and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said —${t.odq}Hello${t.cdq} — and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said—${t.odq}Hello${t.cdq} — and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // Problem Type 2: Combination of proper and wrong direct speech introduction

  // Colon/comma + hyphen
  [`She said: - ${t.odq}Hello${t.cdq} - and left.`]:                      `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said: -${t.odq}Hello${t.cdq} - and left.`]:                       `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:- ${t.odq}Hello${t.cdq} - and left.`]:                       `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:-${t.odq}Hello${t.cdq} - and left.`]:                        `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said${t.directSpeechIntro} - ${t.odq}Hello${t.cdq} - and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // Colon/comma + en dash
  [`She said: – ${t.odq}Hello${t.cdq} – and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said: –${t.odq}Hello${t.cdq} – and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:– ${t.odq}Hello${t.cdq} – and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:–${t.odq}Hello${t.cdq} – and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // Colon/comma + em dash
  [`She said: — ${t.odq}Hello${t.cdq} — and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said: —${t.odq}Hello${t.cdq} — and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:— ${t.odq}Hello${t.cdq} — and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:—${t.odq}Hello${t.cdq} — and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // Problem Type 3: Extra spaces between introduction and quote

  [`She said:${t.odq}Hello${t.cdq} and left.`]:      `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said,${t.odq}Hello${t.cdq} and left.`]:      `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:  ${t.odq}Hello${t.cdq} and left.`]:    `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:   ${t.odq}Hello${t.cdq} and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:    ${t.odq}Hello${t.cdq} and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said:     ${t.odq}Hello${t.cdq} and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said,     ${t.odq}Hello${t.cdq} and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // Combination: wrong intro + extra spaces
  [`She said: -  ${t.odq}Hello${t.cdq} - and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said: –   ${t.odq}Hello${t.cdq} – and left.`]:  `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said: —    ${t.odq}Hello${t.cdq} — and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // Multiple spaces around dashes
  [`She said  -  ${t.odq}Hello${t.cdq}  -  and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said  –  ${t.odq}Hello${t.cdq}  –  and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
  [`She said  —  ${t.odq}Hello${t.cdq}  —  and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,

  // Edge cases: No ending sentence (quote at end)
  [`She said - ${t.odq}Hello${t.cdq}`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq}`,
  [`She said – ${t.odq}Hello${t.cdq}`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq}`,
  [`She said — ${t.odq}Hello${t.cdq}`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq}`,

  // // Varied content between quotes: punctuation, numbers, special chars, etc.
  [`She said - ${t.odq}Hello, world!${t.cdq} - and left.`]:         `She said${t.directSpeechIntro} ${t.odq}Hello, world!${t.cdq} and left.`,
  [`She said - ${t.odq}Hello! How are you?${t.cdq} - and left.`]:   `She said${t.directSpeechIntro} ${t.odq}Hello! How are you?${t.cdq} and left.`,
  // [`She said – ${t.odq}It${t.apos}s 12″ × 12″.${t.cdq} – and left.`]: `She said${t.directSpeechIntro} ${t.odq}It${t.apos}s 12″ × 12″.${t.cdq} and left.`,
  [`She said — ${t.odq}Numbers: 123, 456.78…${t.cdq} — and left.`]: `She said${t.directSpeechIntro} ${t.odq}Numbers: 123, 456.78…${t.cdq} and left.`,

  [`She said — ${t.odq}URL: http://example.com/path${t.cdq} — and left.`]:                                                                              `She said${t.directSpeechIntro} ${t.odq}URL: http://example.com/path${t.cdq} and left.`,
  [`She said - ${t.odq}Email: test@example.com${t.cdq} - and left.`]:                                                                                   `She said${t.directSpeechIntro} ${t.odq}Email: test@example.com${t.cdq} and left.`,
  [`She said – ${t.odq}Quote with: colon, semicolon; comma, dot.${t.cdq} – and left.`]:                                                                 `She said${t.directSpeechIntro} ${t.odq}Quote with: colon, semicolon; comma, dot.${t.cdq} and left.`,
  [`She said — ${t.odq}A very long sentence with many words and punctuation marks, including commas, periods, and other symbols!${t.cdq} — and left.`]: `She said${t.directSpeechIntro} ${t.odq}A very long sentence with many words and punctuation marks, including commas, periods, and other symbols!${t.cdq} and left.`,

  // Edge cases: Paragraph starts with a quote introduced with a dash
  [`- ${t.odq}Hello${t.cdq} - she said.`]:   `${t.odq}Hello${t.cdq} she said.`,
  [`-${t.odq}Hello${t.cdq} - she said.`]:    `${t.odq}Hello${t.cdq} she said.`,
  [` - ${t.odq}Hello${t.cdq} - she said.`]:  `${t.odq}Hello${t.cdq} she said.`,
  [`-   ${t.odq}Hello${t.cdq} - she said.`]: `${t.odq}Hello${t.cdq} she said.`,
  [`– ${t.odq}Hello${t.cdq} – she said.`]:   `${t.odq}Hello${t.cdq} she said.`,
  [`— ${t.odq}Hello${t.cdq} — she said.`]:   `${t.odq}Hello${t.cdq} she said.`,

  // Edge cases: The following quoted sentence is introduced with a dash
  [`ends. - ${t.odq}Hello${t.cdq} - she said.`]:   `ends. ${t.odq}Hello${t.cdq} she said.`,
  [`ends. -${t.odq}Hello${t.cdq} - she said.`]:    `ends. ${t.odq}Hello${t.cdq} she said.`,
  [`ends.  - ${t.odq}Hello${t.cdq} - she said.`]:  `ends. ${t.odq}Hello${t.cdq} she said.`,
  [`ends. -   ${t.odq}Hello${t.cdq} - she said.`]: `ends. ${t.odq}Hello${t.cdq} she said.`,
  [`ends. – ${t.odq}Hello${t.cdq} – she said.`]:   `ends. ${t.odq}Hello${t.cdq} she said.`,
  [`ends. — ${t.odq}Hello${t.cdq} — she said.`]:   `ends. ${t.odq}Hello${t.cdq} she said.`,
  [`ends? - ${t.odq}Hello${t.cdq} - she said.`]:   `ends? ${t.odq}Hello${t.cdq} she said.`,
  [`ends? -${t.odq}Hello${t.cdq} - she said.`]:    `ends? ${t.odq}Hello${t.cdq} she said.`,
  [`ends?  - ${t.odq}Hello${t.cdq} - she said.`]:  `ends? ${t.odq}Hello${t.cdq} she said.`,
  [`ends? -   ${t.odq}Hello${t.cdq} - she said.`]: `ends? ${t.odq}Hello${t.cdq} she said.`,
  [`ends? – ${t.odq}Hello${t.cdq} – she said.`]:   `ends? ${t.odq}Hello${t.cdq} she said.`,
  [`ends? — ${t.odq}Hello${t.cdq} — she said.`]:   `ends? ${t.odq}Hello${t.cdq} she said.`,
  [`ends! - ${t.odq}Hello${t.cdq} - she said.`]:   `ends! ${t.odq}Hello${t.cdq} she said.`,
  [`ends! -${t.odq}Hello${t.cdq} - she said.`]:    `ends! ${t.odq}Hello${t.cdq} she said.`,
  [`ends!  - ${t.odq}Hello${t.cdq} - she said.`]:  `ends! ${t.odq}Hello${t.cdq} she said.`,
  [`ends! -   ${t.odq}Hello${t.cdq} - she said.`]: `ends! ${t.odq}Hello${t.cdq} she said.`,
  [`ends! – ${t.odq}Hello${t.cdq} – she said.`]:   `ends! ${t.odq}Hello${t.cdq} she said.`,
  [`ends! — ${t.odq}Hello${t.cdq} — she said.`]:   `ends! ${t.odq}Hello${t.cdq} she said.`,
  [`ends… - ${t.odq}Hello${t.cdq} - she said.`]:   `ends… ${t.odq}Hello${t.cdq} she said.`,
  [`ends… -${t.odq}Hello${t.cdq} - she said.`]:    `ends… ${t.odq}Hello${t.cdq} she said.`,
  [`ends…  - ${t.odq}Hello${t.cdq} - she said.`]:  `ends… ${t.odq}Hello${t.cdq} she said.`,
  [`ends… -   ${t.odq}Hello${t.cdq} - she said.`]: `ends… ${t.odq}Hello${t.cdq} she said.`,
  [`ends… – ${t.odq}Hello${t.cdq} – she said.`]:   `ends… ${t.odq}Hello${t.cdq} she said.`,
  [`ends… — ${t.odq}Hello${t.cdq} — she said.`]:   `ends… ${t.odq}Hello${t.cdq} she said.`,

  // Problem Type 4: the dash before a quote at the start of a paragraph is
  // removed on any line, as at the start of the text (see Edge cases above)
  [`Intro\n- ${t.odq}Hello${t.cdq} - she said.`]:   `Intro\n${t.odq}Hello${t.cdq} she said.`,
  [`Intro\r\n– ${t.odq}Hello${t.cdq} – she said.`]: `Intro\r\n${t.odq}Hello${t.cdq} she said.`,

  // False positives: Already correct (should not change)
  [`She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`]: `She said${t.directSpeechIntro} ${t.odq}Hello${t.cdq} and left.`,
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
  ...replaceDoublePrimeWDoubleQuoteModuleSet,
  ...removeExtraSpacesAroundDoublePrimesSet,
};

export function transformDoubleQuoteSet(testSet, localeName) {
  return transformTestSet(testSet, localeName, {
    additionalSets: [doubleQuotesFalsePositives],
  });
}
