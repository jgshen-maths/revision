window.HZ_STEPPERS = {
  t1: {
    title: 'Find the $n$th term of $4,\\ 9,\\ 18,\\ 31,\\ 48,\\ \\dots$ and then $u_{12}$.',
    steps: [
      { q: 'The first differences are $5,9,13,17$. What is the second difference $D$?',
        opts: [
          ['$D=4$', true],
          ['$D=5$', false, '$5$ is the first first-difference. Take the differences again: $9-5=4$.'],
          ['$D=9$', false, 'That is a first difference. The second difference is the gap between first differences.']
        ],
        ok: 'The second difference is $4$ every time, so the sequence is quadratic (Technique 176).' },
      { q: 'What is $a$ (Technique 177)?',
        opts: [
          ['$a=2$', true],
          ['$a=4$', false, 'The second difference of $an^2+bn+c$ is $2a$, not $a$. Halve it.'],
          ['$a=8$', false, 'Divide the second difference by $2$, do not multiply.']
        ],
        ok: '$a=D/2=2$.' },
      { q: 'Now $b=d_1-3a$, where $d_1=5$. What is $b$?',
        opts: [
          ['$b=-1$', true],
          ['$b=11$', false, 'The rule subtracts $3a$: $5-6$, not $5+6$.'],
          ['$b=3$', false, 'Use $3a=6$, not $a=2$: $5-6=-1$.']
        ],
        ok: '$b=5-3\\times2=-1$.' },
      { q: 'And $c=u_1-a-b$. What is $c$?',
        opts: [
          ['$c=3$', true],
          ['$c=1$', false, 'Careful with the sign: $-b=-(-1)=+1$, so $c=4-2+1$.'],
          ['$c=4$', false, '$u_1=4$ is the first term, but we still take away $a+b$.']
        ],
        ok: '$c=4-2-(-1)=3$, so $u_n=2n^2-n+3$. Test: $u_3=18-3+3=18$ &#10003; and $u_5=50-5+3=48$ &#10003;.' },
      { q: 'What is $u_{12}$?',
        opts: [
          ['$279$', true],
          ['$567$', false, 'That squares $2\\times12$. Only $n$ is squared: $2\\times144$.'],
          ['$303$', false, 'The middle term is $-n$, so subtract $12$: $288-12+3$.']
        ],
        ok: '$u_{12}=2\\times144-12+3=279$.' }
    ],
    end: 'Done! <b>Method (Technique 177):</b> find the constant second difference $D$ and put $a=D/2$, then $b=d_1-3a$ and $c=u_1-a-b$; test the formula $an^2+bn+c$ on two terms before you use it.'
  },
  t2: {
    title: 'Is $231$ a triangular number? If so, which one? Is $230$?',
    steps: [
      { q: 'What do we compute first (Technique 180)?',
        opts: [
          ['$8\\times231+1=1849$', true],
          ['$2\\times231=462$', false, 'That is $n(n+1)$, which is hard to undo. The test uses $8N+1$.'],
          ['$\\sqrt{231}$', false, '$231$ is not a square number; the test is about $8N+1$.']
        ],
        ok: '$8N+1=1849$.' },
      { q: 'Is $1849$ a perfect square?',
        opts: [
          ['Yes, $1849=43^2$', true],
          ['No, it lies between two squares', false, 'Try $43^2=43\\times43=1849$.'],
          ['Yes, $1849=41^2$', false, '$41^2=1681$. Try $43^2$.']
        ],
        ok: '$43^2=1849$, so $231$ is triangular.' },
      { q: 'Which triangular number is it?',
        opts: [
          ['$n=21$', true],
          ['$n=43$', false, 'Use $n=\\dfrac{m-1}2$ with $m=43$.'],
          ['$n=22$', false, 'That is $\\dfrac{m+1}2$. The rule is $\\dfrac{m-1}2$.']
        ],
        ok: '$n=\\dfrac{43-1}2=21$. Test: $T_{21}=\\dfrac{21\\times22}2=231$ &#10003;.' },
      { q: 'For $230$: $8\\times230+1=1841$. What does that tell us?',
        opts: [
          ['$230$ is not triangular', true],
          ['$230$ is $T_{21}$ as well', false, 'Each triangular number belongs to one $n$, and $T_{21}=231$.'],
          ['$230$ is triangular, $n=21$', false, '$42^2=1764$ and $43^2=1849$, so $1841$ is not a square.']
        ],
        ok: '$1841$ lies between $42^2$ and $43^2$, so $230$ is not triangular.' }
    ],
    end: 'Done! <b>Method (Technique 180):</b> compute $8N+1$; if it is a perfect square $m^2$ then $N$ is the triangular number $T_n$ with $n=\\dfrac{m-1}2$, and if it is not a square then $N$ is not triangular. Check with $\\dfrac{n(n+1)}2$.'
  },
  t3: {
    title: 'The sum of the first $n$ terms of a sequence is $S_n=2n^2+5n$. Find $u_n$ and $u_6+u_7+\\dots+u_{10}$.',
    steps: [
      { q: 'Which expression gives the $n$th term (Technique 184)?',
        opts: [
          ['$u_n=S_n-S_{n-1}$', true],
          ['$u_n=S_n$', false, '$S_n$ is the total of all the first $n$ terms, not just the last one.'],
          ['$u_n=S_n-S_1$', false, 'That takes away only the first term. Take away the first $n-1$ terms.']
        ],
        ok: '$u_n$ is the last term added, so $u_n=S_n-S_{n-1}$.' },
      { q: 'What is $S_{n-1}$?',
        opts: [
          ['$2(n-1)^2+5(n-1)$', true],
          ['$2n^2+5n-1$', false, 'Replace every $n$ by $n-1$, in brackets; do not just take away $1$.'],
          ['$2n^2-1+5n-1$', false, 'Use brackets: the whole of $n-1$ is squared.']
        ],
        ok: '$S_{n-1}=2(n-1)^2+5(n-1)$.' },
      { q: 'Expand and simplify $S_n-S_{n-1}$.',
        opts: [
          ['$4n+3$', true],
          ['$4n-3$', false, 'Check the sign: $2n^2-2(n-1)^2=4n-2$ and $5n-5(n-1)=5$, so the total is $4n+3$.'],
          ['$4n^2+3$', false, 'The $n^2$ terms cancel: $2n^2-2n^2=0$.']
        ],
        ok: '$u_n=2(2n-1)+5=4n+3$ for $n\\ge2$.' },
      { q: 'Does it also give $u_1$?',
        opts: [
          ['Yes: $S_1=7$ and $4+3=7$', true],
          ['No: $u_1$ must be $0$', false, '$u_1=S_1=2+5=7$, and the formula also gives $7$.'],
          ['We cannot tell', false, 'We can: $u_1=S_1$. Compare it with $4\\times1+3$.']
        ],
        ok: '$S_1=7=4\\times1+3$ &#10003;, so $u_n=4n+3$ for every $n$.' },
      { q: 'Which gives $u_6+u_7+\\dots+u_{10}$?',
        opts: [
          ['$S_{10}-S_5=175$', true],
          ['$S_{10}-S_6=148$', false, '$S_6$ already contains $u_6$. Take away only the first $5$ terms.'],
          ['$S_{10}=250$', false, 'That adds all ten terms. Take away the first five.']
        ],
        ok: '$S_{10}-S_5=250-75=175$. Check: $27+31+35+39+43=175$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 184):</b> write $u_n=S_n-S_{n-1}$, replace $n$ by $(n-1)$ in brackets, then expand and simplify; check $u_1=S_1$ separately. The terms $u_m$ to $u_n$ add up to $S_n-S_{m-1}$.'
  },
  t4: {
    title: 'A sequence has $u_1=4$ and $u_{n+1}=5u_n-8$. Find a formula for $u_n$ and then $u_5$.',
    steps: [
      { q: 'Solve $L=5L-8$ for the fixed point $L$ (Technique 186).',
        opts: [
          ['$L=2$', true],
          ['$L=-2$', false, '$L=5L-8$ gives $4L=8$, so $L=+2$.'],
          ['$L=\\dfrac85$', false, 'Collect the $L$ terms first: $5L-L=4L$, so $4L=8$.']
        ],
        ok: '$4L=8$, so $L=2$.' },
      { q: 'What is $u_1-L$?',
        opts: [
          ['$2$', true],
          ['$6$', false, 'Subtract $L$, do not add it: $4-2$.'],
          ['$4$', false, 'That is $u_1$. We need the distance from the fixed point: $4-2$.']
        ],
        ok: '$u_1-L=4-2=2$.' },
      { q: 'Which is the formula $u_n=L+(u_1-L)p^{\\,n-1}$ here?',
        opts: [
          ['$u_n=2+2\\times5^{n-1}$', true],
          ['$u_n=2+4\\times5^{n-1}$', false, 'Use $u_1-L=2$ in front of the power, not $u_1=4$.'],
          ['$u_n=2+2\\times8^{n-1}$', false, 'The ratio $p$ is the multiplier $5$; the $-8$ only decides $L$.']
        ],
        ok: '$u_n=2+2\\times5^{n-1}$.' },
      { q: 'Test it. What does the formula give for $u_2$?',
        opts: [
          ['$12$, and $5\\times4-8=12$ &#10003;', true],
          ['$52$', false, 'That uses $5^2$. For $n=2$ the power is $2-1=1$: $2+2\\times5=12$.'],
          ['$4$', false, 'That is $u_1$. Put $n=2$: $2+2\\times5^1$.']
        ],
        ok: '$u_1=2+2=4$ &#10003; and $u_2=2+10=12$ &#10003;.' },
      { q: 'What is $u_5$?',
        opts: [
          ['$1252$', true],
          ['$6252$', false, 'For $n=5$ the power is $5-1=4$: $5^4=625$, not $5^5$.'],
          ['$2500$', false, 'Do the power first, then multiply by $2$, then add $2$: $2+2\\times625$.']
        ],
        ok: '$u_5=2+2\\times625=1252$. Check by the rule: $4,12,52,252,1252$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 186):</b> solve $L=pL+q$ for the fixed point $L$, then write $u_n=L+(u_1-L)\\,p^{\\,n-1}$; simplify and test the formula on $u_1$ and $u_2$.'
  },
  t5: {
    title: 'A sequence has $u_1=1$ and $u_{n+1}=-\\dfrac{1}{u_n+1}$. Find $u_{80}$.',
    steps: [
      { q: 'What is $u_2$?',
        opts: [
          ['$-\\dfrac12$', true],
          ['$\\dfrac12$', false, 'Keep the minus sign in front: $-\\dfrac1{1+1}$.'],
          ['$-2$', false, 'Add $1$ first, then take $1$ over it: $-\\dfrac12$, not $-2$.']
        ],
        ok: '$u_2=-\\dfrac1{1+1}=-\\dfrac12$.' },
      { q: 'What is $u_3$?',
        opts: [
          ['$-2$', true],
          ['$2$', false, '$u_2+1=\\dfrac12$, and $-\\dfrac1{1/2}=-2$. Keep the minus sign.'],
          ['$-\\dfrac23$', false, 'Add $1$ to $u_2$: $-\\dfrac12+1=\\dfrac12$, not $\\dfrac32$.']
        ],
        ok: '$u_3=-\\dfrac1{1/2}=-2$.' },
      { q: 'What is $u_4$, and what is the period (Technique 189)?',
        opts: [
          ['$u_4=1$, period $3$', true],
          ['$u_4=-1$, period $4$', false, '$u_3+1=-1$, and $-\\dfrac1{-1}=+1$.'],
          ['$u_4=1$, period $4$', false, '$u_4=u_1$, so the pattern repeats after $3$ terms: $1,-\\tfrac12,-2$.']
        ],
        ok: '$u_4=-\\dfrac1{-1}=1=u_1$, so $1,-\\tfrac12,-2$ repeats with period $3$.' },
      { q: 'What is the remainder when $80$ is divided by $3$?',
        opts: [
          ['$2$', true],
          ['$1$', false, '$3\\times26=78$, and $80-78=2$.'],
          ['$26$', false, '$26$ is the number of full cycles. We need what is left over.']
        ],
        ok: '$80=3\\times26+2$.' },
      { q: 'So what is $u_{80}$?',
        opts: [
          ['$-\\dfrac12$', true],
          ['$1$', false, 'That is $u_1$. A remainder of $2$ means $u_{80}=u_2$.'],
          ['$-2$', false, 'That is $u_3$, for a remainder of $0$. Here the remainder is $2$.']
        ],
        ok: '$u_{80}=u_2=-\\dfrac12$. Check on one more term: $u_5=-\\dfrac1{1+1}=u_2$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 189):</b> calculate terms until the starting value comes back; the number of terms before that is the period $p$. Then $u_n=u_r$, where $r$ is the remainder of $n$ on division by $p$ (use $r=p$ if the remainder is $0$).'
  }
};
