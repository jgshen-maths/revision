# H1 · Horizon Gate VIII: Machines of Thought (original Chapter 9 gate)

Branch `auto/rev-h1-gate-8`, stacked on `auto/rev-h1-8-3` (PR #36, Section 8.3), which depends on #35 → #34 → … → #27. Merge those first.

## What changed
- `horizon/gate-8.html`: Mr Shen's Chapter 9 gate ("Machines of Thought", the Engine Hall: a film and 10 panels with toys, from Euler and Dirichlet to Lovelace, Enigma, hashes and RSA, Kleiber's law, neural networks, Turing and the logistic map) on the site, with the site shell of Gate VII: favicon, 申 footer, fixed Home button (`../index.html#horizon`), analytics, table-scroll fix.
  - Renumbered for the site (site chapter = original − 1): title "Horizon Gate VIII: Machines of Thought"; eyebrow "Horizon Gate · Chapter 9 · Functions" → "Horizon Gate · Edition 8 · End of Chapter 8 · Functions" (same pattern as Gate VII); "Chapter 9" → "Chapter 8" (3 places in the text); "exactly as in Tab 1" → "Tab 1 of Section 8.2" (composite functions); "the equations you solved in Tab 5" → "Tab 5 of Section 8.1" (functional equations with f(x+y)); "Chapter 10 puts coordinates in your hands" → "Chapter 9".
  - Exit door: the original names a next gate "The Map Makers (Chapter 10)". Original Chapter 10 has no gate (`docs/H1_PLAN.md`, Gap 2, default: site Chapter 9 goes on without a gate), so Panel 10's subtitle "Where the next gate begins" → "Where the next chapter begins" and the closing "Climb" line → "Next: Chapter 9, where functions become pictures on the coordinate plane."
  - Theorem and Technique numbers checked against Section 8.2/8.3: Theorem 88 (composition not commutative), 89 (inverse exists only for one-to-one), 90 (inverse of a composite), 92 (restricting a quadratic), 94 (variation with a power), Technique 227 (self-inverse test). All match; unchanged.
  - Facts checked and kept: Euler 1748 *Introductio*, Dirichlet 1837 (1829 in the honest notes); Babbage 1830s, Lovelace 1843 and the Bernoulli table; Enigma I rotors I–III, reflector B, AAAAA → BDZGO; RSA toy n = 3233 = 61 × 53, e = 17, d = 2753; Kleiber 1932, mass^(3/4), 1000× heavier → about 178× energy; Turing and Church 1936, the halting problem; logistic map period doubling (3, 3.449, 3.544) and chaos past 3.57; Lorenz 1961; Cauchy's equation. The page's own "Honest notes" box (Descartes' fly is a legend, etc.) is kept.
  - No version labels. The gate has no exercises, so there is no learning report.
- `index.html`: gate added to Chapter 8 in `HORIZON`; closing line now "Chapter 9 is on the horizon."
- `README.md`: Gate VIII in the course list.

## Checks
- Python check of the numbers in the text (`verify_gate8.py`): RSA n, d and a round trip all True; 1000^0.75 = 177.8; period-4 onset 1+√6 = 3.4495; the film's examples (3 → 7 vs 8 for Theorem 88, 7 → 3 for Theorem 90, ×4 for Theorem 94, (−3)² = 3² = 9 for Theorem 92) all match.
- Playwright at 390 px and 1280 px: Enigma `enigmaRun('AAAAA')` = BDZGO; 143 visible buttons clicked, 5 sliders at min and max, every option of 7 menus. scrollWidth = 390 / 1280, Home button present, no page errors. The only console errors are the Cloudflare beacon blocked under file://.
- `python3 tools/tblfix.py horizon/gate-8.html` → fixed. `python3 inject_analytics.py` second run → `done: 0`.
- `node tools/check.js --shots horizon/gate-8.html horizon/8-3-variation.html index.html` → `All 3 pages passed.` Full site `node tools/check.js --shots` → `All 52 pages passed.`

## Independent review
- Done by a fresh Claude session (not the author session), with a cross-model review by Gemini (agy gemini-4-carbon-medium): PASS, no further issues.
- Checked again: every Theorem/Technique number against the headings in Sections 8.1-8.3 (Theorems 88, 89, 90, 92, 94; Technique 227), and the tab references (Section 8.2 Tab 1 = Composite Functions; Section 8.1 Tab 5 = Functional Equations). All match.
- Python (new script): RSA d = 2753 and a round trip for every m from 0 to 3232; birthday estimate sqrt(pi/2 x 65536) = 320.8 ("about 320"); 1000^0.75 = 177.8; 1 + sqrt 6 = 3.4495; the 9-pixel blur matrix has smallest eigenvalue 0.0302 (so the inverse exists but is delicate, as the text says); film examples 8 vs 7 and 7 -> 3.
- Facts checked: Jacquard 1804, Lovelace 1843, Galileo 1638, Kleiber 1932 (70 x mass^0.75 kcal/day), Hounsfield and Cormack 1979 Nobel Prize, Turing and Church 1936, Lorenz 1961.
- Found and fixed 1 issue: the top bar still said "Horizon Gate · Ch 9" (missed in the renumbering); now "Ch 8".
- After the fix: tblfix (already fixed), inject_analytics (`done: 0`), `node tools/check.js --shots horizon/gate-8.html index.html` -> `All 2 pages passed.`
