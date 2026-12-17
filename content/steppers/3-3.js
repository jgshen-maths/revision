window.HZ_STEPPERS = {
  t1: {
    title: 'Write $0.45$ kg $:300$ g in simplest form.',
    steps: [
      { q: 'First make the units the same. What is $0.45$ kg in grams?',
        opts: [
          ['$450$ g', true],
          ['$45$ g', false, '$1$ kg $=1000$ g, so multiply by $1000$, not by $100$.'],
          ['$4500$ g', false, 'One zero too many: $0.45\\times1000=450$.']
        ],
        ok: '$0.45$ kg $=450$ g, so the ratio is $450:300$.' },
      { q: 'Which is the ratio written in the order the question asks?',
        opts: [
          ['$450:300$', true],
          ['$300:450$', false, 'The order matters: the kilograms came first, so $450$ goes first.']
        ],
        ok: 'Keep the order: $450:300$.' },
      { q: 'What is the HCF of $450$ and $300$?',
        opts: [
          ['$150$', true],
          ['$50$', false, '$50$ is a common factor, but not the <em>highest</em>: you would get $9:6$, which still simplifies.'],
          ['$30$', false, '$30$ is a common factor, but not the highest one.']
        ],
        ok: '$450=3\\times150$ and $300=2\\times150$, so the HCF is $150$.' },
      { q: 'Divide both terms by $150$. What do you get?',
        opts: [
          ['$3:2$', true],
          ['$2:3$', false, 'Same numbers, wrong order. The first term was $450$.'],
          ['$9:6$', false, 'That is dividing by $50$. Divide by the HCF $150$.']
        ],
        ok: '$450\\div150=3$ and $300\\div150=2$: the ratio is $3:2$.' },
      { q: 'Check: are $3$ and $2$ coprime?',
        opts: [
          ['Yes, $\\gcd(3,2)=1$, so $3:2$ is in simplest form', true],
          ['No, we can divide again', false, 'The only common factor of $3$ and $2$ is $1$, so we are done.']
        ],
        ok: 'The answer is $3:2$.' }
    ],
    end: 'Done! <b>Method (Technique 1):</b> make the units the same, clear any decimals or fractions, divide every term by the HCF, and check the terms are coprime. Keep the terms in the order the question gives.'
  },
  t2: {
    title: '$a:b=3:4$ and $b:c=10:7$. Find $a:c$.',
    steps: [
      { q: 'Which quantity is in both ratios?',
        opts: [
          ['$b$', true],
          ['$a$', false, '$a$ is only in the first ratio.'],
          ['$c$', false, '$c$ is only in the second ratio.']
        ],
        ok: '$b$ is the common term: it is $4$ in one ratio and $10$ in the other.' },
      { q: 'What is the lowest common multiple of $4$ and $10$?',
        opts: [
          ['$20$', true],
          ['$40$', false, '$40$ is a common multiple, but not the lowest. The numbers would get bigger than needed.'],
          ['$14$', false, 'That is $4+10$. We need a number that both $4$ and $10$ divide.']
        ],
        ok: 'LCM$(4,10)=20$, so we make $b=20$ in both ratios.' },
      { q: 'Scale $a:b=3:4$ so that $b=20$.',
        opts: [
          ['$15:20$', true],
          ['$3:20$', false, 'Multiply <em>both</em> terms by $5$, or the ratio changes.'],
          ['$19:20$', false, 'Adding $16$ to both terms changes the ratio. Multiply both terms by $5$.']
        ],
        ok: '$3:4=15:20$ (both terms times $5$). Also $10:7=20:14$ (both terms times $2$).' },
      { q: 'Now write the three-part ratio $a:b:c$.',
        opts: [
          ['$15:20:14$', true],
          ['$3:4:7$', false, 'The two ratios cannot be stuck together until $b$ is the same number in both.'],
          ['$15:20:7$', false, 'When $b$ went from $10$ to $20$, $c$ must also be doubled: $7\\to14$.']
        ],
        ok: '$a:b:c=15:20:14$. The HCF of $15$, $20$ and $14$ is $1$, so it is already simplest.' },
      { q: 'So what is $a:c$?',
        opts: [
          ['$15:14$', true],
          ['$3:7$', false, 'These come from the ratios before $b$ was matched, so they do not describe the same $b$.'],
          ['$14:15$', false, 'The order matters: $a$ comes first.']
        ],
        ok: '$a:c=15:14$.' }
    ],
    end: 'Done! <b>Method (Technique 4):</b> find the common term, make it equal to the LCM in both ratios by scaling each whole ratio, read off the three-part ratio, then take the two terms you need.'
  },
  t3: {
    title: 'In a club the ratio of boys to girls is $3:5$. Then $4$ boys join and $4$ girls leave, and the ratio becomes $2:3$. How many girls are in the club now?',
    steps: [
      { q: 'How do we write the starting numbers?',
        opts: [
          ['$3k$ boys and $5k$ girls', true],
          ['$3$ boys and $5$ girls', false, 'The ratio is not the real count. The real counts are $3k$ and $5k$ for some whole number $k$.'],
          ['$3k$ boys and $5$ girls', false, 'Both counts use the same $k$: $3k$ and $5k$.']
        ],
        ok: 'Boys $=3k$ and girls $=5k$.' },
      { q: 'What are the counts after the change?',
        opts: [
          ['$3k+4$ boys and $5k-4$ girls', true],
          ['$3k-4$ boys and $5k+4$ girls', false, 'Swapped: boys <em>join</em> (add) and girls <em>leave</em> (subtract).'],
          ['$3k+4$ boys and $5k+4$ girls', false, 'The girls leave, so subtract $4$.']
        ],
        ok: 'Now there are $3k+4$ boys and $5k-4$ girls.' },
      { q: 'The new ratio is $2:3$. Cross-multiply $\\dfrac{3k+4}{5k-4}=\\dfrac23$.',
        opts: [
          ['$3(3k+4)=2(5k-4)$', true],
          ['$2(3k+4)=3(5k-4)$', false, 'Cross-multiplying puts each top with the <em>other</em> bottom: $3\\times(3k+4)$ and $2\\times(5k-4)$.'],
          ['$3k+4=2$ and $5k-4=3$', false, 'The new ratio is not the new count, just as $3:5$ was not.']
        ],
        ok: '$3(3k+4)=2(5k-4)$, so $9k+12=10k-8$.' },
      { q: 'Solve $9k+12=10k-8$.',
        opts: [
          ['$k=20$', true],
          ['$k=-20$', false, 'A count cannot be negative. Check the signs: $12+8=10k-9k$.'],
          ['$k=4$', false, 'Test it: $9\\times4+12=48$ but $10\\times4-8=32$. They are not equal.']
        ],
        ok: '$12+8=10k-9k$, so $k=20$. At the start there are $60$ boys and $100$ girls.' },
      { q: 'How many girls are in the club now?',
        opts: [
          ['$96$', true],
          ['$100$', false, 'That is before the $4$ girls leave.'],
          ['$20$', false, 'That is $k$. Answer the question that was asked: the girls now are $5k-4$.']
        ],
        ok: 'Girls now $=5\\times20-4=96$.' },
      { q: 'Check: there are now $64$ boys and $96$ girls. What is $64:96$ in simplest form?',
        opts: [
          ['$2:3$', true],
          ['$3:2$', false, 'Boys come first: $64$ is the smaller number, so the first term is smaller.']
        ],
        ok: '$64:96=2:3$ (divide by $32$). It matches the new ratio.' }
    ],
    end: 'Done! <b>Method (Technique 5):</b> write the starting counts as $ak$ and $bk$, apply the change to each count, set the new ratio as an equation and cross-multiply, solve for $k$, then answer the question that was asked and check.'
  },
  t4: {
    title: 'Box P has $4$ dark and $1$ white chocolate. Box Q has $1$ dark and $3$ white chocolates. A shop wants exactly $3$ times as many dark as white chocolates. In what ratio should it buy P and Q?',
    steps: [
      { q: 'What is the multiplier $m$ in the condition?',
        opts: [
          ['$m=3$', true],
          ['$m=4$', false, '$4$ is the number of dark chocolates in box P. The condition is "dark $=3\\times$ white".'],
          ['$m=\\dfrac13$', false, 'The condition says dark is $3$ times white, so $m=3$.']
        ],
        ok: 'Dark $=3\\times$ white, so $m=3$.' },
      { q: 'Score of P: (dark) $-\\ m\\times$ (white).',
        opts: [
          ['$4-3\\times1=+1$', true],
          ['$4-1=3$', false, 'You forgot the multiplier: subtract $m\\times$ (white).'],
          ['$3\\times4-1=11$', false, 'The multiplier goes on the white chocolates, not the dark ones.']
        ],
        ok: 'P scores $+1$: one dark chocolate too many.' },
      { q: 'Score of Q?',
        opts: [
          ['$1-3\\times3=-8$', true],
          ['$1-3=-2$', false, 'You forgot the multiplier: $3\\times3=9$ white-units.'],
          ['$3-3\\times1=0$', false, 'Dark first: Q has $1$ dark and $3$ white.']
        ],
        ok: 'Q scores $-8$. The scores have opposite signs, so a balance is possible.' },
      { q: 'Swap the scores and ignore the signs. What is P $:$ Q?',
        opts: [
          ['$8:1$', true],
          ['$1:8$', false, 'Not swapped. P balances Q\'s big $-8$, so we need <em>more</em> of P.'],
          ['$1:-8$', false, 'A ratio of boxes cannot be negative. Swap and drop the signs.']
        ],
        ok: 'P $:$ Q $=8:1$.' },
      { q: 'Check with $8$ boxes of P and $1$ box of Q.',
        opts: [
          ['Dark $33$, white $11$, and $33=3\\times11$', true],
          ['Dark $5$, white $4$', false, 'That is one box of each. Use $8$ of P: dark $=8\\times4+1$.']
        ],
        ok: 'Dark $=32+1=33$, white $=8+3=11$, and $33=3\\times11$. ✓' }
    ],
    end: 'Done! <b>Method (Technique 8):</b> find the multiplier $m$, score each type as (first item) $-\\ m\\times$ (second item), then swap the two scores and drop the signs to get the ratio. Check with real numbers.'
  },
  t5: {
    title: 'A map has scale $1:40\\,000$. A road is $4.5$ cm long on the map and a park has area $3$ cm² on the map. Find the real length in km and the real area in km².',
    steps: [
      { q: 'Going from the map to the real world, lengths are multiplied by what?',
        opts: [
          ['$40\\,000$', true],
          ['$\\dfrac1{40\\,000}$', false, 'That is from real to map. The real world is bigger, so multiply by $n$.']
        ],
        ok: 'Map to real: multiply lengths by $40\\,000$.' },
      { q: 'What is the real length of the road in cm?',
        opts: [
          ['$180\\,000$ cm', true],
          ['$18\\,000$ cm', false, 'A zero went missing: $4.5\\times40\\,000=180\\,000$.'],
          ['$40\\,004.5$ cm', false, 'Scale factors multiply, they do not add.']
        ],
        ok: '$4.5\\times40\\,000=180\\,000$ cm.' },
      { q: 'Convert $180\\,000$ cm to km.',
        opts: [
          ['$1.8$ km', true],
          ['$18$ km', false, '$1$ km $=100\\,000$ cm, not $10\\,000$ cm.'],
          ['$1800$ km', false, 'That is metres: $180\\,000$ cm $=1800$ m $=1.8$ km.']
        ],
        ok: 'Convert units at the end: $180\\,000\\div100\\,000=1.8$ km.' },
      { q: 'Areas are multiplied by what?',
        opts: [
          ['$40\\,000^2=1.6\\times10^9$', true],
          ['$40\\,000$', false, 'That is the length factor. Areas use $n^2$.'],
          ['$80\\,000$', false, 'That is $2n$. Areas use $n\\times n$.']
        ],
        ok: 'The area factor is $n^2=1.6\\times10^9$.' },
      { q: 'The real area is $3\\times1.6\\times10^9=4.8\\times10^9$ cm². In km², using $1$ km² $=10^{10}$ cm²?',
        opts: [
          ['$0.48$ km²', true],
          ['$48$ km²', false, '$1$ km² $=(100\\,000)^2=10^{10}$ cm². Divide by $10^{10}$.'],
          ['$4.8$ km²', false, 'You divided by $10^9$. One square km is $10^{10}$ cm².']
        ],
        ok: '$4.8\\times10^9\\div10^{10}=0.48$ km².' }
    ],
    end: 'Done! <b>Method (Technique 10):</b> for scale $1:n$, multiply map lengths by $n$ and map areas by $n^2$ (volumes by $n^3$), then convert the units at the end: $1$ km $=100\\,000$ cm and $1$ km² $=10^{10}$ cm².'
  }
};
