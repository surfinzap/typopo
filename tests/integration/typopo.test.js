import { readFileSync } from "fs";
import { JSDOM } from "jsdom";
import { createRequire } from "module";
import { describe, expect, it } from "vitest";

import { supportedLocales } from "../../src/locale/locale.js";
import { fixTypos } from "../../src/typopo.js";
import { dashSet } from "../punctuation/dash.test.js";
import { ellipsisSet } from "../punctuation/ellipsis.test.js";
import { periodSet } from "../punctuation/period.test.js";
import { apostrophesSet } from "../punctuation/quotes/apostrophes.test.js";
import { transformDoubleQuoteSet } from "../punctuation/quotes/helpers.js";
import { leftoversSet } from "../punctuation/quotes/leftovers.test.js";
import { pairsSet } from "../punctuation/quotes/pairs.test.js";
import { primesSet } from "../punctuation/quotes/primes.test.js";
import { surroundingsSet } from "../punctuation/quotes/surroundings.test.js";
import { exponentSet } from "../symbols/exponents.test.js";
import { marksSet } from "../symbols/marks.test.js";
import { multiplicationSignSet } from "../symbols/multiplication-sign.test.js";
import { numberSignSet } from "../symbols/number-sign.test.js";
import { plusMinusSet } from "../symbols/plus-minus.test.js";
import { symbolSet, transformSymbolSet } from "../symbols/symbol-utils.test.js";
import { t, transformTestSet } from "../test-utils.js";
import { linesSet } from "../whitespace/lines.test.js";
import { nbspSet } from "../whitespace/nbsp.test.js";
import { spacesSet } from "../whitespace/spaces.test.js";
import { abbreviationsSet } from "../words/abbreviations.test.js";
import { caseSet } from "../words/case.test.js";
import { exceptionsSet, urlSet } from "../words/exceptions.test.js";
import { pubIdSet } from "../words/pub-id.test.js";

let fixTyposMinified = null;
let fixTyposUmd = null;

if (!process.env.SOURCE_ONLY) {
  try {
    const requireFromModule = createRequire(import.meta.url);
    const minified = requireFromModule("../../dist/typopo.cjs");
    fixTyposMinified = minified.fixTypos;
    console.log("CJS version loaded for testing");
  } catch (error) {
    console.log(`CJS version not available (${error.message}), skipping CJS tests`);
  }

  try {
    // Load UMD version using jsdom simulation
    const umdCode = readFileSync("./dist/typopo.umd.js", "utf8");
    const dom = new JSDOM(`<script>${umdCode}</script>`, { runScripts: "dangerously" });
    fixTyposUmd = dom.window.typopo.fixTypos;
    console.log("UMD version loaded for testing");
  } catch (error) {
    console.log(`UMD version not available (${error.message}), skipping UMD tests`);
  }
} else {
  console.log("SOURCE_ONLY mode: skipping minified tests");
}

function runAllVersions(testCase, locale, config) {
  Object.keys(testCase).forEach((key) => {
    it(`source: ${key.substring(0, 30)}${key.length > 30 ? "..." : ""}`, () => {
      expect(fixTypos(key, locale, config)).toBe(testCase[key]);
    });
  });

  if (fixTyposMinified) {
    Object.keys(testCase).forEach((key) => {
      it(`cjs: ${key.substring(0, 30)}${key.length > 30 ? "..." : ""}`, () => {
        expect(fixTyposMinified(key, locale, config)).toBe(testCase[key]);
      });
    });
  }

  if (fixTyposUmd) {
    Object.keys(testCase).forEach((key) => {
      it(`umd: ${key.substring(0, 30)}${key.length > 30 ? "..." : ""}`, () => {
        expect(fixTyposUmd(key, locale, config)).toBe(testCase[key]);
      });
    });
  }
}

describe("Test that exceptions remain intact", () => {
  let testCase = {
    /*
     Exceptions
     [1] URL address
     [2] IP address
     [3] Email adress

     implementation to identify  URLs, IPs or emails:
     http://grepcode.com/file/repository.grepcode.com/java/ext/com.google.android/android/2.0_r1/android/text/util/Regex.java#Regex.0WEB_URL_PATTERN
     */
    ...exceptionsSet,
  };

  runAllVersions(testCase, "en-us");
});

/* 
  typopo configurations 
*/
const configDefault = {
  removeLines: true,
};

const configKeepLines = {
  removeLines: false,
};

/* 
  Test cases 
*/

