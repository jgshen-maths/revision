# H1 · Horizon Gate V: The Unknown Letter (original Chapter 6 gate)

Same branch as Section 5.5 (`reports/H1-5-5.md`). Depends on PR #24.

## What changed
- `horizon/gate-5.html`: Mr Shen's Chapter 6 gate ("The Unknown Letter", 11 boards with toys, from the Rhind Papyrus to Shamir's secret sharing) on the site, with the site shell of Gate IV: favicon, 申 footer, fixed Home button (`../index.html#horizon`), analytics.
  - Renumbered for the site (site chapter = original − 1): title "Horizon Gate V: The Unknown Letter"; rail "Horizon Gate · 5"; "Horizon Gate · Chapter 5" (top and footer); "The next gate opens at the end of Chapter 6"; "Theorem 33 of Lesson 6.3", "every formula in Lesson 6.3", "The skill from Lesson 6.3" → Section 5.5; "Theorem 28" → "Theorem 28 of Section 5.5"; "the lab in Tab 5" → "the lab in Tab 5 of Section 5.5"; "In Chapter 2 you learnt that 3 + 5 and 5 + 3 are the same" → "In Section 1.1" (commutativity is in 1.1); "the clock arithmetic of Chapter 2.3" → "Section 1.3" (1.3 Modular arithmetic).
  - Every citation checked on the 5.5 page: Theorem 28 (undo the steps in the reverse order), Theorem 33 (constant difference gives a linear formula), Tab 5 Investigation Lab (the swinging pendulum).
  - Precision fixes:
    - "For about 3,500 years people have been hiding a number" → "For nearly 4,000 years": the Babylonian tablet on board q (c. 1800 BC) is about 3,800 years old, older than the Rhind Papyrus.
    - "a fourth-year university course called abstract algebra" → "a university course called abstract algebra" (it is usually taught in the second or third year).
  - Facts checked and kept: Rhind Papyrus, Ahmes, c. 1550 BC, the "aha" problem (heap and its seventh make 19, answer 16⅝, false position); the British Museum tablet "area and side make ¾" (BM 13901); al-Khwarizmi's $x^2+10x=39$ and $x^2+21=10x$; Diophantus, the 13 books of the Arithmetica, syncopated notation, the epitaph in the Palatine Anthology (84 years, marked as legend); the House of Wisdom, al-jabr and al-muqabala, Algoritmi; del Ferro c. 1515, Tartaglia's contest of 1535 (30 problems), Cardano's *Ars Magna* (Nuremberg, 1545), Ferrari and the quartic, the Ferrari–Tartaglia challenge; Bombelli 1572 and $\sqrt{-121}$; Recorde, *The Whetstone of Witte* 1557 and the quotation; Viète 1591; Descartes, *La Géométrie*, Leiden 1637, $xx$ for $x^2$; the two legends about $x$ (marked as not proven); Gauss 1799; Abel 1824; Galois, died 1832 aged 20 after a duel; Noether in Göttingen from 1915, lectures under Hilbert's name, Noether's theorem 1918, Einstein's praise; Boole, Queen's College Cork, *The Laws of Thought* 1854; Shannon's MIT master's thesis 1937; Shamir 1979 (the S of RSA); Reed–Solomon codes 1960 (CDs, QR codes, deep-space probes); Kepler's third law and Jupiter's 11.86-year orbit (5.2 AU).
  - No version labels. The gate has no exercises, so there is no learning report.
- `index.html`: gate added to Chapter 5 in `HORIZON`, closing line now "Chapter 6 is on the horizon.", Chapter 5 marker lit on the sunrise scene (label above the Chapter 4 label with the same dark outline, `dy=-36`) and one small unlit marker ahead.
- `README.md`: Gate V in the course list.

## Checks
- Python check of the numbers in the text and toys: 26 checks, all true (the heap $\tfrac{133}{8}=16\tfrac58$; $x^2+x=\tfrac34$; $x^2+10x=39$ and the side-8 square; the epitaph equation gives 84; the three balance-toy equations; $x^3+6x=20$ has the single real root 2; $x^3=15x+4$, $(q/2)^2-(p/3)^3=-121$, $(2+i)^3=2+11i$; $x^2+5x=6$; 1545 → 1824 is 279 years; 1854 → 1937 is 83 years; the 0/1 truth tables of AND, OR, XOR, NOT; Kepler $11.86^{2/3}=5.20$; 101 is prime and two shares recover the secret mod 101; Galois's age).
- Playwright at 390 px and 1280 px: set every slider and number box to its minimum, maximum and middle, every option of every menu, clicked every visible button (29 of 33), scrolled the whole page. scrollWidth = 390 / 1280, Home button present, no page errors and no console errors apart from the analytics beacon on a local file.
- `python3 inject_analytics.py` second run → `done: 0`.
- `node tools/check.js --shots horizon/gate-5.html horizon/5-5-formulae.html index.html` → `All 3 pages passed.`

## Independent review (12/20, fresh Claude Opus session, same family)
- Verdict: PASS WITH CHANGES. The reviewer confirmed the renumbering ("Chapter 6" only in "the next gate opens at the end of Chapter 6"), the cited Theorem 28, Theorem 33 and Tab 5 lab on 5.5, the two precision fixes, the shell, the home page and README, and fact-checked the boards.
- MUST, applied: board n stamp "1799 – 1832 · Göttingen, Oslo, Paris" → "Helmstedt, Oslo, Paris" (Gauss's 1799 thesis was at Helmstedt; he moved to Göttingen in 1807).
- Optional, applied:
  1. Board g stamp "1915 – 1935 · Göttingen" → "1915 – 1933" (Noether was forced out of Göttingen in 1933 and died in the USA in 1935).
  2. "n solutions (counting complex ones)" → "(counting complex ones, and counting repeated ones)", on board n and in the degree-6 toy text ($x^2=0$ has one root).
  3. Board h: "A machine like that is linear, as in Theorem 33" → "proportional: a linear formula with no constant term (Theorem 33 of Section 5.5)". Doubling the input doubles the output only without a constant term; $S=2n+1$ does not double. This changes Mr Shen's wording for accuracy.
  4. Board x: "Notation took a thousand years" → "well over a thousand years" (Diophantus to Descartes is about 1,400 years).
  5. Home page: the "Chapter 5" label on the sunrise is moved 16 px left (new optional `dx` argument of `mk`), so it no longer touches the card edge at 390 px.
- After the fixes: `check.js --shots` on the gate, 5.5 and the home page → `All 3 pages passed.`; the Playwright toy run at 390/1280 px again has no errors and no overflow.
