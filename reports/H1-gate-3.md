# H1 · Horizon Gate III: The Market of Worlds (original Chapter 4 gate)

## What changed
- `horizon/gate-3.html`: Mr Shen's Chapter 4 gate ("The Market of Worlds", nine stalls with toys) on the site, with the site shell of Gate II: favicon, 申 footer, fixed Home button (`../index.html#horizon`), analytics.
  - Renumbered for the site (site chapter = original − 1): bar "Chapter 4" → Chapter 3, receipt "Ch. 4" → Ch. 3, "Edition 3" → Edition III (same style as Gate II), footer now says "end of Chapter 3, Percentages and Proportion" and "Next: the gate of Chapter 4". "section 4.2/4.3/4.4/4.5" → 3.2/3.3/3.4/3.5 (11 places). "continued fraction of Chapter 3" / "the Chapter 3 gate" → the Chapter 2 gate (Gate II, panel IX).
  - Every cited theorem checked on the site pages: 3.2 Theorems 7 (Bernoulli) and 8 (Rule of 72); 3.4 Theorems 1 and 3; 3.5 Theorems 1, 2, 6, 7, 9, 10, 11. All match.
  - Removed "and the decimal-clock puzzle" from stall 7: there is no such puzzle in site section 3.5.
  - Fact fixes:
    - Stall 2 (Sumerian cone): the source said that the scribe computed (4/3)^7 and wrote 7;30. I could not confirm this. The Enmetena cone records that the debt Lagash claimed had grown with interest to an amount Umma could never pay. The text now says this, says that Sumerian barley loans usually carried one third a year, and shows (4/3)^7 as what that rate would mean. It also notes that how the scribes reached their exact figure is still argued about. Ticker line softened to match.
    - Stall 3: the rule of three is older than Brahmagupta (628). Aryabhata (499) is added.
    - Treviso Arithmetic (1478): "earliest known *dated* printed mathematics book in the West", in the text and the ticker.
  - Other facts checked and kept: BIS April 2025 survey (9.6 trillion USD a day, +28% on 2022), NZ decimal currency 10 July 1967, NZ dollar floated in 1985, NZ standard time 2 Nov 1868 at 172°30′E (11½ h), Bernoulli 1683, Euler and Goldbach 1731, Hermite 1873, Pacioli 1494, Gregorian reform 1582, French decimal time 1793–1795, Hungary 1946 (prices doubling about every 15 hours, forint = 4×10^29 pengő), Black–Scholes 1973 and Nobel prize 1997. The "banca rotta" story and the golden-ratio myths are already marked as disputed in the source.
  - No version labels. The gate has no exercises, so there is no learning report.
- `index.html`: gate added to Chapter 3 in `HORIZON`, closing line changed to "Chapter 4 is on the horizon.", Chapter 3 marker lit on the sunrise scene (same pattern as T004).
- `README.md`: Gate III in the course list, and Chapter 3 is no longer "being added".

## Checks
- Python check of every number in the text (28 checks, all true): (4/3)^7 ≈ 7.49, compounding values 2.25 / 2.44 / 2.7146, 100 ln 2 ≈ 69.3, divisors of 72 and 60, φ and the Fibonacci ratios (which alternate sides of φ), 6 am = 2:50 decimal, 172.5/15 = 11.5, Zeno's 111.1 m, the 40 km/h average, √(9×4) = 6, 10^20 and 4×10^29 pengő, 2^(24/15) ≈ 3.03, and 72/3 = 24.
- Playwright at 390 px and 1280 px: raised the shutter, opened all 9 stalls and used every toy. Toy outputs spot-checked in Python ((4/3)^12 = 31.57, ln 2 / ln 1.08 = 9.006, 610/377, 2^(24/20) = 2.297). scrollWidth = 390 / 1280, coins 17, receipt says "Ch. 3", no page errors. The only console errors come from the analytics beacon on localhost.
- `python3 inject_analytics.py` second run → `done: 0`.
- `node tools/check.js --shots` (full site) → `All 28 pages passed.` After the review fixes (text only, in `gate-3.html`): `node tools/check.js --shots horizon/gate-3.html index.html` → `All 2 pages passed.`, and the Playwright run was repeated with scrollWidth 390 / 1280 and no page errors.

## Independent review (12/18, fresh Claude Opus session, same family)
- Verdict: PASS WITH CHANGES. The reviewer confirmed the numbering, every theorem citation, the facts listed above, every number, the page shell and the home-page entry.
- All four points were applied:
  1. The Sumer toy still said "The scribe's answer: 7 years, and 7;30 = 7.5", which is the unconfirmed claim removed from the text. It now says "At the usual barley rate, seven years multiplies the debt by about 7.5 (more exactly 7.49)."
  2. The toy option "1/3 (the cone)" now reads "1/3 (usual barley rate)".
  3. The golden-angle sunflower seeds were said to pack "without gaps". They now pack "so evenly and efficiently".
  4. Black–Scholes: a formula cannot win a prize. The text now says it "led to the 1997 Nobel memorial prize in economics for Scholes and Merton (Black had died in 1995)".
