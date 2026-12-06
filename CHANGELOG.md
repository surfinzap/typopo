# Changelog for Typopo


## 3.2.0 // 2026-12

### ✨ New features
- Add the missing space before a single-quoted word glued to the previous word, e.g. `It’s a'nice' saying.` → `It’s a „nice“ saying.` (cs). Before, both marks were taken for apostrophes: `It’s a’nice’ saying.` Apostrophes such as `don’t`, `O’Neill` or `c’est` are kept. A closing quote glued to the next word (`'nice'saying`) is still left as it is, as it cannot be told apart from an apostrophe.

### 🐛 Fixes
- Add missing `de-ch` to types
- Fix a period or comma pulled into a quoted word when another quote precedes it, e.g. `Je to "a", ne "b".` → `Je to „a“, ne „b.“` (cs). Now it is `Je to „a“, ne „b“.` This also stops some texts from changing again on a second run, e.g. `"Byl tam". Pak "b".`
- Fix single-quoted text that starts with a word such as “Email” or “Middle”: it was mistaken for a contraction (’em, ’mid, ’til…), so the quotes turned into apostrophes, e.g. `'Email me' she said` → `’Email me’ she said`. Now it is `„Email me“ she said` (cs).
- Fix single-quoted text that ends with a word ending in “-in” (again, within, Berlin…): the closing quote was mistaken for a dropped g (nothin’), so the quotes turned into apostrophes, e.g. `'Do it again' she said` → `’Do it again’ she said`. Now it is `„Do it again“ she said` (cs), while dropped-g words such as `nothin’` or `sittin’` keep their apostrophe.
- Remove extra punctuation at single and nested quotes, as it was already done for double quotes, e.g. `'Hey!,' she said` → `„Hey!“ she said` and `"She said 'Hey!', and left."` → `„She said ‚Hey!‘ and left.“` (cs). A quoted fragment keeps its own `!` or `?` when the sentence’s period follows it: `„It can be a ‚quoted fragment!‘.“` stays as it is.
- Fix double quotes nested inside double quotes: when the marks show the nesting, the inner pair now gets the inner quotes, e.g. `"He said "hello" to me"` → `„He said ‚hello‘ to me“` (cs). Before, the marks were paired side by side: `„He said“ hello „to me“`. Badly spaced quotes such as `" quoted material "` are still repaired as before.
- Remove a stray double quote inside a quoted text, e.g. `'He said "hello' and left` → `„He said hello“ and left` (cs). Before, it became a second opening quote, `„He said „hello“ and left`, which changed again on the next run. Two commas inside a quoted text are taken for a doubled comma, not a low double quote: `'Well,, we think so'` → `„Well, we think so“`.
- Fix quotes after an opening double quote that is never closed: they now take the inner quotes, e.g. `"He said "hello" and left` → `„He said ‚hello‘ and left` (cs). Before, both became outer quotes: `„He said „hello“ and left`. An unclosed single quote is left as before, as it may be an apostrophe.
- Fix a number in single quotes: the closing quote was mistaken for a prime (feet, minutes), so the quotes turned into an apostrophe and a prime, e.g. `Press '2' to continue` → `Press ’2′ to continue`. Now it is `Press „2“ to continue`, and `"Press '2' to continue"` → `„Press ‚2‘ to continue“` (cs). This also works for numbers such as `'2.0'`, `'3,14'` or `'1/2'`. A nested quoted number such as `„Version ‚2.0.‘ is out.“` no longer changes on a second run. A prime that ends a quote of more than one word is left as before: `In '89, he was 6' tall` → `In ’89, he was 6′ tall`.
- Fix single-quoted text that ends with a number or follows one, e.g. `He sold 'Konference 2020' today` or `Here are 30 'bucks'`: the quote got the inner quotes even outside any other quote, `He sold ‚Konference 2020‘ today`, and some changed again on the next run. Now it is `He sold „Konference 2020“ today` and `Here are 30 „bucks“` (cs), and inside a double quote still `„I sold ‚Konference 2020‘ today“`. A quote inside such text now goes one level deeper: `He sold 'Konference "Praha" 2020' today` → `He sold „Konference ‚Praha‘ 2020“ today`.
- Fix quotes at the start of a paragraph other than the first: they were not treated as the start of a paragraph, e.g. on a second line `'Konference 2020' je dnes` → `’Konference 2020′ je dnes`, and the dash in `- "Ahoj" - řekla.` was kept, `- „Ahoj“ řekla.` Now they come out as on the first line: `„Konference 2020“ je dnes` and `„Ahoj“ řekla.` (cs).
- Fix a quoted number with a sign, e.g. `Teplota "-5" stupňů` → `Teplota "-5″ stupňů`: the closing quote was mistaken for an inch mark. Now it is `Teplota „-5“ stupňů` (cs), and the same for `+5`, `−5` and `±5`. `Teplota '-5' stupňů` no longer changes on a second run. Two quoted decimal numbers in one sentence are fixed too: `"5,5", potom "6,5"` → `„5,5“, potom „6,5“` instead of `„5,5″, potom“6,5″`. Inch marks stay inch marks: `12"-15"` → `12″-15″`.
- Fix a quote that opens right after a number and a space, e.g. `He said 'here are 30 'bucks'`: the quote was mistaken for a prime (feet, minutes) and glued to the number, `He said „here are 30′bucks“`, which changed again on the next run. Now it is `He said ’here are 30 „bucks“` (cs). A prime that follows a number keeps its space after it: `30' bucks` → `30′ bucks`.
- Fix a quoted number inside another quote: it got the outer quotes, e.g. `Řekl "slovo "202" tady" konec` → `Řekl „slovo „202“ tady“ konec`. Now it is `Řekl „slovo ‚202‘ tady“ konec` (cs), and the same inside a single-quoted text or after an opening quote that is never closed: `"Řekl "202" potom odešel` → `„Řekl ‚202‘ potom odešel`.
- Fix single-quoted text that ends with a number and starts right after a double quote or a bracket: the marks turned into an apostrophe and a prime, e.g. `"'Konference 2020' je dnes"` → `„’Konference 2020′ je dnes“`. Now it is `„‚Konference 2020‘ je dnes“`, and `('Léto 2020')` → `(„Léto 2020“)` (cs).
- Fix inches after a quoted word, e.g. `Je to "velký" monitor 27".` → `Je to „velký“ monitor 27.“`: the closing quote of `"velký"` was taken for an opening one. Now it is `Je to „velký“ monitor 27″.` (cs). A quoted single word that ends with a number also keeps its punctuation outside, as other single words do: `Je to "2020"!` → `Je to „2020“!`, before `Je to „2020!“`.
- Fix a quote that starts with a bracket right after a number, e.g. `Strana 5 "(viz níže)" chybí` → `Strana 5″(viz níže)" chybí`: the opening quote was mistaken for an inch mark. Now it is `Strana 5 „(viz níže)“ chybí` (cs), and the same for `[` and `{`. `Tady je 30 '(korun)'` → `Tady je 30 „(korun)“` no longer changes on a second run. Inches glued to the number stay inches: `12"(asi)` → `12″(asi)`.
- Fix a space added inside a word with a bracketed part, e.g. `Bylo to (ne)bezpečí.` → `Bylo to (ne) bezpečí.` Now the word stays as it is, also `[ne]úspěch`, and in quotes the punctuation stays outside: `Bylo to "(ne)bezpečí".` → `Bylo to „(ne)bezpečí“.` (cs), before `„(ne) bezpečí.“`. A space is still added after a bracket with more than one word, e.g. `Sie (die Firma)ist gross.` → `Sie (die Firma) ist gross.` (de-ch). The one-word typo looks the same and is no longer fixed: `(in)the` stays.
- Fix a quote glued to the word before it by a hyphen or a comma: it depended on what was inside, e.g. `Řekl-'89' včera` → `Řekl: „89“ včera`, but `Řekl-'ahoj 2020' včera` → `Řekl-’ahoj 2020′ včera`, and the other way round after a comma. Now both come out as quotes: `Řekl: „ahoj 2020“ včera`, `Řekl: „89“ včera` (cs).
- Fix inches in a quote that starts on a later line or after a dash and starts with a bracket or an ellipsis, e.g. `Pak –"(Je to) monitor 27".` → `Pak –"(Je to) monitor 27″.`, with a straight quote left. Now it is `Pak: „(Je to) monitor 27.“` (cs), as after a space.
- Fix inches before the punctuation at the end of a quote, e.g. `"Řekl 'ahoj' v '89, měřil 6' 2"."` → `„Řekl ‚ahoj‘ v ’89, měřil 6′ 2.“"`: the inch mark was taken for the closing quote, and the real one was left straight. Now it is `„Řekl ‚ahoj‘ v ’89, měřil 6′ 2″.“` (cs), and the same before `!`, `?` and `…`. A quote that ends with a number and has no other closing mark is left as before: `"Je to monitor 27".` → `„Je to monitor 27.“`.
- Fix feet after a number in a quote typed with two commas, e.g. `Je to ,,12'" dnes.` → `Je to „12’“ dnes.`: the feet mark became an apostrophe. Now it is `Je to „12′“ dnes.` (cs).
- Fix a single-quoted word closed with two marks, e.g. `Je to '2020'' dnes.` → `Je to ’2020’’ dnes.` Now one mark closes the quote and the other stays an apostrophe: `Je to „2020“’ dnes.` (cs).
- Fix punctuation moved in front of an apostrophe in en-us, where the apostrophe and the closing single quote are the same character (’): after a single-quoted part, a period or comma after a word ending in an apostrophe was taken as the end of a quote, e.g. `"She read 'Hamlet' at the Joneses'. Then she left."` → `“She read ‘Hamlet’ at the Joneses.’ Then she left.”` Now it is `“She read ‘Hamlet’ at the Joneses’. Then she left.”` (en-us). Other languages were not affected: `„She read ‚Hamlet‘ at the Joneses’. Then she left.“` (cs).
- Fix a name or a file that starts with a period, e.g. `Je to .htaccess.` → `Je to.htaccess.`; after a word of two or more letters a space was also added after the period: `Jdeme do .NET` → `Jdeme do. NET`. Now the space before the period is kept when the word after it is all lowercase or all caps: `Je to .htaccess.`, `Jdeme do .NET` (cs). A capitalised word is still taken for a misplaced space: `Konec .Začátek` → `Konec. Začátek`.

