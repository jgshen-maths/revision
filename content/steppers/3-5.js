window.HZ_STEPPERS = {
  t1: {
    title: 'A bank takes a $3\\%$ fee on the NZD you hand over, then converts at NZD 1 $=$ AUD 0.90. How many AUD do you get for NZD 600?',
    steps: [
      { q: 'After a $3\\%$ fee, what part of the NZD is actually converted?',
        opts: [
          ['$97\\%$ of it, so multiply by $0.97$', true],
          ['$103\\%$ of it, so multiply by $1.03$', false, 'The fee is taken away from your money, so less than $100\\%$ is left: $100\\%-3\\%=97\\%$.'],
          ['$3\\%$ of it, so multiply by $0.03$', false, '$3\\%$ is the part the bank keeps. You keep the other $97\\%$.']
        ],
        ok: 'Only $97\\%$ is converted: multiply by $1-\\dfrac{3}{100}=0.97$.' },
      { q: 'How many NZD are left after the fee?',
        opts: [
          ['$600\\times0.97=582$ NZD', true],
          ['$600-3=597$ NZD', false, 'The fee is $3\\%$, not $3$ dollars. $3\\%$ of $600$ is $18$, so $582$ is left.'],
          ['$600\\div0.97\\approx618.56$ NZD', false, 'Dividing by $0.97$ undoes a fee. Here the fee is being taken, so multiply.']
        ],
        ok: 'NZD $582$ is converted.' },
      { q: 'Now convert at NZD 1 $=$ AUD 0.90. How many AUD is that?',
        opts: [
          ['$582\\times0.90=523.80$ AUD', true],
          ['$582\\div0.90\\approx646.67$ AUD', false, 'The rate starts from NZD 1, so going from NZD to AUD you multiply by the rate (Technique 1).'],
          ['$600\\times0.90=540$ AUD', false, 'That ignores the fee. Convert the $582$ NZD that is left after the fee.']
        ],
        ok: 'You get AUD $523.80$.' },
      { q: 'Check: with no fee you would get $600\\times0.90=540$ AUD. Is $523.80$ sensible?',
        opts: [
          ['Yes: it is a little less than $540$, because of the fee', true],
          ['No: a fee should give more than $540$', false, 'A fee always leaves you with less. $540\\times0.97=523.80$ too: the order does not matter.']
        ],
        ok: 'The answer is AUD $523.80$.' }
    ],
    end: 'Done! <b>Method (Technique 3):</b> multiply by $1-\\dfrac{c}{100}$ to take off a fee of $c\\%$, then convert with the rate. To find the amount before a fee, divide by $1-\\dfrac{c}{100}$.'
  },
  t2: {
    title: 'In Gridlia the first $\\$15\\,000$ is untaxed, the next $\\$35\\,000$ is taxed at $20\\%$ and anything above $\\$50\\,000$ at $40\\%$. Find the tax and the take-home pay on an income of $\\$72\\,000$.',
    steps: [
      { q: 'Which bands does an income of $\\$72\\,000$ reach?',
        opts: [
          ['All three bands', true],
          ['Only the $40\\%$ band, so all of it is taxed at $40\\%$', false, 'Each band has its own rate. Only the part above $\\$50\\,000$ is taxed at $40\\%$.'],
          ['Only the first two bands', false, '$\\$72\\,000$ is more than $\\$50\\,000$, so part of it is in the top band.']
        ],
        ok: 'The income is split into $\\$15\\,000$ (untaxed), $\\$35\\,000$ (at $20\\%$) and the rest (at $40\\%$).' },
      { q: 'What is the tax on the $20\\%$ band?',
        opts: [
          ['$0.2\\times35\\,000=\\$7000$', true],
          ['$0.2\\times50\\,000=\\$10\\,000$', false, 'The first $\\$15\\,000$ is untaxed. The $20\\%$ band runs from $\\$15\\,000$ to $\\$50\\,000$, which is $\\$35\\,000$.'],
          ['$0.2\\times72\\,000=\\$14\\,400$', false, 'Only the part of the income inside this band is taxed at $20\\%$.']
        ],
        ok: 'Tax in the $20\\%$ band: $\\$7000$.' },
      { q: 'What is the tax on the $40\\%$ band?',
        opts: [
          ['$0.4\\times22\\,000=\\$8800$', true],
          ['$0.4\\times72\\,000=\\$28\\,800$', false, 'Only the part above $\\$50\\,000$ is in this band: $72\\,000-50\\,000=22\\,000$.'],
          ['$0.4\\times57\\,000=\\$22\\,800$', false, 'The top band starts at $\\$50\\,000$, not at $\\$15\\,000$: the part in it is $\\$22\\,000$.']
        ],
        ok: 'Tax in the $40\\%$ band: $\\$8800$.' },
      { q: 'What is the total tax?',
        opts: [
          ['$7000+8800=\\$15\\,800$', true],
          ['$\\$8800$', false, 'Add the tax from every band, not just the top one.']
        ],
        ok: 'Total tax: $\\$15\\,800$.' },
      { q: 'What is the take-home pay?',
        opts: [
          ['$72\\,000-15\\,800=\\$56\\,200$', true],
          ['$72\\,000-8800=\\$63\\,200$', false, 'Take away the <em>total</em> tax, $\\$15\\,800$.'],
          ['$\\$15\\,800$', false, 'That is the tax. Take-home pay is income minus tax.']
        ],
        ok: 'Take-home pay: $\\$56\\,200$.' }
    ],
    end: 'Done! <b>Method (Technique 8):</b> split the income into the part in each band, multiply each part by its own rate and add. Take-home pay $=$ income $-$ tax.'
  },
  t3: {
    title: 'A TV has a cash price of $\\$900$. On hire purchase you pay a deposit of $\\$180$ and then $12$ monthly payments of $\\$66$. What is the extra cost, and what is the flat rate of interest per year?',
    steps: [
      { q: 'How much do you pay altogether?',
        opts: [
          ['$180+12\\times66=\\$972$', true],
          ['$12\\times66=\\$792$', false, 'Do not forget the deposit: total paid $=$ deposit $+$ all the payments.'],
          ['$180+66=\\$246$', false, 'There are $12$ payments of $\\$66$, not one.']
        ],
        ok: 'Total paid: $\\$972$.' },
      { q: 'How much more than the cash price is that?',
        opts: [
          ['$972-900=\\$72$', true],
          ['$972-180=\\$792$', false, 'The extra cost compares the total paid with the <em>cash price</em>, $\\$900$.']
        ],
        ok: 'The extra cost is $\\$72$.' },
      { q: 'How much money did you actually borrow?',
        opts: [
          ['$900-180=\\$720$', true],
          ['$\\$900$', false, 'The deposit is paid at the start, so it is not borrowed. Amount borrowed $=$ cash price $-$ deposit.'],
          ['$12\\times66=\\$792$', false, 'That is what you pay back, including the interest. The loan itself is $900-180$.']
        ],
        ok: 'You borrowed $\\$720$.' },
      { q: 'The plan lasts $1$ year. What is the flat rate of interest per year?',
        opts: [
          ['$\\dfrac{72}{720\\times1}=0.1$, so $10\\%$', true],
          ['$\\dfrac{72}{900}=0.08$, so $8\\%$', false, 'Divide by the amount <em>borrowed</em>, $\\$720$, not by the cash price.'],
          ['$\\dfrac{72}{972}\\approx7.4\\%$', false, 'Divide the extra cost by the amount borrowed times the years: $720\\times1$.']
        ],
        ok: 'The flat rate is $10\\%$ per year.' },
      { q: 'You pay the loan back bit by bit during the year. Is $10\\%$ the true yearly cost?',
        opts: [
          ['No: the true cost is higher, because on average you owe much less than $\\$720$', true],
          ['Yes: $10\\%$ is exactly the true yearly rate', false, 'A flat rate charges interest on the whole $\\$720$ all year, but you owe less after each payment. The true rate is higher.']
        ],
        ok: 'Theorem 5 gives about $10\\times\\dfrac{24}{13}\\approx18.5\\%$ a year.' }
    ],
    end: 'Done! <b>Method (Technique 11):</b> total paid $=$ deposit $+$ all the payments; extra cost $=$ total paid $-$ cash price; flat rate per year $=\\dfrac{\\text{extra}}{\\text{amount borrowed}\\times\\text{years}}$, where amount borrowed $=$ cash price $-$ deposit.'
  },
  t4: {
    title: 'A night bus leaves at $21{:}35$ and the journey takes $3$ h $50$ min. At what time does it arrive?',
    steps: [
      { q: 'Write $21{:}35$ as minutes after midnight.',
        opts: [
          ['$21\\times60+35=1295$', true],
          ['$2135$', false, 'Clock time is not a base-10 number: an hour has $60$ minutes. Use $21\\times60+35$.'],
          ['$21+35=56$', false, 'Hours must be changed into minutes first: $21\\times60$.']
        ],
        ok: '$21{:}35$ is minute $1295$ of the day.' },
      { q: 'Write $3$ h $50$ min in minutes.',
        opts: [
          ['$3\\times60+50=230$', true],
          ['$350$', false, 'An hour is $60$ minutes, not $100$. Use $3\\times60+50$.']
        ],
        ok: 'The journey is $230$ minutes.' },
      { q: 'Add, then remove whole days ($1440$ minutes each). What do you get?',
        opts: [
          ['$1295+230=1525$, and $1525-1440=85$', true],
          ['$1295+230=1525$, so the time is $25{:}25$', false, 'A day has only $24$ hours. $1525$ is more than $1440$, so take off one day.'],
          ['$1295-230=1065$', false, 'The bus arrives <em>after</em> it leaves: add the journey time.']
        ],
        ok: 'Minute $85$ of the next day.' },
      { q: 'Change $85$ minutes after midnight back into a clock time.',
        opts: [
          ['$85=1\\times60+25$, so $01{:}25$', true],
          ['$00{:}85$', false, 'Minutes only go up to $59$. $85$ minutes is $1$ hour and $25$ minutes.'],
          ['$08{:}50$', false, '$85$ is a number of minutes: divide by $60$ to get $1$ h $25$ min.']
        ],
        ok: 'The bus arrives at $01{:}25$ the next day.' },
      { q: 'Check: is $01{:}25$ sensible?',
        opts: [
          ['Yes: $2$ h $25$ min takes us to midnight, then $1$ h $25$ min more', true],
          ['No: the answer must be later than $21{:}35$ on the clock', false, 'The bus passes midnight, so the clock starts again from $00{:}00$.']
        ],
        ok: 'The answer is $01{:}25$ the next day.' }
    ],
    end: 'Done! <b>Method (Technique 14):</b> turn each time into minutes after midnight, add or subtract, take off $1440$ for each whole day, then change back: hours $=$ minutes $\\div60$ (whole part), minutes $=$ the remainder.'
  },
  t5: {
    title: 'A cyclist rides $30$ km to a lake at $15$ km/h and rides back the same way at $10$ km/h. What is the average speed for the whole trip?',
    steps: [
      { q: 'How long does the ride to the lake take?',
        opts: [
          ['$30\\div15=2$ hours', true],
          ['$30\\times15=450$ hours', false, 'Time $=$ distance $\\div$ speed.'],
          ['$15\\div30=0.5$ hours', false, 'Divide the distance by the speed: $30\\div15$.']
        ],
        ok: 'Going there takes $2$ hours.' },
      { q: 'How long does the ride back take?',
        opts: [
          ['$30\\div10=3$ hours', true],
          ['$2$ hours, the same as going', false, 'The way back is slower, so it takes longer: $30\\div10$.']
        ],
        ok: 'Coming back takes $3$ hours.' },
      { q: 'What are the total distance and the total time?',
        opts: [
          ['$60$ km in $5$ hours', true],
          ['$30$ km in $5$ hours', false, 'The trip is there <em>and</em> back: $30+30=60$ km.']
        ],
        ok: '$60$ km in $5$ hours.' },
      { q: 'What is the average speed?',
        opts: [
          ['$60\\div5=12$ km/h', true],
          ['$\\dfrac{15+10}{2}=12.5$ km/h', false, 'The plain average works only when the two legs take equal <em>times</em>. Here the slow leg takes longer, so use total distance $\\div$ total time.'],
          ['$5\\div60\\approx0.08$ km/h', false, 'Average speed $=$ total distance $\\div$ total time, so $60\\div5$.']
        ],
        ok: 'The average speed is $12$ km/h.' },
      { q: 'Check with the round-trip rule $\\dfrac{2ab}{a+b}$. Does it agree?',
        opts: [
          ['Yes: $\\dfrac{2\\times15\\times10}{25}=12$', true],
          ['No: it gives $12.5$', false, '$\\dfrac{2\\times15\\times10}{15+10}=\\dfrac{300}{25}=12$. The answer is below the plain average, because more time is spent at the slow speed.']
        ],
        ok: 'Both ways give $12$ km/h.' }
    ],
    end: 'Done! <b>Method (Technique 18):</b> find the time for each leg (distance $\\div$ speed), then average speed $=$ total distance $\\div$ total time. Do not average the speeds unless the legs take equal times.'
  }
};
