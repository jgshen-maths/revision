# check.js: catch a raw `<` in maths (PITFALLS C4)

PR #40 fixed 28 raw `<` by hand, but `check.js` could not see them: most sit in solutions shown only after 3 tries.

## Change
- `tools/check.js`
  - Static scan of every page: maths (`$…$`, `$$…$$`, `\(…\)`, `\[…\]`) with `<` + letters is reported with its line, unless it is a real HTML tag (a known name followed by `>`, `/>` or ` attr=`, e.g. `<em>`, `<br/>`, `<span class=…>`; closing tags `</p>` are ignored). So `$0<a \le 1$` is caught although `a` is a tag name. `$$(` and `$${` (JS helpers/templates, e.g. `$$('i[data-w]',…)` in gate.html) do not open display maths. Length limit 300 for `$…$`, 2000 for display maths. Spans with `=>` or `${` (JS code) are skipped.
  - Browser check per tab: any `HTMLUnknownElement` in the page fails the check.
- `horizon/5-4-fractional-indices.html`: one more case PR #40 missed, built by string concatenation in the Technique 63 explorer: `'<x<'` → `'\\lt x\\lt '` (shown "so $2<x<3$" was cut to "so 2"; the rest of the line vanished).
- `docs/PITFALLS.md` C4: note the new check and its blind spot (`${…}` templates).

## Review
- Gemini (gemini-4-carbon-medium) round 1 FAIL: single-letter tag names (`a b i p s u`) followed by a space slipped through; 200-char limit too short for display maths; wording. All fixed as above. Also adopted: an escaped `\$` is not taken as a maths delimiter (3 Cambridge pages use `\$`).

## Checks
- Negative test (static scan, final regex): 2-2 before PR #40 → 14 hits, now 0; 3-1 before PR #40 → 1 static hit (`$a\%<\dfrac PN<b\%$`) + unknown tag `<b\%$,>` on every tab. These are the positions PR #40 fixed.
- First full run found 4 pages: 3 false positives in JS template code (now skipped) and the real 5-4 bug (now fixed).
- Round 2 (rebased on main after PR #40): full run flagged a false positive in `horizon/gate.html` line 714 (JS `$$(…)` helper), regex fixed. Detector unit test: 13/13 cases (e.g. `$0<p \le 0.5$`, `$a<b/2$` caught; `$<em>x</em>$`, `$<br/>$`, `$x<3$` not).
- `node tools/check.js --shots`: All 54 pages passed. 5-4 at 390px renders "so 2 < x < 3", 0 unknown tags, 0 KaTeX errors.

Based on main after PR #40 merged.
