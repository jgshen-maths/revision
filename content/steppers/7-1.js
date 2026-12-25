window.HZ_STEPPERS = {
  t1: {
    title: 'Find the $n$th term of $8,15,22,29,\\dots$',
    steps: [
      { q: 'What are the differences between neighbouring terms?',
        opts: [
          ['$7$ each time', true],
          ['$8$ each time', false, '$8$ is the first term, not the step: $15-8=7$.'],
          ['They change', false, 'Check them: $15-8$, $22-15$ and $29-22$ are all $7$.']
        ],
        ok: 'The differences are all $7$.' },
      { q: 'So the $n$th term starts as which form (Technique 147)?',
        opts: [
          ['$u_n=7n+c$', true],
          ['$u_n=8n+c$', false, 'The number in front of $n$ is the common difference $7$, not the first term $8$.'],
          ['$u_n=n+7$', false, 'This adds $1$ each time. Adding $7$ each time needs $7n$.']
        ],
        ok: 'The common difference goes in front of $n$: $u_n=7n+c$.' },
      { q: 'Put $n=1$: $7+c=8$. What is $c$?',
        opts: [
          ['$c=1$', true],
          ['$c=8$', false, 'That forgets the $7$ from $7\\times1$: $7+c=8$ gives $c=1$.'],
          ['$c=15$', false, 'You added instead of taking away: $c=8-7$.']
        ],
        ok: '$c=8-7=1$, so $u_n=7n+1$.' },
      { q: 'Test the rule on a term you know. What is $u_4$ by the rule?',
        opts: [
          ['$29$, it matches', true],
          ['$28$, it fails', false, '$7\\times4=28$, then add the constant $1$: $u_4=29$.'],
          ['$36$, it fails', false, '$7\\times4+1=29$, not $36$.']
        ],
        ok: '$u_4=7\\times4+1=29$ &#10003;.' },
      { q: 'Now use the rule. What is the $10$th term?',
        opts: [
          ['$71$', true],
          ['$70$', false, 'Do not forget the constant: $7\\times10+1=71$.'],
          ['$64$', false, 'Term $10$ is $7\\times10+1$, not $8+7\\times8$ (going from term $1$ to term $10$ takes $9$ steps).']
        ],
        ok: '$u_{10}=7\\times10+1=71$.' }
    ],
    end: 'Done! <b>Method (Technique 147):</b> if the differences are all $d$, write $u_n=dn+c$, find $c$ from $u_1$, then test the rule on another term.'
  },
  t2: {
    title: 'An arithmetic sequence has $u_3=14$ and $u_9=38$. Is $100$ a term?',
    steps: [
      { q: 'How many steps of size $d$ take you from term $3$ to term $9$?',
        opts: [
          ['$6$', true],
          ['$7$', false, 'That counts the terms from $3$ to $9$. The number of steps is $9-3=6$.'],
          ['$9$', false, 'We start at term $3$, not term $0$: the steps are $9-3=6$.']
        ],
        ok: 'Six steps: $9-3=6$.' },
      { q: 'Six steps add $38-14=24$. What is $d$ (Technique 150)?',
        opts: [
          ['$d=4$', true],
          ['$d=24$', false, '$24$ is what all six steps add together. One step is $24\\div6$.'],
          ['$d=\\dfrac{24}7$', false, 'Divide by the number of steps ($6$), not the number of terms ($7$).']
        ],
        ok: '$d=\\dfrac{24}6=4$.' },
      { q: 'Step back from $u_3$ to find $a=u_1$.',
        opts: [
          ['$a=14-2\\times4=6$', true],
          ['$a=14-3\\times4=2$', false, 'Term $3$ is only $2$ steps after term $1$: take away $2d$, not $3d$.'],
          ['$a=14+2\\times4=22$', false, 'Term $1$ comes before term $3$, so step back: subtract.']
        ],
        ok: '$a=6$, so $u_n=6+4(n-1)=4n+2$.' },
      { q: 'Is $100$ a term? Solve $4n+2=100$ (Technique 151).',
        opts: [
          ['$n=24.5$, so no', true],
          ['$n=25$, so yes', false, '$4n=98$ gives $n=24.5$. ($n=25$ gives $102$.)'],
          ['$n=24.5$, so it is between terms $24$ and $25$ and counts', false, 'A position must be a whole number. $24.5$ means $100$ is not in the list.']
        ],
        ok: '$n=24.5$ is not a whole number, so $100$ is not a term.' },
      { q: 'Check with the terms nearby. What are $u_{24}$ and $u_{25}$?',
        opts: [
          ['$98$ and $102$', true],
          ['$96$ and $100$', false, '$u_{24}=4\\times24+2=98$ and $u_{25}=102$: the list jumps over $100$.'],
          ['$100$ and $104$', false, 'Work it out: $4\\times24+2=98$, not $100$.']
        ],
        ok: 'The list goes $\\dots,98,102,\\dots$ and jumps over $100$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Techniques 150 and 151):</b> divide the change in value by the number of steps to get $d$, step back to $a$, then solve $u_n=N$; $N$ is a term only if $n$ is a whole number.'
  },
  t3: {
    title: 'Find $2+9+16+\\dots+135$',
    steps: [
      { q: 'What are $a$, $d$ and the last term $l$?',
        opts: [
          ['$a=2$, $d=7$, $l=135$', true],
          ['$a=2$, $d=9$, $l=135$', false, '$9$ is the second term. The step is $9-2=7$.'],
          ['$a=135$, $d=7$, $l=2$', false, 'The first term is the one we start with: $a=2$.']
        ],
        ok: '$a=2$, $d=7$, $l=135$.' },
      { q: 'How many terms are there (Technique 152)?',
        opts: [
          ['$\\dfrac{135-2}7+1=20$', true],
          ['$\\dfrac{135-2}7=19$', false, 'That counts the steps. There is one more term than steps: add $1$.'],
          ['$\\dfrac{135}7$', false, 'Count from the first term $2$, not from $0$: use $\\dfrac{l-a}d+1$.']
        ],
        ok: '$n=19+1=20$ terms.' },
      { q: 'Which formula gives the sum (Theorem 64)?',
        opts: [
          ['$S=\\dfrac n2(a+l)$', true],
          ['$S=n(a+l)$', false, 'Each pair of first and last adds $a+l$, but there are only $\\dfrac n2$ pairs.'],
          ['$S=\\dfrac{a+l}2$', false, 'That is the average of one term. Multiply by the number of terms $n$.']
        ],
        ok: '$S=\\dfrac n2(a+l)$: number of terms times the average of first and last.' },
      { q: 'Work it out.',
        opts: [
          ['$S=\\dfrac{20}2(2+135)=1370$', true],
          ['$S=20(2+135)=2740$', false, 'This forgets to halve: it counts every pair twice.'],
          ['$S=\\dfrac{19}2(2+135)$', false, 'Use the number of terms ($20$), not the number of steps ($19$).']
        ],
        ok: '$S=10\\times137=1370$.' },
      { q: 'Check with the average: $\\dfrac{2+135}2=68.5$. Does $20\\times68.5$ agree?',
        opts: [
          ['Yes, $1370$', true],
          ['No, $1360$', false, '$20\\times68.5=1370$: the two ways must agree.']
        ],
        ok: '$20\\times68.5=1370$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Techniques 152 and 153):</b> count the terms with $\\dfrac{l-a}d+1$, then $S=\\dfrac n2(a+l)$; check with (number of terms) times the average of first and last.'
  },
  t4: {
    title: 'Find the first two common terms of $2,7,12,17,\\dots$ and $4,13,22,\\dots$',
    steps: [
      { q: 'What are the two common differences?',
        opts: [
          ['$5$ and $9$', true],
          ['$2$ and $4$', false, 'Those are the first terms. The steps are $7-2=5$ and $13-4=9$.'],
          ['$5$ and $8$', false, '$13-4=9$, not $8$.']
        ],
        ok: '$d_1=5$ and $d_2=9$.' },
      { q: 'Which list is quicker to test, term by term (Technique 156)?',
        opts: [
          ['The one with the larger step: $4,13,22,\\dots$', true],
          ['The one with the smaller step: $2,7,12,\\dots$', false, 'The larger step reaches big numbers sooner, so you test fewer terms.']
        ],
        ok: 'Test $4,13,22,\\dots$ in the first sequence.' },
      { q: 'A number is in $2,7,12,\\dots$ when (number $-\\,2$) is a multiple of $5$. Which is the first of $4,13,22$ that works?',
        opts: [
          ['$22$', true],
          ['$4$', false, '$4-2=2$ is not a multiple of $5$.'],
          ['$13$', false, '$13-2=11$ is not a multiple of $5$.']
        ],
        ok: '$22-2=20=4\\times5$, so $22$ is the first common term.' },
      { q: 'How far apart are the common terms (Theorem 65)?',
        opts: [
          ['$\\operatorname{lcm}(5,9)=45$', true],
          ['$5+9=14$', false, 'The gap must be a multiple of both $5$ and $9$: the lowest common multiple.'],
          ['$9$', false, 'A step of $9$ stays in the second list but may leave the first. Use $\\operatorname{lcm}(5,9)$.']
        ],
        ok: 'The common terms go up in steps of $45$.' },
      { q: 'So what is the second common term? Check it in both lists.',
        opts: [
          ['$67$', true],
          ['$66$', false, '$22+45=67$.'],
          ['$36$', false, '$22+14=36$ uses the wrong gap; $36-2=34$ is not a multiple of $5$.']
        ],
        ok: '$67-2=65=13\\times5$ and $67-4=63=7\\times9$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 156):</b> list the sequence with the larger step, test each term in the other sequence to find the first common term, then add $\\operatorname{lcm}(d_1,d_2)$ each time.'
  },
  t5: {
    title: 'Three numbers in an arithmetic sequence add up to $39$ and multiply to $2080$. Find them.',
    steps: [
      { q: 'How should we label the three numbers (Technique 158)?',
        opts: [
          ['$x-d,\\ x,\\ x+d$', true],
          ['$x,\\ x+d,\\ x+2d$', false, 'This works, but the $d$ terms do not cancel. Symmetric labels make the sum easy.'],
          ['$x,\\ 2x,\\ 3x$', false, 'That forces the step to equal the first number. The step is a separate unknown $d$.']
        ],
        ok: 'Label them $x-d,\\ x,\\ x+d$.' },
      { q: 'Use the sum: $(x-d)+x+(x+d)=39$. What is $x$?',
        opts: [
          ['$x=13$', true],
          ['$x=39$', false, 'The sum is $3x$, so $x=39\\div3$.'],
          ['You need $d$ first', false, 'The $d$ terms cancel: $3x=39$ on its own.']
        ],
        ok: '$3x=39$, so $x=13$ (the middle number is the mean).' },
      { q: 'Use the product: $(13-d)\\times13\\times(13+d)=2080$. What is $169-d^2$?',
        opts: [
          ['$160$', true],
          ['$2080$', false, 'Divide both sides by the middle number $13$ first: $2080\\div13=160$.'],
          ['$169-2d$', false, '$(13-d)(13+d)=169-d^2$ (difference of two squares), not $169-2d$.']
        ],
        ok: '$169-d^2=160$.' },
      { q: 'So what is $d$?',
        opts: [
          ['$d=3$ or $d=-3$', true],
          ['$d=9$', false, '$169-d^2=160$ gives $d^2=9$, so $d=\\pm3$, not $9$.'],
          ['$d=3$ only', false, '$d^2=9$ also has $d=-3$; it gives the same numbers in the other order.']
        ],
        ok: '$d^2=9$, so $d=\\pm3$.' },
      { q: 'What are the three numbers? Check both facts.',
        opts: [
          ['$10,13,16$', true],
          ['$4,13,22$', false, 'That uses $d=9$. With $d=3$: $13-3$ and $13+3$.'],
          ['$13,16,19$', false, '$13$ is the middle number, not the first.']
        ],
        ok: '$10+13+16=39$ &#10003; and $10\\times13\\times16=2080$ &#10003;.' }
    ],
    end: 'Done! <b>Method (Technique 158):</b> label three terms $x-d,\\ x,\\ x+d$, use the sum to find the middle number $x$, then use the other fact to find $d$, and check both facts.'
  }
};
