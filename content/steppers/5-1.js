window.HZ_STEPPERS = {
  t1: {
    title: 'Find the value of $3x^2-4x-2$ when $x=-2$',
    steps: [
      { q: 'First rewrite the expression with the number in place of $x$. Which is right?',
        opts: [
          ['$3(-2)^2-4(-2)-2$', true],
          ['$3\\times-2^2-4\\times-2-2$', false, 'Without brackets, $-2^2$ means $-(2^2)=-4$. Put the number in brackets where the letter was.'],
          ['$(3(-2))^2-4(-2)-2$', false, '$3x^2$ means $3\\times x^2$: only $x$ is squared, not $3x$.']
        ],
        ok: 'Each $x$ becomes $(-2)$, in brackets.' },
      { q: 'Powers first. What is $(-2)^2$?',
        opts: [
          ['$4$', true],
          ['$-4$', false, 'The bracket is squared: $(-2)\\times(-2)=+4$. A square is never negative.'],
          ['$-2$', false, 'Squaring means multiplying the number by itself: $(-2)\\times(-2)$.']
        ],
        ok: '$(-2)^2=4$.' },
      { q: 'So what is $3(-2)^2$?',
        opts: [
          ['$12$', true],
          ['$36$', false, 'That squares the $3$ as well. Square first, then multiply: $3\\times4$.'],
          ['$-12$', false, 'The square is already $+4$, and $3\\times4=12$.']
        ],
        ok: '$3\\times4=12$.' },
      { q: 'Now the next term. What is $-4(-2)$?',
        opts: [
          ['$+8$', true],
          ['$-8$', false, 'A negative times a negative is positive: $-4\\times(-2)=+8$.'],
          ['$-6$', false, 'This is a multiplication, not an addition: $-4\\times(-2)$.']
        ],
        ok: '$-4\\times(-2)=+8$.' },
      { q: 'Add up: $12+8-2=\\;?$',
        opts: [
          ['$18$', true],
          ['$2$', false, 'That uses $-8$ instead of $+8$. Check the sign of $-4(-2)$ again.'],
          ['$22$', false, 'The last term is $-2$, so we subtract $2$.']
        ],
        ok: 'The value is $18$.' }
    ],
    end: 'Done! <b>Method (Technique 2):</b> replace each letter by its value in brackets, then calculate in the usual order: powers first, then multiplication, then addition and subtraction. Watch the signs: $(-a)^2$ is positive.'
  },
  t2: {
    title: 'Simplify $2y^2+7y-4-5y^2-3y+9$',
    steps: [
      { q: 'Read each term with its sign. Which are the $y^2$ terms?',
        opts: [
          ['$+2y^2$ and $-5y^2$', true],
          ['$2y^2$ and $5y^2$', false, 'The sign in front belongs to the term: it is $-5y^2$, not $5y^2$.'],
          ['$+2y^2$, $-5y^2$ and $+7y$', false, '$7y$ has $y$, not $y^2$. Like terms need exactly the same letters and powers.']
        ],
        ok: 'The $y^2$ terms are $+2y^2$ and $-5y^2$.' },
      { q: 'Add the coefficients of the $y^2$ terms.',
        opts: [
          ['$-3y^2$', true],
          ['$7y^2$', false, 'That ignores the minus sign: $2+(-5)$, not $2+5$.'],
          ['$3y^2$', false, '$2-5$ is negative: $-3$.']
        ],
        ok: '$2-5=-3$, so $-3y^2$.' },
      { q: 'Now the $y$ terms: $+7y$ and $-3y$. What do they give?',
        opts: [
          ['$4y$', true],
          ['$10y$', false, 'The $3y$ has a minus sign in front: $7-3$, not $7+3$.'],
          ['$-4y$', false, '$7-3$ is positive: $+4y$.']
        ],
        ok: '$7-3=4$, so $+4y$.' },
      { q: 'And the numbers: $-4$ and $+9$?',
        opts: [
          ['$+5$', true],
          ['$-13$', false, 'The $9$ has a plus sign: $-4+9$, not $-4-9$.'],
          ['$+13$', false, 'The $4$ is subtracted: $-4+9=5$.']
        ],
        ok: '$-4+9=5$.' },
      { q: 'So what is the simplified expression?',
        opts: [
          ['$-3y^2+4y+5$', true],
          ['$6y^2$', false, 'That adds unlike terms together. $y^2$ terms, $y$ terms and numbers stay apart.'],
          ['$-3y^2+4y-5$', false, 'The numbers gave $+5$, not $-5$.']
        ],
        ok: '$2y^2+7y-4-5y^2-3y+9=-3y^2+4y+5$.' }
    ],
    end: 'Done! <b>Method (Technique 4):</b> read every term with the sign in front of it, group the terms with exactly the same letters and powers, and add the coefficients in each group.'
  },
  t3: {
    title: 'Expand and simplify $5(x-2)-3(2x-4)$',
    steps: [
      { q: 'Expand the first bracket: $5(x-2)=\\;?$',
        opts: [
          ['$5x-10$', true],
          ['$5x-2$', false, 'The $5$ must multiply every term inside the bracket, the $-2$ too.'],
          ['$5x+10$', false, '$5\\times(-2)=-10$: the sign stays negative.']
        ],
        ok: '$5(x-2)=5x-10$.' },
      { q: 'The second bracket has the operator $-3$ in front. What is $-3(2x-4)$?',
        opts: [
          ['$-6x+12$', true],
          ['$-6x-12$', false, '$-3\\times(-4)=+12$. The minus sign multiplies the second term too.'],
          ['$6x-12$', false, 'The sign in front of the bracket belongs to its operator: it is $-3$, not $3$.']
        ],
        ok: '$-3(2x-4)=-6x+12$.' },
      { q: 'Write all the terms in one line and collect like terms: $5x-10-6x+12=\\;?$',
        opts: [
          ['$-x+2$', true],
          ['$11x+2$', false, 'The $6x$ is negative: $5x-6x$, not $5x+6x$.'],
          ['$-x-22$', false, 'For the numbers, $-10+12=+2$.']
        ],
        ok: '$5x-6x=-x$ and $-10+12=2$, so $-x+2$.' },
      { q: 'Check at $x=3$. The original gives $5(1)-3(2)=-1$. What does $-x+2$ give?',
        opts: [
          ['$-1$, so the answers agree', true],
          ['$5$, so something is wrong', false, '$-x$ at $x=3$ is $-3$, not $+3$: $-3+2=-1$.']
        ],
        ok: 'Both give $-1$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 8):</b> expand each bracket separately, taking the sign in front as part of its operator; write all the terms in one line, collect like terms, and check by substituting a small number.'
  },
  t4: {
    title: 'Expand and simplify $(2x+5)(x-3)$',
    steps: [
      { q: 'In the box, the rows are $2x$ and $+5$, the columns are $x$ and $-3$. What goes in the cell for $2x$ and $x$?',
        opts: [
          ['$2x^2$', true],
          ['$2x$', false, '$x\\times x=x^2$, so $2x\\times x=2x^2$.'],
          ['$3x$', false, 'Each cell is a product, not a sum: $2x\\times x$.']
        ],
        ok: '$2x\\times x=2x^2$.' },
      { q: 'The cell for $2x$ and $-3$?',
        opts: [
          ['$-6x$', true],
          ['$6x$', false, 'Keep the sign of the column: $2x\\times(-3)=-6x$.'],
          ['$-6$', false, 'The $x$ is still there: $2x\\times(-3)=-6x$.']
        ],
        ok: '$2x\\times(-3)=-6x$.' },
      { q: 'The two cells in the $+5$ row?',
        opts: [
          ['$5x$ and $-15$', true],
          ['$5x$ and $15$', false, '$5\\times(-3)=-15$: the sign is negative.'],
          ['$5x$ and $2$', false, 'That adds $5$ and $-3$. Each cell multiplies: $5\\times(-3)$.']
        ],
        ok: '$5\\times x=5x$ and $5\\times(-3)=-15$.' },
      { q: 'Add all four cells and collect the middle terms.',
        opts: [
          ['$2x^2-x-15$', true],
          ['$2x^2+11x-15$', false, 'The middle cells are $-6x$ and $+5x$, so $-6x+5x$, not $6x+5x$.'],
          ['$2x^2-15$', false, 'The middle terms only cancel when they are opposites. Here $-6x+5x=-x$.']
        ],
        ok: '$2x^2-6x+5x-15=2x^2-x-15$.' },
      { q: 'Check at $x=1$: $(2+5)(1-3)=-14$. What does your answer give?',
        opts: [
          ['$2-1-15=-14$, so it agrees', true],
          ['$2+1-15=-12$, so the answer is wrong', false, 'The middle term is $-x$, so at $x=1$ it is $-1$, not $+1$.']
        ],
        ok: 'Both give $-14$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 10):</b> put the terms of one bracket on the rows and the other on the columns, each with its sign; fill each cell with the product, add all the cells, collect like terms, and check with $x=1$.'
  },
  t5: {
    title: 'Prove that the sum of two consecutive odd numbers is always a multiple of $4$',
    steps: [
      { q: 'How do we write two consecutive odd numbers in letters?',
        opts: [
          ['$2n+1$ and $2n+3$', true],
          ['$n$ and $n+1$', false, 'Those are two consecutive whole numbers, and one of them is even.'],
          ['$2n+1$ and $2m+1$', false, 'Two different letters give any two odd numbers, not two that come one after the other.']
        ],
        ok: 'An odd number is $2n+1$, and the next odd number is $2$ more: $2n+3$.' },
      { q: 'Write the sum and simplify: $(2n+1)+(2n+3)=\\;?$',
        opts: [
          ['$4n+4$', true],
          ['$4n+3$', false, 'Add the numbers too: $1+3=4$.'],
          ['$2n+4$', false, 'There are two $2n$ terms: $2n+2n=4n$.']
        ],
        ok: '$(2n+1)+(2n+3)=4n+4$.' },
      { q: 'How do we show that $4n+4$ is a multiple of $4$?',
        opts: [
          ['Write it as $4(n+1)$', true],
          ['Say that $4n+4$ is even', false, 'Even is not enough: $6$ is even but not a multiple of $4$. We need a factor of $4$.'],
          ['Try $n=1$: $4+4=8$', false, 'One example is not a proof (Technique 15). We need it for every $n$.']
        ],
        ok: '$4n+4=4(n+1)$.' },
      { q: 'Why does this prove it for every pair?',
        opts: [
          ['$n+1$ is a whole number for every $n$, so $4(n+1)$ is always a multiple of $4$', true],
          ['Because it works for $1+3=4$ and $5+7=12$', false, 'Testing cases is not proof. The algebra covers every value of $n$ at once.']
        ],
        ok: 'For every whole number $n$, the sum is $4\\times$(a whole number) $\\blacksquare$.' }
    ],
    end: 'Done! <b>Method (Technique 14):</b> name the numbers with the forms of Theorem 5 ($2n$, $2n+1$, $n,\\,n+1,\\,n+2$), write the quantity as an expression, expand and simplify, and show that it has the required form, for example $4\\times$(a whole number).'
  }
};
