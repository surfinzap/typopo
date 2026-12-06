import { identifyQuotePairs } from "../../../src/modules/punctuation/quotes/pairs.js";
import { placeLocaleOuterQuotes } from "../../../src/modules/punctuation/quotes/placement.js";
import { fixQuotes } from "../../../src/modules/punctuation/quotes.js";
import { m } from "../../../src/markers.js";
import { createTestSuite, transformTestSet, t, q } from "../../test-utils.js";
import { transformDoubleQuoteSet, expandGroups } from "./helpers.js";
import Locale, { supportedLocales } from "../../../src/locale/locale.js";

const doubleQuotePairsUnitSet = {
  '" quoted material "': `${t.ooq} quoted material ${t.coq}`,
  '"quoted material "':  `${t.ooq}quoted material ${t.coq}`,
  '" quoted material"':  `${t.ooq} quoted material${t.coq}`,

  // the pipeline runs these for every kind and nesting, see Identify quote pairs below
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

  // a single-quoted word ending in a number, before a single prime marker
  [`'2${m.singlePrime}`]:                    `${m.ooq}2${m.coq}`,
  [`x '2.0${m.singlePrime}`]:                `x ${m.ooq}2.0${m.coq}`,
  [`x '1/2${m.singlePrime}`]:                `x ${m.ooq}1/2${m.coq}`,
  [`x ('12${m.singlePrime})`]:               `x (${m.ooq}12${m.coq})`,
  [`x '5${m.doublePrime}5${m.singlePrime}`]: `x ${m.ooq}5${m.doublePrime}5${m.coq}`,
  [`"a '202${m.singlePrime} b"`]:            `${m.ooq}a ${m.oiq}202${m.ciq} b${m.coq}`,
  // glued to a word, the mark does not open: it stays for the apostrophe rule
  [`x'27${m.singlePrime}`]:                  `x'27${m.singlePrime}`,
  [`x/'89${m.singlePrime}`]:                 `x/'89${m.singlePrime}`,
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

//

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

//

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

//

/*
  Identify quote pairs

  Which marks pair up does not depend on the kind typed: a pair typed with
  double or single marks renders with the outer glyphs at the top level, and
  with the inner glyphs one level down. So 'a "b" c' gives the same as "a 'b' c"
  (the typedSwapped variant).
*/

const directSpeech = [`He said${t.directSpeechIntro} ${t.ooq}`, t.coq];

/* The same frame typed with single marks, for the swapped kinds */
const directSpeechTyped = {
  input:    [`He said${t.directSpeechIntro} '`, "'"],
  expected: directSpeech,
};

/* Ending the outer quote, the question mark stays outside the inner pair */
const endsTheOuterQuote = {
  [`What about ${q.o}name${q.c} and ${q.o}other name${q.c}?`]: `He said${t.directSpeechIntro} ${t.ooq}What about ${t.oiq}name${t.ciq} and ${t.oiq}other name${t.ciq}?${t.coq}`,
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
    nested:       { frame: [`Within double quotes ${t.ooq}`, t.coq] },
    nestedTyped:  { frame: [`Within double quotes ${t.ooq}`, t.coq] },
    typedSwapped: {
      frame: {
        input:    ["Within single quotes '", "'"],
        expected: [`Within single quotes ${t.ooq}`, t.coq],
      },
    },
  },
};

/* Nested only: mixed marks, and a frame that is itself corrected */
const identifyQuotePairsNestedSet = {
  [`${t.ooq}double quotes 'and single quotes’ within${t.coq}`]: `${t.ooq}double quotes ${t.oiq}and single quotes${t.ciq} within${t.coq}`,
  [`${t.ooq}double quotes ‚and single quotes' within${t.coq}`]: `${t.ooq}double quotes ${t.oiq}and single quotes${t.ciq} within${t.coq}`,

  [`Let's test this${t.directSpeechIntro} ${t.ooq}however, 'quote this or nottin' rock 'n' roll this will be corrected for 69'ers,' he said${t.coq}`]: `Let’s test this${t.directSpeechIntro} ${t.ooq}however, ${t.oiq}quote this or nottin’ rock ’n’ roll this will be corrected for 69’ers,${t.ciq} he said${t.coq}`,
};

