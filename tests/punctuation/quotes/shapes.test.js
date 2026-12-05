import { describe, expect, it } from "vitest";

import {
  doubleClosesByText,
  doubleOpensByText,
  engineLooksOpening,
  looksClosing,
  looksOpening,
  openingAfter,
  openingBefore,
  singleOpensBesidePrime,
} from "../../../src/modules/punctuation/quotes/shapes.js";

/*
  [before, after, expected]: the characters right before and after a mark,
  "" at an edge of the text. O opening, C closing, - neither.
*/
const shapes = [
  // opens after a space, a line break, a bracket, a quote mark, a dash, or at the start
  ["", "a", "O"],
  [" ", "a", "O"],
  ["\n", "a", "O"],
  ["(", "a", "O"],
  ["„", "a", "O"],
  ["–", "a", "O"],
  ["—", "a", "O"],
  [" ", "5", "O"],
  [" ", "-", "O"],
  [" ", "(", "O"],
  [" ", "…", "O"],
  // a hyphen or a comma opens only before a letter or a digit
  ["-", "a", "O"],
  [",", "5", "O"],
  ["-", "(", "C"],
  [",", ")", "C"],
  // nothing opens before whitespace, sentence punctuation or a closing bracket
  [" ", "", "-"],
  [" ", " ", "-"],
  ["–", ".", "C"],
  ["(", ")", "C"],
  // closes after a non-space, before anything but a letter or a digit
  ["a", "", "C"],
  ["a", " ", "C"],
  ["5", ".", "C"],
  [".", ")", "C"],
  // in-word marks are neither
  ["a", "a", "-"],
  ["5", "a", "-"],
];

const shape = (before, after) =>
  looksOpening(before, after) ? "O" : looksClosing(before, after) ? "C" : "-";

describe("Mark shapes", () => {
  it.each(shapes)("before %j, after %j: %s", (before, after, expected) => {
    expect(shape(before, after)).toBe(expected);
  });

  it("an edge of the text reads as undefined or an empty string alike", () => {
    expect(shape(undefined, "a")).toBe(shape("", "a"));
    expect(shape("a", undefined)).toBe(shape("a", ""));
  });

  it("the regex form of opening agrees with looksOpening", () => {
    const opening = new RegExp(`${openingBefore("'")}'${openingAfter}`, "u");
    shapes.forEach(([before, after]) => {
      const matches = opening.test(`${before}'${after}`);
      expect([before, after, matches]).toEqual([before, after, looksOpening(before, after)]);
    });
  });
});

describe("Mark shape exceptions", () => {
  it("the engine does not count a quote mark before a mark", () => {
    expect(looksOpening("„", "a")).toBe(true);
    expect(engineLooksOpening("„", "a")).toBe(false);
    expect(engineLooksOpening(" ", "a")).toBe(true);
  });

  it("a single mark opens beside a misread prime only before a letter, an ellipsis or a bracket", () => {
    expect(singleOpensBesidePrime(" ", "a")).toBe(true);
    expect(singleOpensBesidePrime(" ", "…")).toBe(true);
    expect(singleOpensBesidePrime(" ", "(")).toBe(true);
    expect(singleOpensBesidePrime("-", "a")).toBe(true);
    expect(singleOpensBesidePrime(" ", "8")).toBe(false);
    expect(singleOpensBesidePrime(" ", "-")).toBe(false);
  });

  it("a stray double mark is read by the text next to it", () => {
    expect(doubleOpensByText("a")).toBe(true);
    expect(doubleOpensByText("5")).toBe(true);
    expect(doubleOpensByText("(")).toBe(false);
    expect(doubleClosesByText("a")).toBe(true);
    expect(doubleClosesByText(".")).toBe(true);
    expect(doubleClosesByText("5")).toBe(false);
    expect(doubleClosesByText("")).toBe(false);
  });
});
