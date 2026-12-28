window.HZ_STEPPERS = {
  t1: {
    title: 'Find $\\displaystyle\\sum_{k=1}^{8} k(k+3)$ without adding the terms one by one.',
    steps: [
      { q: 'First write the term as a polynomial in $k$. What is $k(k+3)$?',
        opts: [
          ['$k^2+3k$', true],
          ['$k^2+3$', false, 'Multiply $k$ by both parts of the bracket: $k\\times3=3k$, not $3$.'],
          ['$4k^2$', false, '$k$ and $3$ are not like terms, so $k+3$ is not $4k$.']
        ],
        ok: '$k(k+3)=k^2+3k$, so the sum splits into $\\sum k^2+3\\sum k$ (Technique 191).' },
      { q: 'What is $\\sum_{k=1}^{8} k^2=\\dfrac{n(n+1)(2n+1)}{6}$ with $n=8$?',
        opts: [
          ['$204$', true],
          ['$64$', false, 'That is only the last term $8^2$. The formula adds all eight squares.'],
          ['$1296$', false, 'That is $\\sum k^3=\\left(\\tfrac{8\\times9}{2}\\right)^2$. For squares use $\\tfrac{n(n+1)(2n+1)}6$.']
        ],
        ok: '$\\dfrac{8\\times9\\times17}{6}=204$.' },
      { q: 'What is $\\sum_{k=1}^{8} k=\\dfrac{n(n+1)}{2}$?',
        opts: [
          ['$36$', true],
          ['$72$', false, 'Do not forget to halve: $\\tfrac{8\\times9}{2}$.'],
          ['$32$', false, 'That is $\\tfrac{8\\times8}{2}$. The formula uses $n+1=9$.']
        ],
        ok: '$\\dfrac{8\\times9}{2}=36$.' },
      { q: 'So what is $\\sum_{k=1}^{8} k(k+3)=204+3\\times36$?',
        opts: [
          ['$312$', true],
          ['$240$', false, 'The $3$ in front of $\\sum k$ was dropped: it is $3\\times36=108$.'],
          ['$228$', false, 'That adds $3\\times8$, as if the $3k$ were a constant $3$. Use $3\\sum k$.']
        ],
        ok: '$204+108=312$.' },
      { q: 'Check the method with $n=2$: $1\\times4+2\\times5=14$. Does $\\sum k^2+3\\sum k$ give $14$ for $n=2$?',
        opts: [
          ['Yes: $5+3\\times3=14$', true],
          ['No: $5+3=8$', false, 'For $n=2$, $\\sum k=1+2=3$, so the second part is $3\\times3=9$.'],
          ['No: $4+9=13$', false, 'For $n=2$, $\\sum k^2=1+4=5$, not $4$.']
        ],
        ok: '$5+9=14$ &#10003;. The method works, so $\\sum_{k=1}^{8}k(k+3)=312$.' }
    ],
    end: 'Done! <b>Method (Technique 191):</b> expand the term into powers of $k$, split the sum into $\\sum k^3$, $\\sum k^2$, $\\sum k$ and constants, use the formula for each part, and test the method on a small $n$.'
  },
  t2: {
    title: 'Find $\\displaystyle\\sum_{k=1}^{18} \\frac{1}{(k+2)(k+3)}$.',
    steps: [
      { q: 'Split the term into partial fractions. What is $\\dfrac{1}{(k+2)(k+3)}$?',
        opts: [
          ['$\\dfrac{1}{k+2}-\\dfrac{1}{k+3}$', true],
          ['$\\dfrac{1}{k+2}+\\dfrac{1}{k+3}$', false, 'Test $k=0$: $\\tfrac12+\\tfrac13=\\tfrac56$, but $\\tfrac1{2\\times3}=\\tfrac16$. The two fractions are subtracted.'],
          ['$\\dfrac{1}{k+3}-\\dfrac{1}{k+2}$', false, 'Wrong order: that is negative. The bigger fraction $\\tfrac1{k+2}$ comes first.']
        ],
        ok: 'The two denominators differ by $1$, so $\\dfrac{1}{(k+2)(k+3)}=\\dfrac{1}{k+2}-\\dfrac{1}{k+3}$ (Technique 195).' },
      { q: 'Write the sum out: $\\left(\\tfrac13-\\tfrac14\\right)+\\left(\\tfrac14-\\tfrac15\\right)+\\dots+\\left(\\tfrac1{20}-\\tfrac1{21}\\right)$. Which terms are left?',
        opts: [
          ['$\\tfrac13$ and $-\\tfrac1{21}$', true],
          ['$\\tfrac11$ and $-\\tfrac1{21}$', false, 'The sum starts at $k=1$, so the first bracket begins with $\\tfrac1{1+2}=\\tfrac13$.'],
          ['$\\tfrac13$ and $-\\tfrac1{20}$', false, 'The last bracket is $k=18$: $\\tfrac1{20}-\\tfrac1{21}$. The $\\tfrac1{20}$ cancels with the bracket before it.']
        ],
        ok: 'Every middle fraction cancels with its neighbour. Only the first and the last are left.' },
      { q: 'What is $\\tfrac13-\\tfrac1{21}$?',
        opts: [
          ['$\\tfrac27$', true],
          ['$\\tfrac1{18}$', false, 'You cannot subtract the denominators. Use the common denominator $21$: $\\tfrac7{21}-\\tfrac1{21}$.'],
          ['$\\tfrac8{21}$', false, 'That adds: $\\tfrac7{21}+\\tfrac1{21}$. The last fraction is subtracted.']
        ],
        ok: '$\\tfrac7{21}-\\tfrac1{21}=\\tfrac6{21}=\\tfrac27$.' },
      { q: 'Check with $n=1$: the sum is just $\\tfrac1{3\\times4}=\\tfrac1{12}$. Does $\\tfrac13-\\tfrac1{n+3}$ give this?',
        opts: [
          ['Yes: $\\tfrac13-\\tfrac14=\\tfrac1{12}$', true],
          ['No: $\\tfrac13-\\tfrac13=0$', false, 'With $n=1$ the last fraction is $\\tfrac1{1+3}=\\tfrac14$.'],
          ['No: it gives $\\tfrac7{12}$', false, 'That adds $\\tfrac13+\\tfrac14$. The telescoped form subtracts.']
        ],
        ok: '$\\tfrac4{12}-\\tfrac3{12}=\\tfrac1{12}$ &#10003;. So $\\sum_{k=1}^{18}\\dfrac{1}{(k+2)(k+3)}=\\dfrac27$.' }
    ],
    end: 'Done! <b>Method (Technique 195):</b> split the term into partial fractions $\\tfrac1{k+a}-\\tfrac1{k+a+1}$, write out the first and last brackets to see which fractions survive the cancelling, then simplify and test with $n=1$.'
  },
  t3: {
    title: 'Does $24-12+6-3+\\dots$ have a sum to infinity? If so, find it.',
    steps: [
      { q: 'What is the common ratio $r$?',
        opts: [
          ['$r=-\\tfrac12$', true],
          ['$r=\\tfrac12$', false, 'The signs alternate, so $r$ is negative: $-12\\div24=-\\tfrac12$.'],
          ['$r=-12$', false, 'That is the difference $12-24$. A ratio divides: $\\tfrac{-12}{24}$.']
        ],
        ok: '$r=\\dfrac{-12}{24}=-\\dfrac12$, and $a=24$.' },
      { q: 'Does the series have a sum to infinity?',
        opts: [
          ['Yes, because $|r|=\\tfrac12<1$', true],
          ['No, because $r$ is negative', false, 'A negative ratio is fine. The test is the size: $-1\\lt r<1$.'],
          ['No, the terms never reach $0$', false, 'They do not need to reach $0$. The terms shrink because $|r|<1$, and the partial sums settle down.']
        ],
        ok: 'The condition is $-1\\lt r<1$ (Technique 197). Here $|r|=\\tfrac12$, so the sum exists.' },
      { q: 'Use $S_\\infty=\\dfrac{a}{1-r}$. What is the sum?',
        opts: [
          ['$16$', true],
          ['$48$', false, 'That uses $1-\\tfrac12$. With $r=-\\tfrac12$: $1-(-\\tfrac12)=\\tfrac32$.'],
          ['$36$', false, 'That multiplies $24\\times\\tfrac32$. Divide: $24\\div\\tfrac32$.']
        ],
        ok: '$S_\\infty=\\dfrac{24}{1+\\tfrac12}=\\dfrac{24}{\\tfrac32}=16$.' },
      { q: 'The partial sums are $24,\\ 12,\\ 18,\\ 15,\\ 16.5,\\ 15.75,\\ \\dots$ Is $16$ believable?',
        opts: [
          ['Yes: they jump above and below $16$ and get closer', true],
          ['No: they should keep growing', false, 'Half the terms are negative, so the sums go down and up. They do not keep growing.'],
          ['No: the sum must be $24$, the first term', false, 'The next term $-12$ already takes the total below $24$.']
        ],
        ok: 'The gaps to $16$ are $8,4,2,1,0.5,0.25$: they halve each time &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 197):</b> find $a$ and $r=u_2\\div u_1$, check $-1\\lt r<1$, then use $S_\\infty=\\dfrac{a}{1-r}$ with careful signs, and check that the partial sums close in on your answer.'
  },
  t4: {
    title: 'Find $\\lfloor\\sqrt{7000}\\rfloor$ and decide whether $7000$ is a perfect square.',
    steps: [
      { q: 'Start with a rough size. Between which multiples of $10$ is $\\sqrt{7000}$?',
        opts: [
          ['$80$ and $90$', true],
          ['$700$ and $800$', false, 'That divides $7000$ by $10$. Square it: $700^2=490000$, far too big.'],
          ['$8$ and $9$', false, '$9^2=81$. You need squares near $7000$: $80^2=6400$ and $90^2=8100$.']
        ],
        ok: '$80^2=6400<7000<8100=90^2$.' },
      { q: 'Which is the largest square that is at most $7000$?',
        opts: [
          ['$83^2=6889$', true],
          ['$84^2=7056$', false, '$7056$ is bigger than $7000$, so it is too far.'],
          ['$82^2=6724$', false, 'It is below $7000$, but $83^2=6889$ is also below and closer.']
        ],
        ok: '$83^2=6889\\le7000$ and $84^2=7056>7000$.' },
      { q: 'So $83^2<7000<84^2$. What is $\\lfloor\\sqrt{7000}\\rfloor$?',
        opts: [
          ['$83$', true],
          ['$84$', false, 'The floor rounds <em>down</em>: $\\sqrt{7000}$ is less than $84$.'],
          ['$83.67$', false, 'The floor is a whole number: the largest integer below $\\sqrt{7000}$.']
        ],
        ok: '$\\sqrt{7000}$ is squeezed between $83$ and $84$, so $\\lfloor\\sqrt{7000}\\rfloor=83$ (Technique 200).' },
      { q: 'Is $7000$ a perfect square?',
        opts: [
          ['No: it lies strictly between two consecutive squares', true],
          ['Yes: it ends in $00$', false, '$100$ and $400$ are squares, but $7000=70\\times100$ and $70$ is not a square. The squeeze settles it.'],
          ['We cannot tell without a calculator', false, 'We can: there is no square between $83^2$ and $84^2$.']
        ],
        ok: 'No whole number squared lies strictly between $83^2$ and $84^2$, so $7000$ is not a square &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 200):</b> estimate with multiples of $10$, then find consecutive squares with $n^2\\le N<(n+1)^2$; then $\\lfloor\\sqrt N\\rfloor=n$, and if $N\\ne n^2$ it is not a perfect square.'
  },
  t5: {
    title: '(E) For $x>0$, find the smallest value of $9x+\\dfrac4x$ and the $x$ that gives it.',
    steps: [
      { q: 'AM-GM needs a fixed product. What is $9x\\times\\dfrac4x$?',
        opts: [
          ['$36$', true],
          ['$13$', false, 'That adds $9+4$. AM-GM uses the <em>product</em> of the two terms.'],
          ['$36x^2$', false, 'The $x$ on top cancels the $x$ underneath: $\\tfrac{9x\\times4}{x}=36$.']
        ],
        ok: 'The product is $36$ for every $x$, so Technique 203 applies.' },
      { q: 'AM-GM says $p+q\\ge2\\sqrt{pq}$. What lower bound does it give?',
        opts: [
          ['$9x+\\dfrac4x\\ge12$', true],
          ['$9x+\\dfrac4x\\ge6$', false, 'That is only $\\sqrt{36}$. The bound is $2\\sqrt{pq}$.'],
          ['$9x+\\dfrac4x\\ge72$', false, 'That is $2\\times36$. Take the square root first: $2\\sqrt{36}$.']
        ],
        ok: '$9x+\\dfrac4x\\ge2\\sqrt{36}=12$.' },
      { q: 'Equality needs the two terms to be equal: $9x=\\dfrac4x$. What is $x$?',
        opts: [
          ['$x=\\tfrac23$', true],
          ['$x=\\tfrac49$', false, 'That is $x^2$. From $9x^2=4$ we get $x^2=\\tfrac49$, so $x=\\tfrac23$.'],
          ['$x=\\tfrac32$', false, 'Upside down: $9x^2=4$ gives $x^2=\\tfrac49$, not $\\tfrac94$.']
        ],
        ok: '$9x^2=4$, so $x=\\tfrac23$ (we need $x>0$).' },
      { q: 'Check: what is $9x+\\dfrac4x$ at $x=\\tfrac23$?',
        opts: [
          ['$6+6=12$', true],
          ['$6+\\tfrac83$', false, '$\\dfrac4{2/3}=4\\times\\tfrac32=6$. Dividing by a fraction multiplies by its reciprocal.'],
          ['$\\tfrac23+6$', false, 'The first term is $9\\times\\tfrac23=6$, not $\\tfrac23$.']
        ],
        ok: '$6+6=12$ &#10003;. For example, $x=1$ gives $13$, which is bigger. The smallest value is $12$, at $x=\\tfrac23$.' }
    ],
    end: 'Done! <b>Method (Technique 203):</b> check that the two terms have a fixed product $P$, so their sum is at least $2\\sqrt P$; then make the two terms equal to find where the minimum happens, and check by putting that value back in.'
  }
};
