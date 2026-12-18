window.HZ_STEPPERS = {
  t1: {
    title: 'Is $\\sqrt{288}$ rational? If not, what is the smallest whole number you can multiply $288$ by to get a perfect square?',
    steps: [
      { q: 'Write $288$ as a product of primes, with exponents.',
        opts: [
          ['$2^5\\times3^2$', true],
          ['$2^4\\times18$', false, '$18$ is not a prime. Keep splitting: $18=2\\times3^2$.'],
          ['$2^3\\times3^3$', false, '$2^3\\times3^3=8\\times27=216$, not $288$. Divide by $2$ again and again: $288=2^5\\times9$.']
        ],
        ok: '$288=2^5\\times3^2$.' },
      { q: 'Look at the exponents $5$ and $2$. What does Technique 1 tell you?',
        opts: [
          ['The exponent of $2$ is odd, so $\\sqrt{288}$ is irrational', true],
          ['The exponent of $3$ is even, so $\\sqrt{288}$ is a whole number', false, 'Every exponent must be even. One odd exponent is enough to make the root irrational.'],
          ['$288$ is even, so $\\sqrt{288}$ is rational', false, 'Being even says nothing about square roots: $\\sqrt2$ is irrational. Look at the exponents.']
        ],
        ok: 'One odd exponent (the $5$ on the $2$), so $\\sqrt{288}$ is irrational.' },
      { q: 'What is the smallest number to multiply $288$ by so that every exponent is even?',
        opts: [
          ['$2$', true],
          ['$3$', false, 'The exponent of $3$ is already even. Multiplying by $3$ makes it odd, and the $2^5$ is still odd.'],
          ['$4$', false, '$\\times4$ gives $2^7$, still odd. You only need one more $2$.']
        ],
        ok: '$288\\times2=2^6\\times3^2$: both exponents are even.' },
      { q: 'Halve the exponents. What is $\\sqrt{576}$?',
        opts: [
          ['$2^3\\times3=24$', true],
          ['$2^6\\times3^2\\div2=288$', false, 'Halve each exponent, do not halve the number: $\\sqrt{2^6\\times3^2}=2^3\\times3$.'],
          ['$2^3\\times3^2=72$', false, 'Halve every exponent, including the one on $3$: $3^2$ becomes $3^1$.']
        ],
        ok: '$\\sqrt{576}=24$. Check: $24^2=576=288\\times2$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 1):</b> factorise into primes; if every exponent is even, the root is a whole number (halve the exponents); if any exponent is odd, the root is irrational. To make a perfect square, multiply by one more of each prime with an odd exponent.'
  },
  t2: {
    title: 'Which of the sets $\\mathbb N,\\ \\mathbb Z,\\ \\mathbb Q,\\ \\mathbb R$ does $\\sqrt{\\tfrac{16}{9}}-\\sqrt{36}$ belong to?',
    steps: [
      { q: 'Simplify first. What is $\\sqrt{\\tfrac{16}{9}}$?',
        opts: [
          ['$\\dfrac43$', true],
          ['$\\dfrac{16}{3}$', false, 'Take the root of the top <b>and</b> of the bottom: $\\sqrt{16}=4$.'],
          ['$\\dfrac{8}{4.5}$', false, 'A square root is not half. $4\\times4=16$ and $3\\times3=9$.']
        ],
        ok: '$\\sqrt{\\tfrac{16}{9}}=\\dfrac43$, because $\\left(\\dfrac43\\right)^2=\\dfrac{16}{9}$.' },
      { q: 'So what is $\\sqrt{\\tfrac{16}{9}}-\\sqrt{36}$?',
        opts: [
          ['$\\dfrac43-6=-\\dfrac{14}3$', true],
          ['$\\dfrac43-18=-\\dfrac{50}3$', false, '$\\sqrt{36}=6$, not $18$: $6\\times6=36$.'],
          ['$\\dfrac{14}3$', false, 'Watch the sign: $\\dfrac43$ is smaller than $6$, so the answer is negative.']
        ],
        ok: '$\\dfrac43-\\dfrac{18}3=-\\dfrac{14}3$.' },
      { q: 'Test the smallest set first. Is $-\\dfrac{14}3$ in $\\mathbb N$ or in $\\mathbb Z$?',
        opts: [
          ['Neither: it is not a whole number', true],
          ['It is in $\\mathbb Z$, because it is negative', false, '$\\mathbb Z$ holds whole numbers only. $-\\dfrac{14}3=-4\\tfrac23$ is not whole.'],
          ['It is in $\\mathbb N$', false, '$\\mathbb N$ is the counting numbers $1,2,3,\\ldots$: no negatives and no fractions.']
        ],
        ok: '$-\\dfrac{14}3=-4\\tfrac23$ is not a whole number.' },
      { q: 'Is it in $\\mathbb Q$?',
        opts: [
          ['Yes: it is a fraction of two integers', true],
          ['No: it came from square roots, so it is irrational', false, 'The roots were of perfect squares, so they simplified to fractions. Classify the simplified number.'],
          ['No: negative numbers are not rational', false, 'A rational number is any integer over a non-zero integer, so $\\dfrac{-14}{3}$ counts.']
        ],
        ok: '$-\\dfrac{14}3=\\dfrac{-14}{3}$ is rational.' },
      { q: 'So which sets does it belong to?',
        opts: [
          ['$\\mathbb Q$ and $\\mathbb R$', true],
          ['Only $\\mathbb Q$', false, 'Every rational number is also a real number: $\\mathbb Q$ sits inside $\\mathbb R$.'],
          ['$\\mathbb Z$, $\\mathbb Q$ and $\\mathbb R$', false, 'It is not a whole number, so it is not in $\\mathbb Z$.']
        ],
        ok: '$-\\dfrac{14}3\\in\\mathbb Q$ and $\\mathbb R$, but not $\\mathbb N$ or $\\mathbb Z$.' }
    ],
    end: 'Done! <b>Method (Technique 6):</b> simplify the number first, then test the smallest set first ($\\mathbb N$, then $\\mathbb Z$, then $\\mathbb Q$). Name every set it belongs to: each set sits inside the next one, and every number here is in $\\mathbb R$.'
  },
  t3: {
    title: 'Simplify $\\sqrt{192}$.',
    steps: [
      { q: 'What is the largest perfect square that divides $192$?',
        opts: [
          ['$64$', true],
          ['$16$', false, '$16$ divides $192$, but it is not the largest: $192\\div64=3$ also works.'],
          ['$4$', false, '$4$ divides $192$, but bigger squares do too. Try $16$ and $64$.']
        ],
        ok: '$192=64\\times3$, and $64=8^2$.' },
      { q: 'Split the root. What is $\\sqrt{64\\times3}$?',
        opts: [
          ['$8\\sqrt3$', true],
          ['$64\\sqrt3$', false, 'Take the square root of $64$ when it comes out: $\\sqrt{64}=8$.'],
          ['$8+\\sqrt3$', false, '$\\sqrt{ab}=\\sqrt a\\times\\sqrt b$: the parts multiply, they do not add.']
        ],
        ok: '$\\sqrt{192}=\\sqrt{64}\\times\\sqrt3=8\\sqrt3$.' },
      { q: 'Is $8\\sqrt3$ in its simplest form?',
        opts: [
          ['Yes: $3$ has no square factor', true],
          ['No: $8$ can be split further', false, 'The number outside does not matter. Look only at the number under the root.'],
          ['No: $\\sqrt3$ must be worked out', false, '$\\sqrt3$ is irrational, so it stays as a surd. Exact answers keep the root.']
        ],
        ok: 'The number under the root, $3$, is square-free, so we are done.' },
      { q: 'Check by moving the $8$ back inside. What is $8^2\\times3$?',
        opts: [
          ['$192$ ✓', true],
          ['$24$', false, 'Square the $8$ first: $8^2=64$, then $64\\times3$.'],
          ['$576$', false, 'That is $(8\\times3)^2$. Only the $8$ is squared: $64\\times3$.']
        ],
        ok: '$64\\times3=192$ ✓, so $\\sqrt{192}=8\\sqrt3$.' }
    ],
    end: 'Done! <b>Method (Technique 9):</b> find the largest perfect-square factor, write the number as that square times the rest, and split the root: $\\sqrt{k^2m}=k\\sqrt m$. Stop when the number under the root has no square factor, and check by squaring $k$ back in.'
  },
  t4: {
    title: 'Expand and simplify $(5-\\sqrt3)(2+\\sqrt3)$.',
    steps: [
      { q: 'Multiply the first terms and the outer terms. What are $5\\times2$ and $5\\times\\sqrt3$?',
        opts: [
          ['$10$ and $5\\sqrt3$', true],
          ['$10$ and $\\sqrt{15}$', false, '$5$ is not under a root, so $5\\times\\sqrt3$ is just $5\\sqrt3$.'],
          ['$7$ and $5\\sqrt3$', false, 'Multiply, do not add: $5\\times2=10$.']
        ],
        ok: '$5\\times2=10$ and $5\\times\\sqrt3=5\\sqrt3$.' },
      { q: 'Now the inner terms. What is $-\\sqrt3\\times2$?',
        opts: [
          ['$-2\\sqrt3$', true],
          ['$2\\sqrt3$', false, 'Keep the minus sign that belongs to $\\sqrt3$ in the first bracket.'],
          ['$-\\sqrt6$', false, '$2$ is not under a root: $\\sqrt3\\times2=2\\sqrt3$, not $\\sqrt6$.']
        ],
        ok: '$-\\sqrt3\\times2=-2\\sqrt3$.' },
      { q: 'Now the last terms. What is $-\\sqrt3\\times\\sqrt3$?',
        opts: [
          ['$-3$', true],
          ['$-9$', false, '$\\sqrt3\\times\\sqrt3=3$, not $3^2$: the root and the square undo each other.'],
          ['$3$', false, 'A minus times a plus is a minus: $-\\sqrt3\\times\\sqrt3=-3$.']
        ],
        ok: '$\\sqrt3\\times\\sqrt3=3$, so this term is $-3$.' },
      { q: 'Collect like terms in $10+5\\sqrt3-2\\sqrt3-3$.',
        opts: [
          ['$7+3\\sqrt3$', true],
          ['$7+7\\sqrt3$', false, 'It is $5\\sqrt3-2\\sqrt3$, a subtraction: $3\\sqrt3$.'],
          ['$10\\sqrt3$', false, 'Whole numbers and surds are unlike terms: collect them separately.']
        ],
        ok: '$10-3=7$ and $5\\sqrt3-2\\sqrt3=3\\sqrt3$, so the answer is $7+3\\sqrt3$.' },
      { q: 'Check with decimals ($\\sqrt3\\approx1.732$). Does $(5-1.732)(2+1.732)$ match $7+3\\times1.732$?',
        opts: [
          ['Yes: both are about $12.20$', true],
          ['No: the left side is about $7.00$', false, '$3.268\\times3.732\\approx12.20$. Multiply the two brackets, do not add them.']
        ],
        ok: '$3.268\\times3.732\\approx12.20$ and $7+5.196=12.196$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 14):</b> multiply every term in the first bracket by every term in the second, use $\\sqrt a\\times\\sqrt a=a$, then collect the whole numbers and the like surds separately.'
  },
  t5: {
    title: 'Rationalise the denominator of $\\dfrac{6}{3+\\sqrt5}$.',
    steps: [
      { q: 'What is the conjugate of the bottom, $3+\\sqrt5$?',
        opts: [
          ['$3-\\sqrt5$', true],
          ['$\\sqrt5$', false, 'Multiplying by $\\sqrt5$ alone leaves $3\\sqrt5$ on the bottom. Change the sign between the two terms instead.'],
          ['$-3+\\sqrt5$', false, 'Keep the first term and change the sign in front of the surd: $3-\\sqrt5$.']
        ],
        ok: 'The conjugate is $3-\\sqrt5$.' },
      { q: 'Multiply the bottom by it. What is $(3+\\sqrt5)(3-\\sqrt5)$?',
        opts: [
          ['$9-5=4$', true],
          ['$9-25=-16$', false, '$(\\sqrt5)^2=5$, not $25$.'],
          ['$9-\\sqrt5$', false, 'The surd terms cancel and $\\sqrt5\\times\\sqrt5=5$: the bottom is $9-5$ (Theorem 9).']
        ],
        ok: '$3^2-(\\sqrt5)^2=9-5=4$: a whole number.' },
      { q: 'Multiply the top by the same conjugate. What is $6(3-\\sqrt5)$?',
        opts: [
          ['$18-6\\sqrt5$', true],
          ['$18-\\sqrt5$', false, 'The $6$ multiplies both terms in the bracket: $6\\times\\sqrt5=6\\sqrt5$.'],
          ['$18+6\\sqrt5$', false, 'The conjugate has a minus sign, so the top does too.']
        ],
        ok: 'So $\\dfrac{6}{3+\\sqrt5}=\\dfrac{18-6\\sqrt5}{4}$.' },
      { q: 'Cancel a common factor. What is $\\dfrac{18-6\\sqrt5}{4}$ in its simplest form?',
        opts: [
          ['$\\dfrac{9-3\\sqrt5}{2}$', true],
          ['$\\dfrac{9-6\\sqrt5}{2}$', false, 'Divide <b>every</b> term on the top by $2$, so $6\\sqrt5$ becomes $3\\sqrt5$.'],
          ['$\\dfrac{18-6\\sqrt5}{4}$ cannot be simplified', false, '$18$, $6$ and $4$ are all even, so divide them all by $2$.']
        ],
        ok: '$\\dfrac{18-6\\sqrt5}{4}=\\dfrac{9-3\\sqrt5}{2}$.' },
      { q: 'Check with decimals ($\\sqrt5\\approx2.236$). Is $\\dfrac{6}{5.236}$ about the same as $\\dfrac{9-6.708}{2}$?',
        opts: [
          ['Yes: both are about $1.146$', true],
          ['No: the right side is about $7.85$', false, 'That uses $+$ instead of $-$: $(9+6.708)\\div2\\approx7.85$. The conjugate gives $9-6.708=2.292$, and $2.292\\div2=1.146$.']
        ],
        ok: '$6\\div5.236\\approx1.146$ and $2.292\\div2=1.146$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 17):</b> multiply the top and the bottom by the conjugate of the bottom (change the sign between its two terms). The bottom becomes a whole number, $p^2-q^2r$ (Theorem 9); then expand the top and cancel any common factor.'
  }
};
