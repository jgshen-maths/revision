window.HZ_STEPPERS = {
  t1: {
    title: 'Find the line parallel to $4x+2y=9$ that passes through $(-3,2)$.',
    steps: [
      { q: 'Rearrange $4x+2y=9$ into the form $y=mx+c$. What is its gradient?',
        opts: [
          ['$m=-2$', true],
          ['$m=4$', false, 'The $4$ belongs to $x$ before you rearrange. Make $y$ the subject first: $2y=-4x+9$, then divide by $2$.'],
          ['$m=2$', false, 'Moving $4x$ to the other side changes its sign: $2y=-4x+9$, so $y=-2x+4.5$.']
        ],
        ok: '$2y=-4x+9$, so $y=-2x+4.5$ and $m=-2$.' },
      { q: 'What gradient must the new line have?',
        opts: [
          ['$-2$, the same gradient', true],
          ['$\\dfrac12$', false, 'That is the <b>perpendicular</b> gradient. Parallel lines have the <b>same</b> gradient (Theorem 103).'],
          ['$2$', false, 'Parallel lines have exactly the same gradient, sign included.']
        ],
        ok: 'Parallel lines have equal gradients, so the new line is $y=-2x+c$.' },
      { q: 'Put the point $(-3,2)$ into $y=-2x+c$. What is $c$?',
        opts: [
          ['$c=-4$', true],
          ['$c=8$', false, '$-2\\times(-3)=+6$, so $2=6+c$ and $c=2-6=-4$.'],
          ['$c=4$', false, 'From $2=6+c$, subtract $6$ from both sides: $c=-4$.']
        ],
        ok: '$2=-2(-3)+c=6+c$, so $c=-4$.' },
      { q: 'Check the line $y=-2x-4$. Which statement is true?',
        opts: [
          ['It has gradient $-2$ and $-2(-3)-4=2$, so it passes through $(-3,2)$', true],
          ['It is the same line as $4x+2y=9$', false, 'Rearranged, $4x+2y=9$ is $y=-2x+4.5$. The intercepts $-4$ and $4.5$ differ, so they are two different parallel lines.']
        ],
        ok: 'The line is $y=-2x-4$ (Technique 270).' }
    ],
    end: 'Done! <b>Method (Technique 270):</b> rearrange the given line to $y=mx+c$ to read its gradient, keep the same gradient $m$ for the new line, put the given point into $y=mx+c$ to find $c$, and check the point fits.'
  },
  t2: {
    title: 'Find where the lines $y=2x-7$ and $3x+y=23$ meet.',
    steps: [
      { q: 'The first equation already gives $y$. What do you get when you put $y=2x-7$ into $3x+y=23$?',
        opts: [
          ['$3x+(2x-7)=23$', true],
          ['$3(2x-7)+y=23$', false, 'Replace $y$, not $x$: the first equation tells you what $y$ equals.'],
          ['$3x+2x=23$', false, 'Replace the whole of $y$ with $2x-7$; the $-7$ must come too.']
        ],
        ok: 'Substitution: $3x+2x-7=23$.' },
      { q: 'Solve $5x-7=23$. What is $x$?',
        opts: [
          ['$x=6$', true],
          ['$x=\\dfrac{16}{5}$', false, 'Add $7$ to both sides, do not subtract: $5x=30$.'],
          ['$x=30$', false, 'You reached $5x=30$; now divide by $5$.']
        ],
        ok: '$5x=30$, so $x=6$.' },
      { q: 'Find $y$ from $y=2x-7$ with $x=6$.',
        opts: [
          ['$y=5$', true],
          ['$y=19$', false, '$2\\times6=12$, and $12-7=5$. Subtract the $7$.'],
          ['$y=-1$', false, '$2\\times6$ is $12$, not $6$: $y=12-7=5$.']
        ],
        ok: '$y=12-7=5$.' },
      { q: 'Check $(6,5)$ in the <b>other</b> equation, $3x+y=23$. Does it fit?',
        opts: [
          ['Yes: $3(6)+5=18+5=23$', true],
          ['There is no need to check', false, 'Checking in the equation you did <b>not</b> use for $y$ catches slips. Here $18+5=23$ &#10003;.']
        ],
        ok: 'The lines meet at $(6,5)$ (Technique 272).' }
    ],
    end: 'Done! <b>Method (Technique 272):</b> a point where two lines meet satisfies both equations, so solve them together (substitute when one equation already gives $y$ or $x$, otherwise eliminate), find the second coordinate, and check the point in the other equation.'
  },
  t3: {
    title: 'Find the distance between $(-2,4)$ and $(7,16)$.',
    steps: [
      { q: 'Find the horizontal change $x_2-x_1$.',
        opts: [
          ['$9$', true],
          ['$5$', false, '$7-(-2)=7+2=9$. Subtracting a negative adds.'],
          ['$-9$', false, 'From $-2$ to $7$ is a move to the right, so the change is $+9$. (The sign does not matter once you square it.)']
        ],
        ok: '$7-(-2)=9$.' },
      { q: 'Find the vertical change $y_2-y_1$.',
        opts: [
          ['$12$', true],
          ['$20$', false, 'Subtract the $y$-values: $16-4=12$.'],
          ['$4$', false, 'That is one of the $y$-values. The change is $16-4=12$.']
        ],
        ok: '$16-4=12$.' },
      { q: 'By Pythagoras, what is $d^2$?',
        opts: [
          ['$9^2+12^2=81+144=225$', true],
          ['$(9+12)^2=441$', false, 'Square each side first, then add: $d^2=9^2+12^2$, not $(9+12)^2$.'],
          ['$9+12=21$', false, 'The distance is the hypotenuse, so square both changes and add them.']
        ],
        ok: '$d^2=81+144=225$.' },
      { q: 'So what is the distance $d$?',
        opts: [
          ['$15$', true],
          ['$225$', false, '$225$ is $d^2$. Take the square root: $d=\\sqrt{225}=15$.'],
          ['$21$', false, 'Going $9$ across and $12$ up is a path of $21$, but the straight line is shorter: $\\sqrt{225}=15$.']
        ],
        ok: '$d=\\sqrt{225}=15$ (Technique 276).' }
    ],
    end: 'Done! <b>Method (Technique 276):</b> find the horizontal change and the vertical change, square each one and add them, then take the square root: $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.'
  },
  t4: {
    title: 'Find the line perpendicular to $3x-2y=4$ that passes through $(6,1)$.',
    steps: [
      { q: 'Rearrange $3x-2y=4$ into $y=mx+c$. What is its gradient?',
        opts: [
          ['$m=\\dfrac32$', true],
          ['$m=3$', false, 'Make $y$ the subject first: $-2y=-3x+4$, then divide by $-2$.'],
          ['$m=-\\dfrac32$', false, 'Dividing $-2y=-3x+4$ by $-2$ gives $y=\\dfrac32x-2$: the two minus signs cancel.']
        ],
        ok: '$y=\\dfrac32x-2$, so $m=\\dfrac32$.' },
      { q: 'What is the perpendicular gradient?',
        opts: [
          ['$-\\dfrac23$', true],
          ['$\\dfrac23$', false, 'Flip the fraction <b>and</b> change the sign, so that the product is $-1$.'],
          ['$-\\dfrac32$', false, 'Changing the sign is not enough: flip the fraction too. Check: $\\dfrac32\\times\\left(-\\dfrac23\\right)=-1$.']
        ],
        ok: '$\\dfrac32\\times\\left(-\\dfrac23\\right)=-1$, so the new gradient is $-\\dfrac23$.' },
      { q: 'Put $(6,1)$ into $y=-\\dfrac23x+c$. What is $c$?',
        opts: [
          ['$c=5$', true],
          ['$c=-3$', false, '$-\\dfrac23\\times6=-4$, so $1=-4+c$. Add $4$: $c=5$.'],
          ['$c=1$', false, '$c$ is the $y$-intercept, where $x=0$. At this point $x=6$, so solve $1=-4+c$.']
        ],
        ok: '$1=-4+c$, so $c=5$.' },
      { q: 'Check $y=-\\dfrac23x+5$. Which statement is true?',
        opts: [
          ['At $x=6$ it gives $-4+5=1$, and $\\dfrac32\\times\\left(-\\dfrac23\\right)=-1$', true],
          ['It is parallel to $3x-2y=4$', false, 'The gradients $\\dfrac32$ and $-\\dfrac23$ are different, and their product is $-1$: the lines are perpendicular.']
        ],
        ok: 'The line is $y=-\\dfrac23x+5$ (Technique 281).' }
    ],
    end: 'Done! <b>Method (Technique 281):</b> read the gradient $m$ of the given line, use the perpendicular gradient $-\\dfrac1m$ (flip and change sign), put the given point in to find $c$, and check that the two gradients multiply to $-1$.'
  },
  t5: {
    title: 'Find the perpendicular bisector of $A(-5,4)$ and $B(-1,-4)$.',
    steps: [
      { q: 'The bisector passes through the midpoint of $AB$. What is it?',
        opts: [
          ['$(-3,0)$', true],
          ['$(-6,0)$', false, 'You added the coordinates; now halve them: $\\left(\\dfrac{-6}{2},\\dfrac{0}{2}\\right)$.'],
          ['$(-2,4)$', false, 'Add the coordinates, then halve: $\\dfrac{-5+(-1)}2=-3$ and $\\dfrac{4+(-4)}2=0$.']
        ],
        ok: 'Midpoint $\\left(\\dfrac{-5-1}{2},\\dfrac{4-4}{2}\\right)=(-3,0)$.' },
      { q: 'Find the gradient of $AB$.',
        opts: [
          ['$-2$', true],
          ['$-\\dfrac12$', false, 'Gradient is rise over run: $\\dfrac{-4-4}{-1-(-5)}=\\dfrac{-8}{4}$.'],
          ['$2$', false, 'Going from $A$ to $B$, $y$ falls by $8$ while $x$ grows by $4$, so the gradient is negative.']
        ],
        ok: '$m_{AB}=\\dfrac{-8}{4}=-2$.' },
      { q: 'What gradient does the perpendicular bisector have?',
        opts: [
          ['$\\dfrac12$', true],
          ['$-2$', false, 'That is the gradient of $AB$ itself. The bisector is perpendicular to $AB$: use $-\\dfrac1m$.'],
          ['$2$', false, 'Flip as well as change sign: $-\\dfrac{1}{-2}=\\dfrac12$.']
        ],
        ok: '$-\\dfrac{1}{-2}=\\dfrac12$.' },
      { q: 'Put the midpoint $(-3,0)$ into $y=\\dfrac12x+c$. What is the line?',
        opts: [
          ['$y=\\dfrac12x+\\dfrac32$', true],
          ['$y=\\dfrac12x-\\dfrac32$', false, '$0=\\dfrac12(-3)+c=-\\dfrac32+c$, so $c=+\\dfrac32$.'],
          ['$y=\\dfrac12x$', false, 'The line goes through the midpoint $(-3,0)$, not the origin: $0=-\\dfrac32+c$ gives $c=\\dfrac32$.']
        ],
        ok: '$c=\\dfrac32$, so the bisector is $y=\\dfrac12x+\\dfrac32$ (Technique 282). Check: $A$ and $B$ are equally far from any point on it.' }
    ],
    end: 'Done! <b>Method (Technique 282):</b> find the midpoint of the segment, find the segment&rsquo;s gradient $m$, use the perpendicular gradient $-\\dfrac1m$, and put the midpoint in to find $c$.'
  }
};