### 🔨 Maintenance
- Remove the unused internal marker for Markdown code (`m.tick`), left over from v3.0.0. Backticks are still treated as typed quotes, e.g. ``Použij `kód` tady`` → `Použij „kód“ tady` (cs); code in Markdown is kept as it is by the typopo-vscode extension.
- Remove the internal rules that told an unpaired opening single quote from an unpaired closing one, and their markers (`m.osqUnpaired`, `m.csqUnpaired`). Both became an apostrophe anyway, as every other leftover single mark does, so the output is unchanged.
- Read leftover double quotes the same way in the pairing step and in the unpaired double quote rules, from one shared definition instead of two copies. The output is unchanged.
- Decide whether a quote mark looks like an opening or a closing quote in one place (`quotes/shapes.js`) for every quote rule, instead of a separate list of characters in each. The few rules that need a different reading are listed there with the reason.
- Rename the internal quote names by nesting level instead of by mark: outer and inner quotes rather than double and single (locale settings, markers, test tokens), in preparation for configurable outer and inner quotes. Names for the marks as typed (`"`, `'`) are kept. The output is unchanged.
- Tell a quoted number from a prime the same way for single and double quotes: a mark after a number is first read as a prime and taken back when it closes a quoted number, e.g. `Číslo '1/2' platí` → `Číslo „1/2“ platí`, as `Číslo "202"` → `Číslo „202“` already was (cs). Before, single quotes were checked by a separate rule that kept the mark from being read as a prime at all. The output is unchanged apart from the two fixes above (feet in a quote typed with two commas, a word closed with two marks). The order in which a mark after a number is decided is written in `quotes/primes.js`.
- Update dev dependencies to their latest versions 


