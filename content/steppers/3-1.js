window.HZ_STEPPERS = {
  t1: {
    title: 'Write $\\dfrac{9}{40}$ as a decimal and as a percentage.',
    steps: [
      { q: 'Does $40$ divide $100$ exactly, so we can scale the denominator to $100$?',
        opts: [
          ['No: $100\\div40=2.5$, not a whole number', true],
          ['Yes: $40\\times2=100$', false, '$40\\times2=80$, not $100$. Check the multiplication.']
        ],
        ok: 'So we use the other route of Technique 1: divide top by bottom.' },
      { q: 'Divide top by bottom: what is $9\\div40$?',
        opts: [
          ['$0.225$', true],
          ['$4.44\\ldots$', false, 'That is $40\\div9$. Divide the top ($9$) by the bottom ($40$).'],
          ['$0.0225$', false, 'The point has slipped one place: $40\\times0.0225=0.9$, not $9$.']
        ],
        ok: '$\\dfrac{9}{40}=9\\div40=0.225$.' },
      { q: 'Decimal to percent: what is $0.225$ as a percentage?',
        opts: [
          ['$22.5\\%$', true],
          ['$2.25\\%$', false, 'That moves the point only one place. Multiply by $100$: two places right.'],
          ['$0.225\\%$', false, 'A percentage is out of $100$, so multiply by $100$ first.']
        ],
        ok: '$0.225\\times100=22.5$, so $\\dfrac{9}{40}=22.5\\%$.' },
      { q: 'Check the size: $\\dfrac{10}{40}=\\dfrac14=25\\%$. Where should $\\dfrac{9}{40}$ be?',
        opts: [
          ['A little less than $25\\%$', true],
          ['A little more than $25\\%$', false, '$9$ is less than $10$, so $\\dfrac9{40}$ is less than $\\dfrac{10}{40}$.']
        ],
        ok: '$22.5\\%$ is a little less than $25\\%$, so the answer makes sense.' }
    ],
    end: 'Done! <b>Method (Technique 1):</b> to turn a fraction into a percentage, scale the denominator to $100$ if it divides $100$; otherwise divide top by bottom to get a decimal, then multiply by $100$ (move the point two places right).'
  },
  t2: {
    title: 'Find $45\\%$ of $360$.',
    steps: [
      { q: 'In &ldquo;$45\\%$ of $360$&rdquo;, what does &ldquo;of&rdquo; tell us to do?',
        opts: [
          ['Multiply', true],
          ['Add', false, '&ldquo;Of&rdquo; means a part of the quantity, so we multiply by the percentage.'],
          ['Divide $360$ by $45$', false, 'That asks how many $45$s fit in $360$, a different question.']
        ],
        ok: '$45\\%$ of $360$ means $\\dfrac{45}{100}\\times360$.' },
      { q: 'Write $45\\%$ as a decimal.',
        opts: [
          ['$0.45$', true],
          ['$4.5$', false, 'Divide by $100$: move the point <em>two</em> places left, not one.'],
          ['$0.045$', false, 'That is $4.5\\%$. Move the point only two places left.']
        ],
        ok: '$45\\%=0.45$.' },
      { q: 'Calculate $0.45\\times360$.',
        opts: [
          ['$162$', true],
          ['$16.2$', false, 'The point has slipped: $16.2$ is less than $10\\%$ of $360$.'],
          ['$1620$', false, 'That is $4.5\\times360$. Check the decimal point.']
        ],
        ok: '$0.45\\times360=162$.' },
      { q: 'Check by blocks: $10\\%$ of $360$ is $36$, so $5\\%$ is $18$. What is $4\\times36+18$?',
        opts: [
          ['$162$', true],
          ['$144$', false, 'That is only $40\\%$: you forgot the extra $5\\%$.'],
          ['$180$', false, 'That is $50\\%$, half of $360$.']
        ],
        ok: 'The blocks give $162$ too.' },
      { q: 'Does $162$ make sense?',
        opts: [
          ['Yes: $45\\%$ is a bit less than half, and $162$ is a bit less than $180$', true],
          ['No: $45\\%$ of a number must be about $45$', false, 'A percentage is a fraction of the quantity, not a number of things. $45\\%$ is close to half.']
        ],
        ok: '$45\\%$ of $360$ is $162$.' }
    ],
    end: 'Done! <b>Method (Technique 3):</b> &ldquo;of&rdquo; means multiply: $p\\%$ of $Q$ is $\\dfrac{p}{100}\\times Q$. Check with blocks of $10\\%$ and $1\\%$, or with an easy fraction such as a half.'
  },
  t3: {
    title: 'A game costs $\\$75$. It is sold with $12\\%$ off. Find the sale price.',
    steps: [
      { q: 'Is this an increase or a decrease?',
        opts: [
          ['A decrease, so the multiplier is less than $1$', true],
          ['An increase, so the multiplier is more than $1$', false, '&ldquo;Off&rdquo; means the price goes down.']
        ],
        ok: 'A discount is a decrease.' },
      { q: 'What is the multiplier for a $12\\%$ decrease?',
        opts: [
          ['$0.88$', true],
          ['$0.12$', false, '$0.12$ finds the discount itself. We keep $100\\%-12\\%=88\\%$ of the price.'],
          ['$1.12$', false, 'That is the multiplier for a $12\\%$ <em>increase</em>.']
        ],
        ok: '$1-\\dfrac{12}{100}=0.88$.' },
      { q: 'Multiply the original by the multiplier: $75\\times0.88=\\;?$',
        opts: [
          ['$66$', true],
          ['$9$', false, 'That is the discount ($12\\%$ of $75$), not the price you pay.'],
          ['$84$', false, 'That adds $12\\%$. A discount takes it away.']
        ],
        ok: 'The sale price is $\\$66$.' },
      { q: 'Check the size: after a decrease the answer must be&hellip;',
        opts: [
          ['smaller than $\\$75$, and $\\$66$ is', true],
          ['bigger than $\\$75$', false, 'A decrease makes the amount smaller.']
        ],
        ok: '$66\\lt75$, as it should be.' },
      { q: 'Going back: the sale price is $\\$66$. How do we get the original price?',
        opts: [
          ['$66\\div0.88=75$', true],
          ['$66\\times1.12=73.92$', false, 'The $12\\%$ is $12\\%$ of the <em>original</em>, not of $66$. Undo the multiplier by dividing.']
        ],
        ok: 'Dividing by $0.88$ undoes multiplying by $0.88$: $\\$75$.' }
    ],
    end: 'Done! <b>Method (Technique 5):</b> write the multiplier ($1+\\dfrac{p}{100}$ for an increase, $1-\\dfrac{p}{100}$ for a decrease) and multiply the original by it once; check the size. To find the original from the new value (Technique 6), divide by the multiplier.'
  },
  t4: {
    title: 'A plant grows from $32$ cm to $40$ cm. Find the percentage increase.',
    steps: [
      { q: 'Which value is the base (it goes on the bottom)?',
        opts: [
          ['The old value, $32$ cm', true],
          ['The new value, $40$ cm', false, 'A percentage change is always measured from the value <em>before</em> the change.']
        ],
        ok: 'The base is the old value, $32$.' },
      { q: 'Find the change: new $-$ old.',
        opts: [
          ['$8$', true],
          ['$72$', false, 'That adds the two heights. The change is the difference.'],
          ['$-8$', false, 'Do new $-$ old: $40-32$. The plant grew, so the change is positive.']
        ],
        ok: '$40-32=8$ cm.' },
      { q: 'Divide the change by the base: $8\\div32=\\;?$',
        opts: [
          ['$0.25$', true],
          ['$0.2$', false, 'That is $8\\div40$: you divided by the new value.'],
          ['$4$', false, 'That is $32\\div8$. Put the change on top and the base on the bottom.']
        ],
        ok: '$\\dfrac{8}{32}=0.25$.' },
      { q: 'Write it as a percentage with its sign.',
        opts: [
          ['$+25\\%$', true],
          ['$+0.25\\%$', false, 'Multiply by $100$ to turn the decimal into a percentage.'],
          ['$-25\\%$', false, 'The plant got taller, so it is an increase: $+$.']
        ],
        ok: 'The height went up by $25\\%$.' },
      { q: 'Check with the multiplier: $32\\times1.25=\\;?$',
        opts: [
          ['$40$', true],
          ['$32.25$', false, 'That adds $0.25$. Multiply by the multiplier $1.25$ instead.']
        ],
        ok: '$32\\times1.25=40$, the new height. The answer is right.' }
    ],
    end: 'Done! <b>Method (Technique 7):</b> decide the base (the whole, or the old value) and put it on the bottom. Percentage change $=\\dfrac{\\text{new}-\\text{old}}{\\text{old}}\\times100\\%$, with $+$ for an increase and $-$ for a decrease.'
  }
};
