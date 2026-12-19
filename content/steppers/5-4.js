window.HZ_STEPPERS = {
  t1: {
    title: 'Evaluate $\\left(\\dfrac{8}{27}\\right)^{1/3}$',
    steps: [
      { q: 'What does the index $\\tfrac13$ mean?',
        opts: [
          ['The cube root', true],
          ['Divide by $3$', false, 'An index of $\\tfrac13$ is not division. It is the number that, cubed, gives the base.'],
          ['Multiply by $\\tfrac13$', false, 'An index is not a multiplier. $x^{1/3}$ is the cube root of $x$.']
        ],
        ok: '$\\left(\\dfrac{8}{27}\\right)^{1/3}=\\sqrt[3]{\\dfrac{8}{27}}$: take the cube root of the top and of the bottom.' },
      { q: 'What is the cube root of the top, $\\sqrt[3]8$?',
        opts: [
          ['$2$', true],
          ['$4$', false, '$4$ is half of $8$. We need the number whose cube is $8$: $2\\times2\\times2=8$.'],
          ['$\\dfrac83$', false, 'Do not divide by $3$. The cube root of $8$ is the number whose cube is $8$.']
        ],
        ok: '$2^3=8$, so $\\sqrt[3]8=2$.' },
      { q: 'What is the cube root of the bottom, $\\sqrt[3]{27}$?',
        opts: [
          ['$3$', true],
          ['$9$', false, '$9\\times3=27$, but $9^3=729$. We need $3\\times3\\times3=27$.'],
          ['$5.2$', false, 'That is close to $\\sqrt{27}$, the square root. We need the cube root.']
        ],
        ok: '$3^3=27$, so $\\sqrt[3]{27}=3$.' },
      { q: 'So what is $\\left(\\dfrac{8}{27}\\right)^{1/3}$?',
        opts: [
          ['$\\dfrac23$', true],
          ['$\\dfrac83$', false, 'Only the bottom was changed. Take the cube root of the top too: $\\sqrt[3]8=2$.'],
          ['$\\dfrac32$', false, 'There is no minus sign in the index, so the fraction does not flip.']
        ],
        ok: '$\\left(\\dfrac{8}{27}\\right)^{1/3}=\\dfrac23$.' },
      { q: 'Check by cubing the answer. What is $\\left(\\dfrac23\\right)^3$?',
        opts: [
          ['$\\dfrac8{27}$', true],
          ['$\\dfrac69$', false, 'Cubing is not multiplying by $3$: $2^3=8$ and $3^3=27$.'],
          ['$\\dfrac49$', false, 'That is the square. Cube the top and the bottom.']
        ],
        ok: 'We get $\\dfrac8{27}$ back, so the answer is right.' }
    ],
    end: 'Done! <b>Method (Technique 51):</b> an index $\\tfrac1n$ means the $n$th root. For a fraction, take the root of the top and of the bottom, then check by raising the answer to the power $n$.'
  },
  t2: {
    title: 'Evaluate $81^{-3/4}$',
    steps: [
      { q: 'Deal with the minus sign first. What is $81^{-3/4}$ the same as?',
        opts: [
          ['$\\dfrac1{81^{3/4}}$', true],
          ['$-81^{3/4}$', false, 'A negative index does not make the number negative. It means "one over".'],
          ['$81^{4/3}$', false, 'The minus sign does not flip the index. It puts the power under $1$.']
        ],
        ok: '$81^{-3/4}=\\dfrac1{81^{3/4}}$. Now the index is positive.' },
      { q: 'Which order makes $81^{3/4}$ easier to work out?',
        opts: [
          ['The root first: $\\left(81^{1/4}\\right)^3$', true],
          ['The cube first: $\\left(81^3\\right)^{1/4}$', false, 'This gives the same answer, but $81^3=531\\,441$ is huge. Take the root first to keep the numbers small.'],
          ['Multiply: $81\\times\\tfrac34$', false, 'An index is not a multiplier. The bottom $4$ means the fourth root, the top $3$ means cube it.']
        ],
        ok: 'The bottom of the index is the root, the top is the power. Root first keeps the numbers small.' },
      { q: 'What is $81^{1/4}$, the fourth root of $81$?',
        opts: [
          ['$3$', true],
          ['$9$', false, '$9$ is the square root of $81$. The fourth root is the number with $n^4=81$.'],
          ['$20.25$', false, 'That is $81\\div4$. The fourth root is the number with $n^4=81$.']
        ],
        ok: '$3^4=81$, so $81^{1/4}=3$.' },
      { q: 'Now cube it. What is $81^{3/4}=3^3$?',
        opts: [
          ['$27$', true],
          ['$9$', false, 'That is $3^2$. The top of the index is $3$, so cube: $3\\times3\\times3$.'],
          ['$12$', false, 'That is $3\\times4$. Cube the $3$: $3\\times3\\times3=27$.']
        ],
        ok: '$81^{3/4}=27$.' },
      { q: 'So what is $81^{-3/4}$?',
        opts: [
          ['$\\dfrac1{27}$', true],
          ['$27$', false, 'Do not forget the minus sign from the start: it puts the answer under $1$.'],
          ['$-27$', false, 'A negative index never makes the answer negative. It means "one over".']
        ],
        ok: '$81^{-3/4}=\\dfrac1{27}$.' }
    ],
    end: 'Done! <b>Method (Technique 54):</b> to evaluate $a^{m/n}$, a minus sign means "one over"; then take the $n$th root first and raise it to the power $m$.'
  },
  t3: {
    title: 'Simplify $\\left(27x^6\\right)^{2/3}$',
    steps: [
      { q: 'The power $\\tfrac23$ goes to every factor. Start with the number: what is $27^{2/3}$?',
        opts: [
          ['$9$', true],
          ['$18$', false, 'That is $27\\times\\tfrac23$. The index means: cube root, then square.'],
          ['$27$', false, 'The number in the bracket is raised to the power too.']
        ],
        ok: '$27^{2/3}=\\left(\\sqrt[3]{27}\\right)^2=3^2=9$.' },
      { q: 'Now the letter. What is $\\left(x^6\\right)^{2/3}$?',
        opts: [
          ['$x^4$', true],
          ['$x^{20/3}$', false, 'That adds $6+\\tfrac23$. A power of a power multiplies the indices.'],
          ['$x^9$', false, 'That is $6\\div\\tfrac23$. Multiply instead: $6\\times\\tfrac23=4$.']
        ],
        ok: '$6\\times\\tfrac23=4$, so $x^4$.' },
      { q: 'Put the two parts together. What is $\\left(27x^6\\right)^{2/3}$?',
        opts: [
          ['$9x^4$', true],
          ['$27x^4$', false, 'The $27$ is inside the bracket, so it gets the power $\\tfrac23$ too.'],
          ['$9x^6$', false, 'The letter also gets the power: $\\left(x^6\\right)^{2/3}=x^4$.']
        ],
        ok: '$\\left(27x^6\\right)^{2/3}=9x^4$.' },
      { q: 'Check with $x=2$. The question gives $(27\\times64)^{2/3}=1728^{2/3}=12^2=144$. What does $9x^4$ give?',
        opts: [
          ['$144$', true],
          ['$72$', false, '$x^4=2^4=16$, not $8$. So $9\\times16=144$.'],
          ['$576$', false, 'That is $9\\times2^6$. After simplifying the letter part is $x^4$: $9\\times2^4=144$.']
        ],
        ok: 'Both give $144$, so the answer is right.' }
    ],
    end: 'Done! <b>Method (Technique 58):</b> give the fractional power to every factor in the bracket: for the number take the root, then the power; for each letter multiply its index by the fraction.'
  },
  t4: {
    title: 'Solve $25^{x-1}=125$',
    steps: [
      { q: 'Which base can both $25$ and $125$ be written in?',
        opts: [
          ['$5$', true],
          ['$25$', false, '$125$ is not a whole-number power of $25$. Try a smaller base.'],
          ['$10$', false, 'Neither $25$ nor $125$ is a power of $10$.']
        ],
        ok: '$25=5^2$ and $125=5^3$.' },
      { q: 'Write the left side, $25^{x-1}$, as a power of $5$.',
        opts: [
          ['$5^{2x-2}$', true],
          ['$5^{2x-1}$', false, 'The $2$ multiplies the whole index $x-1$: $2(x-1)=2x-2$.'],
          ['$5^{x+1}$', false, 'A power of a power multiplies the indices; it does not add them.']
        ],
        ok: '$25^{x-1}=\\left(5^2\\right)^{x-1}=5^{2x-2}$.' },
      { q: 'Now $5^{2x-2}=5^3$. The bases match, so what equation do the indices give?',
        opts: [
          ['$2x-2=3$', true],
          ['$2x-2=125$', false, 'Match the indices, not the number $125$. On the right the index is $3$.'],
          ['$5(2x-2)=125$', false, 'We do not multiply by the base. Same base means the indices are equal.']
        ],
        ok: 'Same base on both sides, so $2x-2=3$.' },
      { q: 'Solve $2x-2=3$. What is $x$?',
        opts: [
          ['$x=\\tfrac52$', true],
          ['$x=\\tfrac12$', false, 'Add $2$ to both sides, do not subtract: $2x=5$.'],
          ['$x=5$', false, 'That is $2x$. Divide by $2$: $x=\\tfrac52$.']
        ],
        ok: '$2x=5$, so $x=\\tfrac52$.' },
      { q: 'Check: with $x=\\tfrac52$ the left side is $25^{3/2}$. What is $25^{3/2}$?',
        opts: [
          ['$125$', true],
          ['$37.5$', false, 'That is $25\\times\\tfrac32$. Take the square root, then cube: $5^3$.'],
          ['$625$', false, 'That is $25^2$. The index is $\\tfrac32$: square root, then cube.']
        ],
        ok: '$25^{3/2}=\\left(\\sqrt{25}\\right)^3=5^3=125$. So $x=\\tfrac52$ is right.' }
    ],
    end: 'Done! <b>Method (Technique 60):</b> write both sides as powers of the same base, multiply out the index on each side, set the indices equal and solve. Check by putting the answer back in.'
  },
  t5: {
    title: 'Solve $9^x-12\\times3^x+27=0$',
    steps: [
      { q: 'Let $u=3^x$. What is $9^x$ in terms of $u$?',
        opts: [
          ['$u^2$', true],
          ['$3u$', false, '$9^x=\\left(3^2\\right)^x=\\left(3^x\\right)^2$. It is a square, not $3$ times.'],
          ['$9u$', false, '$9^x$ is not $9\\times3^x$. Write $9=3^2$: $9^x=\\left(3^x\\right)^2$.']
        ],
        ok: '$9^x=\\left(3^x\\right)^2=u^2$. The equation becomes $u^2-12u+27=0$.' },
      { q: 'Factorise $u^2-12u+27$.',
        opts: [
          ['$(u-3)(u-9)$', true],
          ['$(u+3)(u+9)$', false, 'That expands to $u^2+12u+27$. The middle term is $-12u$, so both signs are minus.'],
          ['$(u-1)(u-27)$', false, '$1\\times27=27$, but $1+27=28$, not $12$.']
        ],
        ok: '$3\\times9=27$ and $3+9=12$, so $(u-3)(u-9)=0$.' },
      { q: 'So $u=3$ or $u=9$. Can both values be used?',
        opts: [
          ['Yes: both are positive', true],
          ['No: reject $u=9$', false, '$3^x$ can be any positive number, and $9$ is positive, so keep it.'],
          ['No: reject both', false, 'Only a value that is zero or negative is impossible for $3^x$. Both are positive.']
        ],
        ok: '$3^x$ is always positive, and both $3$ and $9$ are positive, so both give a solution.' },
      { q: 'Go back to $x$: $3^x=3$ or $3^x=9$. What are the solutions?',
        opts: [
          ['$x=1$ or $x=2$', true],
          ['$x=3$ or $x=9$', false, 'Those are the values of $u$. We still need $x$ with $3^x=3$ and $3^x=9$.'],
          ['$x=1$ or $x=3$', false, '$9=3^2$, so $3^x=9$ gives $x=2$.']
        ],
        ok: '$3=3^1$ and $9=3^2$, so $x=1$ or $x=2$.' },
      { q: 'Check $x=2$: what is $9^2-12\\times3^2+27$?',
        opts: [
          ['$0$', true],
          ['$216$', false, 'The middle term is minus: $81-108+27$, not $81+108+27$.'],
          ['$-27$', false, 'Remember the $+27$ at the end: $81-108+27=0$.']
        ],
        ok: '$81-108+27=0$, so $x=2$ works, and $x=1$ gives $9-36+27=0$ too.' }
    ],
    end: 'Done! <b>Method (Technique 63):</b> spot that one power is the square of another, put $u=a^x$ to get a quadratic, factorise, reject any $u$ that is zero or negative, then solve $a^x=u$ for each remaining value.'
  }
};