## 3.1.0 // 2026-05-25

### ✨ New features
- Add support for Swiss Standard German (`de-ch`) locale, including locale-specific quotes (`«` `»` / `‹` `›`), spacing rules, and Swiss German single- and multi-word abbreviations.

### 🔨 Maintenance
- Update dev dependencies to their latest versions 



## 3.0.2 // 2026-05-16

### 🐛 Fixes
- Fix false positives when adding a non-breaking space before a regnal number: abbreviations starting with M, D, or C (e.g. DC, CD, MDC) are no longer mistaken for Roman numerals, so “Washington DC” or “Standard CD” stay untouched while “Pope Leo XIV” is correctly fixed.

### 🔨 Maintenance
- Update dev dependencies to their latest versions 



## 3.0.1 // 2026-04-19

### 🔨 Maintenance
- Update dev dependencies to their latest versions 



## 3.0.0 // 2026-02-01

With version 3.0.0, Typopo refocuses on its core strength: **microtypography fixes for plaintext**. Markdown-specific handling has been removed from the core library, as the previous implementation was rudimentary. For comprehensive markdown support with structure-aware processing, use the [typopo-vscode extension](https://github.com/surfinzap/typopo-vscode) (v2.0.1+), which provides better parsing that properly distinguishes code from prose.

### ✨ New features
- **TypeScript type definitions:** Added official TypeScript declaration file (`index.d.ts`) for improved type safety and IntelliSense support in TypeScript projects.
  - exported types: `TypopoLocale`, `TypopoConfiguration`
  - full JSDoc documentation for enhanced IDE experience
  - no changes to implementation—library remains written in JavaScript

### 🐛 Fixes
- Fix false positive when pipe character `|` was incorrectly identified as multiplication sign in patterns like `12|3` → `12 × 3`.
- Fix false positive when a double quote after a number was incorrectly identified as an inch marker (double prime) instead of a quotation mark in patterns like `Level 3 "with" word` → now correctly preserves `Level 3 “with” word`.

### ⚠️ Breaking Changes

**Configuration options removed:**

- **`removeWhitespacesBeforeMarkdownList`:** removed as part of refocusing typopo on plaintext typography.
   - **Previous behavior:** controlled whether whitespace before Markdown lists and blockquotes was preserved or removed.
   - **New behavior:** whitespace before any paragraph is now always removed (previous default).
   - **Migration:**
     - for markdown files: use [typopo-vscode extension](https://github.com/surfinzap/typopo-vscode) v2.0.1+, which automatically preserves markdown list nesting through AST parsing.
     - for other use cases: handle list indentation outside of typopo before processing.

- **`keepMarkdownCodeBlocks`:** removed as part of refocusing typopo on plaintext typography.
   - **Previous behavior:** when enabled, backticks (`,``,```) was preserved from processing.
   - **New behavior:** no special handling for backticks; they’re treated as regular characters.
   - **Migration:**
     - for markdown files: use [typopo-vscode extension](https://github.com/surfinzap/typopo-vscode) v2.0.1+, which automatically preserves inline code, code blocks, HTML, and frontmatter while fixing typography in prose.
     - for other use cases: pre-process your content to protect code blocks before passing to typopo.

### 🔨 Maintenance
- Update dev dependencies to their latest versions 
- Configure which files are included in the npm package, reducing package size and installation time by excluding unnecessary source files, tests, and development artifacts.



## 2.9.1 // 2026-01-16

### 💪 Improvements
- Replace hardcoded letter patterns with [Unicode-aware regex matching](https://javascript.info/regexp-unicode)

### 🐛 Fixes
- Fix identification of a closing single quote after a number

### 🔨 Maintenance
- Utilize “Private Use Area” code points for temporary and test replacements
- Consolidate naming of internal variables and functions
- Update dev dependencies to their latest versions 



## 2.9.0 // 2026-01-11

### 💪 Improvements
**Quote punctuation placement**: Standardize punctuation placement for quoted content following [Chicago Manual of Style](https://cmosshoptalk.com/2020/10/20/commas-and-periods-with-quotation-marks/) conventions with context-aware handling of ambiguous cases. The implementation differentiates between single-word quotes and quoted sentences or sentence fragments, applying the same approach to both single and double quotes.

**Punctuation placement rules:**

| Punctuation | Single words | Sentences | Example |
|-------------|-------------|-----------|---------|
| Period, Comma | **Outside** | **Inside** | `“word,” → “word”,` <br> `“sentence”. → “sentence.”` |
| Colon, Semicolon | **Outside** | **Outside** | `“word:” → “word”:` |
| !, ?, … | **Unchanged** | **Inside** | `“Wow!” → “Wow!”` <br> `“A sentence”? → “A sentence?”` |

**Quoted fragment**
When a quoted sentence contains a quoted fragment, punctuation is encapsulated only within the outer (double) quotes.
`“Sentence ’quoted fragment’”.` → `“Sentence ’quoted fragment’.”`

### 🐛 Fixes
- Fix false positives when adding non-breaking space within an ordinal date (e.g. version number `3.0.0` was falsely changed into `3. 0. 0`)

### 🔨 Maintenance
- Update dev dependencies to their latest versions 



## 2.8.2 // 2025-12-22

### 🔨 Maintenance
- Update publishing pipeline 



## 2.8.1 // 2025-12-22

### 🔨 Maintenance
- Update dev dependencies to their latest versions 



## 2.8.0 // 2025-11-30

This release brings major improvements to dash and hyphen handling, including fix for German compound words (#92) and better Markdown compatibility. The update adds *direct speech introduction* formatting.

### ✨ New features
- Fix dashes between words and brackets with locale-specific dash and spacing:
  - `word-(bracket` → `word—(bracket` (en-us)
  - `bracket)-word` → `bracket)—word` (en-us)
  - `word-)`        → `word—)` (en-us)
  - `(-word`        → `(—word` (en-us)
  - `word)-(word`   → `word)—(word` (en-us)
  - Special case: dashes within brackets preserve dash type, only remove spaces: `( - )` → `(-)`
- Fix direct speech introduction by replacing dashes with locale-specific punctuation:
  - Consolidate the use of dashes (hyphen, en dash, em dash) and direct speech intro (`:` or `,`)
  - Fix extra spacing between direct speech intro and opening double quotes
  - Remove trailing dashes after closing quotes
  - Remove dashes starting before opening double quotes 
  - Examples:
    - `She said: - “Hello” - and left.` → `She said, “Hello” and left.` (en-us)
    - `She said: - „Hello“ - and left.` → `She said: „Hello“ and left.` (cs/sk/de-de)

### 🐛 Fixes
- Improve dash fixing between a word and punctuation, e.g. `word - ,` → `word–,` (example in `en-us` locale; dash replacement is locale-specific)
- Fix false positives in hyphen spacing for German compound words ([#92](https://github.com/surfinzap/typopo/issues/92))
- Preserve three consecutive hyphens `---` as Markdown `<hr>` indicators. Previously, these were incorrectly converted to an em dash `—`.
- Preserve a space between square brackets `[ ]` as a Markdown checkbox indicator. Previously, spaces were incorrectly removed: `[ ]` → `[]`.

### 🔥 Removed
- Remove function to fix spaces around hyphens (e.g. `e-shop` → `e-shop`). This function incorrectly modified valid suspended hyphen constructions such as “A-or B-test” (English), “Ein-und Ausgang” (German), and similar patterns in Slovak and Czech.

### 🔨 Maintenance
- Update NPM packages to their latest versions 



## 2.7.1 // 2025-10-04

### 🐛 Fixes
- Fix edge cases in the identification of primes, double primes, and double quotes

### 🔨 Maintenance
- Refactor single quote and double quote tests
- Update NPM packages to their latest versions 



## 2.7.0 // 2025-09-28
This release introduces locale-specific spacing for symbols (§, ¶, №, ©, and ℗) while laying crucial groundwork for future internationalization. The major infrastructure improvements include a complete separation of locale-specific and generic typography constants, enabling easier addition of new locales and custom locale configurations. Testing coverage has been dramatically expanded with a comprehensive rewrite that increased test cases from ~10k to ~52k, ensuring robust validation across all supported languages. These foundational changes prepare Typopo for exciting upcoming features. 

### ✨ New features
- Add locale-specific spacing following §, ¶, №, ©, and ℗ symbols

### 🐛 Fixes
- Fix false positives when initials are recognized as roman numerals

### 🔨 Maintenance
- Reuse module tests as integration tests
- Split locale-specific and generic constants into separate objects
- Update NPM packages to their latest versions 



## 2.6.0 // 2025-08-09
This release brings significant improvements to the build system and typography handling, along with important bug fixes for percentage formatting across different languages. The modernized build pipeline delivers better performance and smaller bundle sizes while maintaining compatibility across all supported environments.

### ✨ New features
- Fix dash between word and a number, e.g. `Access full ETF holdings—not just the top 10—and explore…`

### 🐛 Fixes
- if there is a space between a digit and a percentage sign (i.e. 15 %), now it will be:
  - removed for `en-us` ([source](https://www.chicagomanualofstyle.org/qanda/data/faq/topics/Numbers/faq0005.html))
  - changed to a narrow non-breaking space for `de-de` ([source](https://german.stackexchange.com/questions/41550/what-does-din-5008-exactly-say-about-percent-character))
  - changed to a non-breaking space for `sk`, `cs`, `rue`

### 💪 Improvements
- Typopo now has separate builds to be used as ES module, CommonJS import, and for direct browser usage. 
- `removeWhitespacesBeforeMarkdownList: false` now also keeps spaces before nested markdown blockquotes 
- CommonJS and UMD distributions were reduced ~25% in bundle size.

### 🔨 Maintenance
- Reorganize the folder structure
- Update NPM packages to their latest versions 
- Refactor the source code
- Remove unused packages
- Update the build pipeline to Vite and Vitest 



## 2.5.8 // 2024-09-22

### 💪 Improvements
- Fix Service Mark, when indicated in brackets, i.e. `Brand(sm)` → `Brand℠`

### 🔨 Maintenance
- Add a build automation
- Automate copyright notice updates in source and dist files
- Refactor code for Registered Trademark (®), Trademark (™), Copyright (©), and Sound Recording Copyright (℗)
- Update dev dependencies to their latest versions
 


## 2.5.7 // 2024-09-11

### 🐛 Fixes
- Fix (#73): the part of the file path was falsely identified as an ordinal number in `sk`, `cs`, `rue`, `de-de` locales
- Fix: Q1 ’23 was falsely changed to Q1’23

### 🔨 Maintenance
- Write additional tests for exceptions: URLs, filenames, and emails
- Change packaging from npm to pnpm
- Update NPM packages to their latest versions



## 2.5.6 // 2023-12-23

### 🐛 Fixes
- Filepaths such as `../../file.ext` or `..\..\file.ext` were falsely chnaged to `././file.ext` or `.\.\file.ext`; with this release, they remain untouched

### 🔨 Maintenance
- Update NPM packages to their latest versions



## 2.5.5 // 2023-08-27

### 💪 Improvements
- Replace a space with a non-breaking space before a single capital letter that is a part of the phrase:
  - `Sputnik V` → `Sputnik⎵V`
  - `The product X has launched.` → `The product⎵X has launched.`

### 🐛 Fixes
- In Markdown, keep the space when e.g. is followed by `code` (e.g. `code`)
- Keep the space when e.g. is followed by emoji (e.g. 🥳)
- Don’t swap the right double quote with ellipsis that follows closing bracket:
  - `Ask “what if (the thing)…”` ⇏ `Ask “what if (the thing)”…`

### 🔨 Maintenance
- Update build scripts
- Update eslint configuration
- Update NPM packages to their latest versions



## 2.5.4 // 2022-07-12

### 💪 Improvements
- Remove spaces before aposiopesis in a quoted sentence, e.g.:
  - `“Sentence ending …”` → `“Sentence ending…”` 
  - `‘Sentence ending …’` → `‘Sentence ending…’`

### 🐛 Fixes
- Update use cases when a space between the number sign (#) and the number is removed. Before, the space was falsely removed between level 2 markdown headings and numbers (e.g. “## 1. introduction” was falsely changed to “##1. introduction”). Now the space is kept. (bug reported by [@filipaldi](https://github.com/filipaldi))
- A dash was not fixed between words, when the first word ended on a letter “ŷ”
- An nbsp was falsely added after a word that had the letter “ŷ” on the second to the last past position, e.g. nbsp was falsely added after the word “starŷm”


### 🔨 Maintenance
- Update NPM packages to their latest versions
- Extra tests and code refactoring for dash.js



## 2.5.3 // 2022-01-16

### 💪 Improvements
- Add or keep space between a multi-word abbreviation (e.g., i.e.) and a quoted word:
  - e.g.“something” → e.g. “something”
- Consolidate spaces around ellipsis that replaces the last item in the list
  - We sell apples, oranges, … → We sell apples, oranges,…
  - (apples, oranges, … ) → (apples, oranges,…)

### 🐛 Fixes
- Fix swapping quotes and terminal punctuation in consecutive quoted sentences. Before the fix, punctuation was changed only in the first quoted sentence.
  - “He was ok”. “He was ok”. → “He was ok.” “He was ok.”

### 🔨 Maintenance
- Update NPM packages to their latest versions



## 2.5.2 // 2021-09-04
No changes in functionality in this release, just repackaging the bundle.



## 2.5.1 // 2021-09-04
No changes in functionality in this release, just updating package dependencies to their latest versions.



## 2.5.0 // 2021-06-08
I’ve done something in this version what I wanted to do for a while. I wanted to refactor modules that fix double quotes and single quotes. These modules were old and difficult to improve. And as I went along refactoring, I’ve also fixed few other issues, so in the end, quite a few things made it into this version.

Since this version (2.5.0), Typopo is tested against 2540 assertion tests (+675 tests since version 2.4.1). The number of tests is not a guarantee there won’t be any bugs, but it indicates a growing desire to cover more and more edge cases.

Here’s a rundown of what’s been new and improved in this version.


### ✨ New features
New configuration option to keep Markdown code blocks in your Markdown files:
- `keepMarkdownCodeBlocks: true` when you want to keep Markdown code blocks in your Markdown files
- `keepMarkdownCodeBlocks: false` want to fix grave accents (`) in generic texts to single quotes 


### ⚡️ Improvements
- Limit identification of “and” contractions to common phrases, and add a non-breaking space around them. Common phrases:
	- dead ’n’ buried
	- drill ’n’ bass
	- drum ’n’ bass
	- rock ’n’ roll
	- pick ’n’ mix
	- fish ’n’ chips
	- salt ’n’ shake
	- mac ’n’ cheese
	- pork ’n’ beans
	- drag ’n’ drop
	- rake ’n’ scrape
	- hook ’n’ kill
- Identify and fix single-quoted ‘words’ outside double quotes
- Swap single quotes and terminal punctuation when single quotes are used only for a portion of a sentence, e.g.:
  - …only a ‘quoted part.’  → …only a ‘quoted part’.
- Keep a space between a number and a number sign (#) at the beginning of the paragraph (e.g. when you’re starting a Markdown headline with a number)
- Limit adding a non-breaking space after cardinal and ordinal numbers with three and more digits.


### 🐛 Fixes
- Fix edge cases around double quotes and double primes:
  - Here are 30 "bucks" → Here are 30 “bucks” *(before, a left quote was falsely identified as a double prime)*
  - "Conference 2020" and "something in quotes". → “Conference 2020” and “something in quotes”. *(before, a right quote after “2020” was falsely identified as a double prime)*
  - "2020" → “2020” *(before, dumb quotes around numbers were not identified as a double quote pair)*
  - He was ok. “He was ok ”. → He was ok. “He was ok.”, *(before, when a right double quote was swapped with a terminal punctuation, the extra space wasn’t removed)*
  -  It’s 12" x 12". → It’s 12″ × 12″. *(before, the second prime was falsely identified as a right double quote)*
  - 12'' → 12″ (two dumb single quotes are fixed to a double prime around numbers)
  - When you ask the “How often…” question *(before, the ellipsis was falsely swapped with a right double quote in this type of Sentence)*
  - It’s a“nice” saying. → It’s a “nice” saying. *(now, the added space is a nbsp, when added before a single-word prepositions)*
- When Typopo is configured as  `removeWhitespacesBeforeMarkdownList : false`, Markdown lists are now kept nested, even when they start with `+`


### 🔨 Maintenance
- Refactor a module to fix double quotes
- Refactor a module to fix single quotes
- Update NPM packages to their latest versions



## 2.4.1 // 2021-03-12
No functional changes in this release.

### Maintenance
* Update NPM packages to their latest versions


## 2.4.0 // 2020-11-25
### New features
New configuration option to remove/keep whitespaces before nested markdown lists.

**Typopo removes nested lists**

`removeWhitespacesBeforeMarkdownList : true`

![Typopo removes nested lists](assets/typopo-removes-nested-lists.gif "Typopo removes nested lists")

**Typopo keeps nested lists**

`removeWhitespacesBeforeMarkdownList : false`

![Typopo keeps nested lists](assets/typopo-keeps-nested-lists.gif "Typopo keeps nested lists")

### Fixes
* Remove trailing spaces at the end of each line (#45)


## 2.3.7 // 2020-11-01
### Improvements
* Fix acute or grave accents used as apostrophe (Paul´s → Paul’s) (#43)

### Fixes
* Update how aCCIDENTAL case was fixed. When someone types aCCIDENTAL, it’s more likely they held Shift key while the Capslock was on. Therefore the intention was to type “Accidental” (but Typopo was fixing it to “accidental”). (#44)

### Maintenance
* Added [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
* Update NPM packages to their latest versions



## 2.3.6 // 2020-10-03
### Fixes
* Remove incidents when an extra space was added after en/em dash at the end of a line (#31)
* Remove incidents when an extra space was added before an opening bracket in an optional plural name (e.g. Typopo was falsely fixing name(s) into name (s)) (#36)
* Remove incidents when a non-breaking space was falsely placed before a personal pronoun “I” and removed after it (#38)

### Maintenance
* Revamp [README.md](README.md)
* Refactor functions that fix ®, ™ and ©



## 2.3.5 // 2020-07-27
There are no changes in functionality in this release

### Maintenance
* Update NPM packages to their latest versions



## 2.3.4 // 2020-03-15
### Improvements
* Expand a list of words contracted at the beginning. All these words will now get fixed if the wrong apostrophe is used in front of them: ’cause, ’em, ’mid, ’midst, ’mongst, ’prentice, ’round, ’sblood, ’sdeath, ’sfoot, ’sheart, ’shun, ’slid, ’slife, ’slight, ’snails, ’strewth, ’til, ’tis, ’twas, ’tween, ’twere, ’twill, ’twixt, ’twould

### Fixes
* Remove incidents when a non-breaking space was falsely added after a single-letter word. Before, the script would add an unnecessary nbsp in:
	* “Ctrl+I and…” (i.e. “Ctrl+I⎵and…”),
	* “Ctrl-I and…” (i.e. “Ctrl+I⎵and…”),
	* “Try Ctrl+I” (i.e. “Try⎵Ctrl+I”),
	* “$25M investment” (i.e. “$25M⎵investment”)
* Remove incidents when an ellipsis was accidentally trimmed
	* Before, “Sentence ended. ... and we were there.” was falsely transformed into “Sentence ended… and we were there.” (new behavior: Sentence ended. …and we were there.)
* Remove incidents when commas were accidentally trimmed:
	* Before, “We sell apples, oranges, …, pens.” was falsely transformed into “We sell apples, oranges,… pens.” (new behavior: keep punctuation as is)
* Fix edge cases to match hyphens/dashes between dates
* Fix cases when a space was falsely added into a filename. (e.g. filename.js was falsely transformed into filename .js)

### Maintenance
* Update NPM packages to their latest versions
* Refactor “ellipsis” library to make it more maintainable and extendable.



## 2.3.3 // 2020-01-03
There are no changes in functionality in this release

### Maintenance
* Update NPM packages to their latest versions
* Change how are dist/ built with gulp


## 2.3.2 // 2019-11-02
### Improvements
* Fix multiplication sign for three and more multiplies
	* 5 x 4 x 3 → 5⎵×⎵4⎵×⎵3
	* 5″ x 4″ x 3″→ 5″⎵×⎵4″⎵×⎵3″
	* 5 mm x 5 mm x 5 mm → 5 mm⎵×⎵5 mm⎵×⎵5 mm
* Fix multiplication sign between words
	* š x v x h  → š⎵×⎵v⎵×⎵h (single letters)
	* mm x mm  → mm⎵×⎵mm (abbreviations)
	* Marciano x Clay → Marciano⎵×⎵Clay (words)

### Fixes
* Fixes left single quote identification ([Issue #22](https://github.com/surfinzap/typopo/issues/22))
* Fixes right double quote swapping with a punctuation ([Issue #23](https://github.com/surfinzap/typopo/issues/23))
* Adjust cases when accidental uPPERCASE is fixed
	* two-letter units are no longer falsely corrected (e.g. mA, kW are no longer falsely changed to ma, kw)
	* iOS stays iOS (not ios); btw if you can point to list of common names starting with a single lowercase letter and following with all capital letter, let me know and I’ll update he list of exceptions

## 2.3.1 // 2019-10-25
### Fixes
* Fix the package to run in Node.js projects ([@vit-svoboda](https://github.com/vit-svoboda) in [Issue #19](https://github.com/surfinzap/typopo/issues/19))

## 2.3.0 // 2019-10-19
### New features
* Fix ISSN and ISBN formatting with correct spacing and hyphens
	* ISSN 0000 - 0000 → ISSN⎵0000-0000 (⎵ for non-braking space)
	* issn 0000 - 0000 → ISSN⎵0000-0000
	* ISSN 0000—0000 → ISSN⎵0000-0000
	* ISSN: 0000 - 0000 → ISSN:⎵0000-0000
	* Isbn 80- 902734—1-6 → ISBN 80-902734-1-6
	* Isbn: 978-0-9752298-0-X → ISBN: 0-9752298-0-X
	* 978 - 0 - 9752298 - 0 - 2 → 978-0-9752298-0-2

## 2.2.5 // 2019-10-16
### Improvements
* Fix non-breaking space around a name with regnal number:
	* Karel IV. → Karel⎵IV. (sk, cs, de-de, rue)
	* Karel IV.⎵byl → Karel⎵IV. byl (sk, cs, de-de, rue)
	* Charles IV → Charles⎵IV (en-us)

### Fixes
* Fix accidental swapping of quotes and punctuation that was part of the Roman numeral. Before, the following Sentence: _Byl to “Karel IV.”, ktery neco…_ was erroneously changed into _Byl to “Karel IV”. ktery neco…_.
* Fix when non-breaking space is added around numbers in form of two separate rules:
	* Number follows common abbreviation: On p 3 here you go → On p⎵3 here you go
	* Number precedes a word: I bought 3 oranges → I bought 3⎵oranges
* Fix error when ordinal indicators where incorrectly identified

## 2.2.4 // 2019-10-02
### New features
* Change hyphens into locale-specific dashes between a word and a punctuation (or at the end of the paragraph)
	* (en-us) word -, → word—,
	* (sk, rue) word -. → word —.
	* (cs) word -? → word –?
	* (de) word - → word –

### Fixes
* Minor code refactoring (thanks [krasi0](https://github.com/krasi0) for a code review)

## 2.2.3 // 2019-10-01
### New features
* Remove extra white spaces between a number sign (#) and a number, e.g # 9 → #9
* Remove extra white spaces before ordinal indicators (e.g. 1 st → 1st, 1 . spoj → 1. spoj)

## 2.2.2 // 2019-10-01
### Improvements
* Fix dashes between dates, e.g. 2019 - 08-02 → 2019–08–02 (places ndash)
* Fix dashes between percentage range, e.g. 20% - 30% → 20%–30%
* Replace space with nbsp before % (percent), ‰ (per mille), ‱ (permyriad)

## 2.2.1 // 2019-03-02
### New features
* Replace 2 hyphens with an en dash

### Improvements
* Added popular abbreviations in Rusyn language for fixing spacing
* Extended list of German single-word abbreviations
* Improved identification of double and single primes
* Fixed identification of some edge cases for double quotes

## 2.2.0 // 2019-02-22
### New features
* Support for German language (de-de)
* Fix spacing between multiple-word abbreviations (e.g., hl. m., v. u. Z.) with respect to locale-specific spacing
* Fix spacing before and after single-word abbreviations (10 p. or p. 10) with respect to locale-specific spacing

### Improvements
* Improvements in identification of wrong use of ellipsis and aposiopesis
* Improvements in identification of wrong use of single quotes
* Improvements in identification of name initials, e.g. J. Hus, F.X. Šalda or Ch.G.D. Lambert. Also, previous portion of the script was catching many false positives, which was reduced with this update.
* Make en dash the default dash for Czech language


## 2.1.9 // 2018-11-11
### Improvements
* Change Narrow NBSP into Hair space from the left side of the m-dash in sk, cs, rue locale
* Add space around ellipsis between two words (word...word → word… word)


## 2.1.8 // 2017-07-15
### Improvements
* Narrow down cases when accidental uppercase was identified to avoid false correction of special brand names (e.g. BigONE) or capitalized plurals (e.g. two Panzer IVs, seven MPs)

### Fixes
* Fix false identification of a.m., p.m. (e.g. 10 Americans were falsely fixed to 10 a.m.ericans)
* Do not space abbreviations (e.g. the U.S. were falsely fixed to the U. S.)


## 2.1.7 // 2017-07-12
### Fixes
* Fix abbreviations (e.g., i.e., a.m., p.m.), when they're followed by a bracket (bracket got accidentally trimmed)
* Fix abbreviations (e.g., i.e.), when they're followed by a number (number got accidentally trimmed)
* Fix cases when periods where removed from the list of abbreviations

## 2.1.5 // 2017-05-31
### Fixes
* Fix abbreviations (e.g., i.e.), when they're used in the brackets


## 2.1.4 // 2017-04-23
### Fixes
* fix Nbsp module (it was falsely changing 10.00 → 10. 00)

## 2.1.3 // 2017-04-07
### Improvements
* Fix abbreviations (e.g., i.e., a.m., p.m.), even when there are multiple spaces between them (e.    g. → e.g.)
* Change double quotes to apostrophes in contracted words (don"t → don’t)
* Add non-breaking space after ordinal number in sk, cs, rue (1.dodatok → 1. dodatok)
* Add non-breaking space after roman numeral in sk, cs, rue (I.dodatok → I. dodatok)

### Fixes
* Fix Abbreviation module (it was falsely removing spaces at the beginning of the abbreviation)

### Refactoring
* Module for correcting Trademark symbol (™)
* Module for correcting Registered Trademark symbol (®)
* Module for correcting Plus-minus symbol (±)



## 2.1.2 // 2017-03-26
### Improvements
* Combination of ellipses and dots is corrected to a single ellipsis (e.g. Sentence ending.…..... → Sentence ending…)
* Module for removing extra spaces before pause punctuation (ie. ,:;) now does not remove spaces before that punctuation if it's part of smiley :).

### Fixes
* Fix Abbreviations module (removing false identification: či e-mail marketing → čie -mail marketing)
* Fix Case module (CMSko → CMSko, instead of CMsko)



## 2.1.1 // 2017-03-04
### New features
* Em dash is now corrected with no spaces around it in English language, and with narrow non-breaking space and hair space around it in Rusyn, Czech and Slovak language
* Multiplication sign improvements
	* 4 x followed by a word → 4 × followed by a word
	* 4x followed by a word → 4× followed by a word
	* inches and feet multiplication (e.g. 12" x 12" → 12″ × 12″ )

### Fixes
* Fix how ellipsis was corrected
* Fix falsely added non-breaking space after abbreviated word (e.g. client’s customer)
* Fix exponent use-case like Holmen 80 g/m²



## 2.1.0 // 2017-02-19
### New features
* Fixes spacing around section sign (§), copyright (©), sound recording copyright (℗)
* Fixes non-breaking spaces after abbreviations (these are supported now: č., s., fol., str., r., par., odst., např., napr., sv., tj., tzv., čl., hl., m., e.g., i.e., p., pp.)
* Fixes square and cube exponents (e.g. 100 µm² → 100 µm², 50 km³ → 50 km³)
* Improvements to how double quotes and single quotes are identified
* Fixes extra space around dash (i.e. e -shop → e-shop, e- shop → e-shop)



## 2.0.0 // 2017-02-13
### Feature updates
* Replaces (p), (P) → ℗
* Improvements to how single quotes are identified
* Improvements to spacing around double quotes
* Adds non-breaking spaces after ordinal numbers
* Adds non-breaking spaces after ordinal Roman numerals
* Adds non-breaking spaces after name initials (i.e. Philip K. Dick)
* Fix: Remove multiple spaces, even they are non-breaking spaces, hair spaces or narrow non-breaking space
* Fix: Abbreviations were (a.m., p.m.) were generating extra space at the end of the Sentence or string

### Code updates
Complete codebase refactoring
* Typopo is now broken down into separate modules to increase maintainability and testability
* Tests are running automatically via Mocha
* Locale-specific attributes are now in separate locale files
* Breaking change: call fixTypos() instead of correct_typos(); see README for more details
* variables have been transformed into camelCase


## 1.4.0 // 2017-01-15
* “Removing empty lines” is now an optional parameter (in case you want to correct your plain-text based content or an email). By default, empty lines are removed
* Dropped support for correcting capital letter at the beginning of the Sentence. It yielded too much false positives. Feature may be re-introduced later in the future

## 1.3.1 // 2017-01-08
* (hotfix) exclude false identification of i.e., e.g., a.m., p.m.

## 1.3.0 // 2017-01-08
* identify and correct a.m., p.m.
* replace hyphen or dash, placed between 2 ordinal numbers with an en dash
* replace hyphen or dash, placed between 2 cardinal numbers with an en dash
* remove cases when single right quote is swapped with a punctuation
* improve cases when double right quote is swapped with a punctuation

## 1.2.1 // 2017-01-05
* refactor sentence punctuation references
* refactor variable references

## 1.2.0 // 2017-01-01
* improve removing of extra spaces around punctuation and at the end of the sentences, by including non-breaking spaces, hair spaces and narrow spaces
* improve spacing correction around ellipsis and aposiopesis
* fix undesired correction of web URLs and email addresses

## 1.1.0 // 2016-12-24
* Refactor how double and single quotes, primes and apostrophes are handled, whic results in following improvements
  * add more use-cases for identifying double/single primes and apostrophes
  * fix accidental swapping of single quotes in Rusyn language with a punctuation
  * fix space after arc

## 2016-12-04
* 1.0.6
* fix replacement of i.e., e.g.
* fix inconsistent variables

## 2016-12-04
* 1.0.5
* New stuff
  * correct spelling of e.g. and i.e.
  * add narrow non-breaking spaces and hair spaces around em dash
  * remove extra punctuation, e.g. “Hey!,” she said. → “Hey!” she said.
* Code update
  * increase code readability by translating different spaces into variables

## 2016-08-29
  * 1.0.4
  * consolidate placement of non-breaking spaces for multi-character words and numerals
  * consolidate dash replacement (replace -- with – and --- with —)
  * remove trailing spaces


## 2016-08-24
 * 1.0.3
 * add support for Rusyn double quotes «, » and single quoutes ‹, ›
 * fixes
	 * insert non-breaking space before other cyrillic single characters (ї, є, Ї, Є)

## 2016-07-10
 * 1.0.2
 * Fixes
		 * add cyrillic [х, Х] to regex character set

## 2016-04-10
 * 1.0.1
 * New stuff
		 * replace space with non-breaking space after one-word prepositions in Rusyn
		 * fix false positives for sentence case on ordinal numbers in Slovak, Czech and Rusyn language
		 * replace capital letter at the beginning of the paragraph
		 * add space after punctuation where it’s missing
		 * remove space before aposiopesis, that is ending a sentence
		 * space ellipsis correctly, when used around commas
		 * remove spaces when ellipsis is used in brackets
		 * remove space when aposiopesis is used at the beginning of the Sentence
 * Stuff that went away
		* remove spaces around slashes that are used in dramatic texts (since slashes can be used in various contexts and current implementation was not able to detect them all)

## 2016-03-28
 * 1.0.0
 * correct single quotes and apostrophes
		* single quotes and apostrophes can be mixed and matched in various ways and it’s a bigger task to identify all of incorrectly used single quotes/apostrophes. However, we have thought about different means of how we could identify and correct the most common cases. We're now able to correct them with following assumptions:
				* Double quotes are used in pairs
				* Single quotes are used in pairs
				* Single quotes are used as secondary (ie. within double quotes, which is a convention for currently supported languages — en, sk, cs, rue — [check wiki](https://en.wikipedia.org/wiki/Quotation_mark#Summary_table_for_various_languages))
				* Single quotes are used with proper spacing (ie. a space before Left single quotation mark and a space after Right single quotation mark)
 * [Breaking change] refactor clean_typos() to fixTypos()

## 2016-03-20
 * 0.0.11
 * replace space with non-breaking space after one-word prepositions and "&"

## 2016-03-13
 * 0.0.10
 * correct accidental uPerRCase
 * make typopo as an NPM package (thanks to Matus Duchon)

## 2016-02-20
 * 0.0.9
 * replace (tm) and (TM) with ™
 * replace +- and -+ with ±

## 2016-01-30
 * 0.08
 * remove space arround slashes that are used in dramatic texts
 * start sentence with a Capital letter
 * correct dash for hyphen when it is used for joining words

## 2015-11-22
 * 0.07
 * Typopo now corrects common typos in English language as well
 * temporary removal of support for the correction of single quotes (in exchange for English support)
 * corrects the apostrophes
 * removes extra spaces between a word and ;
 * minified version added  

## 2015-11-04
 * 0.06
 * support for correction of two consequenting single quotes ''
 * swap quotes for punctuation .,?!

## 2015-11-03
 * 0.05
 * removes too many new lines between paragraphs
 * removes spaces before additional punctuation [,:]
 * updates for
 * additional use cases to corrects „Slovak, Rusyn, Czech double quotation marks“

## 2015-11-02
 * 0.04
 * corrects „Slovak, Rusyn, Czech double quotation marks“
 * corrects ‚Slovak, Rusyn, Czech single quotation marks‘
 * removes extra spaces along ‚Slovak, Rusyn, Czech single quotation marks‘
 * sets up correct typography for multiplication sign
 * replaces hyphen or en dash with em dash

## 2015-11-01
 * 0.03
 * removes extra spaces between „Slovak, Rusyn, Czech double quotation marks“
 * removes extra spaces between parentheses ()
 * removes extra spaces & tabs at the beginning of the paragraph

## 2015-10-20
 * 0.02
 * transforms 2 and more periods with ellipsis
 * removes multiple spaces between the words
 * removes spaces before punctuation [.!?]
 * rewrites:
		* "(C)" : "©"
		* "(c)" : "©"
		* "(R)" : "®"
		* "(r)" : "®"


## 2015-10-19
 * 0.01 initial repo
 * initial tests written