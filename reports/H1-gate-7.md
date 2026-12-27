# H1 · Horizon Gate VII: The Infinite Staircase (original Chapter 8 gate)

Branch `auto/rev-h1-gate-7`, stacked on `auto/rev-h1-7-4` (PR #32, Section 7.4), which depends on #31 → #30 → #29 → #28 → #27. Merge those first.

## What changed
- `horizon/gate-7.html`: Mr Shen's Chapter 8 gate ("The Infinite Staircase": a film and 11 panels with toys, from Zeno and Archimedes to Collatz, the OEIS and Green–Tao) on the site, with the site shell of Gate VI: favicon, 申 footer, fixed Home button (`../index.html#horizon`), analytics, table-scroll fix.
  - Renumbered for the site (site chapter = original − 1): title "Horizon Gate VII: The Infinite Staircase"; cover "EDITION 7 · CHAPTER 8" → "EDITION 7 · END OF CHAPTER 7" (same style as Gate VI); "Lesson 8.4" → "Section 7.4" (Panel 1, and the toy label "bound 2 (from Section 7.4)"); "rule u_{n+2} = u_{n+1} + u_n of Lesson 8.3" → "Section 7.3"; "fixed-point idea of Tab 4" → "Tab 4 of Section 7.3"; "(Theorem 82)" → "(Theorem 82 in Section 7.4)"; "a comparison like the one in Lesson 8.4" → "in Tab 4 of Section 7.4" (the 1/k² < 1/(k(k−1)) example is there); "Lesson 8.3" (Collatz) → "Section 7.3"; "Lesson 8.1" → "Section 7.1"; "Chapter 9" (twice) → "Chapter 8". "Edition 7" kept: this is the seventh gate on the site. Theorem numbers are site-wide and unchanged.
  - Precision fixes:
    - Panel 3: "whatever two numbers you start from" → "whatever two positive numbers" (the ratio does not tend to φ for every start, e.g. 1, −1/φ).
    - Panel 9: "Tao proved that almost all starting numbers get at least close to 1" → "eventually fall to values that are tiny compared with where they started" (Tao 2019 proves almost all orbits reach almost bounded values, not that they get close to 1).
  - Facts checked and kept: Zeno via Aristotle; Archimedes' 4/3 and the ratio 1/4; Heiberg 1906 and the 1998 sale; Liber Abaci 1202; Pingala, Virahanka, Hemachandra (dates approximate, as the page says); Kepler 1611; Vogel's model and the golden angle 137.5°; Oresme c. 1350; 12,367 terms to pass 10, about 1.5 × 10^43 to pass 100; book overhang H_n/2 (4 books > 1, 31 books for 2); Kempner 1914 ≈ 22.92; Mengoli 1650, Euler 1735 aged 28, π²/6, 6/π² ≈ 61%; Madhava c. 1340–1425, Nilakantha b. 1444, more than 250 years before Gregory (1671); Leibniz series slow (10,000 terms give 3.14149); Ramanujan 1914 (~8 digits per term), Chudnovsky (~14), > 10^14 digits; the 1913 letter, died 1920 aged 32, 1729; p(4) = 5, p(100) = 190,569,292, Hardy–Ramanujan 1918, p(5n+4) ≡ 0 mod 5; Collatz 1937, 27 → peak 9,232 in 111 steps, checked past 10^20, Erdős quote; Sloane at Cornell, 1973 book (2,372), OEIS 1996, A000045, A000108, Catalan 1, 2, 5, 14, 42; Green–Tao 2004, 199 + 210k for 10 primes, longest known 27 terms; ζ(4) = π⁴/90, Apéry 1978, Riemann 1859. The page's own "Honest notes" box is kept.
  - No version labels. The gate has no exercises, so there is no learning report.
- `index.html`: gate added to Chapter 7 in `HORIZON`, closing line now "Chapter 8 is on the horizon." (The Chapter 7 marker on the sunrise scene was already lit in 7.1.)
- `README.md`: Gate VII in the course list.

## Checks
- Python/SymPy check of the numbers in the text (`verify_gate7.py`):
```text
archimedes_4/3 : True
fib_ratio_phi : True
ratio_any_positive_start : True
golden_angle_137.5 : 137.5
harmonic_pass10_n : 12367
harmonic_pass100_approx : 1.51e+43
books4_overhang : True
books_two_lengths_n : 31
basel : pi**2/6
coprime_prob : 0.6079
euler_age_1735 : 28
zeta4 : pi**4/90
leibniz_10000 : 3.141493
madhava_gap_years : 271
1729_smallest : 1729
p4_p100 : (5, 190569292)
p5n+4 : True
collatz_27 : (9232, 111)
collatz_years : 89
ap10_primes : True
catalan : [1, 2, 5, 14, 42]
```
- Playwright at 390 px and 1280 px: 6 sliders at min, max and middle; 9 number boxes; every option of 3 menus; all 39 buttons clicked; whole page scrolled. scrollWidth = 390 / 1280, Home button present, no page errors. The only console errors are the Cloudflare beacon being blocked by CORS under file://.
- `python3 tools/tblfix.py horizon/gate-7.html` → fixed. `python3 inject_analytics.py` second run → `done: 0`.
- `node tools/check.js --shots horizon/gate-7.html horizon/7-4-series.html index.html` → `All 3 pages passed.`

## Independent review
- Done 2026-12-27 in a new session (run 20261227-041033-35588c), not the author session. Same model family (Claude), so it is a same-family review, not a cross-model one.
- Every number in the text recomputed with a separate script (`rev_gate7.py`): chase total 111.1 m; Archimedes 4/3; golden angle 137.508°; 12,367 terms to pass 10 and about 1.5 × 10^43 to pass 100; 4 books overhang 25/24, 31 books (30 give 1.997); ζ(2) = π²/6, 6/π² ≈ 0.6079, ζ(4) = π⁴/90; Leibniz 10,000 terms 3.14149; 1729 = 1³+12³ = 9³+10³ and smallest; p(4) = 5, p(100) = 190,569,292, p(5n+4) ≡ 0 mod 5; Collatz 27 → 111 steps, peak 9,232; 77031 longest under 100,000 (350 steps); 199 + 210k prime for k = 0..9; Euler 28 in 1735, Ramanujan 32 at death. 0 failures.
- History checked panel by panel; legends and approximate dates are in the page's "Honest notes" box. No exercises on the page.
- One change: Panel 7 "published dozens of series for π" → "published 17 series for 1/π in a single paper" (Ramanujan's 1914 paper gives 17 series, and they are for 1/π).
- Verdict: passes after that change. `node tools/check.js --shots horizon/gate-7.html index.html` → all passed.
