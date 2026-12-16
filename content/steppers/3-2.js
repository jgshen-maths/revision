window.HZ_STEPPERS = {
  t1: {
    title: 'The base of a rectangle is increased by $150\\%$ and the area stays the same. By what percentage does the width change?',
    steps: [
      { q: 'Which quantity stays fixed?',
        opts: [
          ['The area', true],
          ['The base', false, 'The base is the one that changes. Look for the product that the question keeps the same.'],
          ['The width', false, 'The width is what we want to find, so it must change.']
        ],
        ok: 'The area is base $\\times$ width, and it stays fixed.' },
      { q: 'What is the multiplier $m$ for the base?',
        opts: [
          ['$m=2.5$', true],
          ['$m=1.5$', false, 'That is only the increase. The multiplier is $1+\\dfrac{150}{100}=2.5$: keep the original $1$.'],
          ['$m=0.4$', false, 'A rise makes the multiplier bigger than $1$.']
        ],
        ok: '$m=1+\\dfrac{150}{100}=2.5$.' },
      { q: 'The product is fixed, so what is the multiplier for the width?',
        opts: [
          ['$\\dfrac1{2.5}=0.4$', true],
          ['$1-1.5=-0.5$', false, 'Subtracting the percentage does not keep the product fixed. Use the opposite multiplier $\\dfrac1m$.'],
          ['$2.5$', false, 'That is the base multiplier. The width must shrink so the area stays the same.']
        ],
        ok: 'The width is multiplied by $\\dfrac1{2.5}=0.4$.' },
      { q: 'Write the width multiplier $0.4$ as a percentage change.',
        opts: [
          ['A decrease of $60\\%$', true],
          ['A decrease of $40\\%$', false, '$0.4$ is the part that is <em>kept</em>. The part lost is $1-0.4=0.6$.'],
          ['A decrease of $150\\%$', false, 'Nothing can fall by more than $100\\%$. Use $(0.4-1)\\times100$.']
        ],
        ok: '$(0.4-1)\\times100=-60$: a decrease of $60\\%$.' },
      { q: 'Check: what is $2.5\\times0.4$?',
        opts: [
          ['$1$, so the area is unchanged', true],
          ['$2.9$', false, 'That is $2.5+0.4$. Multipliers are multiplied, not added.']
        ],
        ok: 'The area is multiplied by $1$, so it stays the same.' }
    ],
    end: 'Done! <b>Method (Technique 1):</b> when a product stays fixed and one quantity is multiplied by $m$, the other is multiplied by $\\dfrac1m$. Turn it back into a percentage with $\\left(\\dfrac1m-1\\right)\\times100$.'
  },
  t2: {
    title: 'A guitar costs the same as $45$ music lessons. The guitar price rises by $20\\%$ and the lesson price rises by $50\\%$. How many lessons is a guitar worth now?',
    steps: [
      { q: 'What are the multipliers $a$ (guitar, the item) and $b$ (lesson, the unit)?',
        opts: [
          ['$a=1.2$, $b=1.5$', true],
          ['$a=0.2$, $b=0.5$', false, 'Those are only the increases. A rise of $p\\%$ has multiplier $1+\\dfrac p{100}$.'],
          ['$a=1.5$, $b=1.2$', false, 'These are swapped: the guitar rises by $20\\%$, the lesson by $50\\%$.']
        ],
        ok: '$a=1.2$ and $b=1.5$.' },
      { q: 'The new number of lessons is the old number times what?',
        opts: [
          ['$\\dfrac ab$', true],
          ['$\\dfrac ba$', false, 'This is upside down. A dearer guitar means <em>more</em> lessons, so $a$ goes on top.'],
          ['$a\\times b$', false, 'If both prices rise by the same amount the number cannot change, but $a\\times b$ would change it.']
        ],
        ok: 'New number $=45\\times\\dfrac ab$.' },
      { q: 'What is $\\dfrac{1.2}{1.5}$ as a fraction?',
        opts: [
          ['$\\dfrac45$', true],
          ['$\\dfrac54$', false, 'That is $\\dfrac{1.5}{1.2}$, the fraction turned upside down.'],
          ['$\\dfrac7{10}$', false, 'Percentages of different prices cannot be subtracted. Divide: $\\dfrac{12}{15}=\\dfrac45$.']
        ],
        ok: '$\\dfrac{1.2}{1.5}=\\dfrac{12}{15}=\\dfrac45$.' },
      { q: 'How many lessons is a guitar worth now?',
        opts: [
          ['$36$', true],
          ['$56.25$', false, 'That uses $\\dfrac54$. Multiply by $\\dfrac45$.'],
          ['$45$', false, 'The two prices rise by different percentages, so the number changes.']
        ],
        ok: '$45\\times\\dfrac45=36$ lessons.' },
      { q: 'Sense check: the lesson price rose more than the guitar price. So the number of lessons should:',
        opts: [
          ['go down', true],
          ['go up', false, 'Each lesson is now dearer compared with the guitar, so fewer lessons make one guitar.']
        ],
        ok: 'It went down from $45$ to $36$, so the answer makes sense.' }
    ],
    end: 'Done! <b>Method (Technique 2):</b> new number $=$ old number $\\times\\dfrac ab$, where $a$ is the multiplier of the item and $b$ the multiplier of the unit it is counted in. Check that the number moves the right way.'
  },
  t3: {
    title: 'A trader sells a table for $\\$378$ and makes a profit of $8\\%$ on the cost. What was the cost price?',
    steps: [
      { q: 'The $8\\%$ profit is a percentage of which price?',
        opts: [
          ['The cost price', true],
          ['The selling price', false, 'Profit and loss percentages are on the cost, the price the trader paid.']
        ],
        ok: 'The cost price $C$ is the $100\\%$.' },
      { q: 'What is the multiplier $m$ with $S=C\\times m$?',
        opts: [
          ['$m=1.08$', true],
          ['$m=0.92$', false, 'That is for a loss of $8\\%$. A profit makes the selling price bigger.'],
          ['$m=1.8$', false, '$8\\%=0.08$, not $0.8$.']
        ],
        ok: '$378=C\\times1.08$.' },
      { q: 'How do we find $C$?',
        opts: [
          ['$C=378\\div1.08$', true],
          ['$C=378\\times0.92$', false, 'This takes $8\\%$ of the selling price. Never take the percentage of $S$: divide by $m$.'],
          ['$C=378\\times1.08$', false, 'That goes forward again. To undo &ldquo;multiply by $1.08$&rdquo;, divide by $1.08$.']
        ],
        ok: 'Undo the multiplier: $C=\\dfrac{378}{1.08}$.' },
      { q: 'What is $378\\div1.08$?',
        opts: [
          ['$350$', true],
          ['$347.76$', false, 'That is $378\\times0.92$, which is not the same as dividing by $1.08$.'],
          ['$408.24$', false, 'That is $378\\times1.08$. The cost must be less than the selling price.']
        ],
        ok: 'The cost price was $\\$350$.' },
      { q: 'Check by going forward. Which line is right?',
        opts: [
          ['$350\\times1.08=378$', true],
          ['$350+8=358$', false, 'The profit is $8\\%$ of $350$, not $\\$8$.']
        ],
        ok: '$350\\times1.08=378$, the selling price. Correct.' }
    ],
    end: 'Done! <b>Method (Technique 3):</b> the profit or loss percentage is on the cost price $C$. Write $S=C\\times m$, then divide: $C=S\\div m$. Check by going forward.'
  },
  t4: {
    title: 'A tablet worth $\\$800$ loses $25\\%$ of its value each year. What is it worth after $3$ years?',
    steps: [
      { q: 'What is the multiplier $m$ for one year?',
        opts: [
          ['$m=0.75$', true],
          ['$m=0.25$', false, 'That is the part lost. Each year the tablet keeps $100\\%-25\\%=75\\%$.'],
          ['$m=1.25$', false, 'The value goes down, so the multiplier is less than $1$.']
        ],
        ok: 'Each year the value is multiplied by $0.75$.' },
      { q: 'Which calculation gives the value after $3$ years?',
        opts: [
          ['$800\\times0.75^3$', true],
          ['$800-3\\times200$', false, 'Each year loses $25\\%$ of a <em>smaller</em> value, not $25\\%$ of $\\$800$ again.'],
          ['$800\\times0.75\\times3$', false, 'Three years means multiplying by $0.75$ three times: a power, not times $3$.']
        ],
        ok: 'After $n$ years the value is $800\\times0.75^n$.' },
      { q: 'What is $0.75^3$?',
        opts: [
          ['$0.421875$', true],
          ['$2.25$', false, 'That is $0.75\\times3$. Work out $0.75\\times0.75\\times0.75$.'],
          ['$0.25$', false, 'That is $1-0.75$. Multiply $0.75$ by itself three times.']
        ],
        ok: '$0.75^3=0.421875$.' },
      { q: 'What is the tablet worth after $3$ years?',
        opts: [
          ['$\\$337.50$', true],
          ['$\\$200$', false, 'That takes $25\\%$ of $\\$800$ three times. The loss is on the new value each year.'],
          ['$\\$600$', false, 'That is after $1$ year only.']
        ],
        ok: '$800\\times0.421875=337.5$, so $\\$337.50$.' },
      { q: 'Sense check: why is the answer more than $\\$200$?',
        opts: [
          ['Each year loses $25\\%$ of a smaller value', true],
          ['The tablet gains value', false, 'It loses value every year, from $\\$800$ down to $\\$337.50$.']
        ],
        ok: 'The yearly losses get smaller: $\\$200$, then $\\$150$, then $\\$112.50$.' }
    ],
    end: 'Done! <b>Method (Technique 5):</b> find the multiplier $m$ for one step and count the steps $n$. The final value is $Q\\times m^n$, and the total percentage change is $(m^n-1)\\times100$.'
  },
  t5: {
    title: '$\\$5000$ is invested at $10\\%$ per year for $3$ years. How much more does compound interest give than simple interest?',
    steps: [
      { q: 'With simple interest, how much interest is paid each year?',
        opts: [
          ['$\\$500$', true],
          ['$\\$50$', false, '$10\\%=0.1$, and $0.1\\times5000=500$.'],
          ['$10\\%$ of the amount at the end of last year', false, 'That is compound interest. Simple interest is always $10\\%$ of the first $\\$5000$.']
        ],
        ok: '$5000\\times0.1=500$ every year.' },
      { q: 'What is the simple-interest amount after $3$ years?',
        opts: [
          ['$\\$6500$', true],
          ['$\\$5500$', false, 'That is after $1$ year. Add $\\$500$ for each of the $3$ years.'],
          ['$\\$6655$', false, 'That is the compound amount. Simple interest adds the same $\\$500$ each year.']
        ],
        ok: '$5000+3\\times500=6500$.' },
      { q: 'What is the compound multiplier for $3$ years?',
        opts: [
          ['$1.1^3=1.331$', true],
          ['$1.3$', false, 'That is $1+3\\times0.1$, which is simple interest. Compound multiplies by $1.1$ three times.'],
          ['$1.1\\times3=3.3$', false, 'Three years is a power: $1.1\\times1.1\\times1.1$.']
        ],
        ok: '$1.1^3=1.331$.' },
      { q: 'What is the compound-interest amount after $3$ years?',
        opts: [
          ['$\\$6655$', true],
          ['$\\$6650$', false, 'Keep all the digits: $1.1^3=1.331$, not $1.33$.'],
          ['$\\$6500$', false, 'That is the simple-interest amount.']
        ],
        ok: '$5000\\times1.331=6655$.' },
      { q: 'How many dollars more does compound interest give?',
        opts: [
          ['$\\$155$', true],
          ['$\\$1655$', false, 'That is all the compound interest. Subtract the simple amount, $\\$6500$.'],
          ['$-\\$155$', false, 'Compound interest is never less than simple interest (Theorem 7).']
        ],
        ok: '$6655-6500=155$: compound gives $\\$155$ more.' }
    ],
    end: 'Done! <b>Method (Technique 7):</b> simple amount $=P\\left(1+\\dfrac{nR}{100}\\right)$, compound amount $=P\\left(1+\\dfrac R{100}\\right)^n$. The difference is the extra from compounding, and it is never negative (Theorem 7).'
  }
};
