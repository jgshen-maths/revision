window.HZ_STEPPERS = {
  t1: {
    title: 'A geometric sequence has $u_3=28$ and $u_6=224$. Find $u_n$ and $u_9$.',
    steps: [
      { q: 'Going from term $3$ to term $6$, what do we multiply by?',
        opts: [
          ['$r^3$', true],
          ['$r^6$', false, 'Count the steps, not the end position: from term $3$ to term $6$ is $6-3=3$ steps.'],
          ['$3r$', false, 'Each step multiplies by $r$, so $3$ steps multiply by $r\\times r\\times r=r^3$.']
        ],
        ok: 'Three steps, so $u_6=u_3\\times r^3$ (Technique 162).' },
      { q: 'So $r^3=\\dfrac{224}{28}$. What is $r$?',
        opts: [
          ['$r=2$', true],
          ['$r=\\dfrac83$', false, '$r^3=8$ means $r\\times r\\times r=8$; do not divide $8$ by $3$.'],
          ['$r=196$', false, 'That is $224-28$. In a geometric sequence we divide terms, we do not subtract them.']
        ],
        ok: '$r^3=8$, so $r=2$.' },
      { q: 'Term $3$ is $a\\times r^2$. What is the first term $a$?',
        opts: [
          ['$a=7$', true],
          ['$a=14$', false, '$14$ is term $2$. Go back one more step: $14\\div2=7$.'],
          ['$a=24$', false, 'Going back means dividing by $r$, not subtracting.']
        ],
        ok: '$a=\\dfrac{28}{2^2}=7$.' },
      { q: 'Which is the $n$th term (Technique 161)?',
        opts: [
          ['$u_n=7\\times2^{n-1}$', true],
          ['$u_n=7\\times2^{n}$', false, 'Test $n=1$: this gives $14$, but $u_1=7$. The power is $n-1$.'],
          ['$u_n=2\\times7^{n-1}$', false, 'The first term goes in front, the ratio goes in the power.']
        ],
        ok: '$u_n=7\\times2^{n-1}$. Check: $u_3=7\\times4=28$ and $u_6=7\\times32=224$ &#10003;.' },
      { q: 'What is $u_9$?',
        opts: [
          ['$1792$', true],
          ['$3584$', false, 'That uses $2^9$. For term $9$ the power is $9-1=8$: $7\\times256$.'],
          ['$126$', false, 'That is $7\\times18$. Here we multiply by $2$ each step, so we need $2^8$.']
        ],
        ok: '$u_9=7\\times2^8=7\\times256=1792$.' }
    ],
    end: 'Done! <b>Method (Technique 162):</b> from term $p$ to term $q$ multiply by $r^{\\,q-p}$, so divide the two terms to find $r^{\\,q-p}$ and then $r$; work back to $a$ and write $u_n=a\\,r^{n-1}$.'
  },
  t2: {
    title: 'A town of $8000$ people grows by $5\\%$ every year.',
    steps: [
      { q: 'What do we multiply by each year (Technique 164)?',
        opts: [
          ['$1.05$', true],
          ['$0.05$', false, 'That is only the increase. The town keeps its $100\\%$ and adds $5\\%$: $1+0.05$.'],
          ['$1.5$', false, '$5\\%$ is $0.05$, not $0.5$.'],
          ['$0.95$', false, 'That is for a fall of $5\\%$. The town grows.']
        ],
        ok: 'The multiplier is $r=1+\\frac5{100}=1.05$.' },
      { q: 'Which gives the population after $n$ years?',
        opts: [
          ['$8000\\times1.05^{n}$', true],
          ['$8000+400n$', false, 'That adds the same $400$ every year. A percentage growth multiplies, so the increase grows too.'],
          ['$8000\\times1.05n$', false, 'Each year multiplies by $1.05$ again, so the $n$ goes in the power.']
        ],
        ok: 'After $n$ years: $8000\\times1.05^{n}$ (Theorem 68).' },
      { q: 'How many people are there after $3$ years?',
        opts: [
          ['$9261$', true],
          ['$9200$', false, 'That adds $400$ three times. Multiply three times: $8000\\times1.05^3$.'],
          ['$8400$', false, 'That is after $1$ year only.']
        ],
        ok: '$8000\\times1.05^3=8000\\times1.157625=9261$.' },
      { q: 'Keep multiplying (Technique 165). Year $4$ gives about $9724$. What about year $5$?',
        opts: [
          ['About $10210$', true],
          ['About $10124$', false, 'That adds the same $400$ again. Multiply year $4$ by $1.05$.'],
          ['About $9324$', false, 'The town grows, so year $5$ must be more than year $4$.']
        ],
        ok: '$9724.05\\times1.05\\approx10210$.' },
      { q: 'In which year does the population first pass $10000$?',
        opts: [
          ['Year $5$', true],
          ['Year $4$', false, 'At the end of year $4$ it is about $9724$, still below $10000$.'],
          ['Year $6$', false, 'Year $5$ already gives about $10210$, which is more than $10000$.']
        ],
        ok: 'Year $4$: $9724\\lt10000$; year $5$: $10210\\gt10000$. So year $5$.' }
    ],
    end: 'Done! <b>Method (Techniques 164 and 165):</b> turn the percentage into a multiplier ($1+\\frac p{100}$ for growth, $1-\\frac p{100}$ for decay), use $a\\times r^{n}$, and for a target multiply year by year until you first pass it.'
  },
  t3: {
    title: 'Find $2+10+50+\\dots+6250$.',
    steps: [
      { q: 'What are the first term $a$ and the ratio $r$?',
        opts: [
          ['$a=2$, $r=5$', true],
          ['$a=2$, $r=8$', false, '$8$ is the difference $10-2$. A geometric series uses the ratio $10\\div2$.'],
          ['$a=2$, $r=\\dfrac15$', false, 'Divide each term by the one before: $10\\div2=5$.']
        ],
        ok: '$a=2$ and $r=\\dfrac{10}2=5$.' },
      { q: 'How many terms are there? Use $2\\times5^{n-1}=6250$.',
        opts: [
          ['$6$', true],
          ['$5$', false, '$5^{n-1}=3125=5^5$ gives $n-1=5$, so $n=6$. Do not stop at the power.'],
          ['$3125$', false, 'That is $6250\\div2$, not the number of terms.']
        ],
        ok: '$5^{n-1}=3125=5^5$, so $n-1=5$ and $n=6$.' },
      { q: 'Which formula do we use (Theorem 69)?',
        opts: [
          ['$S_n=\\dfrac{a(r^n-1)}{r-1}$', true],
          ['$S_n=\\dfrac n2(a+l)$', false, 'That is the arithmetic series formula. This series multiplies by $5$ each time.'],
          ['$S_n=a(r^n-1)$', false, 'You must also divide by $r-1$.']
        ],
        ok: '$S_6=\\dfrac{2(5^6-1)}{5-1}$.' },
      { q: 'What is the sum?',
        opts: [
          ['$7812$', true],
          ['$31248$', false, 'That forgets to divide by $r-1=4$.'],
          ['$1562$', false, 'That uses $n=5$. There are $6$ terms.']
        ],
        ok: '$\\dfrac{2\\times15624}{4}=7812$.' },
      { q: 'Check by adding: $2+10+50+250+1250+6250$. Does it agree?',
        opts: [
          ['Yes, $7812$', true],
          ['No, it is $7810$', false, 'Add again: the last digits are $2,0,0,0,0,0$, so the sum ends in $2$.']
        ],
        ok: '$2+10+50+250+1250+6250=7812$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 167):</b> find $a$ and $r$, count the terms $n$ with $u_n=a\\,r^{n-1}$, then use $S_n=\\dfrac{a(r^n-1)}{r-1}$.'
  },
  t4: {
    title: 'Find $x$ so that $x+1,\\ x+7,\\ 4x+4$ are consecutive terms of a geometric sequence.',
    steps: [
      { q: 'Which equation do the three terms give (Theorem 70)?',
        opts: [
          ['$(x+7)^2=(x+1)(4x+4)$', true],
          ['$2(x+7)=(x+1)+(4x+4)$', false, 'That is the rule for an arithmetic sequence. For a geometric one, middle squared $=$ product of the outer two.'],
          ['$(x+7)^2=(x+1)+(4x+4)$', false, 'Multiply the outer two terms; do not add them.']
        ],
        ok: 'Middle squared equals the product of the outer two: $b^2=ac$.' },
      { q: 'Expand and tidy up. Which equation do you get?',
        opts: [
          ['$x^2-2x-15=0$', true],
          ['$x^2+2x-15=0$', false, 'Collect everything on the right: $8x-14x=-6x$, so $3x^2-6x-45=0$, then divide by $3$.'],
          ['$x^2+49=4x^2+4$', false, '$(x+7)^2$ is $x^2+14x+49$: do not forget the middle term.']
        ],
        ok: '$x^2+14x+49=4x^2+8x+4$, so $3x^2-6x-45=0$, that is $x^2-2x-15=0$.' },
      { q: 'Solve $x^2-2x-15=0$.',
        opts: [
          ['$x=5$ or $x=-3$', true],
          ['$x=-5$ or $x=3$', false, 'Check: $(-5)^2-2(-5)-15=20$, not $0$. The factors are $(x-5)(x+3)$.'],
          ['$x=15$ only', false, 'Factorise: $(x-5)(x+3)=0$.']
        ],
        ok: '$(x-5)(x+3)=0$, so $x=5$ or $x=-3$.' },
      { q: 'Check $x=5$. What are the terms?',
        opts: [
          ['$6,\\ 12,\\ 24$, ratio $2$', true],
          ['$5,\\ 7,\\ 4$', false, 'Put $x=5$ into each expression: $5+1$, $5+7$, $4\\times5+4$.']
        ],
        ok: '$6,12,24$ is geometric with ratio $2$ &#10003;.' },
      { q: 'Check $x=-3$: the terms are $-2,\\ 4,\\ -8$. Do we keep it?',
        opts: [
          ['Yes, ratio $-2$', true],
          ['No, the terms must be positive', false, 'The question does not ask for positive terms, and a ratio may be negative.'],
          ['No, $4$ is not between $-2$ and $-8$', false, 'Geometric terms with a negative ratio change sign. Check the ratio: $4\\div(-2)=-8\\div4=-2$.']
        ],
        ok: '$-2,4,-8$ has ratio $-2$ &#10003;. Both $x=5$ and $x=-3$ work.' }
    ],
    end: 'Done! <b>Method (Technique 170):</b> set the middle term squared equal to the product of the outer two, solve the equation, then check every solution by finding the terms and the ratio.'
  },
  t5: {
    title: 'Work out $\\dfrac{5^6-1}{5^2-1}$ without a calculator.',
    steps: [
      { q: 'Write $5^6$ as a power of $5^2$. What is it?',
        opts: [
          ['$(5^2)^3=25^3$', true],
          ['$(5^2)^4$', false, '$(5^2)^4=5^8$. We need $2\\times3=6$.'],
          ['$25^6$', false, '$25^6=5^{12}$, which is far too big.']
        ],
        ok: 'Put $a=5^2=25$: then $5^6-1=a^3-1$ and $5^2-1=a-1$.' },
      { q: 'Theorem 71 gives $a^3-1=(a-1)(\\dots)$. What is in the bracket?',
        opts: [
          ['$a^2+a+1$', true],
          ['$a^2+1$', false, 'Do not skip a power: the bracket is $a^2+a+1$.'],
          ['$a^2$', false, 'Check with $a=2$: $2^3-1=7$, but $(2-1)\\times4=4$.']
        ],
        ok: '$a^3-1=(a-1)(a^2+a+1)$, so the quotient is $a^2+a+1$.' },
      { q: 'With $a=25$, what is $a^2+a+1$?',
        opts: [
          ['$651$', true],
          ['$626$', false, 'You left out the middle term $a=25$.'],
          ['$650$', false, 'Do not forget the $+1$ at the end.']
        ],
        ok: '$625+25+1=651$.' },
      { q: 'Check: $5^6-1=15624$. Is $24\\times651$ equal to it?',
        opts: [
          ['Yes, $24\\times651=15624$', true],
          ['No, it is $15600$', false, 'Work it out: $24\\times651=24\\times650+24=15600+24=15624$.']
        ],
        ok: '$24\\times651=15624=5^6-1$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 174):</b> to divide $b^{km}-1$ by $b^k-1$, put $a=b^k$, so the top is $a^m-1$ and the bottom is $a-1$; Theorem 71 then gives the quotient $a^{m-1}+\\dots+a+1$, and multiplying back checks it.'
  }
};
