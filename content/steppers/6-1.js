/* Section 6.1 Simultaneous equations: "Let's do it together" steppers for Tabs 1-5 */
window.HZ_STEPPERS = {
  t1: {
    title: 'Solve $y=4x-3$ and $3x+y=11$.',
    steps: [
      { q: 'Which equation already has a letter on its own?',
        opts: [
          ['$y=4x-3$', true],
          ['$3x+y=11$', false, 'Here $y$ is not alone: $3x$ is on the same side. Use the equation where a letter is already the subject.']
        ],
        ok: '$y$ is already the subject of $y=4x-3$.' },
      { q: 'Substitute it into the other equation. Which line is right?',
        opts: [
          ['$3x+(4x-3)=11$', true],
          ['$3x+4x+3=11$', false, 'The $-3$ keeps its sign: put the whole expression in brackets (Technique 97).'],
          ['$3(4x-3)+y=11$', false, 'Replace $y$, not $x$: $y$ is the letter you know as an expression.']
        ],
        ok: 'Now there is one equation in one letter: $7x-3=11$.' },
      { q: 'Solve $7x-3=11$. What is $x$?',
        opts: [
          ['$x=2$', true],
          ['$x=\\dfrac{8}{7}$', false, 'Undo $-3$ by adding $3$ to both sides: $7x=11+3=14$.'],
          ['$x=14$', false, '$7x=14$ means $7$ times $x$ is $14$: divide by $7$.']
        ],
        ok: '$7x=14$, so $x=2$.' },
      { q: 'Now find $y$ from $y=4x-3$.',
        opts: [
          ['$y=5$', true],
          ['$y=11$', false, 'That is $4\\times2+3$. The formula says minus $3$.'],
          ['$y=-1$', false, 'You used $2-3$: the $4$ multiplies $x$, so $4\\times2-3=5$.']
        ],
        ok: '$y=4(2)-3=5$.' },
      { q: 'Is $(2,5)$ the solution?',
        opts: [
          ['Yes: $3(2)+5=11$ and $4(2)-3=5$', true],
          ['No need to check', false, 'A solution must make both equations true (Theorem 39). Checking takes ten seconds (Technique 96).']
        ],
        ok: 'The pair $(2,5)$ makes both equations true.' }
    ],
    end: 'Done! <b>Method (Technique 97):</b> make one letter the subject (a letter with coefficient $1$ is easiest), substitute that expression in brackets into the other equation, solve for the letter left, put it back to find the other letter, and check the pair in both equations.'
  },
  t2: {
    title: 'Solve $3x+2y=19$ and $2x-3y=4$.',
    steps: [
      { q: 'No coefficients match yet. Which multipliers make the $y$-terms the same size?',
        opts: [
          ['First $\\times3$, second $\\times2$', true],
          ['First $\\times2$, second $\\times3$', false, 'That gives $4y$ and $-9y$: not the same size (it would match the $x$-terms instead). To remove $y$, aim for the lowest common multiple of $2$ and $3$, which is $6$.'],
          ['Add the equations as they are', false, 'That gives $5x-y=23$: both letters are still there.']
        ],
        ok: 'Both $y$-terms become $6y$ in size.' },
      { q: 'Multiply the first equation by $3$. What do you get?',
        opts: [
          ['$9x+6y=57$', true],
          ['$9x+6y=19$', false, 'Multiply every term, including the right-hand side (Technique 99).']
        ],
        ok: '$9x+6y=57$, and the second becomes $4x-6y=8$.' },
      { q: 'Now you have $9x+6y=57$ and $4x-6y=8$. Add or subtract?',
        opts: [
          ['Add', true],
          ['Subtract', false, '$6y-(-6y)=12y$: the $y$ stays. The signs are different, so add.']
        ],
        ok: 'Adding removes $y$: $13x=65$.' },
      { q: 'Solve $13x=65$.',
        opts: [
          ['$x=5$', true],
          ['$x=\\dfrac{49}{13}$', false, 'You subtracted $57-8$ on the right. When you add the equations, add both sides: $57+8=65$.']
        ],
        ok: '$x=65\\div13=5$.' },
      { q: 'Put $x=5$ into $3x+2y=19$. What is $y$?',
        opts: [
          ['$y=2$', true],
          ['$y=4$', false, '$15+2y=19$ gives $2y=4$. Divide by $2$: $y=2$.'],
          ['$y=17$', false, 'Moving $15$ across changes its sign: $2y=19-15=4$, not $19+15$.']
        ],
        ok: '$15+2y=19$, so $2y=4$ and $y=2$.' },
      { q: 'Check $(5,2)$ in the other equation, $2x-3y=4$.',
        opts: [
          ['$10-6=4$, so it works', true],
          ['$10+6=16$, so it fails', false, 'The equation has $-3y$: $2(5)-3(2)=10-6$.']
        ],
        ok: 'The solution is $x=5$, $y=2$.' }
    ],
    end: 'Done! <b>Method (Technique 99):</b> multiply one or both equations (every term, both sides) so that one letter has the same size of coefficient; add if the signs are different, subtract if they are the same; solve, put the value back, and check in both equations.'
  },
  t3: {
    title: 'Two coffees and three muffins cost $19$ dollars. One coffee and two muffins cost $11$ dollars. How much is a coffee?',
    steps: [
      { q: 'How should you name the unknowns?',
        opts: [
          ['Let $c$ be the price of a coffee and $m$ the price of a muffin, in dollars', true],
          ['Let $c$ be coffee and $m$ be muffin', false, 'A letter stands for a number. Say what it measures and its unit: the price in dollars (Technique 100).']
        ],
        ok: 'Both unknowns have a name and a unit.' },
      { q: 'The first sentence becomes which equation?',
        opts: [
          ['$2c+3m=19$', true],
          ['$3c+2m=19$', false, 'Read it again: $2$ goes with the coffees and $3$ with the muffins.'],
          ['$2c=3m+19$', false, 'The $19$ dollars is the total of both: coffees plus muffins.']
        ],
        ok: '$2c+3m=19$.' },
      { q: 'The second sentence becomes which equation?',
        opts: [
          ['$c+2m=11$', true],
          ['$2c+m=11$', false, 'One coffee and two muffins: the $2$ goes with $m$.']
        ],
        ok: '$c+2m=11$. Two sentences, two equations.' },
      { q: 'From the second, $c=11-2m$. Substitute: $2(11-2m)+3m=19$. What is $m$?',
        opts: [
          ['$m=3$', true],
          ['$m=-3$', false, '$22-4m+3m=19$ gives $22-m=19$, so $m=3$. Watch the sign when you move $22$.'],
          ['$m=\\dfrac{3}{7}$', false, '$-4m+3m$ is $-m$, not $-7m$.']
        ],
        ok: '$22-m=19$, so $m=3$: a muffin is $3$ dollars.' },
      { q: 'Now find $c=11-2m$.',
        opts: [
          ['$c=5$', true],
          ['$c=8$', false, '$11-3$ forgets the $2$: $c=11-2\\times3=5$.']
        ],
        ok: '$c=5$.' },
      { q: 'What is the answer to the question?',
        opts: [
          ['A coffee costs $5$ dollars: check $2(5)+3(3)=19$', true],
          ['A coffee costs $3$ dollars', false, '$3$ is the muffin price. Read the question again: it asks for a coffee.']
        ],
        ok: 'Check in the story: $2(5)+3(3)=19$ and $5+2(3)=11$.' }
    ],
    end: 'Done! <b>Method (Technique 100):</b> name both unknowns with units, turn each sentence with a total into one equation, solve the pair, then read the question again and check your numbers in the story.'
  },
  t4: {
    title: 'How many solutions does the system $6x-4y=8$ and $9x-6y=15$ have?',
    steps: [
      { q: 'Eliminate $x$. Which first move works?',
        opts: [
          ['First $\\times3$, second $\\times2$', true],
          ['Add the equations as they are', false, 'That gives $15x-10y=23$: both letters are still there.'],
          ['First $\\times2$, second $\\times3$', false, 'That gives $12x$ and $27x$: not the same. Aim for $18x$ in both.']
        ],
        ok: 'Both equations now start with $18x$.' },
      { q: 'What are the two new equations?',
        opts: [
          ['$18x-12y=24$ and $18x-12y=30$', true],
          ['$18x-12y=8$ and $18x-12y=15$', false, 'Multiply the right-hand side too (Technique 99).']
        ],
        ok: 'The left sides are the same; the right sides are not.' },
      { q: 'Subtract the first from the second. What is left?',
        opts: [
          ['$0=6$', true],
          ['$0=0$', false, 'The right sides are different: $30-24=6$, not $0$.'],
          ['$y=6$', false, '$-12y-(-12y)=0$: the $y$ goes too, not only the $x$.']
        ],
        ok: 'Both letters went: $0x+0y=6$.' },
      { q: 'What does $0=6$ tell you?',
        opts: [
          ['No solution', true],
          ['Infinitely many solutions', false, 'That needs $0=0$, which is always true. $0=6$ is never true.'],
          ['$x=0$ and $y=0$', false, 'Try it: $6(0)-4(0)=0$, not $8$. A false statement means no pair works.']
        ],
        ok: 'A false statement: no pair makes both equations true.' },
      { q: 'Check with Theorem 41: what is $\\Delta=ae-bd$ here?',
        opts: [
          ['$0$', true],
          ['$-72$', false, '$b$ is $-4$, so $-bd=-(-4)(9)=+36$, and $6\\times(-6)+36=0$.']
        ],
        ok: '$\\Delta=6(-6)-(-4)(9)=-36+36=0$.' },
      { q: 'What do the two lines look like?',
        opts: [
          ['Parallel lines which never meet', true],
          ['The same line drawn twice', false, 'The same line would give $0=0$. Here the right sides do not match, so the lines are different.']
        ],
        ok: 'Same direction, different lines: they never cross.' }
    ],
    end: 'Done! <b>Method (Technique 102):</b> eliminate one letter until you reach $kx=m$. If $k\\ne0$ there is exactly one solution; a false statement such as $0=6$ means no solution (parallel lines); $0=0$ means infinitely many (the same line).'
  },
  t5: {
    title: 'Solve $y=x+4$ and $y=x^2-2$.',
    steps: [
      { q: 'The linear equation already gives $y$. Substitute it into the other. Which line is right?',
        opts: [
          ['$x+4=x^2-2$', true],
          ['$x^2-2=0$', false, '$y$ is not $0$: replace $y$ by the whole expression $x+4$.'],
          ['$x+4=x^2$', false, 'Keep the $-2$ of the curve: $y=x^2-2$.']
        ],
        ok: 'One equation in $x$ only.' },
      { q: 'Rearrange to $\\ldots=0$.',
        opts: [
          ['$x^2-x-6=0$', true],
          ['$x^2+x-6=0$', false, 'Subtract $x$ from both sides: that gives $-x$, not $+x$.'],
          ['$x^2-x+2=0$', false, 'Subtract $4$ too: $-2-4=-6$.']
        ],
        ok: '$x^2-x-6=0$.' },
      { q: 'Factorise $x^2-x-6$.',
        opts: [
          ['$(x-3)(x+2)$', true],
          ['$(x+3)(x-2)$', false, 'That expands to $x^2+x-6$: the middle term must be $-x$ (Section 5.2).'],
          ['$(x-6)(x+1)$', false, 'That expands to $x^2-5x-6$. You need two numbers which multiply to $-6$ and add to $-1$.']
        ],
        ok: '$-3\\times2=-6$ and $-3+2=-1$.' },
      { q: 'So what are the values of $x$?',
        opts: [
          ['$x=3$ or $x=-2$', true],
          ['$x=-3$ or $x=2$', false, '$x-3=0$ gives $x=+3$: the sign changes when you solve.']
        ],
        ok: '$x=3$ or $x=-2$.' },
      { q: 'Use the linear equation $y=x+4$ to find each $y$. What are the solutions?',
        opts: [
          ['$(3,7)$ and $(-2,2)$', true],
          ['$(3,7)$ only', false, 'Each $x$ gives its own point: a line can meet a quadratic curve twice (Theorem 42).'],
          ['$(3,9)$ and $(-2,4)$', false, 'That uses $y=x^2$. The curve is $y=x^2-2$; the linear equation is the safe one to use.']
        ],
        ok: 'Check: $3^2-2=7$ and $(-2)^2-2=2$.' }
    ],
    end: 'Done! <b>Method (Technique 106):</b> make one letter the subject of the linear equation, substitute it in brackets into the other, rearrange to $\\ldots=0$ and factorise, then use the linear equation to find the matching value for each solution and write the answers as pairs.'
  }
};
