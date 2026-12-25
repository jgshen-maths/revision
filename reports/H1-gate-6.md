# H1 · Horizon Gate VI: The Border Country (original Chapter 7 gate)

Branch `auto/rev-h1-gate-6`, stacked on `auto/rev-h1-6-3` (PR #27, Sections 6.3 and 6.4). Merge PR #27 first.

## What changed
- `horizon/gate-6.html`: Mr Shen's Chapter 7 gate ("The Border Country": a film and 10 boards with toys, from Recorde's equals sign to linear programming and support vector machines) on the site, with the site shell of Gate V: favicon, 申 footer, fixed Home button (`../index.html#horizon`), analytics, table-scroll fix.
  - Renumbered for the site (site chapter = original − 1): title "Horizon Gate VI: The Border Country"; cover "END OF CHAPTER 7" → "END OF CHAPTER 6"; "Chapter 7 was about knowing which…" → "Chapter 6"; "the elimination you used in 7.2" → "Section 6.1"; "the formula you learned in 7.3" → "Section 6.2"; "as you proved with (a − b)² ≥ 0 in Tab 5" → "in Tab 5 of Section 6.4" (the fence problem and Theorem 60 are in 6.4 Tab 5); "false position (you met it in Chapter 6)" → "(you met it in Horizon Gate V)" (false position appears only on the Rhind board of Gate V); "Chapter 8 is about patterns" → "Chapter 7"; footer "A closing unit for Chapter 7" → "Chapter 6". "Edition 6" kept: this is the sixth gate on the site.
  - Precision fixes:
    - Board 2: "a debt was read from red rods and a gain from black ones" → "a gain was laid out in red rods and a debt in black ones" (Liu Hui: red rods for positive, black for negative).
    - Board 3: "Your phone solves simultaneous equations about four times a second" → "about once every second" (the usual phone GNSS fix rate is 1 Hz).
    - Board 4: "Soon after, Galileo showed…" → "About a thousand years later, in 1638, Galileo showed…" (Brahmagupta 628, Galileo's *Two New Sciences* 1638).
    - Board 5: "Indian mathematicians had a method for it, the chakravala, a thousand years earlier" → "in 1150 Bhaskara II used the chakravala method to solve exactly this case, n = 61, about five centuries before Fermat" (1150 → 1657 is about 500 years, not 1000).
    - Board 8: "found a cheap diet of 77 foods costing $39.93" → "chose from 77 foods a cheap diet costing $39.93" (77 was the list of candidate foods; the diet itself used far fewer).
  - Facts checked and kept: Recorde 1557 and the quotation; Harriot's signs in the posthumous book of 1631; the Nine Chapters fangcheng grain problem; Gauss and Pallas around 1809; GPS clock error 1 µs ≈ 300 m, relativity 38 µs/day ≈ 11 km/day; Brahmagupta 628; Torricelli and the safety parabola in the 1640s; Diophantus c. 250; Fermat's margin c. 1637, Wiles 1994/1995 with Taylor; Fermat's challenge 1657, Euler's misattribution to Pell; Archimedes' cattle problem (206,545 digits); Euclid I.20 and Proclus' Epicurean donkey; Dido in Virgil (marked as legend); Dantzig's 1939 story (marked as retold), simplex 1947, Kantorovich 1939 and the 1975 Nobel with Koopmans; Stigler's $39.93 and the 1947 optimum $39.69; Abel 1824, Galois 1832 aged 20; Hilbert 1900 and Matiyasevich 1970 (with Davis, Putnam, Robinson); SVMs in the 1990s; Karmarkar 1984. The page's own "Honest notes" box is kept.
  - No version labels. The gate has no exercises, so there is no learning report.
- `index.html`: gate added to Chapter 6 in `HORIZON`, closing line now "Chapter 7 is on the horizon.", Chapter 6 marker lit on the sunrise scene. Its label sits just under the horizon on the right (`dy=38, dx=-5`): stacking it above Chapter 5 put it on top of the intro text at 390 px. One small unlit marker ahead.
- `README.md`: Gate VI in the course list.

## Checks
- Python/SymPy check of the numbers in the text and toys (`verify_gate6.py`):
```text
nine_chapters_9.25_4.25_2.75 : True
scale_2x+3=17_x=7 : True
1us_300m : True
38us_11km : True
cannon_quadratic : True
safety_parabola : True
pell2 : True
pell61_solution : True
pell61_minimal : True
pell109 : (158070671986249, 15140424455100)
pell_rec_6a-b : True
pell_x_seq : True
nuggets_43 : True
fence_rect_25 : True
wall_5x10_50 : True
half_circle_63.7 : True
recorde_to_harriot_74y : 74
euler_galois_age : 21
bakery_int_best : (21, 3, 5)
```
  (Nine Chapters answer 9¼, 4¼, 2¾; the cannon quadratic in tan θ and the safety parabola from discriminant = 0; the Pell solution for n = 61 is right and minimal (continued fraction); 1, 3, 17, 99, 577, 3363 satisfy $x_{k+1}=6x_k-x_{k-1}$; packs 6, 9, 20 give 43 as the largest impossible total; the 20 m fence gives 25 and 50 m² and the half-disc 63.7 m²; Galois's age 20 (born October 1811).)
- Playwright at 390 px and 1280 px: every slider and number box set to minimum, maximum and middle, every option of every menu, all 8 buttons clicked, clicks on every board, whole page scrolled. scrollWidth = 390 / 1280, Home button present, no page errors and no console errors.
- `python3 tools/tblfix.py horizon/gate-6.html` → fixed. `python3 inject_analytics.py` second run → `done: 0`.
- `node tools/check.js --shots horizon/gate-6.html horizon/6-4-quadratic-inequalities.html index.html` → `All 3 pages passed.`

## Independent review
- Not done in this run: during the quota observation period a Claude session may not start a second review session. The PR waits for an independent review before merge.

## Independent review (12/25, fresh Claude Opus session; the author session was 12/21)
- Read every panel's text and fact-checked it: Recorde 1557 and the quote; Harriot (died 1621, book 1631); Rhind "heap" problem; Nine Chapters grain problem (9¼, 4¼, 2¾) and red/black rods; Gauss and Pallas; GPS figures (300 m per microsecond, 38 µs/day, about 11 km/day, 20,200 km); Brahmagupta 628, Galileo 1638, Torricelli; the cannon quadratic in tan θ and its discriminant (rederived); Fermat, Wiles–Taylor; Pell n = 61 (Fermat 1657, Bhaskara II 1150), the Cattle Problem's 206,545 digits; Euclid I.20 and Proclus; Dido and the fence numbers (50 m², 200/π ≈ 63.7 m²); Dantzig 1939/1947, Kantorovich, the 1975 prize, Stigler $39.93 and the 1947 optimum $39.69; Abel 1824, Galois 1832, Hilbert's tenth problem and Matiyasevich 1970, SVMs, Karmarkar 1984. Cross-reference "Tab 5 of Section 6.4" checked against 6.4 (the fence argument with $(a-b)^2\ge0$ is there).
- Toys run headless at 390 px: the Eliminator gives 37/4, 17/4, 11/4 for the grain system, (3, 2) for two clues, and the right messages for "infinitely many" and "contradiction"; Pell n = 109 gives x = 158070671986249, y = 15140424455100 (checked in Python: x² − 109y² = 1); film LP corners (0,0),(6,0),(5,3),(3,5),(0,6), best (3,5) with profit 21.
- MUST, applied: the Next Gate panel said the Pell solutions' "ratios close in on √2". Ratios of consecutive terms (3/1, 17/3, 99/17 …) tend to 3 + 2√2 ≈ 5.83, not √2. Now: "the fractions 3/2, 17/12, 99/70, 577/408… (each x over its partner y) close in on √2" (checked: all satisfy x² − 2y² = 1; 577/408 ≈ 1.41422).
- Optional, applied: Harriot "in a book published after his death in 1631" could be read as "he died in 1631"; now "in a book published in 1631, ten years after his death". Dido: Virgil's line is land "as much as a bull's hide could encircle", so "could cover" → "could enclose".
- Verdict: **PASS WITH CHANGES** (all applied). Note: this is a same-family review (Claude reviewing Claude) by a separate, fresh session, as RUNBOOK §2a allows.
