# H1 plan: original Chapters 4–10 go on the site by 2027-01-13

Standard: `docs/HORIZON_STANDARD.md`. Deadline: 30 days from the 2026-12-14 decision, so **2027-01-13**.

## Numbering
Original Chapters 1 and 2 are site Chapter 1, so **site chapter = original chapter − 1** from original Chapter 3 on.
Section numbers do **not** always just shift by one: use the table below (for example original 6.3 → site 5.5,
original 7.3 → site 6.2). Fix cross-references in the text with this table, and never change a number that is maths.

| Original | Site | Status |
|---|---|---|
| Ch1 + Ch2 | Ch1 (1.0–1.3 + Gate) | on the site |
| Ch3 Fractions | Ch2 (2.1–2.4 + Gate) | on the site |
| Ch4–Ch10 | Ch3–Ch9 | this plan |

## Pages to put on the site (32)
One page = one work unit (review against the standard, fix, check, PR). File names follow the site number.

| Site | Original | Topic | Page file |
|---|---|---|---|
| 3.1 | 4.1 | Percentages | `horizon/3-1-percentages.html` |
| 3.2 | 4.2 | Further percentages | `horizon/3-2-further-percentages.html` |
| 3.3 | 4.3 | Ratio and scale | `horizon/3-3-ratio.html` |
| 3.4 | 4.4 | Proportional reasoning | `horizon/3-4-proportion.html` |
| 3.5 | 4.5 | Money, finance and time | `horizon/3-5-money-time.html` |
| Gate 3 | Gate Ch4 | The Market of Worlds | `horizon/gate-3.html` |
| 4.1 | 5.1 | Irrationals and the reals | `horizon/4-1-irrationals.html` |
| 4.2 | 5.2 | Standard form | `horizon/4-2-standard-form.html` |
| 4.3 | 5.3 | Accuracy and bounds | `horizon/4-3-bounds.html` |
| Gate 4 | Gate Ch5 | The Scale of Everything | `horizon/gate-4.html` |
| 5.1 | 6.1a | Expressions | `horizon/5-1-expressions.html` |
| 5.2 | 6.1b | Factorising | `horizon/5-2-factorising.html` |
| 5.3 | 6.2a | Indices | `horizon/5-3-indices.html` |
| 5.4 | 6.2b | Fractional indices and exponential equations | `horizon/5-4-fractional-indices.html` |
| 5.5 | 6.3 | Formulae | `horizon/5-5-formulae.html` |
| Gate 5 | Gate Ch6 | The Unknown Letter | `horizon/gate-5.html` |
| 6.1 | 7.2 | Simultaneous equations | `horizon/6-1-simultaneous.html` (gap 1) |
| 6.2 | 7.3 | Quadratic equations | `horizon/6-2-quadratics.html` (gap 1) |
| 6.3 | 7.4a | Linear inequalities | `horizon/6-3-linear-inequalities.html` (gap 1) |
| 6.4 | 7.4b | Quadratic inequalities | `horizon/6-4-quadratic-inequalities.html` (gap 1) |
| Gate 6 | Gate Ch7 | The Border Country | `horizon/gate-6.html` |
| 7.1 | 8.1 | Patterns and arithmetic sequences | `horizon/7-1-arithmetic.html` |
| 7.2 | 8.2 | Geometric sequences and series | `horizon/7-2-geometric.html` |
| 7.3 | 8.3 | Quadratic sequences and recurrence | `horizon/7-3-quadratic-sequences.html` |
| 7.4 | 8.4 | Summation and infinite series | `horizon/7-4-series.html` |
| Gate 7 | Gate Ch8 | The Infinite Staircase | `horizon/gate-7.html` |
| 8.1 | 9.1 | Mappings and function notation | `horizon/8-1-functions.html` |
| 8.2 | 9.2 | Composite and inverse functions | `horizon/8-2-composite-inverse.html` |
| 8.3 | 9.3 | Variation | `horizon/8-3-variation.html` |
| Gate 8 | Gate Ch9 | Machines of Thought | `horizon/gate-8.html` |
| 9.1 | 10.1 | The plane and straight lines | `horizon/9-1-straight-lines.html` |
| 9.2 | 10.2 | Relations between lines | `horizon/9-2-parallel-perpendicular.html` |

## Gaps (Mr Shen to decide, does not block other pages)
1. **Original Chapter 7 has no Section 7.1** (linear equations?): the reference pages start at 7.2, and 7.4a/7.4b
   are two pages. Default if no answer (used in the table): site 6.1 Simultaneous equations, 6.2 Quadratic equations, 6.3 Linear
   inequalities, 6.4 Quadratic inequalities. Linear equations are left to the syllabus.
2. **Original Chapter 10 has no Horizon Gate.** Default if no answer: Chapter 9 goes on the site without a Gate. A Gate is written
   later, after the syllabus arrives.

## Order and pace
Chapter by chapter: 3 → 4 → 5 → 6 → 7 → 8 → 9. A chapter's pages are listed in `index.html` when each one passes, and
its Gate goes on the site last. 32 pages in 30 days needs **more than one page a day on average**. At exactly one page a day the plan takes 32 days
and misses the deadline, so some days must finish two pages.

## Progress
| Page | Branch / PR | Status |
|---|---|---|
| (none yet) | | |
