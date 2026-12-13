# Horizon launch standard (decided 2026-12-14)

Mr Shen cannot provide separate "Launch standard V1" or "Syllabus V2" documents for now. On 2026-12-14 he set the
launch standard below on the board for every page that already has a reference page (original Chapters 1–10). The
syllabus for original Chapter 11 onwards will come in about 30 days.

## 1. The decision (summary of the board note, 2026-12-14)
1. Every interactive lesson that already has a reference page from Mr Shen gets **one more review** before it
   goes on the site:
   - **remove proofs the lesson does not need**;
   - **scaffolding and a teaching unit for younger students come before any practice**.
2. **The only launch standard:** a junior secondary (lower secondary) student can **understand it**, can
   **do the questions**, and there are **no wrong questions**.
3. The syllabus is needed only for new chapters, i.e. from original Chapter 11 onwards. Mr Shen will provide it in about
   30 days (around 2027-01-13). Until then no new chapters are written.
4. **Within those 30 days, every reference page Mr Shen has already provided for original Chapters 1–10 must be on the site.**

## 2. What this means for each lesson page (review checklist)
Each item has to be true before a page goes on the site. Items marked *(rule)* come straight from the decision; the
others are how we check them.

### A. Students can understand it *(rule)*
- [ ] **No unneeded proofs.** Keep a proof only if a student needs it to *use* the idea. Shorten the rest to a
      one-line reason or a picture, or remove them. Long derivations and formal proofs are removed, not moved to a
      hidden box.
- [ ] **Teaching comes first.** Every step teaches the idea (a picture or example, then the rule in plain words) **before**
      any question in that step.
- [ ] **Scaffolding before practice:** each new technique has at least one fully worked example, and each teaching
      tab has one "Let's do it together" guided problem (stepper: 4–7 small steps, feedback on each wrong choice;
      rules in `content/steppers/README.md`) before the student's own questions.
- [ ] **No big jumps.** Where a step uses an idea the student has not seen in this or an earlier Horizon page, add the
      missing step or split the step in two.
- [ ] **Plain English** a 12–14-year-old can read: short sentences; each new word is explained the first time it appears.

### B. Students can do the questions *(rule)*
- [ ] Questions in each step go from easy to harder; the first question copies the worked example closely.
- [ ] Each question has 3 tries with hints, and a worked solution after that.
- [ ] Competition / "Smart Thinking" questions stay, but are marked as a challenge and are not required for the core score.
- [ ] The learning report scores 3/2/1/0 per question and reports by part (core and challenge).

### C. No wrong questions *(rule)*
- [ ] **Every question, answer, hint and worked solution is checked with Python** (script kept outside the repo, output
      pasted in the report).
- [ ] The answer checker accepts every correct form the question allows (for example, equal fractions, `0.5` and `1/2`
      when the question does not ask for one form).
- [ ] A second model (not the author) reviews the page and lists any errors; every point is fixed or answered in the report.

### D. Site checks (unchanged)
- [ ] `python3 tools/tblfix.py <page>` (lesson pages only) → `python3 inject_analytics.py` →
      `node tools/check.js --shots <pages> index.html` all pass: no overflow at 390 px, 0 KaTeX/JS errors, no version
      label in the page.
- [ ] Source check: no raw `<` (or `>` before a letter) in inline maths; use `\lt` / `\gt` (`check.js` does not catch
      this, see PITFALLS C4).
- [ ] Home button, 申 seal footer, favicon and learning report are kept. The page is listed in `HORIZON` in `index.html`.
- [ ] Nothing from source uploads, teacher handouts, homework sheets or question banks is committed (public repo).

### E. Horizon Gates
A Gate is a reading page with stories and examples, no exercises. Check A (plain English, no unneeded proofs), facts
and maths are correct (legends are marked as legends), and D. Steppers, `tblfix.py` and the learning report do not apply.

## 3. Not in scope until the syllabus arrives
- New chapters (original Chapter 11 onwards).
- Printable homework sheets and teacher handouts (Horizon is web lessons and Horizon Gates only).
