window.HZ_STEPPERS = {
  t1: {
    title: 'How many whole numbers $n$ satisfy $-5\\lt n\\le3$?',
    steps: [
      {
        q: 'Look at the left end, $-5\\lt n$. What circle goes at $-5$ on the number line, and is $-5$ included?',
        opts: [
          ['Open circle; $-5$ is not included', true],
          ['Filled circle; $-5$ is included', false, 'The sign is $\\lt$ (strictly greater than $-5$), not $\\le$, so $-5$ itself is excluded.'],
          ['Open circle; $-5$ is included', false, 'An open circle marks a boundary number that is not part of the solution.']
        ],
        ok: 'Right: $-5\\lt n$ uses an open circle, so $-5$ is not allowed.'
      },
      {
        q: 'What is the smallest whole number $n$ greater than $-5$?',
        opts: [
          ['$-4$', true],
          ['$-5$', false, '$-5$ is excluded because the sign is $\\lt$, not $\\le$.'],
          ['$-6$', false, '$-6$ lies to the left of $-5$ on the number line, so $-6\\lt-5$.']
        ],
        ok: '$-4$ is the first whole number to the right of $-5$.'
      },
      {
        q: 'Now look at the right end, $n\\le3$. What is the largest whole number allowed?',
        opts: [
          ['$3$', true],
          ['$2$', false, 'The sign is $\\le$ (filled circle), so $3$ itself is allowed.'],
          ['$4$', false, '$4\\gt3$, which breaks $n\\le3$.']
        ],
        ok: 'Because $n\\le3$ has $\\le$, the largest whole number is $3$.'
      },
      {
        q: 'Count the whole numbers from $-4$ to $3$ inclusive using $\\text{largest}-\\text{smallest}+1$.',
        opts: [
          ['$8$', true],
          ['$7$', false, '$3-(-4)=7$ forgets the $+1$ needed to count both endpoints (including $0$).'],
          ['$9$', false, 'That would include $-5$ as well, which was excluded by the open circle.']
        ],
        ok: '$3-(-4)+1=8$ whole numbers: $-4,-3,-2,-1,0,1,2,3$.'
      },
      {
        q: 'Quick check: test $n=-5$ and $n=-4$ in $-5\\lt n\\le3$.',
        opts: [
          ['$n=-5$ fails; $n=-4$ works', true],
          ['Both $n=-5$ and $n=-4$ work', false, '$-5\\lt-5$ is false: a number is never strictly less than itself.'],
          ['Neither works', false, '$-5\\lt-4$ and $-4\\le3$ are both true, so $n=-4$ works.']
        ],
        ok: 'Checked: $-5$ is just outside and $-4$ is the first whole number inside.'
      }
    ],
    end: 'Done! <b>Method (Technique 120):</b> find the smallest and largest whole numbers allowed (skipping open-circle ends), then count $\\text{largest}-\\text{smallest}+1$.'
  },
  t2: {
    title: 'Solve $14-3x\\ge2$, and find the largest whole-number solution.',
    steps: [
      {
        q: 'Subtract $14$ from both sides of $14-3x\\ge2$. What do you get?',
        opts: [
          ['$-3x\\ge-12$', true],
          ['$3x\\ge-12$', false, 'The minus sign in front of $3x$ stays with $3x$: $14-3x-14=-3x$.'],
          ['$-3x\\le-12$', false, 'Subtracting a number from both sides never reverses the inequality sign.']
        ],
        ok: 'Subtracting $14$ leaves the direction unchanged: $-3x\\ge-12$.'
      },
      {
        q: 'Now divide both sides by $-3$. What happens to the $\\ge$ sign?',
        opts: [
          ['It reverses to $\\le$, giving $x\\le4$', true],
          ['It stays $\\ge$, giving $x\\ge4$', false, 'Dividing by a negative number reverses the inequality sign.'],
          ['It reverses to $\\le$, giving $x\\le-4$', false, '$-12\\div(-3)=+4$, not $-4$ (a negative divided by a negative is positive).']
        ],
        ok: 'Dividing by $-3\\lt0$ reverses $\\ge$ to $\\le$: $x\\le4$.'
      },
      {
        q: 'Check by the safe way: add $3x$ and subtract $2$ in $14-3x\\ge2$. Which inequality appears?',
        opts: [
          ['$12\\ge3x$', true],
          ['$16\\ge3x$', false, 'Subtract $2$ from $14$ (do not add): $14-2=12$.'],
          ['$12\\le3x$', false, 'Adding $3x$ and subtracting $2$ keeps the $\\ge$ sign pointing the same way.']
        ],
        ok: '$12\\ge3x$, so dividing by $+3$ gives $4\\ge x$, which is the same $x\\le4$.'
      },
      {
        q: 'Test $x=3$ and $x=5$ in the original inequality $14-3x\\ge2$.',
        opts: [
          ['$x=3$ gives $5\\ge2$ (true); $x=5$ gives $-1\\ge2$ (false)', true],
          ['$x=5$ gives $5\\ge2$ (true); $x=3$ gives $-1\\ge2$ (false)', false, 'At $x=5$, $14-3(5)=14-15=-1$, which is less than $2$.'],
          ['Both $x=3$ and $x=5$ make $14-3x\\ge2$ true', false, 'At $x=5$, $14-15=-1\\lt2$, so $x=5$ fails.']
        ],
        ok: 'Good: $x=3$ (below $4$) works and $x=5$ (above $4$) fails.'
      },
      {
        q: 'What is the largest whole number $x$ that satisfies $14-3x\\ge2$?',
        opts: [
          ['$4$', true],
          ['$3$', false, 'The sign is $\\le$, so the boundary $x=4$ gives $14-12=2\\ge2$ and is included.'],
          ['$5$', false, 'We just saw $x=5$ gives $-1\\lt2$, so $5$ is outside $x\\le4$.']
        ],
        ok: 'At $x=4$, $14-3(4)=2\\ge2$, so $4$ is the largest whole-number solution.'
      }
    ],
    end: 'Done! <b>Method (Technique 122):</b> reverse the inequality sign the moment you divide or multiply by a negative number (or move the $x$ term so its coefficient is positive), then test a value to confirm.'
  },
  t3: {
    title: 'Solve $-8\\le3x+4\\lt13$ and count its whole-number solutions.',
    steps: [
      {
        q: 'To isolate $3x$ in the middle of $-8\\le3x+4\\lt13$, what is the first step?',
        opts: [
          ['Subtract $4$ from all three parts', true],
          ['Subtract $4$ from the middle and right parts only', false, 'A double inequality links two inequalities: do the same operation to all three parts.'],
          ['Add $4$ to all three parts', false, 'To undo $+4$ in $3x+4$, subtract $4$ rather than adding $4$.']
        ],
        ok: 'Subtract $4$ from left, middle and right at once.'
      },
      {
        q: 'After subtracting $4$ from all three parts of $-8\\le3x+4\\lt13$, what do you get?',
        opts: [
          ['$-12\\le3x\\lt9$', true],
          ['$-4\\le3x\\lt9$', false, 'On the left, $-8-4=-12$, not $-4$ (that would be $-8+4$).'],
          ['$-12\\le3x\\lt17$', false, 'On the right, subtract $4$ from $13$: $13-4=9$, not $13+4$.']
        ],
        ok: '$-8-4=-12$ and $13-4=9$, giving $-12\\le3x\\lt9$.'
      },
      {
        q: 'Divide all three parts by $3$ (a positive number). What is the solved inequality?',
        opts: [
          ['$-4\\le x\\lt3$', true],
          ['$-4\\ge x\\gt3$', false, 'Dividing by $+3$ (positive) keeps both inequality signs pointing the same way.'],
          ['$-4\\lt x\\le3$', false, 'Keep each boundary sign in its place: $\\le$ stays on the left and $\\lt$ stays on the right.']
        ],
        ok: '$-4\\le x\\lt3$.'
      },
      {
        q: 'Test $x=0$ (inside $-4\\le x\\lt3$) in the original inequality $-8\\le3x+4\\lt13$.',
        opts: [
          ['$3(0)+4=4$, and $-8\\le4\\lt13$ is true', true],
          ['$3(0)+4=0$, and $-8\\le0\\lt13$ is true', false, '$3(0)+4=4$, not $0$.'],
          ['$x=0$ fails the left inequality', false, '$-8\\le4$ is true, so $x=0$ satisfies both parts.']
        ],
        ok: 'Checked: $x=0$ gives $4$, safely between $-8$ and $13$.'
      },
      {
        q: 'Which whole numbers satisfy $-4\\le x\\lt3$, and how many are there?',
        opts: [
          ['$-4,-3,-2,-1,0,1,2$ ($7$ numbers)', true],
          ['$-4,-3,-2,-1,0,1,2,3$ ($8$ numbers)', false, 'The right sign is $\\lt3$ (strict), so $3$ itself is excluded.'],
          ['$-3,-2,-1,0,1,2$ ($6$ numbers)', false, 'The left sign is $-4\\le x$, so $-4$ is included.']
        ],
        ok: 'From $-4$ up to $2$: $2-(-4)+1=7$ whole numbers.'
      }
    ],
    end: 'Done! <b>Method (Technique 124):</b> apply each inverse operation to all three parts (left, middle, right) at once, keeping each boundary sign accurate, and test a value in the middle.'
  },
  t4: {
    title: 'Solve $|2x-3|\\lt7$, and find how many whole numbers $x$ satisfy it.',
    steps: [
      {
        q: 'Rewrite $|2x-3|\\lt7$ without the absolute value bars.',
        opts: [
          ['$-7\\lt2x-3\\lt7$', true],
          ['$2x-3\\lt-7$ or $2x-3\\gt7$', false, 'An “or” split is for $\\gt7$ (distance greater than $7$); $\\lt7$ traps $2x-3$ between $-7$ and $7$.'],
          ['$0\\le2x-3\\lt7$', false, '$2x-3$ inside the bars can be negative (down to $-7$) and still have absolute value below $7$.']
        ],
        ok: 'Distance from $0$ less than $7$ means $-7\\lt2x-3\\lt7$.'
      },
      {
        q: 'Add $3$ to all three parts of $-7\\lt2x-3\\lt7$.',
        opts: [
          ['$-4\\lt2x\\lt10$', true],
          ['$-10\\lt2x\\lt4$', false, 'Add $3$ to undo $-3$ (do not subtract $3$): $-7+3=-4$ and $7+3=10$.'],
          ['$-4\\lt2x\\lt7$', false, 'Remember to add $3$ to the right part as well: $7+3=10$.']
        ],
        ok: '$-7+3=-4$ and $7+3=10$, so $-4\\lt2x\\lt10$.'
      },
      {
        q: 'Divide all three parts by $2$.',
        opts: [
          ['$-2\\lt x\\lt5$', true],
          ['$-2\\le x\\le5$', false, 'Both signs were strict ($\\lt$), so the endpoints $-2$ and $5$ stay excluded.'],
          ['$-4\\lt x\\lt5$', false, 'Divide the left end by $2$ as well: $-4\\div2=-2$.']
        ],
        ok: 'The solution interval is $-2\\lt x\\lt5$.'
      },
      {
        q: 'Which whole numbers lie strictly between $-2$ and $5$?',
        opts: [
          ['$-1,0,1,2,3,4$', true],
          ['$-2,-1,0,1,2,3,4,5$', false, 'Both ends have $\\lt$: at $x=-2$ and $x=5$, $|2x-3|=7$, which is not $\\lt7$.'],
          ['$0,1,2,3,4$', false, '$-1$ is also greater than $-2$: $|2(-1)-3|=|-5|=5\\lt7$.']
        ],
        ok: 'The whole-number solutions are $-1,0,1,2,3,4$.'
      },
      {
        q: 'How many whole-number solutions is that?',
        opts: [
          ['$6$', true],
          ['$7$', false, '$5-(-2)=7$ just subtracts the open ends. With both ends excluded, count from $-1$ to $4$: $4-(-1)+1=6$.'],
          ['$5$', false, '$4-(-1)=5$ forgets the $+1$: counting from $-1$ to $4$ inclusive gives $4-(-1)+1=6$ numbers.']
        ],
        ok: '$4-(-1)+1=6$ whole numbers.'
      }
    ],
    end: 'Done! <b>Method (Technique 127):</b> rewrite $|ax+b|\\lt c$ (with $c\\gt0$) as the double inequality $-c\\lt ax+b\\lt c$, then solve all three parts together.'
  },
  t5: {
    title: 'Given $5\\lt x\\lt11$ and $2\\lt y\\lt6$, find the tightest bounds on $x-y$.',
    steps: [
      {
        q: 'To make $x-y$ as large as possible, which ends of $5\\lt x\\lt11$ and $2\\lt y\\lt6$ do we pair?',
        opts: [
          ['Largest $x$ (near $11$) minus smallest $y$ (near $2$)', true],
          ['Largest $x$ (near $11$) minus largest $y$ (near $6$)', false, 'Subtracting a larger $y$ makes $x-y$ smaller, not larger.'],
          ['Smallest $x$ (near $5$) minus largest $y$ (near $6$)', false, 'That pairing makes $x-y$ as small as possible, not as large as possible.']
        ],
        ok: 'Biggest difference = upper limit of $x$ minus lower limit of $y$.'
      },
      {
        q: 'What upper bound on $x-y$ does that give?',
        opts: [
          ['$x-y\\lt9$', true],
          ['$x-y\\lt5$', false, '$11-6=5$ subtracts the two upper limits; when $x$ is near $11$ and $y$ is near $2$, $x-y$ approaches $9$.'],
          ['$x-y\\le9$', false, 'Both $x\\lt11$ and $y\\gt2$ are strict inequalities, so $x-y$ never reaches $9$.']
        ],
        ok: '$11-2=9$, so $x-y\\lt9$.'
      },
      {
        q: 'To make $x-y$ as small as possible, which ends do we pair, and what lower bound appears?',
        opts: [
          ['Smallest $x$ minus largest $y$: $5-6=-1$, so $-1\\lt x-y$', true],
          ['Smallest $x$ minus smallest $y$: $5-2=3$, so $3\\lt x-y$', false, 'Try $x=5.5$ and $y=5.5$ (both allowed): $x-y=0$, which is well below $3$.'],
          ['Largest $x$ minus largest $y$: $11-6=5$, so $5\\lt x-y$', false, 'Never subtract two inequalities directly; use smallest $x$ minus largest $y$.']
        ],
        ok: '$5-6=-1$, so $-1\\lt x-y$.'
      },
      {
        q: 'Combine the two bounds into one double inequality for $x-y$.',
        opts: [
          ['$-1\\lt x-y\\lt9$', true],
          ['$3\\lt x-y\\lt5$', false, 'Subtracting lower-minus-lower and upper-minus-upper misses most possible values of $x-y$.'],
          ['$-1\\le x-y\\le9$', false, 'Because the given inequalities for $x$ and $y$ are strict ($\\lt$), neither $-1$ nor $9$ can be reached.']
        ],
        ok: '$-1\\lt x-y\\lt9$.'
      },
      {
        q: 'Test $x=5.2$ and $y=5.8$ (both inside their ranges). What is $x-y$?',
        opts: [
          ['$-0.6$, which sits inside $-1\\lt x-y\\lt9$', true],
          ['$+0.6$, so $x-y$ is always positive', false, '$5.2-5.8=-0.6$ (negative), showing why the lower bound had to be $-1$.'],
          ['$y=5.8$ is not allowed by $2\\lt y\\lt6$', false, '$2\\lt5.8\\lt6$ is true, so $y=5.8$ is a valid value.']
        ],
        ok: 'Checked: $x-y=-0.6$ is negative and lies safely inside $(-1,9)$.'
      }
    ],
    end: 'Done! <b>Method (Technique 130):</b> never subtract inequalities directly — for $x-y$, the lower bound is (lower $x$ minus upper $y$) and the upper bound is (upper $x$ minus lower $y$).'
  }
};
