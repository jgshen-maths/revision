window.HZ_STEPPERS = {
  t1: {
    title: 'Does the point $(3,-4)$ belong to the set $\\{(x,y):y=5-3x\\}$?',
    steps: [
      { q: 'In the point $(3,-4)$, which number is $x$ and which is $y$?',
        opts: [
          ['$x=3$ and $y=-4$', true],
          ['$x=-4$ and $y=3$', false, 'An ordered pair is written $(x,y)$: the <b>first</b> number is $x$, the second is $y$.']
        ],
        ok: 'The first coordinate is $x=3$, the second is $y=-4$.' },
      { q: 'Put $x=3$ into the rule $y=5-3x$. What $y$ does the rule give?',
        opts: [
          ['$y=-4$', true],
          ['$y=6$', false, '$3\\times3=9$, and $5-9=-4$. Do the multiplication before the subtraction.'],
          ['$y=14$', false, 'The rule <b>subtracts</b> $3x$: $5-9$, not $5+9$.']
        ],
        ok: '$5-3\\times3=5-9=-4$.' },
      { q: 'Compare: the rule gives $y=-4$, and the point has $y=-4$. Is the point in the set?',
        opts: [
          ['Yes, the two $y$-values agree', true],
          ['No', false, 'A point belongs to the set exactly when its $y$ equals the $y$ the rule gives. Here both are $-4$.']
        ],
        ok: 'Yes: $(3,-4)$ belongs to the set (Technique 251).' },
      { q: 'Now swap the coordinates. Does $(-4,3)$ belong to the same set?',
        opts: [
          ['No: the rule gives $5-3(-4)=17$, not $3$', true],
          ['Yes, it uses the same two numbers', false, 'Order matters in an ordered pair. With $x=-4$ the rule gives $5+12=17\\ne3$.']
        ],
        ok: '$5-3(-4)=17\\ne3$, so $(-4,3)$ is <b>not</b> in the set.' }
    ],
    end: 'Done! <b>Method (Technique 251):</b> read $x$ (first) and $y$ (second) from the point, put $x$ into the rule, and compare the result with the point&rsquo;s $y$. Equal means the point is in the set; different means it is not. Never swap the coordinates.'
  },
  t2: {
    title: 'Find the gradient of the line through $(-1,7)$ and $(3,-9)$.',
    steps: [
      { q: 'Find the rise $y_2-y_1$, going from $(-1,7)$ to $(3,-9)$.',
        opts: [
          ['$-16$', true],
          ['$-2$', false, '$-9-7$ is $-16$: you go down $7$ to reach $0$, then down $9$ more.'],
          ['$16$', false, 'The $y$-value goes <b>down</b> from $7$ to $-9$, so the rise is negative.']
        ],
        ok: 'Rise $=-9-7=-16$.' },
      { q: 'Find the run $x_2-x_1$, in the same order.',
        opts: [
          ['$4$', true],
          ['$2$', false, '$3-(-1)=3+1=4$. Subtracting a negative adds.'],
          ['$-4$', false, 'Take the $x$-values in the same order as the $y$-values: $3-(-1)=4$.']
        ],
        ok: 'Run $=3-(-1)=4$.' },
      { q: 'Divide rise by run. What is the gradient?',
        opts: [
          ['$-4$', true],
          ['$-\\dfrac14$', false, 'Gradient is rise over run, $\\dfrac{-16}{4}$, not run over rise.'],
          ['$4$', false, 'The rise is negative, so the gradient is negative.']
        ],
        ok: '$m=\\dfrac{-16}{4}=-4$ (Technique 252).' },
      { q: 'Check: does a gradient of $-4$ fit the two points?',
        opts: [
          ['Yes: going right, the line goes down, so the gradient is negative', true],
          ['No, a line through a point with $y=7$ must go up', false, 'Look at both points: $y$ falls from $7$ to $-9$ as $x$ grows, so the line goes down.']
        ],
        ok: 'The line falls from left to right, so a negative gradient is right. The gradient is $-4$.' }
    ],
    end: 'Done! <b>Method (Technique 252):</b> subtract the $y$-values to get the rise and the $x$-values in the same order to get the run, then divide: $m=\\dfrac{y_2-y_1}{x_2-x_1}$. Check the sign: a line going down to the right has a negative gradient.'
  },
  t3: {
    title: 'Write $5x+2y=14$ in the form $y=mx+c$. State its gradient and $y$-intercept.',
    steps: [
      { q: 'First get the $y$ term alone. What do you do to both sides?',
        opts: [
          ['Subtract $5x$: $2y=14-5x$', true],
          ['Divide by $5$', false, 'First move the $x$ term away from the $y$ term. Dividing comes after.'],
          ['Subtract $2$: $5x+y=12$', false, 'The $2$ multiplies $y$, so you cannot subtract it. Move $5x$ first.']
        ],
        ok: '$2y=14-5x$.' },
      { q: 'Now divide both sides by $2$. What is $y$?',
        opts: [
          ['$y=7-2.5x$', true],
          ['$y=7-5x$', false, 'Divide <b>every</b> term by $2$, also $5x$: $5x\\div2=2.5x$.'],
          ['$y=12-5x$', false, 'Dividing by $2$ is not the same as subtracting $2$: $14\\div2=7$.']
        ],
        ok: '$y=7-2.5x$, which is $y=-2.5x+7$ (Technique 257).' },
      { q: 'Read off the gradient $m$ and the $y$-intercept $c$.',
        opts: [
          ['$m=-2.5$ and $c=7$', true],
          ['$m=5$ and $c=14$', false, 'You can only read $m$ and $c$ once the equation is in the form $y=mx+c$.'],
          ['$m=7$ and $c=-2.5$', false, '$m$ is the number in front of $x$; $c$ is the number on its own.']
        ],
        ok: '$m=-2.5$ and $c=7$ (Technique 256).' },
      { q: 'Check with a point. On $y=-2.5x+7$, $x=2$ gives $y=2$. Does $(2,2)$ fit $5x+2y=14$?',
        opts: [
          ['Yes: $5(2)+2(2)=14$', true],
          ['No', false, '$5\\times2+2\\times2=10+4=14$. It fits.']
        ],
        ok: '$10+4=14$, so the rearranged equation describes the same line.' }
    ],
    end: 'Done! <b>Method (Technique 257):</b> move the $x$ term to the other side, then divide every term by the number in front of $y$. Read $m$ (in front of $x$) and $c$ (the number on its own), and check one point in the original equation.'
  },
  t4: {
    title: 'Find the equation of the line through $(2,-1)$ and $(6,15)$.',
    steps: [
      { q: 'First find the gradient.',
        opts: [
          ['$m=4$', true],
          ['$m=\\dfrac14$', false, 'Rise over run: $\\dfrac{15-(-1)}{6-2}=\\dfrac{16}4$, not $\\dfrac4{16}$.'],
          ['$m=3.5$', false, '$15-(-1)=16$, not $14$. Subtracting $-1$ adds $1$.']
        ],
        ok: '$m=\\dfrac{15-(-1)}{6-2}=\\dfrac{16}{4}=4$.' },
      { q: 'Write $y=4x+c$ and put in the point $(2,-1)$. What is $c$?',
        opts: [
          ['$c=-9$', true],
          ['$c=7$', false, '$-1=8+c$ means $c=-1-8=-9$.'],
          ['$c=-1$', false, '$-1$ is the $y$-value at $x=2$, not at $x=0$. Solve $-1=4(2)+c$.']
        ],
        ok: '$-1=4\\times2+c$, so $c=-9$.' },
      { q: 'Write the equation.',
        opts: [
          ['$y=4x-9$', true],
          ['$y=-9x+4$', false, 'The gradient goes in front of $x$: $y=mx+c$ with $m=4$, $c=-9$.']
        ],
        ok: '$y=4x-9$ (Technique 261).' },
      { q: 'Check with the other point $(6,15)$.',
        opts: [
          ['$4(6)-9=15$ &#10003;', true],
          ['It does not fit', false, '$4\\times6=24$ and $24-9=15$. It fits.']
        ],
        ok: '$24-9=15$, so both points lie on $y=4x-9$.' }
    ],
    end: 'Done! <b>Method (Technique 261):</b> find the gradient from the two points, put one point into $y=mx+c$ to find $c$, write the equation, then check it with the <b>other</b> point.'
  },
  t5: {
    title: 'How many lattice points (including both ends) lie on the segment from $(0,0)$ to $(18,24)$?',
    steps: [
      { q: 'How far does the segment go across and up?',
        opts: [
          ['$18$ across and $24$ up', true],
          ['$24$ across and $18$ up', false, 'Across is the change in $x$ ($0$ to $18$); up is the change in $y$ ($0$ to $24$).']
        ],
        ok: 'Across $18$, up $24$.' },
      { q: 'What is the highest common factor of $18$ and $24$?',
        opts: [
          ['$6$', true],
          ['$3$', false, '$3$ divides both, but so does $6$, and $6$ is bigger.'],
          ['$2$', false, '$2$ divides both, but $6$ is the <b>highest</b> common factor.']
        ],
        ok: '$\\gcd(18,24)=6$.' },
      { q: 'So the segment splits into $6$ equal steps. What is each step?',
        opts: [
          ['$3$ across and $4$ up', true],
          ['$6$ across and $6$ up', false, 'Divide each distance by $6$: $18\\div6=3$ and $24\\div6=4$.'],
          ['$1$ across and $\\dfrac43$ up', false, 'That step does not end on a lattice point. Use the HCF: $18\\div6$ and $24\\div6$.']
        ],
        ok: 'Each step is $(3,4)$: $(0,0),(3,4),(6,8),\\dots,(18,24)$.' },
      { q: '$6$ steps. How many lattice points, counting both ends?',
        opts: [
          ['$7$', true],
          ['$6$', false, '$6$ steps join $7$ points: you must count the start point $(0,0)$ as well.'],
          ['$5$', false, 'That counts only the points strictly between the ends. The question includes both ends.']
        ],
        ok: '$6+1=7$ lattice points (Technique 265).' }
    ],
    end: 'Done! <b>Method (Technique 265):</b> find how far the segment goes across and up, take their highest common factor $g$, and the segment has $g+1$ lattice points including both ends ($g-1$ strictly between them).'
  }
};
