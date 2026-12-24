window.HZ_STEPPERS = {
  t1: {
    title: 'Solve $x^2-4x-12\\lt0$, and count its whole-number solutions.',
    steps: [
      {
        q: 'Factorise $x^2-4x-12$ to find the two roots where $x^2-4x-12=0$.',
        opts: [
          ['$(x-6)(x+2)=0$, so roots $-2$ and $6$', true],
          ['$(x+6)(x-2)=0$, so roots $-6$ and $2$', false, '$(x+6)(x-2)=x^2+4x-12$, which gives $+4x$ instead of $-4x$.'],
          ['$(x-4)(x-3)=0$, so roots $3$ and $4$', false, '$(-4)\\times(-3)=+12$, not $-12$, and $-4-3=-7$, not $-4$.']
        ],
        ok: '$x^2-4x-12=(x-6)(x+2)$, so the curve crosses the $x$-axis at $-2$ and $6$.'
      },
      {
        q: 'Does the parabola $y=x^2-4x-12$ open upwards or downwards, and where is it below the $x$-axis ($\\lt0$)?',
        opts: [
          ['Opens upwards ($a=1\\gt0$), so below the axis between the roots', true],
          ['Opens upwards ($a=1\\gt0$), so below the axis outside the roots', false, 'An upward U-shaped parabola dips below the $x$-axis between its two roots and rises above it outside.'],
          ['Opens downwards ($a\\lt0$), so below the axis outside the roots', false, 'The coefficient of $x^2$ is $+1\\gt0$, not negative, so the parabola opens upwards.']
        ],
        ok: 'Because $a=1\\gt0$, $y\\lt0$ lies between the two roots.'
      },
      {
        q: 'Write the solution interval for $x^2-4x-12\\lt0$.',
        opts: [
          ['$-2\\lt x\\lt6$', true],
          ['$-2\\le x\\le6$', false, 'The inequality is strict ($\\lt0$), so the roots $-2$ and $6$ (where the value is $0$) are excluded.'],
          ['$x\\lt-2$ or $x\\gt6$', false, 'Outside the roots is where $x^2-4x-12\\gt0$, not $\\lt0$.']
        ],
        ok: '$-2\\lt x\\lt6$.'
      },
      {
        q: 'Test $x=0$ (between $-2$ and $6$) in $x^2-4x-12\\lt0$.',
        opts: [
          ['$0-0-12=-12\\lt0$, which confirms the middle interval', true],
          ['$0-0-12=+12\\gt0$, so $0$ fails', false, 'The constant term is $-12$, so at $x=0$ the expression equals $-12\\lt0$.'],
          ['$x=0$ is outside $-2\\lt x\\lt6$', false, '$-2\\lt0\\lt6$ is true, so $x=0$ lies inside the interval.']
        ],
        ok: 'Checked: $x=0$ gives $-12\\lt0$.'
      },
      {
        q: 'How many whole numbers $x$ satisfy $-2\\lt x\\lt6$?',
        opts: [
          ['$7$ (from $-1$ to $5$)', true],
          ['$9$ (from $-2$ to $6$)', false, 'Both $-2$ and $6$ make the quadratic equal to $0$, not $\\lt0$, so exclude both endpoints.'],
          ['$6$ (from $0$ to $5$)', false, 'Do not miss $-1$: $(-1)^2-4(-1)-12=1+4-12=-7\\lt0$.']
        ],
        ok: '$-1,0,1,2,3,4,5$ gives $5-(-1)+1=7$ whole numbers.'
      }
    ],
    end: 'Done! <b>Method (Technique 133):</b> move everything to one side, find the roots, check whether the parabola opens up ($a\\gt0$) or down ($a\\lt0$), and pick between or outside the roots.'
  },
  t2: {
    title: 'Solve $(x+3)(x-1)(x-5)\\le0$ with a sign table.',
    steps: [
      {
        q: 'List the roots of $(x+3)(x-1)(x-5)=0$ in increasing order.',
        opts: [
          ['$-3,\\ 1,\\ 5$', true],
          ['$3,\\ -1,\\ -5$', false, 'Set each factor to $0$: $x+3=0$ gives $x=-3$, $x-1=0$ gives $x=1$, and $x-5=0$ gives $x=5$.'],
          ['$1,\\ -3,\\ 5$', false, 'Put them in increasing order from left to right on the number line: $-3\\lt1\\lt5$.']
        ],
        ok: 'The three roots divide the line at $-3$, $1$ and $5$.'
      },
      {
        q: 'On the far right ($x\\gt5$, e.g. $x=6$), what is the sign of $(x+3)(x-1)(x-5)$?',
        opts: [
          ['Positive ($+$)', true],
          ['Negative ($-$)', false, 'For $x=6$, all three factors $(9)(5)(1)$ are positive, so their product is positive.'],
          ['Zero ($0$)', false, 'The product is $0$ only at the roots $-3$, $1$ and $5$.']
        ],
        ok: 'For $x\\gt5$, every factor is positive, so the rightmost region is $+$.'
      },
      {
        q: 'Move left across the simple roots $5$, $1$, $-3$ (each has exponent $1$, odd). What are the signs on $(-\\infty,-3)$, $(-3,1)$, $(1,5)$, $(5,\\infty)$?',
        opts: [
          ['$-,\\ +,\\ -,\\ +$', true],
          ['$+,\\ -,\\ +,\\ -$', false, 'The rightmost region $(5,\\infty)$ is $+$, so reading left-to-right ends with $+$, not $-$.'],
          ['$-,\\ -,\\ +,\\ +$', false, 'Every factor has odd exponent $1$, so the sign flips at every one of the three roots.']
        ],
        ok: 'Flipping at each root from right to left gives $-,\\ +,\\ -,\\ +$ from left to right.'
      },
      {
        q: 'Pick the regions where $(x+3)(x-1)(x-5)\\le0$ (negative or zero).',
        opts: [
          ['$x\\le-3$ or $1\\le x\\le5$', true],
          ['$-3\\le x\\le1$ or $x\\ge5$', false, 'Those are the $+$ regions where the product is $\\ge0$, not $\\le0$.'],
          ['$x\\lt-3$ or $1\\lt x\\lt5$', false, 'Because the inequality is $\\le0$, the roots $-3$, $1$ and $5$ (where the product equals $0$) are included.']
        ],
        ok: '$x\\le-3$ or $1\\le x\\le5$.'
      },
      {
        q: 'Check with two test points: $x=0$ and $x=2$.',
        opts: [
          ['At $x=0$, $(3)(-1)(-5)=+15\\gt0$ (excluded); at $x=2$, $(5)(1)(-3)=-15\\le0$ (included)', true],
          ['At $x=0$, $(3)(-1)(-5)=-15\\le0$ (included)', false, 'Two negative factors multiply to a positive: $(-1)\\times(-5)=+5$, so $(3)(+5)=+15\\gt0$.'],
          ['Both $x=0$ and $x=2$ make the product negative', false, 'At $x=0$ there are two negative factors, making $+15\\gt0$.']
        ],
        ok: 'Checked: $x=0$ is positive (outside) and $x=2$ is negative (inside $1\\le x\\le5$).'
      }
    ],
    end: 'Done! <b>Method (Technique 135):</b> list the roots in increasing order, start on the right with the leading sign, flip at each root of odd multiplicity, and include roots when the sign is $\\le$ or $\\ge$.'
  },
  t3: {
    title: 'For how many whole numbers $k$ is $x^2+kx+25\\gt0$ for every real $x$?',
    steps: [
      {
        q: 'The parabola $y=x^2+kx+25$ opens upwards ($a=1\\gt0$). When is it strictly above the $x$-axis for every real $x$?',
        opts: [
          ['When it has no real roots, so $\\Delta\\lt0$', true],
          ['When it touches or misses the axis, so $\\Delta\\le0$', false, 'If $\\Delta=0$, the parabola touches $y=0$ at one point, which breaks the strict $\\gt0$ condition there.'],
          ['When it has two distinct roots, so $\\Delta\\gt0$', false, 'If $\\Delta\\gt0$, the parabola dips below the $x$-axis between its two roots.']
        ],
        ok: 'Always strictly positive requires $a\\gt0$ and $\\Delta\\lt0$.'
      },
      {
        q: 'Write down the discriminant $\\Delta=b^2-4ac$ of $x^2+kx+25$.',
        opts: [
          ['$k^2-100$', true],
          ['$k^2-25$', false, 'Remember the factor of $4$ in $b^2-4ac$: $4\\times1\\times25=100$.'],
          ['$k^2+100$', false, 'Here $a=1$ and $c=+25$, so $-4ac=-100$, not $+100$.']
        ],
        ok: '$\\Delta=k^2-4(1)(25)=k^2-100$.'
      },
      {
        q: 'Solve $k^2-100\\lt0$ for $k$.',
        opts: [
          ['$-10\\lt k\\lt10$', true],
          ['$k\\lt10$', false, 'Try $k=-12$: $(-12)^2-100=44\\gt0$, so $k$ cannot go below $-10$ either.'],
          ['$k\\lt-10$ or $k\\gt10$', false, '$(k-10)(k+10)\\lt0$ holds between the roots $-10$ and $10$, not outside.']
        ],
        ok: '$(k-10)(k+10)\\lt0$ gives $-10\\lt k\\lt10$.'
      },
      {
        q: 'Check the boundary $k=10$: is $x^2+10x+25\\gt0$ true for every real $x$?',
        opts: [
          ['No: $x^2+10x+25=(x+5)^2$, which equals $0$ at $x=-5$', true],
          ['Yes: $(x+5)^2$ is always strictly greater than $0$', false, 'At $x=-5$, $(-5+5)^2=0$, and $0\\gt0$ is false.'],
          ['No: $(x+5)^2$ becomes negative at $x=-5$', false, 'A square is never negative, but it does hit $0$ at $x=-5$.']
        ],
        ok: 'Good check: $k=10$ (and $k=-10$) allows $y=0$, so both endpoints must be excluded.'
      },
      {
        q: 'How many whole numbers $k$ satisfy $-10\\lt k\\lt10$?',
        opts: [
          ['$19$ (from $-9$ to $9$)', true],
          ['$21$ (from $-10$ to $10$)', false, '$-10$ and $10$ are excluded because $\\Delta\\lt0$ is strict.'],
          ['$18$ (forgetting $k=0$)', false, 'Include $k=0$ (where $x^2+25\\ge25\\gt0$): $9-(-9)+1=19$ whole numbers.']
        ],
        ok: 'From $-9$ to $9$ inclusive: $9-(-9)+1=19$ whole numbers.'
      }
    ],
    end: 'Done! <b>Method (Technique 138):</b> for $ax^2+bx+c\\gt0$ for every real $x$, require $a\\gt0$ and $\\Delta=b^2-4ac\\lt0$ (use $\\Delta\\le0$ when $\\ge0$ allows touching the axis).'
  },
  t4: {
    title: 'Solve $\\dfrac{x+5}{x-1}\\ge2$, and count its whole-number solutions.',
    steps: [
      {
        q: 'Why must we NOT start by multiplying both sides of $\\dfrac{x+5}{x-1}\\ge2$ by $x-1$?',
        opts: [
          ['Because $x-1$ can be positive or negative, so we do not know whether the sign reverses', true],
          ['Because fractions can never be multiplied by an expression', false, 'You may multiply an equation by $x-1$ (for $x\\ne1$); in an inequality the unknown sign of $x-1$ is the problem.'],
          ['Because $x-1$ is always negative', false, '$x-1$ is positive for $x\\gt1$ and negative for $x\\lt1$.']
        ],
        ok: 'Never cross-multiply an inequality by an expression whose sign can change; move everything to one side instead.'
      },
      {
        q: 'Subtract $2$ and combine $\\dfrac{x+5}{x-1}-2\\ge0$ into a single fraction.',
        opts: [
          ['$\\dfrac{7-x}{x-1}\\ge0$', true],
          ['$\\dfrac{3-x}{x-1}\\ge0$', false, '$-2(x-1)=-2x+2$, not $-2x-2$: so $x+5-2x+2=7-x$.'],
          ['$\\dfrac{x+3}{x-1}\\ge0$', false, 'Put $2$ over the common denominator $x-1$: $2=\\dfrac{2x-2}{x-1}$, not $\\dfrac{2}{x-1}$.']
        ],
        ok: '$\\dfrac{x+5-2(x-1)}{x-1}=\\dfrac{7-x}{x-1}\\ge0$.'
      },
      {
        q: 'What are the critical values of $\\dfrac{7-x}{x-1}$, and which one is never allowed?',
        opts: [
          ['$1$ and $7$; $x=1$ is never allowed (denominator zero), $x=7$ is allowed', true],
          ['$1$ and $7$; both $x=1$ and $x=7$ are allowed because of $\\ge$', false, 'At $x=1$ the denominator $x-1$ is $0$, so the fraction is undefined and $x=1$ is never allowed.'],
          ['$-1$ and $-7$; $x=-1$ is never allowed', false, '$x-1=0$ at $x=+1$, and $7-x=0$ at $x=+7$.']
        ],
        ok: 'Critical values $1$ (open, excluded) and $7$ (filled, included).'
      },
      {
        q: 'Check the signs of $\\dfrac{7-x}{x-1}$ on $(-\\infty,1)$, $(1,7)$ and $(7,\\infty)$, and write the solution.',
        opts: [
          ['Signs $-,\\ +,\\ -$, so $1\\lt x\\le7$', true],
          ['Signs $+,\\ -,\\ +$, so $x\\lt1$ or $x\\ge7$', false, 'Notice $7-x$ has $-x$: for $x=8\\gt7$, $\\dfrac{7-8}{8-1}=\\dfrac{-1}{7}\\lt0$, so the rightmost region is $-$.'],
          ['Signs $-,\\ +,\\ -$, so $1\\le x\\le7$', false, 'Exclude $x=1$ where the denominator is zero: write $1\\lt x\\le7$.']
        ],
        ok: 'The fraction is $\\ge0$ for $1\\lt x\\le7$.'
      },
      {
        q: 'Test $x=3$ in $\\dfrac{x+5}{x-1}\\ge2$, and count the whole numbers in $1\\lt x\\le7$.',
        opts: [
          ['At $x=3$, $\\dfrac{8}{2}=4\\ge2$ (true); $6$ whole numbers ($2,3,4,5,6,7$)', true],
          ['At $x=3$, $\\dfrac{8}{2}=4\\ge2$ (true); $7$ whole numbers ($1$ to $7$)', false, '$x=1$ makes the denominator $0$, so whole numbers start at $2$: $7-2+1=6$.'],
          ['At $x=3$, $\\dfrac{8}{2}=4\\ge2$ (true); $5$ whole numbers ($2$ to $6$)', false, 'At $x=7$, $\\dfrac{12}{6}=2\\ge2$ works, so $7$ is included.']
        ],
        ok: '$2,3,4,5,6,7$: $6$ whole-number solutions.'
      }
    ],
    end: 'Done! <b>Method (Technique 142):</b> move all terms to one side and combine over a common denominator (never cross-multiply by an unknown expression), then use a sign table and exclude denominator zeros.'
  },
  t5: {
    title: 'Eight real numbers lie in $[1,4]$ and have sum $17$. Find the greatest possible sum of their squares.',
    steps: [
      {
        q: 'For any number $x_i$ with $1\\le x_i\\le4$, which product is guaranteed to be $\\ge0$ (the chord trick)?',
        opts: [
          ['$(x_i-1)(4-x_i)\\ge0$', true],
          ['$(x_i-1)(x_i-4)\\ge0$', false, 'Between $1$ and $4$, $x_i-1\\ge0$ while $x_i-4\\le0$, so $(x_i-1)(x_i-4)$ is $\\le0$, not $\\ge0$.'],
          ['$(x_i+1)(4+x_i)\\ge0$', false, 'Use the endpoints $1$ and $4$ so that equality holds at $x_i=1$ and $x_i=4$.']
        ],
        ok: 'Since $x_i-1\\ge0$ and $4-x_i\\ge0$, their product $(x_i-1)(4-x_i)\\ge0$.'
      },
      {
        q: 'Expand $(x_i-1)(4-x_i)\\ge0$ and rearrange to bound $x_i^2$.',
        opts: [
          ['$x_i^2\\le5x_i-4$', true],
          ['$x_i^2\\le5x_i+4$', false, '$(x_i-1)(4-x_i)=-x_i^2+5x_i-4\\ge0$, so moving $x_i^2$ gives $x_i^2\\le5x_i-4$ (minus $4$).'],
          ['$x_i^2\\le3x_i-4$', false, 'The middle term is $4x_i+x_i=5x_i$ (sum of the endpoints $1+4=5$), not $4-1=3$.']
        ],
        ok: '$-x_i^2+5x_i-4\\ge0$ rearranges to $x_i^2\\le5x_i-4$.'
      },
      {
        q: 'Add $x_i^2\\le5x_i-4$ over all $8$ numbers, using $\\sum x_i=17$.',
        opts: [
          ['$\\sum x_i^2\\le5(17)-8(4)=53$', true],
          ['$\\sum x_i^2\\le5(17)-4=81$', false, 'There are $8$ inequalities being added, so $-4$ is added $8$ times: $-8\\times4=-32$.'],
          ['$\\sum x_i^2\\le5(17)+8(4)=117$', false, 'Keep the minus sign on $-4$: $85-32=53$.']
        ],
        ok: '$5\\times17-8\\times4=85-32=53$.'
      },
      {
        q: 'Check if $53$ is reached (Technique 146): if $k$ numbers are $4$ and $8-k$ numbers are $1$, solve $4k+1(8-k)=17$.',
        opts: [
          ['$3k+8=17$, so $k=3$ (a whole number from $0$ to $8$: the bound is reached)', true],
          ['$4k+8=17$, so $k=\\dfrac94$ (not reached)', false, 'Combine $4k+(8-k)=3k+8$, not $4k+8$.'],
          ['$3k=17$, so $k=\\dfrac{17}3$ (not reached)', false, '$1(8-k)=8-k$: keep the $+8$ as well as the $-k$, so $4k+8-k=3k+8=17$.']
        ],
        ok: '$k=3$ fours and $8-3=5$ ones.'
      },
      {
        q: 'Verify three $4$s and five $1$s directly: what are their sum and sum of squares?',
        opts: [
          ['Sum $3(4)+5(1)=17$; sum of squares $3(16)+5(1)=53$', true],
          ['Sum $17$; sum of squares $3(16)+5(0)=48$', false, '$1^2=1$, so the five $1$s contribute $5\\times1=5$ to the sum of squares: $48+5=53$.'],
          ['Sum $17$; sum of squares $17^2=289$', false, 'Square each number before adding: $3(4^2)+5(1^2)=53$.']
        ],
        ok: 'Verified: three $4$s and five $1$s lie in $[1,4]$, sum to $17$, and achieve $\\sum x_i^2=53$.'
      }
    ],
    end: 'Done! <b>Method (Techniques 145 &amp; 146):</b> expand $(x_i-p)(q-x_i)\\ge0$ to $x_i^2\\le(p+q)x_i-pq$, sum across all $n$ numbers, and solve $kq+(n-k)p=S$ to verify that a whole number $k$ achieves the bound.'
  }
};
