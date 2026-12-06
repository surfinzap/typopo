import { base } from "../../../const.js";
import { m } from "../../../markers.js";
import { endsQuotedText, wordChar } from "./shapes.js";

/*
  Double marks that pairing left unpaired (step [4] of fixQuotes).
  Leftover single marks become apostrophes, see identifyResidualApostrophes
  in ./apostrophes.js.
*/

/**
  After identifying double quote pairs, identify unpaired left double quotes.

  Example
  There is a "unpaired left quote. →
  There is a “unpaired left quote.

  Assumptions and Limitations
  Double quote pairs have been identified in the analysed text already

  @param {string} string: input text for identification
  @returns {string} output with identified unpaired left double quotes
*/
export function identifyUnpairedOpeningDoubleQuote(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `(${base.doubleQuoteAdepts})` +
       `([${wordChar}])`,
       "gu"
    ),
    `${m.ooqUnpaired}$2`
  );
}

//

/**
  After identifying double quote pairs, identify unpaired right double quotes.

  Example
  There is a unpaired" right quote. →
  There is a unpaired” right quote.

  Assumptions and Limitations
  Double quote pairs have been identified in the analysed text already

  @param {string} string: input text for identification
  @returns {string} output with identified unpaired right double quotes
*/
export function identifyUnpairedClosingDoubleQuote(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `([${endsQuotedText}])` +
       `(${base.doubleQuoteAdepts})`,
       "gu"
    ),
    `$1${m.coqUnpaired}`
  );
}

//

/**
  Remove double quotes that cannot be identified whether they are left or right double quotes. 

  Example
  word " word → word word

  @param {string} string: input text for identification
  @returns {string} output with removed unidentified double quotes
*/
export function removeUnidentifiedDoubleQuote(string) {
  // prettier-ignore
  return string.replace(
    new RegExp(
       `([${base.spaces}])` +
       `(${base.doubleQuoteAdepts})` +
       `([${base.spaces}])`,
      "gu"
    ),
    "$1"
  );
}
