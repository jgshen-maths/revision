window.HZ_STEPPERS = {
  t1: {
    title: '$4$ kg of rice costs $\\$9.20$. How much do $7$ kg cost?',
    steps: [
      { q: 'Is the cost directly proportional to the mass?',
        opts: [
          ['Yes: twice the rice costs twice as much', true],
          ['No: more rice should cost less per kilogram', false, 'The price per kilogram is the same here, so doubling the mass doubles the cost. That is direct proportion.']
        ],
        ok: 'Direct proportion: cost $\\div$ mass is always the same number.' },
      { q: 'The unitary method first finds the cost of <em>one</em> unit. What is the one unit here?',
        opts: [
          ['$1$ kg of rice', true],
          ['$\\$1$', false, 'We want the price of rice, so the one unit is $1$ kg. "How much rice for $\\$1$" answers a different question.'],
          ['$4$ kg of rice', false, '$4$ kg is the amount we already know. One unit means $1$ kg.']
        ],
        ok: 'We find the cost of $1$ kg.' },
      { q: 'What does $1$ kg cost?',
        opts: [
          ['$9.20\\div4=\\$2.30$', true],
          ['$9.20\\times4=\\$36.80$', false, 'That is the cost of $16$ kg. Going from $4$ kg down to $1$ kg, we divide by $4$.'],
          ['$4\\div9.20\\approx0.43$', false, 'That is how many kilograms you get for $\\$1$. We want dollars for $1$ kg: $9.20\\div4$.']
        ],
        ok: '$1$ kg costs $\\$2.30$.' },
      { q: 'Now multiply by the number of units you want. What do $7$ kg cost?',
        opts: [
          ['$2.30\\times7=\\$16.10$', true],
          ['$9.20\\times7=\\$64.40$', false, 'That is the cost of $7$ bags of $4$ kg, which is $28$ kg. Use the price of $1$ kg.'],
          ['$2.30+7=\\$9.30$', false, 'Proportion means multiplying, not adding: $7$ kg costs $7$ times as much as $1$ kg.']
        ],
        ok: '$7$ kg cost $\\$16.10$.' },
      { q: 'Check: is $\\$16.10$ sensible?',
        opts: [
          ['Yes: $7$ kg is more than $4$ kg, so it costs more than $\\$9.20$', true],
          ['No: it should be less than $\\$9.20$', false, 'More rice costs more. $\\$16.10$ is more than $\\$9.20$, as it should be.']
        ],
        ok: 'The answer is $\\$16.10$.' }
    ],
    end: 'Done! <b>Method (Technique 2):</b> divide to find the value for one unit, then multiply by the number of units you want. Check that the answer is sensible: more units should give a bigger answer.'
  },
  t2: {
    title: '$1$ fathom $=2$ yards, $1$ yard $=3$ feet and $1$ foot $=12$ inches. How many inches are there in $5$ fathoms?',
    steps: [
      { q: 'Each fact says "$1$ big unit $=k$ small units". Which chain takes us from fathoms to inches?',
        opts: [
          ['fathom $\\to$ yard $\\to$ foot $\\to$ inch', true],
          ['fathom $\\to$ foot $\\to$ yard $\\to$ inch', false, 'We only know fathoms in yards, yards in feet and feet in inches, so the links must go in that order.']
        ],
        ok: 'Fathom to yard ($\\times2$), yard to foot ($\\times3$), foot to inch ($\\times12$).' },
      { q: 'How many feet are there in $1$ fathom?',
        opts: [
          ['$2\\times3=6$ feet', true],
          ['$2+3=5$ feet', false, '$1$ fathom is $2$ yards, and each of those yards is $3$ feet. Two lots of $3$ is $2\\times3$, so multiply.']
        ],
        ok: '$1$ fathom $=6$ feet.' },
      { q: 'How many inches are there in $1$ fathom?',
        opts: [
          ['$6\\times12=72$ inches', true],
          ['$6\\div12=0.5$ inches', false, 'An inch is a <em>smaller</em> unit than a foot, so the number of inches must be bigger. Multiply by $12$.'],
          ['$6+12=18$ inches', false, 'Each of the $6$ feet is $12$ inches: multiply, do not add.']
        ],
        ok: 'Multiply along the chain: $1$ fathom $=2\\times3\\times12=72$ inches.' },
      { q: 'How many inches are there in $5$ fathoms?',
        opts: [
          ['$72\\times5=360$ inches', true],
          ['$72\\div5=14.4$ inches', false, '$5$ fathoms is longer than $1$ fathom, so we need more inches: multiply by $5$.']
        ],
        ok: '$5$ fathoms $=360$ inches.' },
      { q: 'To go back from inches to fathoms, what would you do?',
        opts: [
          ['Divide by $72$', true],
          ['Multiply by $72$', false, 'Fathoms are the bigger unit, so the number gets smaller: divide by the product $72$.']
        ],
        ok: 'For example, $360\\div72=5$ fathoms. The answer is $360$ inches.' }
    ],
    end: 'Done! <b>Method (Technique 6):</b> write each fact as "$1$ big unit $=k$ small units" and multiply the constants along the chain to go from the big unit to the small one; divide by the product to go back. If a link is missing, find a second route between two units you know.'
  },
  t3: {
    title: '$4$ machines harvest a field in $15$ hours. How many hours do $6$ machines take, working at the same rate?',
    steps: [
      { q: 'Check the story first. More machines means:',
        opts: [
          ['less time, so this is inverse proportion', true],
          ['more time, so this is direct proportion', false, 'More machines share the same field, so the job finishes sooner. More of one, less of the other: inverse proportion.']
        ],
        ok: 'The field (the job) stays the same, so this is inverse proportion.' },
      { q: 'Multiply to find the constant: how many machine-hours does the field need?',
        opts: [
          ['$4\\times15=60$ machine-hours', true],
          ['$15\\div4=3.75$', false, 'In inverse proportion the <em>product</em> stays the same. Multiply: $4\\times15$.'],
          ['$4+15=19$', false, 'The constant is a product, not a sum: $4$ machines for $15$ hours is $4\\times15$ machine-hours.']
        ],
        ok: 'The job is $60$ machine-hours.' },
      { q: 'Divide by the new number of machines. How long do $6$ machines take?',
        opts: [
          ['$60\\div6=10$ hours', true],
          ['$60\\times6=360$ hours', false, 'We share the $60$ machine-hours among $6$ machines, so divide.'],
          ['$15\\times\\dfrac64=22.5$ hours', false, 'That treats it as direct proportion. More machines must give less time.']
        ],
        ok: '$6$ machines take $10$ hours.' },
      { q: 'Check: is $10$ hours sensible?',
        opts: [
          ['Yes: more machines, so less than $15$ hours', true],
          ['No: it should be more than $15$ hours', false, '$6$ machines is more than $4$, so they finish sooner. $10\\lt15$ is right.']
        ],
        ok: 'Also $6\\times10=60$, the same machine-hours. The answer is $10$ hours.' }
    ],
    end: 'Done! <b>Method (Technique 10):</b> check that more of one means less of the other with a fixed job, multiply to get the constant $k=x_1y_1$, then divide: $y_2=\\dfrac{k}{x_2}$.'
  },
  t4: {
    title: 'Tap A fills a tank in $4$ hours and tap B fills it in $12$ hours. How long do they take together?',
    steps: [
      { q: 'Turn A\'s time into a rate. How much of the tank does A fill in $1$ hour?',
        opts: [
          ['$\\dfrac14$ of the tank', true],
          ['$4$ tanks', false, 'A needs $4$ hours for <em>one</em> tank, so in $1$ hour it fills only $\\dfrac14$ of it.']
        ],
        ok: 'A\'s rate is $\\dfrac14$ tank per hour.' },
      { q: 'How much of the tank does B fill in $1$ hour?',
        opts: [
          ['$\\dfrac1{12}$ of the tank', true],
          ['$12$ tanks', false, 'B takes $12$ hours for one tank, so in $1$ hour it fills $\\dfrac1{12}$.']
        ],
        ok: 'B\'s rate is $\\dfrac1{12}$ tank per hour.' },
      { q: 'Both taps help, so add the rates. What is $\\dfrac14+\\dfrac1{12}$?',
        opts: [
          ['$\\dfrac3{12}+\\dfrac1{12}=\\dfrac4{12}=\\dfrac13$', true],
          ['$\\dfrac2{16}=\\dfrac18$', false, 'Do not add the tops and the bottoms. Use a common denominator: $\\dfrac14=\\dfrac3{12}$.']
        ],
        ok: 'Together they fill $\\dfrac13$ of the tank per hour.' },
      { q: 'Take the reciprocal of the total rate. How long do they take together?',
        opts: [
          ['$3$ hours', true],
          ['$8$ hours', false, 'That is the average of the two times. Working together must be faster than A alone ($4$ hours).'],
          ['$16$ hours', false, 'Adding the times is wrong: two taps together are faster than either one alone.']
        ],
        ok: '$\\dfrac13$ of a tank per hour means $3$ hours for the whole tank.' },
      { q: 'Check: is $3$ hours sensible?',
        opts: [
          ['Yes: it is less than $4$ hours, the time of the faster tap alone', true],
          ['No: it should be between $4$ and $12$ hours', false, 'B adds extra water, so together they must beat A\'s $4$ hours.']
        ],
        ok: 'The answer is $3$ hours.' }
    ],
    end: 'Done! <b>Method (Technique 14):</b> turn each time into a rate $\\dfrac1{\\text{time}}$, add the rates that help (subtract any that hinder), and take the reciprocal of the total rate to get the time.'
  },
  t5: {
    title: '$3$ workers lay $2$ identical paths in $6$ hours. How many hours do $4$ workers take to lay $6$ such paths?',
    steps: [
      { q: 'Count the effort in the first situation. How many worker-hours is it?',
        opts: [
          ['$3\\times6=18$ worker-hours', true],
          ['$3+6=9$ worker-hours', false, '$3$ workers each working $6$ hours is $3\\times6$ worker-hours: multiply.'],
          ['$6\\div3=2$ worker-hours', false, 'Effort is workers <em>times</em> hours.']
        ],
        ok: 'The first job used $18$ worker-hours.' },
      { q: 'Those $18$ worker-hours laid $2$ paths. How many worker-hours does one path need?',
        opts: [
          ['$18\\div2=9$ worker-hours', true],
          ['$18\\times2=36$ worker-hours', false, 'One path is half the work of two paths, so divide by $2$.']
        ],
        ok: 'One path needs $9$ worker-hours.' },
      { q: 'How many worker-hours do $6$ paths need?',
        opts: [
          ['$9\\times6=54$ worker-hours', true],
          ['$9\\times4=36$ worker-hours', false, 'The effort depends on the number of <em>paths</em> ($6$), not the number of workers.']
        ],
        ok: '$6$ paths need $54$ worker-hours.' },
      { q: 'Share the effort among $4$ workers. How many hours do they take?',
        opts: [
          ['$54\\div4=13.5$ hours', true],
          ['$54\\times4=216$ hours', false, 'More workers share the effort, so divide by $4$.'],
          ['$54\\div6=9$ hours', false, 'Divide by the number of workers ($4$), not the number of paths.']
        ],
        ok: '$4$ workers take $13.5$ hours.' },
      { q: 'Check another way. The paths are multiplied by $3$ and the workers by $\\dfrac43$. The time is multiplied by:',
        opts: [
          ['$3\\div\\dfrac43=\\dfrac94$, and $6\\times\\dfrac94=13.5$', true],
          ['$3\\times\\dfrac43=4$, so $24$ hours', false, 'More workers means <em>less</em> time, so divide by $\\dfrac43$, do not multiply.']
        ],
        ok: 'Both ways give $13.5$ hours.' }
    ],
    end: 'Done! <b>Method (Technique 18):</b> count the effort (workers $\\times$ hours), divide by the work units to get the effort for one unit, multiply by the new work units, then divide by the new number of workers to get the time.'
  }
};
