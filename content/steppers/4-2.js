window.HZ_STEPPERS = {
  t1: {
    title: 'Write $0.0000306$ in standard form.',
    steps: [
      { q: 'What is the first non-zero digit?',
        opts: [
          ['$3$', true],
          ['$0$', false, 'The zeros at the front only hold places. Look for the first digit that is not zero.'],
          ['$6$', false, '$6$ is the last digit. Read from the left: the first non-zero digit comes before it.']
        ],
        ok: 'The first non-zero digit is $3$.' },
      { q: 'Put the point just after the $3$. What is the front number $a$?',
        opts: [
          ['$3.06$', true],
          ['$3.6$', false, 'The $0$ between $3$ and $6$ is a real digit. Only the zeros in front of the $3$ disappear.'],
          ['$306$', false, 'The front number must be between $1$ and $10$, so the point goes just after the first digit.']
        ],
        ok: '$a=3.06$, which is between $1$ and $10$.' },
      { q: 'How many places does the point move to go from $0.0000306$ to $3.06$, and which way?',
        opts: [
          ['$5$ places to the right', true],
          ['$4$ places to the right', false, 'Count every jump, up to and including the one past the $3$: $0.0000|3$ is five places.'],
          ['$5$ places to the left', false, 'To reach the $3$ the point moves towards the right. A small number means the point moves right.']
        ],
        ok: 'The point moves $5$ places to the right.' },
      { q: 'So which power of ten do we need?',
        opts: [
          ['$10^{-5}$', true],
          ['$10^{5}$', false, 'The number is smaller than $1$, so the power must be negative (Technique 1).'],
          ['$10^{-6}$', false, 'The power is the number of places the point moved, and it moved $5$ places.']
        ],
        ok: '$0.0000306=3.06\\times10^{-5}$.' },
      { q: 'Check with Technique 2: what is $3.06\\times10^{-5}$ as an ordinary number?',
        opts: [
          ['$0.0000306$', true],
          ['$0.000306$', false, 'That moves the point only $4$ places to the left. The power is $-5$, so move it $5$ places.'],
          ['$306\\,000$', false, 'A negative power moves the point to the left and gives a number smaller than $1$.']
        ],
        ok: 'We get back $0.0000306$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 1):</b> find the first non-zero digit and put the point just after it to get $a$ between $1$ and $10$. Count how many places the point moved: a big number gives a positive power, a small number gives a negative power. Check by turning it back (Technique 2).'
  },
  t2: {
    title: 'Work out $\\dfrac{3.6\\times10^{4}}{4.5\\times10^{-3}}$ and give the answer in standard form.',
    steps: [
      { q: 'First divide the front numbers. What is $3.6\\div4.5$?',
        opts: [
          ['$0.8$', true],
          ['$1.25$', false, 'That is $4.5\\div3.6$. Divide the top by the bottom.'],
          ['$8.1$', false, 'That adds the front numbers. When we divide, we divide the front numbers.']
        ],
        ok: '$3.6\\div4.5=0.8$.' },
      { q: 'Now the powers: what is $10^{4}\\div10^{-3}$?',
        opts: [
          ['$10^{7}$', true],
          ['$10^{1}$', false, 'Top minus bottom is $4-(-3)$, and taking away a negative adds: $4+3=7$.'],
          ['$10^{-12}$', false, 'That multiplies the powers. When we divide, we subtract them: $4-(-3)$.']
        ],
        ok: '$10^{4-(-3)}=10^{7}$, so the answer so far is $0.8\\times10^{7}$.' },
      { q: '$0.8\\times10^{7}$ is not in standard form. What is it in standard form?',
        opts: [
          ['$8\\times10^{6}$', true],
          ['$8\\times10^{8}$', false, 'The front number got $10$ times bigger, so the power must go down by $1$ to keep the same value.'],
          ['$0.8\\times10^{7}$ is fine', false, 'The front number must be at least $1$. $0.8$ is less than $1$, so adjust it.']
        ],
        ok: '$0.8\\times10^{7}=8\\times10^{6}$.' },
      { q: 'Check the size: what is $36\\,000\\div0.0045$?',
        opts: [
          ['$8\\,000\\,000$', true],
          ['$800\\,000$', false, 'Dividing by a small number like $0.0045$ makes the answer much bigger. Count again: it is $8$ million.'],
          ['$162$', false, 'That is $36\\,000\\times0.0045$. Dividing by a number smaller than $1$ makes the answer bigger than $36\\,000$.']
        ],
        ok: '$36\\,000\\div0.0045=8\\,000\\,000=8\\times10^{6}$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 6):</b> divide the front numbers and subtract the powers (top minus bottom, and $m-(-n)=m+n$). If the front number is less than $1$, multiply it by $10$ and take $1$ from the power.'
  },
  t3: {
    title: 'Work out $4.7\\times10^{6}+8.5\\times10^{5}$ and give the answer in standard form.',
    steps: [
      { q: 'Which power of ten should both numbers use?',
        opts: [
          ['$10^{6}$, the larger power', true],
          ['$10^{11}$', false, 'We do not add the powers when we add numbers. Both numbers must use the same power first.'],
          ['None: just add $4.7+8.5$', false, 'The two numbers have different powers, so their front numbers count different things. Rewrite first.']
        ],
        ok: 'Use the larger power, $10^{6}$.' },
      { q: 'Write $8.5\\times10^{5}$ as something $\\times10^{6}$.',
        opts: [
          ['$0.85\\times10^{6}$', true],
          ['$85\\times10^{6}$', false, 'The power went up by $1$, so the front number must get $10$ times smaller, not bigger.'],
          ['$8.5\\times10^{6}$', false, 'That changes the value: $8.5\\times10^{6}$ is ten times bigger than $8.5\\times10^{5}$.']
        ],
        ok: '$8.5\\times10^{5}=0.85\\times10^{6}$.' },
      { q: 'Now add the front numbers and keep the power. What do you get?',
        opts: [
          ['$5.55\\times10^{6}$', true],
          ['$13.2\\times10^{11}$', false, 'That adds the front numbers and the powers without rewriting. Use $4.7+0.85$ and keep $10^{6}$.'],
          ['$5.55\\times10^{12}$', false, 'When we add, the power stays the same. Only the front numbers are added.']
        ],
        ok: '$4.7+0.85=5.55$, so the sum is $5.55\\times10^{6}$.' },
      { q: 'Is $5.55\\times10^{6}$ in standard form?',
        opts: [
          ['Yes: $5.55$ is between $1$ and $10$', true],
          ['No: it must be $55.5\\times10^{5}$', false, '$55.5$ is bigger than $10$, so that is not standard form. $5.55\\times10^{6}$ already is.']
        ],
        ok: 'Yes. Check: $4\\,700\\,000+850\\,000=5\\,550\\,000=5.55\\times10^{6}$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 11):</b> rewrite both numbers with the larger power of ten (the smaller number gets a front number below $1$), add or subtract the front numbers and keep the power, then adjust if the front number is not between $1$ and $10$.'
  },
  t4: {
    title: 'Which is bigger, $2^{60}$ or $3^{40}$?',
    steps: [
      { q: 'The bases $2$ and $3$ are different primes. What is the highest common factor of the exponents $60$ and $40$?',
        opts: [
          ['$20$', true],
          ['$10$', false, '$10$ divides both, but it is not the highest. $20$ also divides $60$ and $40$.'],
          ['$120$', false, '$120$ is the lowest common multiple. We need a number that divides both exponents.']
        ],
        ok: 'The highest common factor is $k=20$.' },
      { q: 'Write $2^{60}$ as (something)$^{20}$.',
        opts: [
          ['$8^{20}$', true],
          ['$6^{20}$', false, '$2^{60}=(2^{3})^{20}$, and $2^{3}=2\\times2\\times2=8$, not $6$.'],
          ['$2^{20}$', false, '$2^{20}$ is much smaller than $2^{60}$. Use $60=3\\times20$: $2^{60}=(2^{3})^{20}$.']
        ],
        ok: '$2^{60}=(2^{3})^{20}=8^{20}$.' },
      { q: 'Write $3^{40}$ as (something)$^{20}$.',
        opts: [
          ['$9^{20}$', true],
          ['$6^{20}$', false, '$3^{40}=(3^{2})^{20}$, and $3^{2}=3\\times3=9$, not $3\\times2$.'],
          ['$3^{20}$', false, '$3^{20}$ is much smaller than $3^{40}$. Use $40=2\\times20$: $3^{40}=(3^{2})^{20}$.']
        ],
        ok: '$3^{40}=(3^{2})^{20}=9^{20}$.' },
      { q: 'Now compare $8^{20}$ and $9^{20}$. Which is bigger?',
        opts: [
          ['$3^{40}$, because $9^{20}$ is bigger than $8^{20}$', true],
          ['$2^{60}$, because $60$ is bigger than $40$', false, 'A bigger exponent does not win when the bases are different. Compare with the same exponent.'],
          ['They are equal', false, 'Both have exponent $20$, but $9$ is bigger than $8$, so $9^{20}$ is bigger (Theorem 8).']
        ],
        ok: '$9^{20}>8^{20}$, so $3^{40}>2^{60}$.' }
    ],
    end: 'Done! <b>Method (Technique 14):</b> if the bases cannot be written as powers of one prime, find the highest common factor $k$ of the exponents, write each number as (something)$^{k}$, and compare the somethings (Theorem 8).'
  }
};
