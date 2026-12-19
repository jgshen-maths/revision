/* Section 6.2 Quadratic equations: "Let's do it together" steppers for Tabs 1-5 */
window.HZ_STEPPERS = {
  t1: {
    title: 'Solve $x^2=2x+24$.',
    steps: [
      { q: 'First move every term to one side. Which equation do you get?',
        opts: [
          ['$x^2-2x-24=0$', true],
          ['$x^2+2x+24=0$', false, 'Moving a term across changes its sign: subtract $2x$ and subtract $24$.'],
          ['$x^2-2x+24=0$', false, 'Subtract $24$ from both sides too: it becomes $-24$.']
        ],
        ok: 'One side is exactly $0$: $x^2-2x-24=0$.' },
      { q: 'Find two numbers which multiply to $-24$ and add to $-2$.',
        opts: [
          ['$-6$ and $4$', true],
          ['$6$ and $-4$', false, '$6\\times(-4)=-24$, but $6+(-4)=+2$. You need the sum $-2$.'],
          ['$-8$ and $3$', false, '$-8+3=-5$, not $-2$.']
        ],
        ok: '$(-6)\\times4=-24$ and $-6+4=-2$.' },
      { q: 'So which is the factorised equation?',
        opts: [
          ['$(x-6)(x+4)=0$', true],
          ['$(x+6)(x-4)=0$', false, 'That expands to $x^2+2x-24$: the middle term has the wrong sign.']
        ],
        ok: '$(x-6)(x+4)=0$.' },
      { q: 'Use the null factor law (Theorem 43). What are the solutions?',
        opts: [
          ['$x=6$ or $x=-4$', true],
          ['$x=-6$ or $x=4$', false, '$x-6=0$ gives $x=+6$: the sign changes when you solve each bracket.']
        ],
        ok: '$x=6$ or $x=-4$.' },
      { q: 'Check $x=-4$ in the original equation $x^2=2x+24$.',
        opts: [
          ['$16=16$, so it works', true],
          ['$-16=16$, so it fails', false, '$(-4)^2=(-4)\\times(-4)=+16$: a square is never negative.']
        ],
        ok: 'Both $x=6$ ($36=36$) and $x=-4$ ($16=16$) work.' }
    ],
    end: 'Done! <b>Method (Technique 108):</b> move every term to one side so the other side is $0$, factorise (Technique 109), set each bracket equal to $0$ (Theorem 43), and check both answers in the original equation.'
  },
  t2: {
    title: 'Solve $x^2+12x+20=0$ by completing the square.',
    steps: [
      { q: 'Move the number to the right side.',
        opts: [
          ['$x^2+12x=-20$', true],
          ['$x^2+12x=20$', false, 'Subtract $20$ from both sides: the right side is $-20$.']
        ],
        ok: '$x^2+12x=-20$.' },
      { q: 'What do you add to both sides?',
        opts: [
          ['$36$', true],
          ['$144$', false, 'Halve the coefficient of $x$ first, then square: $\\left(\\dfrac{12}{2}\\right)^2=36$.'],
          ['$6$', false, 'Half of $12$ is $6$, and you add its square: $6^2=36$.']
        ],
        ok: 'Add $\\left(\\dfrac{12}{2}\\right)^2=36$ to both sides.' },
      { q: 'What does the equation become?',
        opts: [
          ['$(x+6)^2=16$', true],
          ['$(x+6)^2=-56$', false, 'Add $36$ to the right side as well: $-20+36=16$.'],
          ['$(x+12)^2=16$', false, 'The bracket uses half the coefficient: $x^2+12x+36=(x+6)^2$.']
        ],
        ok: '$x^2+12x+36=(x+6)^2$ and $-20+36=16$.' },
      { q: 'Take the square root of both sides.',
        opts: [
          ['$x+6=\\pm4$', true],
          ['$x+6=4$', false, 'A positive number has two square roots: write $\\pm$, or you lose a solution.']
        ],
        ok: '$x+6=4$ or $x+6=-4$.' },
      { q: 'So what are the solutions?',
        opts: [
          ['$x=-2$ or $x=-10$', true],
          ['$x=10$ or $x=2$', false, 'Subtract $6$, do not add it: $x=-6\\pm4$.']
        ],
        ok: '$x=-6+4=-2$ or $x=-6-4=-10$.' }
    ],
    end: 'Done! <b>Method (Technique 110):</b> get $x^2+px$ alone on the left, add $\\left(\\dfrac p2\\right)^2$ to both sides, write the left side as $\\left(x+\\dfrac p2\\right)^2$, take the square root with $\\pm$, and solve. A negative right side means no real solution.'
  },
  t3: {
    title: 'Solve $x^2-6x+4=0$ with the quadratic formula.',
    steps: [
      { q: 'Write down $a$, $b$ and $c$ with their signs.',
        opts: [
          ['$a=1$, $b=-6$, $c=4$', true],
          ['$a=1$, $b=6$, $c=4$', false, 'The sign belongs to the number: the middle term is $-6x$, so $b=-6$.']
        ],
        ok: '$a=1$, $b=-6$, $c=4$.' },
      { q: 'Compute the discriminant $\\Delta=b^2-4ac$.',
        opts: [
          ['$20$', true],
          ['$-52$', false, 'Use brackets: $(-6)^2=+36$, not $-36$. So $\\Delta=36-16$.'],
          ['$52$', false, '$-4ac=-4(1)(4)=-16$: subtract it. $\\Delta=36-16$.']
        ],
        ok: '$\\Delta=36-16=20>0$: two real solutions.' },
      { q: 'Substitute into $x=\\dfrac{-b\\pm\\sqrt\\Delta}{2a}$.',
        opts: [
          ['$x=\\dfrac{6\\pm\\sqrt{20}}{2}$', true],
          ['$x=\\dfrac{-6\\pm\\sqrt{20}}{2}$', false, '$-b$ means minus $b$: $-(-6)=+6$.'],
          ['$x=6\\pm\\dfrac{\\sqrt{20}}{2}$', false, 'The whole numerator is divided by $2a$, not only the root.']
        ],
        ok: '$x=\\dfrac{6\\pm\\sqrt{20}}{2}$.' },
      { q: 'Simplify $\\sqrt{20}$.',
        opts: [
          ['$2\\sqrt5$', true],
          ['$4\\sqrt5$', false, '$20=4\\times5$ and $\\sqrt4=2$, not $4$.'],
          ['$10\\sqrt2$', false, '$\\sqrt{20}$ is less than $5$. Look for a square factor: $20=4\\times5$.']
        ],
        ok: '$\\sqrt{20}=\\sqrt4\\times\\sqrt5=2\\sqrt5$.' },
      { q: 'So what are the solutions?',
        opts: [
          ['$x=3\\pm\\sqrt5$', true],
          ['$x=3\\pm2\\sqrt5$', false, 'Divide every term of the numerator by $2$: $\\dfrac{6\\pm2\\sqrt5}{2}=3\\pm\\sqrt5$.']
        ],
        ok: '$x=3+\\sqrt5$ or $x=3-\\sqrt5$.' }
    ],
    end: 'Done! <b>Method (Technique 112):</b> write $a$, $b$, $c$ with their signs, compute $\\Delta=b^2-4ac$ first (brackets for negatives), substitute into $x=\\dfrac{-b\\pm\\sqrt\\Delta}{2a}$ with the whole numerator over $2a$, then simplify the surd and cancel.'
  },
  t4: {
    title: 'A photo is $4$ cm longer than it is wide. Its area is $96$ cm². How wide is it?',
    steps: [
      { q: 'How should you name the unknown?',
        opts: [
          ['Let $x$ be the width in cm; the length is $x+4$', true],
          ['Let $x$ be the length in cm; the width is $x+4$', false, 'The photo is longer than it is wide, so the length is the bigger one.']
        ],
        ok: 'Width $x$ cm, length $(x+4)$ cm.' },
      { q: 'Which sentence links them, and what equation does it give?',
        opts: [
          ['$x(x+4)=96$', true],
          ['$x+(x+4)=96$', false, 'Area means length times width: multiply, do not add.'],
          ['$2x+2(x+4)=96$', false, 'That is the perimeter. The story gives the area.']
        ],
        ok: 'Area: $x(x+4)=96$.' },
      { q: 'Expand and rearrange to $\\ldots=0$.',
        opts: [
          ['$x^2+4x-96=0$', true],
          ['$x^2+4-96=0$', false, '$x(x+4)=x^2+4x$: multiply both terms in the bracket by $x$.']
        ],
        ok: '$x^2+4x-96=0$.' },
      { q: 'Factorise and solve.',
        opts: [
          ['$(x+12)(x-8)=0$, so $x=-12$ or $x=8$', true],
          ['$(x-12)(x+8)=0$, so $x=12$ or $x=-8$', false, 'That expands to $x^2-4x-96$: the middle term must be $+4x$.']
        ],
        ok: '$12\\times(-8)=-96$ and $12-8=4$.' },
      { q: 'What is the answer to the question?',
        opts: [
          ['$8$ cm wide; reject $-12$, a width cannot be negative', true],
          ['$x=8$ or $x=-12$', false, 'Read the story again: a width is a length, so it must be positive (Technique 114).']
        ],
        ok: 'Check: $8\\times12=96$ cm².' }
    ],
    end: 'Done! <b>Method (Technique 114):</b> write "Let $x$ be…" with units, express the other quantities with $x$, turn the linking sentence into an equation, rearrange to $=0$ and solve, then reject answers which do not fit the story and answer with units.'
  },
  t5: {
    title: 'The roots of $x^2-5x+2=0$ are $\\alpha$ and $\\beta$. Find $\\alpha^2+\\beta^2$ without solving.',
    steps: [
      { q: 'What is the sum $S=\\alpha+\\beta=-\\dfrac ba$?',
        opts: [
          ['$S=5$', true],
          ['$S=-5$', false, '$b=-5$, so $-\\dfrac ba=-\\dfrac{-5}{1}=+5$.']
        ],
        ok: '$S=5$.' },
      { q: 'What is the product $P=\\alpha\\beta=\\dfrac ca$?',
        opts: [
          ['$P=2$', true],
          ['$P=-2$', false, 'There is no minus sign in $\\dfrac ca$: $P=\\dfrac21=2$.']
        ],
        ok: '$P=2$.' },
      { q: 'Write $\\alpha^2+\\beta^2$ using only $S$ and $P$.',
        opts: [
          ['$S^2-2P$', true],
          ['$S^2$', false, '$(\\alpha+\\beta)^2=\\alpha^2+2\\alpha\\beta+\\beta^2$: take away the $2\\alpha\\beta$.'],
          ['$S^2+2P$', false, 'You want to remove $2\\alpha\\beta$ from $(\\alpha+\\beta)^2$, so subtract it.']
        ],
        ok: '$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=S^2-2P$.' },
      { q: 'Substitute the numbers.',
        opts: [
          ['$21$', true],
          ['$29$', false, 'Subtract $2P$: $25-4$, not $25+4$.'],
          ['$23$', false, '$2P=2\\times2=4$, so $25-4=21$.']
        ],
        ok: '$5^2-2\\times2=25-4=21$.' },
      { q: 'With the same $S$ and $P$, what is $\\dfrac1\\alpha+\\dfrac1\\beta$?',
        opts: [
          ['$\\dfrac52$', true],
          ['$\\dfrac25$', false, '$\\dfrac1\\alpha+\\dfrac1\\beta=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac SP$: the sum goes on top.']
        ],
        ok: '$\\dfrac SP=\\dfrac52$, still without solving.' }
    ],
    end: 'Done! <b>Method (Technique 118):</b> write $S=-\\dfrac ba$ and $P=\\dfrac ca$, rewrite what you want using only $S$ and $P$ (for example $\\alpha^2+\\beta^2=S^2-2P$ and $\\dfrac1\\alpha+\\dfrac1\\beta=\\dfrac SP$), then substitute the numbers.'
  }
};
