import { base } from "../../const.js";
import { getExceptionMarker } from "../../markers.js";

/**
  Replace emails, URLs and filenames with markers, so that no fix changes them

  Context
  The text is scanned once, left to right, and whatever starts first wins: an email or a filename inside a URL stays part of that URL.

  Example
  "see https://a.com/?q="x"" → the whole URL is one exception

  @param {string} text: input text
  @returns {Object} processedText with markers, and the exceptions they stand for
*/
export function excludeExceptions(text) {
  const exceptions = [];

  // prettier-ignore
  const regex = new RegExp(
    `(?<email>${base.emailPattern})` +
    `|(?<url>${base.urlPattern})` +
    `|${base.filenamePattern}`,
    "gi"
  );

  const processedText = text.replace(regex, (...args) => {
    const match = args[0];
    const offset = args.at(-3);
    const { url } = args.at(-1);
    const exception = url ? trimUrl(match, text[offset - 1]) : match;
    exceptions.push(exception);
    return getExceptionMarker(exceptions.length - 1) + match.slice(exception.length);
  });

  return { processedText, exceptions };
}

//

/**
  Leave outside a URL the trailing characters that belong to the sentence around it

  Assumptions and Limitations
  A URL that really ends in punctuation loses it from the exception. A trailing straight quote is part of the URL when it has a partner there. It is left outside when the same quote stands right before the URL, unless it closes a quoted value.

  Example
  "https://a.com/?q="x"". → https://a.com/?q="x"

  @param {string} url: URL match, running up to the next space
  @param {string|undefined} before: character preceding the URL
  @returns {string} the URL itself
*/
function trimUrl(url, before) {
  const count = (char) => url.split(char).length - 1;
  const openingBracket = { ")": "(", "]": "[", "}": "{" };

  // the trailing quote closes a quoted value, as in ?q="x"
  const closesValue = (quote) => new RegExp(`=${quote}[^${quote}]*${quote}$`).test(url);

  let last = url.at(-1);
  while (
    /[.,:;!?…“”„‘’‚‛«»‹›′″–—]/.test(last) ||
    (/["'`´]/.test(last) && (count(last) % 2 === 1 || (before === last && !closesValue(last)))) ||
    (last in openingBracket && count(last) > count(openingBracket[last]))
  ) {
    url = url.slice(0, -1);
    last = url.at(-1);
  }

  return url;
}

//

/**
 * Restores the original exceptions in the text by replacing the PUA marker placeholders with the actual exceptions.
 *
 * @param {string} text - The input text with PUA marker placeholders.
 * @param {Array} exceptions - The array of original exceptions.
 * @returns {string} - The text with the original exceptions restored.
 */
export function placeExceptions(text, exceptions) {
  return exceptions.reduce((updatedText, exception, index) => {
    const marker = getExceptionMarker(index);
    const placeholderPattern = new RegExp(marker, "g");
    // a function, so that "$&" in a URL is not read as a replacement pattern
    return updatedText.replace(placeholderPattern, () => exception);
  }, text);
}
