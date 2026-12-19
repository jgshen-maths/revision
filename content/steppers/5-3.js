window.HZ_STEPPERS = {
  t1: {
    title: 'Simplify $\\dfrac{24p^6q^3}{8p^2q}$',
    steps: [
      { q: 'Start with the numbers. What is $24\\div8$?',
        opts: [
          ['$3$', true],
          ['$16$', false, 'That is $24-8$. The numbers are divided, not subtracted.'],
          ['$192$', false, 'That is $24\\times8$. On a fraction line the numbers are divided.']
        ],
        ok: 'The number part is $3$.' },
      { q: 'Now the letter $p$: the top has $p^6$ and the bottom has $p^2$. What is $p^6\\div p^2$?',
        opts: [
          ['$p^4$', true],
          ['$p^3$', false, 'Do not divide the indices. When dividing, subtract them: $6-2$.'],
          ['$p^8$', false, 'Adding the indices is for multiplying. When dividing, subtract them.']
        ],
        ok: '$6-2=4$, so $p^4$.' },
      { q: 'And the letter $q$: the top has $q^3$ and the bottom has $q$. What is $q^3\\div q$?',
        opts: [
          ['$q^2$', true],
          ['$q^3$', false, 'The $q$ on the bottom still counts. A letter on its own has index $1$.'],
          ['$q^4$', false, 'When dividing, subtract the indices: $3-1$.']
        ],
        ok: 'A letter on its own has index $1$, and $3-1=2$, so $q^2$.' },
      { q: 'Put the three parts together. What is the answer?',
        opts: [
          ['$3p^4q^2$', true],
          ['$3p^4q^3$', false, 'Use the $q$ part you just worked out: $q^3\\div q=q^2$.'],
          ['$3p^3q^2$', false, 'Use the $p$ part you worked out: $p^6\\div p^2=p^4$.']
        ],
        ok: '$\\dfrac{24p^6q^3}{8p^2q}=3p^4q^2$.' },
      { q: 'Check with $p=1$ and $q=2$. The question gives $\\dfrac{24\\times8}{8\\times2}=12$. What does $3p^4q^2$ give?',
        opts: [
          ['$12$', true],
          ['$6$', false, '$q^2=2^2=4$, not $2$. So $3\\times1\\times4=12$.'],
          ['$36$', false, 'That squares the $3$ as well: $(3\\times2)^2=36$. Only $q$ is squared: $3\\times1\\times4=12$.']
        ],
        ok: 'Both give $12$, so the answer is right.' }
    ],
    end: 'Done! <b>Method (Technique 36):</b> divide the numbers, then take each letter on its own and subtract its indices (top minus bottom). A letter with no index has index $1$. Check by putting in small numbers.'
  },
  t2: {
    title: 'Simplify $(2m^4n)^3$',
    steps: [
      { q: 'The power $3$ goes to every factor in the bracket. What is the number part, $2^3$?',
        opts: [
          ['$8$', true],
          ['$6$', false, '$2^3$ means $2\\times2\\times2$, not $2\\times3$.'],
          ['$2$', false, 'The number in the bracket is raised to the power too.']
        ],
        ok: '$2^3=2\\times2\\times2=8$.' },
      { q: 'Now the letter $m$. What is $(m^4)^3$?',
        opts: [
          ['$m^{12}$', true],
          ['$m^7$', false, 'Adding the indices is for $m^4\\times m^3$. A power of a power multiplies them.'],
          ['$m^{64}$', false, 'Multiply the indices, $4\\times3$. Do not work out $4^3$.']
        ],
        ok: '$4\\times3=12$, so $m^{12}$.' },
      { q: 'And the letter $n$. What does $n$ become? (Inside the bracket $n$ has index $1$.)',
        opts: [
          ['$n^3$', true],
          ['$n$', false, 'Every factor in the bracket is raised to the power, so $n$ becomes $n^3$.'],
          ['$n^4$', false, 'Multiply the indices: $1\\times3=3$.']
        ],
        ok: '$1\\times3=3$, so $n^3$.' },
      { q: 'Put the parts together. What is $(2m^4n)^3$?',
        opts: [
          ['$8m^{12}n^3$', true],
          ['$2m^{12}n^3$', false, 'The $2$ must be cubed too: $2^3=8$.'],
          ['$8m^{12}n$', false, 'The $n$ is inside the bracket, so it is cubed as well.']
        ],
        ok: '$(2m^4n)^3=8m^{12}n^3$.' },
      { q: 'Check with $m=1$ and $n=2$. The question gives $(2\\times1\\times2)^3=64$. What does $8m^{12}n^3$ give?',
        opts: [
          ['$64$', true],
          ['$16$', false, '$n^3=2^3=8$, not $2$. So $8\\times1\\times8=64$.'],
          ['$48$', false, '$n^3=2\\times2\\times2=8$, not $2\\times3$.']
        ],
        ok: 'Both give $64$, so the answer is right.' }
    ],
    end: 'Done! <b>Method (Technique 38):</b> give the outside power to every factor in the bracket: raise the number to the power, and multiply each letter\'s index by the power. Check with small numbers.'
  },
  t3: {
    title: 'Evaluate $\\left(\\dfrac25\\right)^{-3}$',
    steps: [
      { q: 'What does the minus sign in the index tell you to do first?',
        opts: [
          ['Flip the fraction: $\\left(\\dfrac52\\right)^{3}$', true],
          ['Make it negative: $-\\left(\\dfrac25\\right)^{3}$', false, 'A negative index does not make the number negative. It means "one over", so flip the fraction.'],
          ['Ignore it: $\\left(\\dfrac25\\right)^{3}$', false, 'The minus sign matters. It means "one over", so the fraction flips.']
        ],
        ok: '$\\left(\\dfrac25\\right)^{-3}=\\left(\\dfrac52\\right)^{3}$. Now the index is positive.' },
      { q: 'Cube the top: what is $5^3$?',
        opts: [
          ['$125$', true],
          ['$15$', false, '$5^3$ means $5\\times5\\times5$, not $5\\times3$.'],
          ['$25$', false, 'That is $5^2$. We need three $5$s: $5\\times5\\times5$.']
        ],
        ok: '$5^3=125$.' },
      { q: 'Cube the bottom: what is $2^3$?',
        opts: [
          ['$8$', true],
          ['$6$', false, '$2^3$ means $2\\times2\\times2$, not $2\\times3$.'],
          ['$9$', false, 'That is $3^2$. We need $2\\times2\\times2$.']
        ],
        ok: '$2^3=8$.' },
      { q: 'So what is $\\left(\\dfrac25\\right)^{-3}$?',
        opts: [
          ['$\\dfrac{125}8$', true],
          ['$-\\dfrac{125}8$', false, 'A negative index never makes a positive number negative.'],
          ['$\\dfrac8{125}$', false, 'That is $\\left(\\dfrac25\\right)^{3}$: the fraction was not flipped.']
        ],
        ok: '$\\left(\\dfrac25\\right)^{-3}=\\dfrac{125}8$.' },
      { q: 'Check: $\\left(\\dfrac25\\right)^{3}\\times\\left(\\dfrac25\\right)^{-3}=\\left(\\dfrac25\\right)^{0}$. What is $\\dfrac8{125}\\times\\dfrac{125}8$?',
        opts: [
          ['$1$', true],
          ['$0$', false, 'Anything (not zero) to the power $0$ is $1$, and $\\dfrac8{125}\\times\\dfrac{125}8=1$.'],
          ['$\\dfrac{64}{15625}$', false, 'That is $\\dfrac8{125}\\times\\dfrac8{125}$. Multiply by the flipped fraction $\\dfrac{125}8$.']
        ],
        ok: 'The product is $1=\\left(\\dfrac25\\right)^{0}$, so the answer fits the index laws.' }
    ],
    end: 'Done! <b>Method (Technique 42):</b> a negative index on a fraction means flip the fraction and make the index positive. Then raise the top and the bottom to the power. The answer is never negative because of the minus sign.'
  },
  t4: {
    title: 'Simplify $\\dfrac{(2a^{-2}b)^3}{4ab^5}$ with positive indices',
    steps: [
      { q: 'Pass 1, brackets: what is $(2a^{-2}b)^3$?',
        opts: [
          ['$8a^{-6}b^3$', true],
          ['$2a^{-6}b^3$', false, 'The $2$ is inside the bracket, so it is cubed too: $2^3=8$.'],
          ['$8ab^3$', false, 'That adds $-2+3$. A power of a power multiplies: $-2\\times3=-6$.']
        ],
        ok: 'Now we have $\\dfrac{8a^{-6}b^3}{4ab^5}$.' },
      { q: 'Pass 2, collect. The numbers first: what is $8\\div4$?',
        opts: [
          ['$2$', true],
          ['$4$', false, 'That is $8-4$. On a fraction line the numbers are divided.'],
          ['$32$', false, 'That is $8\\times4$. The $4$ is on the bottom, so divide.']
        ],
        ok: 'The number part is $2$.' },
      { q: 'Now $a$: the top has $a^{-6}$ and the bottom has $a$. What is $a^{-6}\\div a^{1}$?',
        opts: [
          ['$a^{-7}$', true],
          ['$a^{-5}$', false, 'That adds the indices. Dividing subtracts: $-6-1=-7$.'],
          ['$a^{-6}$', false, 'The $a$ on the bottom still counts: it has index $1$, so $-6-1=-7$.']
        ],
        ok: '$-6-1=-7$, so $a^{-7}$.' },
      { q: 'And $b$: the top has $b^3$ and the bottom has $b^5$. What is $b^3\\div b^5$?',
        opts: [
          ['$b^{-2}$', true],
          ['$b^{2}$', false, 'Always top minus bottom: $3-5=-2$, not $5-3$.'],
          ['$b^{8}$', false, 'Adding the indices is for multiplying. Dividing subtracts.']
        ],
        ok: '$3-5=-2$, so $b^{-2}$. After Pass 2 we have $2a^{-7}b^{-2}$.' },
      { q: 'Pass 3, tidy: write $2a^{-7}b^{-2}$ with positive indices.',
        opts: [
          ['$\\dfrac2{a^7b^2}$', true],
          ['$\\dfrac1{2a^7b^2}$', false, 'The $2$ has no negative index, so it stays on top. Only $a$ and $b$ move.'],
          ['$2a^7b^2$', false, 'You cannot just drop the minus signs. A negative index moves the letter to the bottom.']
        ],
        ok: '$\\dfrac{(2a^{-2}b)^3}{4ab^5}=\\dfrac2{a^7b^2}$.' }
    ],
    end: 'Done! <b>Method (Technique 44):</b> Pass 1, remove the brackets by giving every factor the index. Pass 2, divide the numbers and subtract each letter\'s indices (top minus bottom). Pass 3, move every negative-index letter to the other side of the fraction line.'
  },
  t5: {
    title: 'Solve $\\left(\\dfrac14\\right)^x=8^2$',
    steps: [
      { q: 'Both sides must be powers of the same base. Which base works for both $\\dfrac14$ and $8$?',
        opts: [
          ['$2$', true],
          ['$4$', false, '$8$ is not a whole-number power of $4$. Try a smaller base.'],
          ['$8$', false, '$\\dfrac14$ is not a whole-number power of $8$. Try a smaller base.']
        ],
        ok: '$4=2^2$ and $8=2^3$, so base $2$ works.' },
      { q: 'Write $\\dfrac14$ as a power of $2$.',
        opts: [
          ['$2^{-2}$', true],
          ['$2^{2}$', false, '$2^2=4$, not $\\dfrac14$. "One over" needs a negative index.'],
          ['$-2^{2}$', false, '$-2^2=-4$, which is negative. "One over" needs a negative index: $2^{-2}$.']
        ],
        ok: '$\\dfrac14=\\dfrac1{2^2}=2^{-2}$.' },
      { q: 'So the left side is $\\left(2^{-2}\\right)^x$. Which single power of $2$ is it?',
        opts: [
          ['$2^{-2x}$', true],
          ['$2^{x-2}$', false, 'A power of a power multiplies the indices, it does not add them.'],
          ['$2^{2x}$', false, 'Multiply $-2\\times x$: the minus sign stays.']
        ],
        ok: '$\\left(2^{-2}\\right)^x=2^{-2x}$.' },
      { q: 'Now the right side: write $8^2$ as a power of $2$.',
        opts: [
          ['$2^6$', true],
          ['$2^5$', false, '$8^2=(2^3)^2$: multiply the indices, $3\\times2=6$.'],
          ['$2^9$', false, '$(2^3)^2$ multiplies $3\\times2$. It is not $3^2$.']
        ],
        ok: '$8^2=(2^3)^2=2^6$.' },
      { q: 'Now $2^{-2x}=2^6$. The bases match, so the indices match: $-2x=6$. What is $x$?',
        opts: [
          ['$x=-3$', true],
          ['$x=3$', false, 'Divide $6$ by $-2$: the answer is negative.'],
          ['$x=4$', false, 'That is $6-2$. Solve $-2x=6$ by dividing both sides by $-2$.']
        ],
        ok: '$x=6\\div(-2)=-3$.' },
      { q: 'Check: what is $\\left(\\dfrac14\\right)^{-3}$?',
        opts: [
          ['$64$', true],
          ['$-64$', false, 'A negative index flips the fraction; it does not make the number negative.'],
          ['$\\dfrac1{64}$', false, 'That is $\\left(\\dfrac14\\right)^{3}$. The negative index flips the fraction.']
        ],
        ok: '$\\left(\\dfrac14\\right)^{-3}=4^3=64=8^2$. So $x=-3$ is right.' }
    ],
    end: 'Done! <b>Method (Technique 48):</b> write both sides as powers of the same base (use a negative index for "one over"), simplify each side to one power, then set the indices equal and solve. Check by putting the answer back in.'
  }
};
