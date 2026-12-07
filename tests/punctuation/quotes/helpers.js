import { expandPairVariants, transformTestSet, t } from "../../test-utils.js";

/*
  Helpers shared by the quote test files. Kept out of the *.test.js files:
  importing a test file registers its suites again.
*/

const doubleQuotesFalsePositives = {
  "č., s., fol., str.,":                       "č., s., fol., str.,",
  [`Byl to ${t.ooq}Karel IV.${t.coq}, ktery`]: `Byl to ${t.ooq}Karel IV.${t.coq}, ktery`,
  [`Hey.${t.coq}`]:                            `Hey.${t.coq}`,
};

/* Adds the outer quote false positives to a unit set, then transforms it for the locale */
export function transformDoubleQuoteSet(testSet, localeName) {
  return transformTestSet(testSet, localeName, {
    additionalSets: [doubleQuotesFalsePositives],
  });
}

/*
  Expand each group into the given variants, with the group's own options for each;
  a group leaves a variant out with `variantName: null`
*/
export function expandGroups(groups, variantNames) {
  return Object.assign(
    {},
    ...groups.map((group) =>
      expandPairVariants(
        group.cases,
        Object.fromEntries(
          variantNames
            .filter((name) => group[name] !== null)
            .map((name) => [name, group[name] ?? {}])
        )
      )
    )
  );
}
