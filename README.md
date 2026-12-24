# Interactive Maths

GitHub Pages site. `index.html` is the course directory.

## Courses
### NCEA
- `y10-statistics-probability/revision.html`: Year 10 Statistics and Probability (interactive revision)
- `ncea-l3-probability/91585-lesson-1.html`, `91585-lesson-2.html`: Level 3 Probability Concepts (91585), Lessons 1–2
- `ncea-l3-probability/91586-lesson-1.html`, `91586-lesson-2.html`: Level 3 Probability Distributions (91586), Lessons 1–2

### Cambridge
- `cam-y8-algebra/algebra-part-a.html`, `algebra-part-b.html`: Year 8 Algebra, Parts A–B
- `cam-y8-number/number-part-a.html` … `number-part-d.html`: Year 8 Number, Parts A–D

### Horizon (Mr Shen's own curriculum)
Chapter 1 · Sets and Integers, in `horizon/`:
- `1-0-sets.html`: 1.0 The language of sets
- `1-1-integers.html`: 1.1 Introducing integers
- `1-2-primes.html`: 1.2 Multiplication and primes
- `1-3-modular.html`: 1.3 Modular arithmetic
- `gate.html`: Horizon Gate (a reading journey that closes the chapter)

Chapter 2 · Rational Numbers, in `horizon/`:
- `2-1-powers.html`: 2.1 Powers and roots
- `2-2-fractions.html`: 2.2 Fractions
- `2-3-rationals.html`: 2.3 Arithmetic of the rationals
- `2-4-decimals.html`: 2.4 Decimals
- `gate-2.html`: Horizon Gate II: The Space Between

Chapter 3 · Percentages and Proportion, in `horizon/`:
- `3-1-percentages.html`: 3.1 Percentages
- `3-2-further-percentages.html`: 3.2 Further percentages
- `3-3-ratio-scale.html`: 3.3 Ratio and scale
- `3-4-proportion.html`: 3.4 Proportional reasoning
- `3-5-money-time.html`: 3.5 Money, finance and time
- `gate-3.html`: Horizon Gate III: The Market of Worlds

Chapter 4 · Real numbers, in `horizon/`:
- `4-1-irrationals.html`: 4.1 Irrational numbers and surds
- `4-2-standard-form.html`: 4.2 Standard form
- `4-3-accuracy-bounds.html`: 4.3 Accuracy and bounds
- `gate-4.html`: Horizon Gate IV: The Scale of Everything

Chapter 5 · Basic algebra, in `horizon/`:
- `5-1-expressions.html`: 5.1 Expressions
- `5-2-factorising.html`: 5.2 Factorising
- `5-3-indices.html`: 5.3 Indices
- `5-4-fractional-indices.html`: 5.4 Fractional indices and exponential equations
- `5-5-formulae.html`: 5.5 Formulae
- `gate-5.html`: Horizon Gate V: The Unknown Letter

Chapter 6 · Equations, in `horizon/`:
- `6-1-simultaneous.html`: 6.1 Simultaneous equations
- `6-2-quadratics.html`: 6.2 Quadratic equations
- `6-3-linear-inequalities.html`: 6.3 Linear inequalities
- `6-4-quadratic-inequalities.html`: 6.4 Quadratic inequalities
- `gate-6.html`: Horizon Gate VI: The Border Country

Chapter 7 · Sequences, in `horizon/`:
- `7-1-arithmetic.html`: 7.1 Patterns and arithmetic sequences
- `7-2-geometric.html`: 7.2 Geometric sequences and series
- `7-3-quadratic-sequences.html`: 7.3 Quadratic sequences and recurrence
- `7-4-series.html`: 7.4 Summation and infinite series
- `gate-7.html`: Horizon Gate VII: The Infinite Staircase

Chapter 8 · Functions, in `horizon/`:
- `8-1-functions.html`: 8.1 Mappings and function notation
- `8-2-composite-inverse.html`: 8.2 Composite and inverse functions
- `8-3-variation.html`: 8.3 Variation
- `gate-8.html`: Horizon Gate VIII: Machines of Thought
- `9-1-straight-lines.html`: 9.1 The plane and straight lines
- `9-2-parallel-perpendicular.html`: 9.2 Relations between lines

Horizon sections are listed in `HORIZON` in `index.html`, not in `RESOURCES`.

## Workflow
Claude plans and writes task cards in `tasks/`; the executor follows `AGENTS.md`. Check the site with `node tools/check.js`. Known traps: `docs/PITFALLS.md` (read before any card).

## Add a new resource
1. Put the files in a new folder, e.g. `cam-y9-geometry/`.
2. In `index.html`, find `RESOURCES` and add a line with the key `board/year/strand`, e.g.
   `'cam/9/geometry': [ {title:'Angles revision', href:'cam-y9-geometry/revision.html', type:'interactive'} ],`
   Boards: `ncea`, `cam`. Strands: number, algebra, geometry, measurement, statprob (NCEA), statistics, probability (Cambridge), trig, calculus, pure, mechanics.
   The topic, its year and its star light up automatically.
   To show a planned resource without a link, give it `soon:true` and no `href`.

## Publish
Settings → Pages → Deploy from a branch → `main` / `(root)`.
