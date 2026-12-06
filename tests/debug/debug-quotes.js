#!/usr/bin/env node

/*
  Step-by-step trace of fixQuotes() (src/modules/punctuation/quotes.js).

  Usage: npm run debug:quotes -- "<input>" [locale]
  Without arguments it runs the example below.

  The step list mirrors fixQuotes(). When that function changes, change
  quoteSteps() to match.
*/

import Locale from "../../src/locale/locale.js";
import {
  identifyContractedAnd,
  identifyContractedBeginnings,
  identifyContractedEnds,
  identifyContractedYears,
  identifyInWordContractions,
  identifyModifierApostrophe,
  identifyResidualApostrophes,
  addSpaceBeforeGluedSingleQuote,
} from "../../src/modules/punctuation/quotes/apostrophes.js";
import {
  identifyDoublePrimes,
  identifySinglePrimes,
  removeExtraSpaceAroundSinglePrime,
} from "../../src/modules/punctuation/quotes/primes.js";
import { identifyQuotePairs } from "../../src/modules/punctuation/quotes/pairs.js";
import {
  identifyUnpairedClosingDoubleQuote,
  identifyUnpairedOpeningDoubleQuote,
  removeUnidentifiedDoubleQuote,
} from "../../src/modules/punctuation/quotes/leftovers.js";
import {
  placeApostrophes,
  placeLocaleInnerQuotes,
  placeLocaleOuterQuotes,
} from "../../src/modules/punctuation/quotes/placement.js";
import {
  addSpaceAfterClosingOuterQuote,
  addSpaceBeforeOpeningOuterQuote,
  fixDirectSpeechIntro,
  fixQuotedSentencePunctuation,
  fixQuotedWordPunctuation,
  removeExtraPunctuationAfterQuotes,
  removeExtraPunctuationBeforeQuotes,
  removeExtraSpacesAroundQuotes,
} from "../../src/modules/punctuation/quotes/surroundings.js";

const defaultInput = `"Řekl 'ahoj' v '89, měřil 6' 2"."`;
const defaultLocale = "rue";