const moduleCombinations = {
  "We will continue tomorrow at 8:00 a.m.!": `We will continue tomorrow at 8:00 a.${t.abbrSpace}m.!`,
  "We will continue tomorrow at 8:00 a.m..": `We will continue tomorrow at 8:00 a.${t.abbrSpace}m.`,

  /*	Combination of resolving issues with ellipsis and brackets together. */
  "quote [...]with parts left out":    "quote […] with parts left out",
  "quote[…] with parts left out":      "quote […] with parts left out",
  "quote [ ...] with parts left out":  "quote […] with parts left out",
  "quote [.... ] with parts left out": "quote […] with parts left out",
  "quote [ ….. ] with parts left out": "quote […] with parts left out",

  "Because of this, it’s common": "Because of this, it’s common",

  // Single quotes + double quotes
  [`${t.ooq}Sentence ${t.oiq}quoted fragment.${t.ciq}${t.coq}`]: `${t.ooq}Sentence ${t.oiq}quoted fragment${t.ciq}.${t.coq}`,
};

const falsePositives = {
  "Ein- und Ausgang":         "Ein- und Ausgang",
  "ein- und ausschalten":     "ein- und ausschalten",
  "S- oder U-Bahn":           "S- oder U-Bahn",
  "dvou- a třípokojové byty": "dvou- a třípokojové byty",
  "R- and X-rated films":     "R- and X-rated films",

  "Softwareentwicklung, -verkauf und -wartung": "Softwareentwicklung, -verkauf und -wartung",
};

export function getQuoteTestModules(localeName) {
  return {
    ...transformDoubleQuoteSet(
      { ...apostrophesSet, ...primesSet, ...pairsSet, ...leftoversSet, ...surroundingsSet },
      localeName
    ),
  };
}

export function getTestModules(localeName) {
  return {
    // punctuation
    ...periodSet,
    ...ellipsisSet,
    ...getQuoteTestModules(localeName),
    ...transformTestSet(dashSet, localeName),

    // symbols
    ...transformSymbolSet(symbolSet, "copyright", localeName),
    ...transformSymbolSet(symbolSet, "soundRecordingCopyright", localeName),
    ...transformSymbolSet(symbolSet, "paragraphSign", localeName),
    ...transformSymbolSet(symbolSet, "sectionSign", localeName),
    ...transformSymbolSet(symbolSet, "numeroSign", localeName),
    ...numberSignSet,
    ...plusMinusSet,
    ...exponentSet,
    ...multiplicationSignSet,
    ...marksSet,

    // whitespace
    // lines are in keepLines and removeLines
    ...transformTestSet(nbspSet, localeName),
    ...spacesSet,

    // words
    ...transformTestSet(abbreviationsSet, localeName),
    ...caseSet,
    ...pubIdSet,
    ...transformTestSet(urlSet, localeName),

    // module combinations
    ...transformTestSet(moduleCombinations, localeName),
    ...falsePositives,
  };
}

let testRemoveLines = {
  ...linesSet,
};

let testKeepLines = {
  ...Object.fromEntries(Object.keys(linesSet).map((key) => [key, key])),
};

/* 
  Tests 
*/
supportedLocales.forEach((locale) => {
  describe(`Tests all modules for ${locale}`, () => {
    let testCase = {
      ...getTestModules(locale),
    };

    describe("with default config", () => {
      let testCaseDefault = {
        ...testCase,
        ...testRemoveLines,
      };

      runAllVersions(testCaseDefault, locale, configDefault);
    });

    describe("with removeLines=false", () => {
      let testCaseKeepLines = {
        ...testCase,
        ...testKeepLines,
      };

      runAllVersions(testCaseKeepLines, locale, configKeepLines);
    });
  });
});

/*
  A line is a paragraph: quotes are paired within it, and its start counts as
  the start of the text (see Line boundaries in
  src/modules/punctuation/quotes/pairing.js). So every quote case must give
  the same result on a later line as on the first one.

  Each single-line quote case runs again after a preceding paragraph. The
  module tests begin at the start of the text, so a rule that knows only that
  start (a `^` without the "m" flag, or a "space" that leaves out line breaks)
  passes them and fails here.
*/
const PRECEDING_PARAGRAPH = "Intro";
const LINE_BREAK = /[\n\r\u2028\u2029]/u;

supportedLocales.forEach((locale) => {
  describe(`Quotes at the start of a later paragraph for ${locale}`, () => {
    const preceding = fixTypos(PRECEDING_PARAGRAPH, locale, configKeepLines);

    Object.entries(getQuoteTestModules(locale)).forEach(([input, expected]) => {
      if (LINE_BREAK.test(input) || LINE_BREAK.test(expected)) return;

      it(`later paragraph: ${input.substring(0, 30)}${input.length > 30 ? "..." : ""}`, () => {
        expect(fixTypos(`${PRECEDING_PARAGRAPH}\n${input}`, locale, configKeepLines)).toBe(
          `${preceding}\n${expected}`
        );
      });
    });
  });
});