/* Both kinds typed on purpose: depth, not kind, picks the glyphs */
const identifyQuotePairsCombinationSet = {
  // each kind outside in turn, in one text
  [`'one "two" three' and "four 'five' six"`]: `${t.ooq}one ${t.oiq}two${t.ciq} three${t.coq} and ${t.ooq}four ${t.oiq}five${t.ciq} six${t.coq}`,

  // three levels: the third takes the outer glyphs again, whichever kind starts
  [`'one "two 'three' four" five'`]: `${t.ooq}one ${t.oiq}two ${t.ooq}three${t.coq} four${t.ciq} five${t.coq}`,
  [`"one 'two "three" four' five"`]: `${t.ooq}one ${t.oiq}two ${t.ooq}three${t.coq} four${t.ciq} five${t.coq}`,

  // the same kind nested, typed by someone who doesn't alternate the kinds
  [`"He said "hello" to me"`]:        `${t.ooq}He said ${t.oiq}hello${t.ciq} to me${t.coq}`,
  [`'He said 'hello' to me'`]:        `${t.ooq}He said ${t.oiq}hello${t.ciq} to me${t.coq}`,
  [`"Read "Dune" and "Emma" today"`]: `${t.ooq}Read ${t.oiq}Dune${t.ciq} and ${t.oiq}Emma${t.ciq} today${t.coq}`,
};

/*
  A double mark left unpaired inside a pair is a stray: it is removed, and two
  commas become one. A stray single mark stays, as it may be an apostrophe.
*/
const identifyQuotePairsStraySet = {
  [`'He said "hello' and left`]:       `${t.ooq}He said hello${t.coq} and left`,
  [`'He said hello" and left'`]:       `${t.ooq}He said hello and left${t.coq}`,
  [`'He said " hello' and left`]:      `${t.ooq}He said hello${t.coq} and left`,
  [`"She said 'Stop "now' and left"`]: `${t.ooq}She said ${t.oiq}Stop now${t.ciq} and left${t.coq}`,
  [`'He said "hello' and 'bye' then`]: `${t.ooq}He said hello${t.coq} and ${t.ooq}bye${t.coq} then`,
  [`'The "best' "one"`]:               `${t.ooq}The best${t.coq} ${t.ooq}one${t.coq}`,
  [`'Well,, we think so' she said`]:   `${t.ooq}Well, we think so${t.coq} she said`,

  // not a stray: a double prime, a single mark, a mark outside any pair
  [`'It is 5" long' she said`]:  `${t.ooq}It is 5″ long${t.coq} she said`,
  [`"He said 'hello" and left`]: `${t.ooq}He said ’hello${t.coq} and left`,
  [`He said "hello and left`]:   `He said ${t.ooq}hello and left`,
};

/*
  A double opening that is never closed encloses the rest of its line, so a
  pair after it takes the inner glyphs. An unclosed single mark does not: it
  may be an apostrophe.
*/
const identifyQuotePairsUnclosedSet = {
  [`"He said "hello" and left`]:              `${t.ooq}He said ${t.oiq}hello${t.ciq} and left`,
  [`"He said 'hello' and left`]:              `${t.ooq}He said ${t.oiq}hello${t.ciq} and left`,
  [`He said "hello "world" bye`]:             `He said ${t.ooq}hello ${t.oiq}world${t.ciq} bye`,
  [`He said "look at 'this' and 'that' now`]: `He said ${t.ooq}look at ${t.oiq}this${t.ciq} and ${t.oiq}that${t.ciq} now`,
  [`"Unclosed, then "one" and "two" here`]:   `${t.ooq}Unclosed, then ${t.oiq}one${t.ciq} and ${t.oiq}two${t.ciq} here`,
  [`"Hey" he said "stop and 'go'`]:           `${t.ooq}Hey${t.coq} he said ${t.ooq}stop and ${t.oiq}go${t.ciq}`,

  // no level: a stray closing mark, an unclosed single mark
  [`He said hello" and "world" here`]: `He said hello${t.coq} and ${t.ooq}world${t.coq} here`,
  [`'He said "hello" and left`]:       `’He said ${t.ooq}hello${t.coq} and left`,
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

export const pairsSet = {
  ...doubleQuotePairsModuleSet,
  ...quotedNumberDepthModuleSet,
  ...backtickQuotesModuleSet,
  ...misreadDoublePrimeModuleSet,
  ...misreadSinglePrimeModuleSet,
  ...identifyQuotePairsModuleSet,
};