/** The calls of fixQuotes(), in order, as [name, function(string)] pairs */
function quoteSteps(locale) {
  const outerPair = { open: locale.openingOuterQuote, close: locale.closingOuterQuote };
  const innerPair = { open: locale.openingInnerQuote, close: locale.closingInnerQuote };

  return [
    // [1] Remove extra terminal punctuation around double quotes
    ["removeExtraPunctuationBeforeQuotes", (s) => removeExtraPunctuationBeforeQuotes(s)],
    ["removeExtraPunctuationAfterQuotes", (s) => removeExtraPunctuationAfterQuotes(s)],

    // [2] Identify what is not a quote
    ["identifyContractedAnd", (s) => identifyContractedAnd(s)],
    ["identifyModifierApostrophe", (s) => identifyModifierApostrophe(s)],
    ["identifyContractedBeginnings", (s) => identifyContractedBeginnings(s)],
    ["addSpaceBeforeGluedSingleQuote", (s) => addSpaceBeforeGluedSingleQuote(s)],
    ["identifyInWordContractions", (s) => identifyInWordContractions(s)],
    ["identifyContractedYears", (s) => identifyContractedYears(s)],
    ["identifyContractedEnds", (s) => identifyContractedEnds(s)],
    ["identifyDoublePrimes", (s) => identifyDoublePrimes(s)],
    ["identifySinglePrimes", (s) => identifySinglePrimes(s)],

    // [3] Identify quote pairs
    ["identifyQuotePairs", (s) => identifyQuotePairs(s)],

    // [4] Identify unpaired quotes
    ["identifyUnpairedOpeningDoubleQuote", (s) => identifyUnpairedOpeningDoubleQuote(s)],
    ["identifyUnpairedClosingDoubleQuote", (s) => identifyUnpairedClosingDoubleQuote(s)],
    ["removeUnidentifiedDoubleQuote", (s) => removeUnidentifiedDoubleQuote(s)],

    // [5] Identify residual apostrophes
    ["identifyResidualApostrophes", (s) => identifyResidualApostrophes(s)],

    // [6] Replace identified punctuation with the locale's characters
    ["placeLocaleOuterQuotes", (s) => placeLocaleOuterQuotes(s, locale)],
    ["placeLocaleInnerQuotes", (s) => placeLocaleInnerQuotes(s, locale)],

    // [7] Punctuation placement for the inner pair, spaces around single primes
    ["fixQuotedWordPunctuation (inner)", (s) => fixQuotedWordPunctuation(s, innerPair)],
    [
      "fixQuotedSentencePunctuation (inner)",
      (s) => fixQuotedSentencePunctuation(s, innerPair, outerPair.close),
    ],
    ["removeExtraSpaceAroundSinglePrime", (s) => removeExtraSpaceAroundSinglePrime(s)],

    // [8] Spaces around outer quotes
    ["removeExtraSpacesAroundQuotes", (s) => removeExtraSpacesAroundQuotes(s, locale)],
    ["addSpaceBeforeOpeningOuterQuote", (s) => addSpaceBeforeOpeningOuterQuote(s, locale)],
    ["addSpaceAfterClosingOuterQuote", (s) => addSpaceAfterClosingOuterQuote(s, locale)],

    // [9] Direct speech introduction
    ["fixDirectSpeechIntro", (s) => fixDirectSpeechIntro(s, locale)],

    // [10] Punctuation placement for the outer pair
    ["fixQuotedWordPunctuation (outer)", (s) => fixQuotedWordPunctuation(s, outerPair)],
    ["fixQuotedSentencePunctuation (outer)", (s) => fixQuotedSentencePunctuation(s, outerPair)],

    // [11] Place apostrophes
    ["placeApostrophes", (s) => placeApostrophes(s)],
  ];
}

const codes = (s) => Array.from(s).map((c) => c.charCodeAt(0));

/** Run fixQuotes() step by step and return every step with its before and after */
function getQuotesTransformationSteps(inputString, locale = "en-us") {
  const currentLocale = new Locale(locale);
  let string = inputString;

  const steps = quoteSteps(currentLocale).map(([name, run]) => {
    const before = string;
    string = run(string);
    return {
      step:        name,
      before,
      after:       string,
      changed:     string !== before,
      beforeCodes: codes(before),
      afterCodes:  codes(string),
    };
  });

  return {
    input:        inputString,
    output:       string,
    locale,
    steps,
    changedSteps: steps.filter((step) => step.changed),
  };
}

/** Print the trace, with character codes for the steps that changed something */
function debugQuotes(inputString, locale = "en-us") {
  const result = getQuotesTransformationSteps(inputString, locale);

  console.log("=".repeat(80));
  console.log("DEBUG: fixQuotes() transformation");
  console.log("=".repeat(80));
  console.log(`Input:  "${inputString}"`);
  console.log(`Locale: ${locale}`);
  console.log("-".repeat(80));

  result.steps.forEach((step, index) => {
    console.log(`${index + 1}. ${step.step}`);
    console.log(`   Before: "${step.before}"`);
    console.log(`   After:  "${step.after}"`);
    if (step.changed) {
      console.log(`   ✓ CHANGED`);
      console.log(`   Before codes: [${step.beforeCodes.join(", ")}]`);
      console.log(`   After codes:  [${step.afterCodes.join(", ")}]`);
    } else {
      console.log(`   - no change`);
    }
    console.log();
  });

  console.log("=".repeat(80));
  console.log(`FINAL RESULT: "${result.output}"`);
  console.log("=".repeat(80));

  return result;
}

export { debugQuotes, getQuotesTransformationSteps };

const [inputArg, localeArg] = process.argv.slice(2);
debugQuotes(inputArg ?? defaultInput, localeArg ?? defaultLocale);
