# H1 · Horizon Gate IV: The Scale of Everything (original Chapter 5 gate)

Same branch as Section 4.3 (`reports/H1-4-3.md`). Depends on PR #20 (Section 4.2).

## What changed
- `horizon/gate-4.html`: Mr Shen's Chapter 5 gate ("The Scale of Everything", 23 sheets in four parts with 13 toys) on the site, with the site shell of Gate III: favicon, 申 footer, fixed Home button (`../index.html#horizon`), analytics.
  - Renumbered for the site (site chapter = original − 1): "CHAPTER 5 · HORIZON GATE", "END OF CHAPTER 5", "GATE OPEN · CHAPTER 5 COMPLETE", "Everything in Chapter 5" → Chapter 4; "(5.2) … (5.1) … (5.3)", "Section 5.3", "Section 5.2", "the language of 5.3", "Tab 1 of 5.1", "the half-unit rule of 5.3", "Technique 8 of Tab 2 in 5.3", "Theorem 10 of 5.3" → 4.x; the 23 sheet stamps "HG-05" → "HG-04". Title "Horizon Gate IV: The Scale of Everything".
  - Every citation checked on the site pages: 4.1 Tab 1 has the proof that √2 is irrational; 4.3 Technique 8 (truncation, Tab 2), Theorem 10 (errors accumulate), Theorem 1 (half a unit), Tabs 3 and 4 (bounds of sums, differences, products and quotients). All match.
  - Precision fixes (a page about accuracy should be accurate itself):
    - YBC 7289: 1;24,51,10 = 1.41421296…, out by 6.0×10⁻⁷, so correct to five decimal places, not six. Text: "correct to five decimal places for √2 (it is out by less than one millionth)".
    - LIGO: 4×10⁻¹⁸ m ÷ 1.7×10⁻¹⁵ m ≈ 0.0024, so "a few thousandths of the width of a proton" (text and figure caption), not "a thousandth".
    - Lorenz: 0.000127 out of 0.506127 is about one part in 4000, not one part in a thousand.
    - Ariane 5: the value was a 64-bit floating-point number, not a "64-bit decimal number".
    - Strontium clocks run at about 4.3×10¹⁴ Hz: "about half a million billion times a second", not "a million billion".
  - Other facts checked and kept: observable universe 8.8×10²⁶ m; Boeke's *Cosmic View* 1957 (40 jumps) and the Eames *Powers of Ten* 1977; Milky Way and Andromeda distances; Proxima 4.2 ly; Voyager 1 (1977, more than 160 AU, about a light-day); 2012 IAU definition of the astronomical unit; Venus transits 1761 and 1769; Eratosthenes (7.2°, 5000 stadia, stadion 157–185 m); the metre of 1791, Delambre and Méchain 1792–1798, Méchain's death 1804, the 1983 definition; Eigler's 35 xenon atoms (IBM, 1989); LIGO September 2015 and 1.3 billion years; Planck length; Hippasus (already marked as legend); Apéry 1978; JPL's 15 decimals of π; Liouville 1844, Hermite 1873, Cantor 1874, Lindemann 1882; *The Sand Reckoner* and 10⁶³; googol and Milton Sirotta 1920; Vancouver Stock Exchange 1982–1983 (524.811 → 1098.892); Patriot at Dhahran, 25 February 1991, 28 soldiers, 24-bit register, 9.5×10⁻⁸ s per tick, about 100 hours; Ariane 5 on 4 June 1996; Mars Climate Orbiter on 23 September 1999 (pound-force seconds and newton-seconds, factor 4.45); the kilogram redefined on 20 May 2019 with h = 6.62607015×10⁻³⁴ J s; the 2023 Nobel prize in physics (Agostini, Krausz, L'Huillier); Moore's *Interval Analysis* 1966; Tucker 2002; Hales and the Flyspeck project 2014.
  - No version labels. The gate has no exercises, so there is no learning report.
- `index.html`: gate added to Chapter 4 in `HORIZON`, closing line now "Chapter 5 is on the horizon.", Chapter 4 marker lit on the sunrise scene. The road is short near the sun, so the "Chapter 4" label sits just above its marker with a thin dark outline (new optional `dy` argument of `mk`); the other labels are unchanged.
- `README.md`: Gate IV in the course list.

## Checks
- Python check of the numbers in the text: 32 checks, all true (light-year distances, Voyager ratio 6×10⁻⁴ and 1/1700, AU ≈ 107.4 Sun widths, Eratosthenes 39 250–46 250 km, 8.8×10²⁶ ÷ 1.6×10⁻³⁵ = 5.5×10⁶¹ and about 62 powers of ten, YBC 7289 value and accuracy, LIGO and Lorenz ratios, Patriot 0.342 s and 573 m, the stored 0.1 = 0.00011001100110011001100 in binary, Planck length from ħ, G, c, the π digit budget of about 37 decimal places).
- Playwright at 390 px and 1280 px: pressed "descend", called all 13 toys, scrolled through all 23 sheets. scrollWidth = 390 / 1280, Home button present, no page errors. The only console errors come from the analytics beacon on a local file.
- `python3 inject_analytics.py` second run → `done: 0`.
- `node tools/check.js --shots horizon/gate-4.html horizon/4-3-accuracy-bounds.html index.html` → `All 3 pages passed.`

## Independent review (12/19, fresh Claude Opus session, same family)
- Verdict: PASS WITH CHANGES. The reviewer confirmed the renumbering, every cross-reference, the five precision fixes in the text, the shell, the home-page entry and the `mk` change (other markers unchanged).
- Must-fix, applied: the Fig. 11 label still said "√2 correct to 6 decimals". Now "5 decimals", the same as the text.
- Optional, applied:
  1. Andromeda: "left it before there were humans" → "before our own species existed" (early *Homo* is about 2.8 million years old, older than the 2.5-million-year-old light).
  2. Descent toy, top floor: "Light needs 93 billion years to cross it" → "About 93 billion light-years across" (the universe is expanding and only 13.8 billion years old).
  3. Voyager: "roughly one part in a thousand" → "less than one part in a thousand" (6×10⁻⁴ ≈ 1/1700).
  4. Fig. 4: "107.6 Sun-widths" → "about 107 Sun-widths" (1.496×10¹¹ ÷ 1.3927×10⁹ = 107.4).
  5. AU: "For a century nobody knew its value exactly" → "For centuries it could only be estimated".
  6. AU: "the uncertainty moved … into the length of the metre" → "What is still measured is the real distance from the Earth to the Sun, in metres, and the metre itself, which we will meet on Sheet 6." (The metre has been exact since 1983.)
  7. Ariane 5: "the guidance computer shut down" → "the rocket's inertial reference system shut down".
  8. Lorenz: "That accident became chaos theory" → "was one of the starting points of chaos theory".
- Kept: Ariane's "about 370 million dollars". The reviewer says sources differ but the figure is defensible.
