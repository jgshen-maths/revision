/* Section 5.5 Formulae: "Let's do it together" steppers for Tabs 1-5 */
window.HZ_STEPPERS = {
  t1: {
    title: 'Find $P=3a^2-2ab$ when $a=-2$ and $b=5$.',
    steps: [
      { q: 'Replace every letter by its number. Which line is right?',
        opts: [
          ['$P=3(-2)^2-2(-2)(5)$', true],
          ['$P=3(2)^2-2(2)(5)$', false, 'The sign belongs to the number: $a$ is $-2$, not $2$ (Theorem 27).'],
          ['$P=3-2^2-2-2\\times5$', false, 'A negative number goes in brackets, sign and all (Theorem 27).']
        ],
        ok: 'Each letter becomes its whole value, in brackets.' },
      { q: 'What is $(-2)^2$?',
        opts: [
          ['$4$', true],
          ['$-4$', false, '$(-2)^2=(-2)\\times(-2)$, and a negative times a negative is positive.']
        ],
        ok: '$(-2)\\times(-2)=4$.' },
      { q: 'So what is the first term, $3(-2)^2$?',
        opts: [
          ['$12$', true],
          ['$36$', false, 'Powers come before multiplying: square $-2$ first, then multiply by $3$. $36$ is $(3\\times(-2))^2$.']
        ],
        ok: '$3\\times4=12$.' },
      { q: 'What is the second term, $-2(-2)(5)$?',
        opts: [
          ['$+20$', true],
          ['$-20$', false, 'Two negatives: $(-2)\\times(-2)=+4$, and $4\\times5=20$.']
        ],
        ok: '$(-2)\\times(-2)\\times5=+20$.' },
      { q: 'So what is $P$?',
        opts: [
          ['$32$', true],
          ['$-8$', false, 'The second term is $+20$, so add it: $12+20$.'],
          ['$8$', false, 'The first term is $+12$, not $-12$: a square is never negative.']
        ],
        ok: '$P=12+20=32$.' }
    ],
    end: 'Done! <b>Method (Technique 66):</b> write the formula, replace every letter by its number in brackets (sign and all), then work in order: powers, then multiplying and dividing, then adding and subtracting.'
  },
  t2: {
    title: 'Make $p$ the subject of $M=\\dfrac{2p+7}{3}$.',
    steps: [
      { q: 'What does the formula do to $p$, in order?',
        opts: [
          ['$\\times2$, then $+7$, then $\\div3$', true],
          ['$+7$, then $\\times2$, then $\\div3$', false, '$2p+7$ means double $p$ first, then add $7$: multiplying comes before adding.'],
          ['$\\div3$, then $+7$, then $\\times2$', false, 'Follow $p$ through the machine: first $2p$, then $+7$. The fraction bar divides last.']
        ],
        ok: 'Forward: $\\times2$, $+7$, $\\div3$.' },
      { q: 'So which steps undo it, and in which order?',
        opts: [
          ['$\\times3$, then $-7$, then $\\div2$', true],
          ['$\\div2$, then $-7$, then $\\times3$', false, 'Undo in the reverse order: the last step ($\\div3$) is undone first (Theorem 28).'],
          ['$-7$, then $\\div2$, then $\\times3$', false, 'The last forward step was $\\div3$, so start with $\\times3$.']
        ],
        ok: 'Backward: $\\times3$, $-7$, $\\div2$.' },
      { q: 'Multiply both sides by $3$. What do you get?',
        opts: [
          ['$3M=2p+7$', true],
          ['$3M=6p+21$', false, 'The $3$ cancels the fraction bar. It does not multiply the top again.'],
          ['$3M=2p+\\dfrac73$', false, 'The fraction bar is under the whole of $2p+7$, so all of it comes out.']
        ],
        ok: '$3\\times\\dfrac{2p+7}{3}=2p+7$, so $3M=2p+7$.' },
      { q: 'Now undo the $+7$. What do you get?',
        opts: [
          ['$3M-7=2p$', true],
          ['$3M+7=2p$', false, 'The opposite of &ldquo;add $7$&rdquo; is &ldquo;subtract $7$&rdquo;.']
        ],
        ok: 'Subtract $7$ from both sides: $3M-7=2p$.' },
      { q: 'Now undo the $\\times2$. What is $p$?',
        opts: [
          ['$p=\\dfrac{3M-7}{2}$', true],
          ['$p=3M-\\dfrac72$', false, 'Divide the whole side by $2$, not just the $7$ (Technique 70).'],
          ['$p=\\dfrac{3M}{2}-7$', false, 'The $7$ must be divided by $2$ as well: divide the whole side (Technique 70).']
        ],
        ok: '$p=\\dfrac{3M-7}{2}$.' },
      { q: 'Check (Technique 71): $p=4$ gives $M=\\dfrac{8+7}{3}=5$. What does your formula give for $M=5$?',
        opts: [
          ['$p=4$', true],
          ['$p=11.5$', false, 'That is $15-\\dfrac72$. Work out $15-7=8$ first, then divide by $2$.']
        ],
        ok: '$\\dfrac{15-7}{2}=4$. It matches, so the formula is right.' }
    ],
    end: 'Done! <b>Method (Technique 69):</b> list what the formula does to the new subject, undo the steps in the reverse order on both sides (always the whole side), then check with numbers.'
  },
  t3: {
    title: 'Make $x$ the subject of $y=5x^2-3$, where $x$ is positive.',
    steps: [
      { q: 'What do you do first?',
        opts: [
          ['Add $3$ to both sides', true],
          ['Take the square root of both sides', false, 'Isolate the square first: the $\\times5$ and the $-3$ are still attached (Technique 74).'],
          ['Take the square root of each term', false, 'Never take a root term by term. Isolate the square first (Technique 74).']
        ],
        ok: '$y+3=5x^2$.' },
      { q: 'Now get $x^2$ alone. What is $x^2$?',
        opts: [
          ['$x^2=\\dfrac{y+3}{5}$', true],
          ['$x^2=\\dfrac y5+3$', false, 'Divide the whole side by $5$, the $3$ as well.'],
          ['$x^2=y+3-5$', false, 'The $5$ multiplies $x^2$, so divide by $5$, do not subtract it.']
        ],
        ok: 'Divide both sides by $5$: $x^2=\\dfrac{y+3}{5}$.' },
      { q: 'Undo the square. What is $x$?',
        opts: [
          ['$x=\\sqrt{\\dfrac{y+3}{5}}$', true],
          ['$x=\\dfrac{\\sqrt y+\\sqrt3}{\\sqrt5}$', false, 'Take the root of the whole top: $\\sqrt{y+3}$ is not $\\sqrt y+\\sqrt3$ (Technique 74).'],
          ['$x=\\left(\\dfrac{y+3}{5}\\right)^2$', false, 'A square is undone by a square root, not by squaring again (Theorem 30).']
        ],
        ok: '$x=\\sqrt{\\dfrac{y+3}{5}}$.' },
      { q: 'Do we need to write $\\pm$?',
        opts: [
          ['No: $x$ is positive', true],
          ['Yes: always write $\\pm$', false, '$\\pm$ is needed only when $x$ could be negative. Here we are told $x$ is positive.']
        ],
        ok: '$x$ is positive, so we take the positive root only.' },
      { q: 'Check: $x=3$ gives $y=5\\times9-3=42$. What does your formula give for $y=42$?',
        opts: [
          ['$x=3$', true],
          ['$x=9$', false, '$\\dfrac{42+3}{5}=9$ is $x^2$. Take its square root.']
        ],
        ok: '$\\sqrt{\\dfrac{45}{5}}=\\sqrt9=3$. It matches.' }
    ],
    end: 'Done! <b>Method (Technique 74):</b> get the square alone on one side with the usual steps, then take the square root of the whole side, never term by term; write $\\pm$ only if the letter could be negative.'
  },
  t4: {
    title: 'Make $x$ the subject of $px-4=3x+q$.',
    steps: [
      { q: 'Collect the $x$ terms on the left and the rest on the right (Technique 76). Which line is right?',
        opts: [
          ['$px-3x=q+4$', true],
          ['$px+3x=q-4$', false, 'Subtract $3x$ from both sides, so it becomes $-3x$; add $4$ to both sides, so $-4$ becomes $+4$.'],
          ['$px-3x=q-4$', false, 'To move the $-4$, add $4$ to both sides: it becomes $+4$ on the right.']
        ],
        ok: '$px-3x=q+4$.' },
      { q: 'Take $x$ out as a common factor. Which is right?',
        opts: [
          ['$x(p-3)=q+4$', true],
          ['$x(p+3)=q+4$', false, 'Expand to check: $x(p+3)=px+3x$, but the left side is $px-3x$.'],
          ['$xp-3=q+4$', false, 'The $x$ multiplies both terms, so the whole $p-3$ goes in a bracket.']
        ],
        ok: '$x(p-3)=q+4$.' },
      { q: 'Now divide. What is $x$?',
        opts: [
          ['$x=\\dfrac{q+4}{p-3}$', true],
          ['$x=\\dfrac{q+4}{p}-3$', false, 'Divide by the whole bracket $p-3$, not just by $p$.'],
          ['$x=(q+4)(p-3)$', false, 'To undo &ldquo;times $(p-3)$&rdquo;, divide by it.']
        ],
        ok: '$x=\\dfrac{q+4}{p-3}$.' },
      { q: 'For which value of $p$ can we not divide?',
        opts: [
          ['$p=3$', true],
          ['$p=0$', false, 'If $p=0$ the bottom is $0-3=-3$, which is fine. We cannot divide by zero.'],
          ['$p=-3$', false, 'Then the bottom is $-3-3=-6$, which is fine. Only a zero bottom is a problem.']
        ],
        ok: 'If $p=3$ the bracket is $0$, and we cannot divide by $0$.' },
      { q: 'Check with $p=5$, $q=6$: the formula gives $x=\\dfrac{10}{2}=5$. Is $px-4=3x+q$ true for these numbers?',
        opts: [
          ['Yes: both sides are $21$', true],
          ['No: $21$ and $15$', false, 'Do not forget the $+q$: $3(5)+6=21$.']
        ],
        ok: '$5(5)-4=21$ and $3(5)+6=21$. It works.' }
    ],
    end: 'Done! <b>Method (Technique 77):</b> collect every term with the subject on one side, factorise the subject out, then divide by the bracket, which must not be zero; check with numbers.'
  },
  t5: {
    title: 'Make $k$ the subject of $P=\\dfrac{2k^3}{9}$.',
    steps: [
      { q: 'First get $k^3$ alone. What do you do first?',
        opts: [
          ['Multiply both sides by $9$', true],
          ['Raise both sides to the power $\\tfrac13$', false, 'Get the power alone first: the $\\times2$ and the $\\div9$ are still attached (Technique 79).'],
          ['Divide both sides by $9$', false, 'The $9$ is dividing, so undo it by multiplying by $9$.']
        ],
        ok: '$9P=2k^3$.' },
      { q: 'What is $k^3$?',
        opts: [
          ['$k^3=\\dfrac{9P}{2}$', true],
          ['$k^3=9P-2$', false, 'The $2$ multiplies $k^3$, so divide by $2$, do not subtract it.'],
          ['$k^3=\\dfrac{2}{9P}$', false, 'That is upside down. Divide both sides of $9P=2k^3$ by $2$.']
        ],
        ok: 'Divide both sides by $2$: $k^3=\\dfrac{9P}{2}$.' },
      { q: 'To undo the cube, raise both sides to which power?',
        opts: [
          ['$\\tfrac13$', true],
          ['$-3$', false, 'The reciprocal of $3$ is $\\tfrac13$, not $-3$ (Theorem 32).'],
          ['$3$', false, 'That gives $k^9$. Use the reciprocal of the index, $\\tfrac13$ (Theorem 32).']
        ],
        ok: '$\\left(k^3\\right)^{1/3}=k^{3\\times\\frac13}=k$.' },
      { q: 'So what is $k$?',
        opts: [
          ['$k=\\left(\\dfrac{9P}{2}\\right)^{1/3}$', true],
          ['$k=\\dfrac{(9P)^{1/3}}{2}$', false, 'Raise the whole side to $\\tfrac13$, the $2$ on the bottom as well.']
        ],
        ok: '$k=\\left(\\dfrac{9P}{2}\\right)^{1/3}$.' },
      { q: 'Check: $k=3$ gives $P=\\dfrac{2\\times27}{9}=6$. What does your formula give for $P=6$?',
        opts: [
          ['$k=3$', true],
          ['$k=27$', false, '$\\dfrac{9\\times6}{2}=27$ is $k^3$. Its cube root is $3$.']
        ],
        ok: '$27^{1/3}=3$. It matches.' }
    ],
    end: 'Done! <b>Method (Technique 79):</b> undo everything added, subtracted, multiplied or divided until the power of the subject stands alone, raise both sides to the reciprocal of the index, then check with numbers.'
  }
};
