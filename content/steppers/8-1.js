window.HZ_STEPPERS = {
  t1: {
    title: 'How many functions are there from $A=\\{p,q,r\\}$ to $B=\\{1,2,3,4,5\\}$?',
    steps: [
      { q: 'A function from $A$ to $B$ must send each input in $A$ to how many outputs in $B$?',
        opts: [
          ['Exactly one', true],
          ['At least one', false, 'If $p$ had two outputs, the machine would not know which to give. A function gives <b>exactly one</b> output.'],
          ['At most one', false, 'Every input must have an output. If $p$ had none, the mapping is not a function on $A$.']
        ],
        ok: 'Each of $p$, $q$, $r$ gets exactly one output (Technique 206).' },
      { q: 'How many choices are there for the output $f(p)$?',
        opts: [
          ['$5$', true],
          ['$3$', false, '$3$ is the number of inputs. The output of $p$ can be any of the $5$ elements of $B$.'],
          ['$1$', false, 'Outputs may be repeated, so $f(p)$ can be any element of $B$.']
        ],
        ok: '$f(p)$ can be $1$, $2$, $3$, $4$ or $5$: $5$ choices. The same is true for $q$ and for $r$.' },
      { q: 'The three choices are made independently. How do we combine them?',
        opts: [
          ['Multiply: $5\\times5\\times5$', true],
          ['Add: $5+5+5$', false, 'Each choice for $p$ can be paired with each choice for $q$ and for $r$. Combined independent choices multiply.'],
          ['Multiply: $5\\times4\\times3$', false, 'That forbids repeated outputs. In a function two inputs may share an output, so each input still has $5$ choices.']
        ],
        ok: 'By the multiplication principle the total is $5\\times5\\times5$.' },
      { q: 'So how many functions $f:A\\to B$ are there?',
        opts: [
          ['$5^3=125$', true],
          ['$3^5=243$', false, 'Base and power are swapped. The base is the number of outputs ($5$), the power is the number of inputs ($3$).'],
          ['$15$', false, 'That is $5+5+5$. The choices multiply.']
        ],
        ok: 'Theorem 83: $n^m$ with $m=3$ inputs and $n=5$ outputs gives $5^3=125$.' },
      { q: 'Check with a small case. From $\\{p\\}$ to $\\{1,2\\}$ there are two functions: $p\\mapsto1$ and $p\\mapsto2$. What does the formula $n^m$ give?',
        opts: [
          ['$2^1=2$ &#10003;', true],
          ['$1^2=1$', false, 'Here $m=1$ input and $n=2$ outputs, so it is $n^m=2^1$.']
        ],
        ok: 'The formula agrees with the list, so the answer $125$ is trustworthy.' }
    ],
    end: 'Done! <b>Method (Technique 207):</b> each input chooses its one output independently, so multiply the choices: from a set of $m$ inputs to a set of $n$ outputs there are $n^m$ functions. Check the formula on a small case you can list.'
  },
  t2: {
    title: 'A linear function has $f(3)=11$ and $f(7)=23$. Find the rule, then find $f(-2)$.',
    steps: [
      { q: 'Write $f(x)=ax+b$. What is the gradient $a=\\dfrac{\\Delta f}{\\Delta x}$?',
        opts: [
          ['$\\dfrac{23-11}{7-3}=3$', true],
          ['$\\dfrac{7-3}{23-11}=\\dfrac13$', false, 'Upside down: the change in the <b>output</b> goes on top.'],
          ['$\\dfrac{23-11}{7+3}=1.2$', false, 'The change in $x$ is $7-3$, a difference, not a sum.']
        ],
        ok: '$a=\\dfrac{12}{4}=3$ (Theorem 84).' },
      { q: 'Now use $f(3)=11$ to find $b$. What is $b$?',
        opts: [
          ['$b=11-3\\times3=2$', true],
          ['$b=11-3=8$', false, 'Use $f(3)=a\\times3+b$: subtract $3a=9$, not $a=3$.'],
          ['$b=11+9=20$', false, 'From $11=9+b$ we subtract $9$, we do not add it.']
        ],
        ok: '$11=3(3)+b$, so $b=2$.' },
      { q: 'So what is the rule?',
        opts: [
          ['$f(x)=3x+2$', true],
          ['$f(x)=2x+3$', false, 'The gradient $3$ multiplies $x$; the constant is $2$.'],
          ['$f(x)=3x+11$', false, '$11$ is the output at $x=3$, not the value at $x=0$.']
        ],
        ok: '$f(x)=3x+2$.' },
      { q: 'Check the rule with the other value. What is $f(7)$?',
        opts: [
          ['$3(7)+2=23$ &#10003;', true],
          ['$3(7)+2=21$', false, '$3\\times7=21$, and then add $2$: $23$.']
        ],
        ok: 'Both given values fit, so the rule is right.' },
      { q: 'Finally, what is $f(-2)$?',
        opts: [
          ['$-4$', true],
          ['$-8$', false, '$3(-2)=-6$, and $-6+2=-4$.'],
          ['$8$', false, 'Use brackets: $3(-2)$ is negative (Technique 208).']
        ],
        ok: '$f(-2)=3(-2)+2=-4$.' }
    ],
    end: 'Done! <b>Method (Technique 210):</b> for $f(x)=ax+b$, find $a=\\dfrac{\\Delta f}{\\Delta x}$ from the two values, then $b$ from one value, check the rule with the other value, and only then use it.'
  },
  t3: {
    title: 'Find the range of $f(x)=x^2+10x+32$ for all real $x$.',
    steps: [
      { q: 'To complete the square, halve the coefficient of $x$. What number goes in $(x+\\square)^2$?',
        opts: [
          ['$5$', true],
          ['$10$', false, '$(x+10)^2=x^2+20x+100$. We need $10x$, so use half of $10$.'],
          ['$-5$', false, '$(x-5)^2$ gives $-10x$. The sign inside the bracket matches the sign of $10x$.']
        ],
        ok: '$(x+5)^2=x^2+10x+25$.' },
      { q: 'What is $x^2+10x+32$ written as $(x+5)^2+k$?',
        opts: [
          ['$(x+5)^2+7$', true],
          ['$(x+5)^2+32$', false, '$(x+5)^2$ already contains $25$. Only $32-25$ is left over.'],
          ['$(x+5)^2+57$', false, 'We subtract the $25$ that the square adds: $32-25$, not $32+25$.']
        ],
        ok: '$32-25=7$, so $f(x)=(x+5)^2+7$ (Theorem 85).' },
      { q: 'What is the smallest value $(x+5)^2$ can take?',
        opts: [
          ['$0$, when $x=-5$', true],
          ['$25$, when $x=0$', false, 'At $x=-5$ the bracket is $0$ and $0^2=0$, which is smaller.'],
          ['There is no smallest value', false, 'A square is never negative, so $0$ is the least it can be.']
        ],
        ok: 'A square is never negative, and $(x+5)^2=0$ at $x=-5$.' },
      { q: 'So what is the minimum value of $f(x)$?',
        opts: [
          ['$7$', true],
          ['$32$', false, '$32=f(0)$. At $x=-5$ the value is smaller: $f(-5)=7$.'],
          ['$-5$', false, '$-5$ is the <b>input</b> that gives the minimum. The minimum output is $0+7$.']
        ],
        ok: 'The minimum is $7$, at $x=-5$. Check: $25-50+32=7$ &#10003;.' },
      { q: 'Every output $f(x)\\ge7$ happens, because the square can be any number $\\ge0$. What is the range?',
        opts: [
          ['$f(x)\\ge7$', true],
          ['$f(x)\\le7$', false, 'Adding a square makes outputs bigger, so they are at least $7$.'],
          ['$x\\ge-5$', false, 'The range is about the <b>outputs</b> $f(x)$, not the inputs.']
        ],
        ok: 'Range: $f(x)\\ge7$.' }
    ],
    end: 'Done! <b>Method (Technique 212):</b> complete the square to get $a(x-h)^2+k$; the square is $0$ at $x=h$ and never negative, so for $a>0$ the range is $f(x)\\ge k$ (for $a<0$ it is $f(x)\\le k$).'
  },
  t4: {
    title: 'Solve $\\lfloor 2x-1\\rfloor=5$.',
    steps: [
      { q: 'If $\\lfloor y\\rfloor=5$, which numbers $y$ are possible?',
        opts: [
          ['$5\\le y\\lt6$', true],
          ['$y=5$ only', false, '$\\lfloor5.4\\rfloor=5$ too. Every $y$ from $5$ up to (not including) $6$ works.'],
          ['$4\\lt y\\le5$', false, '$\\lfloor4.5\\rfloor=4$. The floor rounds <b>down</b>, so $y$ is $5$ or a little above.']
        ],
        ok: 'Theorem 86: $\\lfloor y\\rfloor=n$ means $n\\le y\\lt n+1$.' },
      { q: 'Put $y=2x-1$. Which double inequality do we get?',
        opts: [
          ['$5\\le 2x-1\\lt6$', true],
          ['$5\\le 2x\\lt6$', false, 'The whole expression $2x-1$ sits inside the floor, so the $-1$ stays.']
        ],
        ok: '$5\\le 2x-1\\lt6$.' },
      { q: 'Add $1$ to every part. What do we get?',
        opts: [
          ['$6\\le 2x\\lt7$', true],
          ['$6\\le 2x\\lt6$', false, 'Add $1$ to <b>every</b> part, including the right-hand $6$.'],
          ['$4\\le 2x\\lt5$', false, 'To remove $-1$ we add $1$, not subtract it.']
        ],
        ok: '$6\\le 2x\\lt7$.' },
      { q: 'Divide every part by $2$. What is the solution?',
        opts: [
          ['$3\\le x\\lt3.5$', true],
          ['$3\\le x\\lt7$', false, 'Divide the right-hand part by $2$ as well: $7\\div2=3.5$.'],
          ['$3\\lt x\\le3.5$', false, 'Dividing by a positive number keeps both signs: $\\le$ on the left, $\\lt$ on the right.']
        ],
        ok: '$3\\le x\\lt3.5$.' },
      { q: 'Check the ends. Which is true?',
        opts: [
          ['$x=3$ works ($\\lfloor5\\rfloor=5$) and $x=3.5$ does not ($\\lfloor6\\rfloor=6$)', true],
          ['Both $x=3$ and $x=3.5$ work', false, 'At $x=3.5$, $2x-1=6$ and $\\lfloor6\\rfloor=6\\ne5$.']
        ],
        ok: 'So the answer is $3\\le x\\lt3.5$, a whole interval of solutions.' }
    ],
    end: 'Done! <b>Method (Technique 214):</b> replace $\\lfloor\\text{expression}\\rfloor=n$ by $n\\le\\text{expression}\\lt n+1$, solve the double inequality, and test both ends to see which one belongs.'
  },
  t5: {
    title: 'A linear function satisfies $f(x+2)+f(x)=8x+2$ for all $x$. Find $f(x)$.',
    steps: [
      { q: 'Assume $f(x)=ax+b$. What is $f(x+2)$?',
        opts: [
          ['$ax+2a+b$', true],
          ['$ax+2+b$', false, 'Replace $x$ by $(x+2)$ everywhere: $a(x+2)=ax+2a$.'],
          ['$ax+b+2$', false, 'That is $f(x)+2$. Substitute inside: $a(x+2)+b$.']
        ],
        ok: '$f(x+2)=a(x+2)+b=ax+2a+b$.' },
      { q: 'What is the left side $f(x+2)+f(x)$?',
        opts: [
          ['$2ax+2a+2b$', true],
          ['$2ax+2a+b$', false, 'Each of $f(x+2)$ and $f(x)$ has a $+b$, so there are two.'],
          ['$a^2x+2a+b$', false, 'We are <b>adding</b> two outputs, not putting one inside the other.']
        ],
        ok: '$f(x+2)+f(x)=2ax+(2a+2b)$.' },
      { q: 'Compare the coefficients of $x$ in $2ax+(2a+2b)=8x+2$. What is $a$?',
        opts: [
          ['$a=4$', true],
          ['$a=8$', false, 'The coefficient on the left is $2a$, so $2a=8$.'],
          ['$a=1$', false, 'Compare $x$ with $x$: $2a=8$. The $2$ on the right is the constant.']
        ],
        ok: 'Theorem 87: $2a=8$, so $a=4$.' },
      { q: 'Now compare the constants: $2a+2b=2$. What is $b$?',
        opts: [
          ['$b=-3$', true],
          ['$b=1$', false, 'That ignores the $2a$. With $a=4$: $8+2b=2$.'],
          ['$b=5$', false, '$8+2b=2$ gives $2b=-6$, a negative number.']
        ],
        ok: '$8+2b=2$, so $b=-3$ and $f(x)=4x-3$.' },
      { q: 'Check: is $f(x+2)+f(x)=8x+2$ when $f(x)=4x-3$?',
        opts: [
          ['Yes: $(4x+5)+(4x-3)=8x+2$', true],
          ['No: $(4x-1)+(4x-3)=8x-4$', false, '$f(x+2)=4(x+2)-3=4x+5$, not $4x-1$.']
        ],
        ok: 'It works for every $x$, so $f(x)=4x-3$.' }
    ],
    end: 'Done! <b>Method (Technique 216):</b> assume $f(x)=ax+b$, substitute into both sides, expand, compare the coefficients of $x$ and the constants (Theorem 87), solve for $a$ and $b$, then check the rule in the original equation.'
  }
};
