window.HZ_STEPPERS = {
  t1: {
    title: 'A length is $0.0580$ m, correct to $3$ significant figures. Write its error interval.',
    steps: [
      { q: 'Which digit is the last significant digit of $0.0580$?',
        opts: [
          ['The final $0$', true],
          ['The $8$', false, 'We are told there are $3$ significant figures: $5$, $8$ and the final $0$. That last zero is not a place-holder.'],
          ['The $5$', false, '$5$ is the first significant digit. Count three of them: $5$, $8$, $0$.']
        ],
        ok: 'The significant digits are $5$, $8$, $0$, so the last one is the final $0$.' },
      { q: 'What is the place value $u$ of that digit?',
        opts: [
          ['$u=0.0001$', true],
          ['$u=0.001$', false, 'That is the place of the $8$. The final $0$ is one place further right.'],
          ['$u=0.00001$', false, 'Count the places after the point: the final $0$ is the fourth decimal place, the ten-thousandths.']
        ],
        ok: 'The final $0$ is in the ten-thousandths place, so $u=0.0001$ (Technique 3).' },
      { q: 'Theorem 1 says go half a unit down and half a unit up. What is half of $u$?',
        opts: [
          ['$0.00005$', true],
          ['$0.0001$', false, 'That is a whole unit. The rounded value is the middle of the interval, so we go only half a unit each way.'],
          ['$0.0005$', false, 'Half of $0.0001$ is smaller than $0.0001$, not bigger.']
        ],
        ok: 'Half a unit is $0.00005$.' },
      { q: 'So what is the error interval for the length $x$?',
        opts: [
          ['$0.05795\\le x\\lt0.05805$', true],
          ['$0.05795\\lt x\\le0.05805$', false, 'The ends are the wrong way round. The lower bound rounds up to $0.0580$, so it is included; the upper bound is not.'],
          ['$0.0575\\le x\\lt0.0585$', false, 'This uses $u=0.001$, which is $2$ significant figures. Here the final $0$ counts too.']
        ],
        ok: '$0.05795\\le x\\lt0.05805$.' },
      { q: 'Test the upper edge (Technique 2): what is $0.05805$ to $3$ significant figures?',
        opts: [
          ['$0.0581$, so it is not in the interval', true],
          ['$0.0580$, so it is in the interval', false, 'A $5$ in the next place rounds up. $0.05805$ goes up to $0.0581$, so it must be left out.'],
          ['$0.058$, so it is in the interval', false, 'That is only $2$ significant figures. With $3$ s.f. we keep the digit in the ten-thousandths place.']
        ],
        ok: '$0.05805$ rounds to $0.0581$, so the upper end is not included ✓.' }
    ],
    end: 'Done! <b>Method (Technique 3):</b> find the last significant digit (a zero at the end of a decimal counts when we are told it is significant). Its place value is $u$. Go half a unit down (included) and half a unit up (not included), and test the edges.'
  },
  t2: {
    title: 'A whole number $n$ is $25$ to the nearest $5$ and also $30$ to the nearest $10$. Which numbers can $n$ be?',
    steps: [
      { q: 'What is the error interval for "$25$ to the nearest $5$"?',
        opts: [
          ['$[22.5,\\ 27.5)$', true],
          ['$[20,\\ 30)$', false, 'The unit is $5$, so we go half of $5$, which is $2.5$, each way, not $5$.'],
          ['$[24.5,\\ 25.5)$', false, 'That is for the nearest whole number. Here the unit is $5$.']
        ],
        ok: '$22.5\\le n\\lt27.5$, which is $[22.5,\\ 27.5)$.' },
      { q: 'What is the error interval for "$30$ to the nearest $10$"?',
        opts: [
          ['$[25,\\ 35)$', true],
          ['$[27.5,\\ 32.5)$', false, 'That uses a unit of $5$. Here the unit is $10$, so we go $5$ each way.'],
          ['$[29.5,\\ 30.5)$', false, 'That is for the nearest whole number. Here the unit is $10$.']
        ],
        ok: '$25\\le n\\lt35$, which is $[25,\\ 35)$.' },
      { q: 'Technique 7: take the larger lower end and the smaller upper end. What are they?',
        opts: [
          ['$25$ and $27.5$', true],
          ['$22.5$ and $35$', false, 'That takes the smaller lower end and the larger upper end, which gives "either statement", not "both".'],
          ['$25$ and $35$', false, 'That is just the second interval. The upper end must be the smaller of $27.5$ and $35$.']
        ],
        ok: 'Larger lower end $25$, smaller upper end $27.5$.' },
      { q: 'Is $25$ below $27.5$? What is the intersection?',
        opts: [
          ['Yes, so $25\\le n\\lt27.5$', true],
          ['Yes, so $25\\lt n\\lt27.5$', false, 'The lower end $25$ came from $[25,\\ 35)$, where it is included. Keep the $\\le$.'],
          ['The statements contradict each other', false, 'They contradict only when the larger lower end is not below the smaller upper end. Here $25\\lt27.5$.']
        ],
        ok: 'The intersection is $25\\le n\\lt27.5$.' },
      { q: 'Which whole numbers lie in $25\\le n\\lt27.5$ (Technique 4)?',
        opts: [
          ['$25,\\ 26,\\ 27$', true],
          ['$26,\\ 27$', false, '$25$ is included: it is $25$ to the nearest $5$, and it rounds up to $30$ to the nearest $10$.'],
          ['$25,\\ 26,\\ 27,\\ 28$', false, '$28$ is not below $27.5$. To the nearest $5$, $28$ rounds to $30$, not $25$.']
        ],
        ok: '$n$ can be $25$, $26$ or $27$. Check: each rounds to $25$ (nearest $5$) and to $30$ (nearest $10$) ✓.' }
    ],
    end: 'Done! <b>Method (Technique 7):</b> write both error intervals as $[\\text{lower},\\ \\text{upper})$, take the larger lower end and the smaller upper end, and check the lower end is below the upper end. Then list the whole numbers inside (Technique 4).'
  },
  t3: {
    title: '$a=8.6$ and $b=3.2$, each correct to $1$ decimal place. Find the bounds of $a-b$.',
    steps: [
      { q: 'Technique 9: list the bounds first. What are the bounds of $a$?',
        opts: [
          ['$8.55$ and $8.65$', true],
          ['$8.5$ and $8.7$', false, 'The unit is $0.1$, so we go half of it, $0.05$, each way, not $0.1$.'],
          ['$8.595$ and $8.605$', false, 'That uses a unit of $0.01$. One decimal place means $u=0.1$.']
        ],
        ok: '$8.55\\le a\\lt8.65$.' },
      { q: 'What are the bounds of $b$?',
        opts: [
          ['$3.15$ and $3.25$', true],
          ['$3.1$ and $3.3$', false, 'Go half a unit each way: $3.2-0.05$ and $3.2+0.05$.'],
          ['$3.195$ and $3.205$', false, 'That uses a unit of $0.01$. One decimal place means $u=0.1$.']
        ],
        ok: '$3.15\\le b\\lt3.25$.' },
      { q: 'To make $a-b$ as big as possible, which bounds do we use?',
        opts: [
          ['Upper of $a$, lower of $b$', true],
          ['Upper of $a$, upper of $b$', false, 'A bigger $b$ takes more away, so $a-b$ gets smaller. Make $b$ small.'],
          ['Lower of $a$, lower of $b$', false, 'A smaller $a$ makes $a-b$ smaller. Make $a$ big.']
        ],
        ok: 'Make $a$ big and $b$ small (Technique 11).' },
      { q: 'So what is the upper bound of $a-b$?',
        opts: [
          ['$8.65-3.15=5.5$', true],
          ['$8.65-3.25=5.4$', false, 'This uses the upper bound of $b$. For the biggest difference, subtract the lower bound of $b$.'],
          ['$8.6-3.2=5.4$', false, 'That uses the rounded values. For a bound, use the bounds: $8.65-3.15$.']
        ],
        ok: 'Upper bound $=5.5$.' },
      { q: 'And the lower bound of $a-b$?',
        opts: [
          ['$8.55-3.25=5.3$', true],
          ['$8.55-3.15=5.4$', false, 'For the smallest difference, make $b$ as big as possible: use the upper bound of $b$.'],
          ['$8.65-3.25=5.4$', false, 'For the smallest difference, make $a$ as small as possible: use the lower bound of $a$.']
        ],
        ok: 'Lower bound $=5.3$.' },
      { q: 'Can $a-b$ actually equal $5.3$?',
        opts: [
          ['No: that needs $b=3.25$, which $b$ never reaches', true],
          ['Yes: $5.3$ is the lower bound, so it is included', false, 'The lower bound uses the upper bound of $b$, and $b\\lt3.25$. So $a-b$ only gets as close to $5.3$ as we like.'],
          ['Yes: $8.55$ is included, so $5.3$ is too', false, 'It needs both $a=8.55$ and $b=3.25$, and $b$ can never be $3.25$.']
        ],
        ok: 'Neither end can be reached ($5.5$ would need $a=8.65$ too), so $5.3\\lt a-b\\lt5.5$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 11):</b> list the bounds of $a$ and $b$ first. Upper bound of $a-b$ = upper of $a$ $-$ lower of $b$; lower bound = lower of $a$ $-$ upper of $b$. Then check which ends can really be reached.'
  },
  t4: {
    title: 'A stone has mass $130$ g and volume $50$ cm$^3$, each to the nearest $10$. Find the bounds of its density $\\dfrac{\\text{mass}}{\\text{volume}}$.',
    steps: [
      { q: 'What are the bounds of the mass?',
        opts: [
          ['$125$ g and $135$ g', true],
          ['$120$ g and $140$ g', false, 'The unit is $10$, so go half of it, $5$, each way.'],
          ['$129.5$ g and $130.5$ g', false, 'That is for the nearest whole number. Here the unit is $10$.']
        ],
        ok: '$125\\le m\\lt135$.' },
      { q: 'What are the bounds of the volume?',
        opts: [
          ['$45$ cm$^3$ and $55$ cm$^3$', true],
          ['$40$ cm$^3$ and $60$ cm$^3$', false, 'Go half a unit each way: $50-5$ and $50+5$.'],
          ['$49.5$ cm$^3$ and $50.5$ cm$^3$', false, 'That is for the nearest whole number. Here the unit is $10$.']
        ],
        ok: '$45\\le V\\lt55$.' },
      { q: 'For the upper bound of $\\dfrac mV$, which bounds do we use?',
        opts: [
          ['Upper of $m$ $\\div$ lower of $V$', true],
          ['Upper of $m$ $\\div$ upper of $V$', false, 'Dividing by a bigger number gives a smaller answer. Divide by the smallest volume.'],
          ['Lower of $m$ $\\div$ lower of $V$', false, 'A smaller mass gives a smaller density. Use the biggest mass.']
        ],
        ok: 'Biggest top, smallest bottom (Technique 15).' },
      { q: 'So what is the upper bound of the density?',
        opts: [
          ['$\\dfrac{135}{45}=3$ g/cm$^3$', true],
          ['$\\dfrac{135}{55}\\approx2.45$ g/cm$^3$', false, 'This divides by the upper bound of the volume. For the biggest answer, divide by the lower bound, $45$.'],
          ['$\\dfrac{130}{50}=2.6$ g/cm$^3$', false, 'That is the density from the rounded values. Use the bounds.']
        ],
        ok: 'Upper bound $=3$ g/cm$^3$.' },
      { q: 'And the lower bound of the density?',
        opts: [
          ['$\\dfrac{125}{55}\\approx2.27$ g/cm$^3$', true],
          ['$\\dfrac{125}{45}\\approx2.78$ g/cm$^3$', false, 'For the smallest answer, divide by the biggest volume, $55$.'],
          ['$\\dfrac{135}{55}\\approx2.45$ g/cm$^3$', false, 'For the smallest answer, use the smallest mass, $125$.']
        ],
        ok: 'Lower bound $=\\dfrac{125}{55}=\\dfrac{25}{11}\\approx2.27$ g/cm$^3$. Neither end can be reached, so the density is between about $2.27$ and $3$ g/cm$^3$ ✓.' }
    ],
    end: 'Done! <b>Method (Technique 15):</b> list the bounds of the top and the bottom first. Upper bound of $\\dfrac ab$ = upper of $a$ $\\div$ lower of $b$; lower bound = lower of $a$ $\\div$ upper of $b$. Dividing by a smaller number gives a bigger answer.'
  }
};
