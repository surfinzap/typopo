import {
  identifyUnpairedOpeningDoubleQuote,
  identifyUnpairedClosingDoubleQuote,
  removeUnidentifiedDoubleQuote,
} from "../../../src/modules/punctuation/quotes/leftovers.js";
import { placeLocaleOuterQuotes } from "../../../src/modules/punctuation/quotes/placement.js";
import { fixQuotes } from "../../../src/modules/punctuation/quotes.js";
import { createTestSuite, t } from "../../test-utils.js";
import { transformDoubleQuoteSet } from "./helpers.js";
import Locale, { supportedLocales } from "../../../src/locale/locale.js";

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

export const leftoversSet = {
  ...identifyUnpairedOpeningDoubleQuoteSet,
  ...identifyUnpairedClosingDoubleQuoteSet,
  ...removeUnidentifiedDoubleQuoteSet,
};
