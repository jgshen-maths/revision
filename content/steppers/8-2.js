window.HZ_STEPPERS = {
  t1: {
    title: '$f(x)=x^2+4$ and $g(x)=3x-2$. Write $f(g(x))$, then find $f(g(2))$.',
    steps: [
      { q: 'In $f(g(x))$, which function acts first on $x$?',
        opts: [
          ['$g$, the inside one', true],
          ['$f$, because it is written first', false, 'We work from the <b>inside out</b>: $g$ is in the bracket, so $g$ acts first and $f$ acts on its output.']
        ],
        ok: '$g$ acts first; $f$ then works on $g(x)$ (Technique 217).' },
      { q: 'Write the outer function $f$ with the whole of $g(x)$ in the bracket. What do you get?',
        opts: [
          ['$(3x-2)^2+4$', true],
          ['$3x^2+4-2$', false, 'Only part of $g(x)$ went in. Put the <b>whole</b> of $3x-2$ in brackets in place of $x$.'],
          ['$3(x^2+4)-2$', false, 'That is $g(f(x))$: $f$ acted first. Here $g$ is the inside function.']
        ],
        ok: '$f(g(x))=(3x-2)^2+4$ (Technique 218).' },
      { q: 'Expand and simplify $(3x-2)^2+4$.',
        opts: [
          ['$9x^2-12x+8$', true],
          ['$9x^2+8$', false, '$(3x-2)^2$ is not $9x^2+4$: it has a middle term $2\\times3x\\times(-2)=-12x$.'],
          ['$3x^2-12x+8$', false, 'Square the $3$ as well: $(3x)^2=9x^2$.']
        ],
        ok: '$(3x-2)^2=9x^2-12x+4$, so $f(g(x))=9x^2-12x+8$.' },
      { q: 'Put $x=2$ into $9x^2-12x+8$. What is $f(g(2))$?',
        opts: [
          ['$20$', true],
          ['$68$', false, '$-12\\times2=-24$, so it is $36-24+8$. Check the sign of the middle term.'],
          ['$8$', false, 'Each term is worked out with $x=2$: $9(4)-12(2)+8$.']
        ],
        ok: '$9(4)-24+8=20$.' },
      { q: 'Check from the inside out: $g(2)=4$. What is $f(4)$?',
        opts: [
          ['$20$ &#10003;', true],
          ['$12$', false, '$f(4)=4^2+4$: square first, then add $4$.']
        ],
        ok: '$f(4)=16+4=20$. Both ways agree, so $f(g(2))=20$.' }
    ],
    end: 'Done! <b>Method (Technique 218):</b> to build $f(g(x))$, write the outer function $f$ with an empty bracket, put the whole inner expression $g(x)$ in it, then expand and simplify. Check by working one number from the inside out.'
  },
  t2: {
    title: '$f(x)=5x+4$. Find $f^{-1}(x)$.',
    steps: [
      { q: 'What is the first step?',
        opts: [
          ['Write $y=5x+4$', true],
          ['Write $f^{-1}(x)=\\dfrac{1}{5x+4}$', false, '$f^{-1}$ is the machine that <b>undoes</b> $f$, not $1$ divided by $f$.'],
          ['Write $f^{-1}(x)=5x-4$', false, 'Undoing is not just changing the sign. Write $y=5x+4$ and solve for $x$.']
        ],
        ok: '$y=5x+4$. Now solve for $x$ (Technique 221).' },
      { q: 'Undo the last operation first. What do you do to both sides?',
        opts: [
          ['Subtract $4$: $y-4=5x$', true],
          ['Divide by $5$: $\\dfrac y5=x+4$', false, '$5x+4$ means "times $5$, then add $4$". Undo the last step ($+4$) first.'],
          ['Add $4$: $y+4=5x$', false, 'To undo $+4$ we subtract $4$.']
        ],
        ok: '$y-4=5x$.' },
      { q: 'Now make $x$ the subject.',
        opts: [
          ['$x=\\dfrac{y-4}{5}$', true],
          ['$x=\\dfrac y5-4$', false, 'Divide the <b>whole</b> of $y-4$ by $5$.'],
          ['$x=5(y-4)$', false, 'To undo "times $5$" we divide by $5$.']
        ],
        ok: '$x=\\dfrac{y-4}{5}$.' },
      { q: 'Rename the variable. What is $f^{-1}(x)$?',
        opts: [
          ['$f^{-1}(x)=\\dfrac{x-4}{5}$', true],
          ['$f^{-1}(y)=5y+4$', false, 'That is $f$ again with a new letter. Use the rule you just found, $x=\\dfrac{y-4}5$.']
        ],
        ok: '$f^{-1}(x)=\\dfrac{x-4}{5}$.' },
      { q: 'Check (Technique 222): $f(3)=19$. What is $f^{-1}(19)$?',
        opts: [
          ['$3$ &#10003;', true],
          ['$99$', false, 'That is $f(19)$. The inverse should take $19$ back to $3$: $\\dfrac{19-4}5$.']
        ],
        ok: '$\\dfrac{19-4}{5}=3$: the inverse takes $f$\'s output back to its input.' }
    ],
    end: 'Done! <b>Method (Technique 221):</b> write $y=f(x)$, solve for $x$ by undoing the operations in reverse order, then rename the variable to get $f^{-1}(x)$. Check that $f^{-1}$ sends an output of $f$ back to its input.'
  },
  t3: {
    title: '$f(x)=x+6$ and $g(x)=5x$. Find $(f\\circ g)^{-1}(x)$.',
    steps: [
      { q: 'What does $f\\circ g$ do to $x$?',
        opts: [
          ['Times $5$, then add $6$: $5x+6$', true],
          ['Add $6$, then times $5$: $5(x+6)$', false, '$(f\\circ g)(x)=f(g(x))$: $g$ acts first, so multiply by $5$ first.']
        ],
        ok: '$(f\\circ g)(x)=5x+6$.' },
      { q: 'To undo "times $5$, then add $6$", which step do we undo first?',
        opts: [
          ['The last one: subtract $6$ (undo $f$)', true],
          ['The first one: divide by $5$ (undo $g$)', false, 'Socks and shoes: what went on last comes off first. $f$ acted last, so undo $f$ first.']
        ],
        ok: 'Undo $f$ first, then undo $g$ (Theorem 90).' },
      { q: 'So $(f\\circ g)^{-1}$ is which composite?',
        opts: [
          ['$g^{-1}\\circ f^{-1}$', true],
          ['$f^{-1}\\circ g^{-1}$', false, 'That undoes $g$ first. The order of the inverses is <b>reversed</b>.'],
          ['$f\\circ g^{-1}$', false, 'We need to undo both machines, so both must be inverses.']
        ],
        ok: '$(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$ (Technique 224).' },
      { q: '$f^{-1}(x)=x-6$ and $g^{-1}(x)=\\dfrac x5$. What is $g^{-1}\\big(f^{-1}(x)\\big)$?',
        opts: [
          ['$\\dfrac{x-6}{5}$', true],
          ['$\\dfrac x5-6$', false, 'That is $f^{-1}(g^{-1}(x))$. Subtract $6$ first, then divide the result by $5$.'],
          ['$5x-6$', false, '$g^{-1}$ divides by $5$; it does not multiply.']
        ],
        ok: '$(f\\circ g)^{-1}(x)=\\dfrac{x-6}{5}$.' },
      { q: 'Check: $(f\\circ g)(2)=16$. What is $(f\\circ g)^{-1}(16)$?',
        opts: [
          ['$2$ &#10003;', true],
          ['$-2.8$', false, 'That came from $\\dfrac{16}5-6$, the wrong order. Use $\\dfrac{16-6}5$.']
        ],
        ok: '$\\dfrac{16-6}{5}=2$, back to the input.' }
    ],
    end: 'Done! <b>Method (Technique 224):</b> to invert a composite, undo the machines in reverse order: $(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$. Find each inverse, apply $f^{-1}$ first and then $g^{-1}$, and check with one number.'
  },
  t4: {
    title: '$f(x)=(x+3)^2-5$ with domain $x\\ge-3$. Find $f^{-1}(x)$ and its domain.',
    steps: [
      { q: 'Write $y=(x+3)^2-5$. What is the first step to make $x$ the subject?',
        opts: [
          ['Add $5$: $(x+3)^2=y+5$', true],
          ['Square root: $x+3-\\sqrt5=\\sqrt y$', false, 'Undo the last operation first: the $-5$ comes off before the square.'],
          ['Subtract $3$: $x^2-5=y-3$', false, 'The $+3$ is inside the square, so it cannot come off yet. Undo $-5$ first.']
        ],
        ok: '$(x+3)^2=y+5$.' },
      { q: 'Take the square root. Which sign do we keep?',
        opts: [
          ['$x+3=+\\sqrt{y+5}$, because $x\\ge-3$', true],
          ['$x+3=\\pm\\sqrt{y+5}$, keep both', false, 'An inverse <b>function</b> gives one output. The domain $x\\ge-3$ means $x+3\\ge0$, so only the positive root fits.'],
          ['$x+3=-\\sqrt{y+5}$', false, 'With $x\\ge-3$ we have $x+3\\ge0$, so the root must be positive.']
        ],
        ok: '$x+3=\\sqrt{y+5}$ (Technique 225).' },
      { q: 'So what is $f^{-1}(x)$?',
        opts: [
          ['$-3+\\sqrt{x+5}$', true],
          ['$3+\\sqrt{x+5}$', false, 'From $x+3=\\sqrt{y+5}$ we <b>subtract</b> $3$.'],
          ['$-3+\\sqrt{x-5}$', false, 'We added $5$ to both sides, so it is $\\sqrt{x+5}$.']
        ],
        ok: '$f^{-1}(x)=-3+\\sqrt{x+5}$.' },
      { q: 'The domain of $f^{-1}$ is the range of $f$. For $x\\ge-3$, what is the range of $f$?',
        opts: [
          ['$y\\ge-5$', true],
          ['$y\\ge-3$', false, '$-3$ is the edge of the <b>domain</b> of $f$. The smallest <b>output</b> is $f(-3)=0-5=-5$.'],
          ['All real numbers', false, 'A square is never negative, so $(x+3)^2-5\\ge-5$.']
        ],
        ok: 'The range of $f$ is $y\\ge-5$, so $f^{-1}$ has domain $x\\ge-5$ (Technique 226).' },
      { q: 'Check: $f(0)=9-5=4$. What is $f^{-1}(4)$?',
        opts: [
          ['$0$ &#10003;', true],
          ['$-6$', false, 'That uses the negative root. Here $f^{-1}(4)=-3+\\sqrt9=-3+3$.']
        ],
        ok: '$-3+\\sqrt{9}=0$, back to the input.' }
    ],
    end: 'Done! <b>Method (Technique 225):</b> write $y=f(x)$, undo the operations in reverse order, and at the square root keep only the sign that matches the restricted domain. Then the domain of $f^{-1}$ is the range of $f$ (Technique 226).'
  },
  t5: {
    title: 'A linear function satisfies $f(f(x))=9x+8$ for all $x$. Find every possible $f(x)$.',
    steps: [
      { q: 'Write $f(x)=ax+b$. What is $f(f(x))$?',
        opts: [
          ['$a^2x+ab+b$', true],
          ['$a^2x+b^2$', false, '$f(f(x))=a(ax+b)+b$. Expand the bracket: the constant is $ab+b$.'],
          ['$2ax+2b$', false, 'Applying $f$ twice is not doubling. Put $ax+b$ into $f$: $a(ax+b)+b$.']
        ],
        ok: '$f(f(x))=a(ax+b)+b=a^2x+ab+b$ (Technique 228).' },
      { q: 'Compare the coefficients of $x$. What are the possible values of $a$?',
        opts: [
          ['$a=3$ or $a=-3$', true],
          ['$a=3$ only', false, '$a^2=9$ has two solutions. Do not throw away $a=-3$ before checking it.'],
          ['$a=4.5$', false, 'The coefficient of $x$ is $a^2$, not $2a$.']
        ],
        ok: '$a^2=9$, so $a=3$ or $a=-3$.' },
      { q: 'Compare constants: $ab+b=8$. With $a=3$, what is $b$?',
        opts: [
          ['$b=2$', true],
          ['$b=\\dfrac83$', false, '$ab+b=3b+b=4b$, so $4b=8$.']
        ],
        ok: '$4b=8$, $b=2$: $f(x)=3x+2$.' },
      { q: 'With $a=-3$, what is $b$?',
        opts: [
          ['$b=-4$', true],
          ['$b=4$', false, '$ab+b=-3b+b=-2b$, so $-2b=8$ and $b=-4$.'],
          ['No solution', false, '$-2b=8$ does have a solution. Unlike the case $a=-1$, the $b$ terms do not cancel.']
        ],
        ok: '$-2b=8$, $b=-4$: $f(x)=-3x-4$.' },
      { q: 'Check $f(x)=-3x-4$: what is $f(f(x))=-3(-3x-4)-4$?',
        opts: [
          ['$9x+8$ &#10003;', true],
          ['$9x-16$', false, '$-3\\times(-4)=+12$, so it is $9x+12-4$.']
        ],
        ok: 'Both $f(x)=3x+2$ and $f(x)=-3x-4$ work.' }
    ],
    end: 'Done! <b>Method (Technique 228):</b> write $f(x)=ax+b$, build $f(f(x))=a^2x+ab+b$, and compare the coefficient of $x$ and the constant term. Solve for every value of $a$, find $b$ in each case, and check each answer in the original equation.'
  }
};
