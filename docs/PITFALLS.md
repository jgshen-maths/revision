# PITFALLS — Maths Atlas (revision)

Known traps, collected 2026-12-06 from the T001–T008 reports and reviews. Read before any card. New traps go here (symptom, cause, fix, source).

## A. Public repo
1. **This repo is PUBLIC** (GitHub Pages). Never commit question banks, teacher handouts, answer keys or `temp/` (Mr Shen's source files; it is in `.gitignore`). Check `git status` before every commit.

## B. Phone width (390 px)
2. **A wide table pushes the whole page sideways**, even though `body` has `overflow-x: hidden`.
   Cause: KaTeX's `.katex-mathml` is `position: absolute`, so it escapes the scroll box and widens `html`, not `body`.
   Fix: run `python3 tools/tblfix.py <page.html>` on every new or replaced lesson page. It wraps tables in `.tblwrap` and adds `.katex{position:relative}` plus `.tblwrap{position:relative}`. Source: T002, T003 (fix round 2).
3. **`tools/check.js` can miss an overflow**: `inScroll()` skips elements inside an ancestor with `overflow-x: auto|scroll|hidden`. To be sure, check `document.documentElement.scrollWidth`, not only `body.scrollWidth`. Source: T002.

## C. Maths in HTML
4. **A raw `<` in maths eats the rest of the sentence**: `$a<b$` is read as an HTML tag `<b…>`. Use `\lt` (`$a\lt b$`), or `&lt;`. Same for `>` before a letter (`\gt`). Source: T006 report, fixed by T007. `tools/check.js` now flags it statically (hidden solutions too) and fails on unknown HTML tags (`HTMLUnknownElement`) in the page. The static scan skips spans with `${…}` or `=>` and cannot see `'<'+x` string concatenation, so check maths built in JS by eye.
5. **Steppers are JS strings**: every backslash is doubled (`'\\dfrac{3}{4}'`). Add steppers only with `tools/add_steppers.py` (it validates); never hand-edit the page.
6. **Stepper `end` text states the general method** ("Done! <b>Method (Technique n):</b> …"), not this problem's numbers (content/steppers/README.md rule 7). This was the only change request on T008. Source: PR #8 review.

## D. Tools and site
7. `npm install` in `tools/` creates `tools/package-lock.json`, which is not in `.gitignore`. Delete it before committing. Source: T001.
8. Horizon sections are listed in `HORIZON` in `index.html`, not in `RESOURCES`. New Horizon pages need a line there, and a line in README's course list.
9. Every lesson page keeps the Home button, the 申 seal footer, the favicon and its learning report. Run `inject_analytics.py` after adding pages (it prints how many it updated).
