# Fix: raw `<` before a letter inside inline maths (PITFALLS C4), whole site

Branch `auto/rev-fix-raw-lt`, based on `main`.

## Problem
Solutions, hints and some text are built as HTML strings and put into the page with `innerHTML`. A raw `<` followed by a
letter inside `$…$` (for example `$-4<x$ means …`) is read as an HTML tag (`<x$ means…>`) and the rest of the sentence
disappears. `check.js` does not catch this: most of these are in worked solutions, which show only after 3 tries.

## What changed
28 places in 8 files: only `<` + letter inside maths became `\lt ` (`\\lt` in ordinary JS strings). `<` before a digit,
space or `\` is not a tag and was left alone. No number or wording changed.
- `horizon/1-1-integers.html` (2), `horizon/1-2-primes.html` (3), `horizon/2-2-fractions.html` (14),
  `horizon/2-3-rationals.html` (1, homework h18 question text), `horizon/2-4-decimals.html` (1),
  `horizon/3-1-percentages.html` (1, lesson text), `horizon/7-4-series.html` (3) and `content/steppers/7-4.js` (3, same stepper).
- Section 9.2 (PR #39) has none.

## Checks
- Scanner (kept outside the repo): 28 hits before, 0 after.
- Playwright DOM scan for unknown HTML elements (what a swallowed fake tag becomes), 390 px: before 18 on 5 pages
  (1-1: 2, 1-2: 2, 2-2: 12, 2-3: 1, 3-1: 1); after 0 on every page, 0 KaTeX errors, 0 page errors. The 2-4 and 7-4
  places are in strings shown on click; evaluating `content/steppers/7-4.js` in node gives `$-1\lt r<1$` (correct).
- `python3 inject_analytics.py` → `done: 0`. `node tools/check.js --shots` on the 7 pages + `index.html` → `All 8 pages passed.`

## Independent review
Gemini (agy gemini-4-carbon-medium), one 11.9 KB bundle: no problems found, PASS.
