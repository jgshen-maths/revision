window.HZ_STEPPERS = {
  t1: {
    title: 'Factorise $18a^3b-12a^2b^2$',
    steps: [
      { q: 'Start with the numbers. What is the HCF of $18$ and $12$?',
        opts: [
          ['$6$', true],
          ['$3$', false, '$3$ divides both, but so does $6$. The HCF is the <em>biggest</em> common factor.'],
          ['$2$', false, '$2$ divides both, but $6$ is bigger and also divides both.']
        ],
        ok: '$18=6\\times3$ and $12=6\\times2$, so the number part is $6$.' },
      { q: 'Now the letter $a$: the terms have $a^3$ and $a^2$. Which power of $a$ goes in the HCF?',
        opts: [
          ['$a^2$', true],
          ['$a^3$', false, 'The second term has only two $a$s. Take each letter at its <em>lowest</em> power.'],
          ['$a^5$', false, 'Do not add the powers. Take the lowest power that is in both terms.']
        ],
        ok: 'Both terms contain $a\\times a=a^2$.' },
      { q: 'And the letter $b$: the terms have $b$ and $b^2$. So the whole HCF is…',
        opts: [
          ['$6a^2b$', true],
          ['$6a^2b^2$', false, 'The first term has only one $b$. Use the lowest power: $b$.'],
          ['$6a^2$', false, 'Both terms contain $b$, so $b$ is part of the common factor too.']
        ],
        ok: 'HCF $=6a^2b$.' },
      { q: 'Divide each term by $6a^2b$. What goes inside the bracket?',
        opts: [
          ['$3a-2b$', true],
          ['$3a-2b^2$', false, '$12a^2b^2\\div6a^2b=2b$: one $b$ is taken out, one is left.'],
          ['$3a^2-2b$', false, '$18a^3b\\div6a^2b=3a$: three $a$s minus two $a$s leaves one $a$.']
        ],
        ok: '$18a^3b\\div6a^2b=3a$ and $12a^2b^2\\div6a^2b=2b$, so $6a^2b(3a-2b)$.' },
      { q: 'Check by expanding $6a^2b(3a-2b)$. What do you get?',
        opts: [
          ['$18a^3b-12a^2b^2$', true],
          ['$18a^3b-12a^2b$', false, '$6a^2b\\times2b=12a^2b^2$: the two $b$s multiply to $b^2$.'],
          ['$18a^2b-12a^2b^2$', false, '$a^2\\times a=a^3$, so the first term is $18a^3b$.']
        ],
        ok: 'We get the original back, and $3a-2b$ has no common factor left. So $18a^3b-12a^2b^2=6a^2b(3a-2b)$.' }
    ],
    end: 'Done! <b>Method (Technique 18):</b> the HCF is the biggest number that divides every coefficient, times each letter at its lowest power. Divide each term by the HCF to fill the bracket, then expand to check.'
  },
  t2: {
    title: 'Factorise $50x^2-8$ fully',
    steps: [
      { q: 'First look for a common factor. What can you take out?',
        opts: [
          ['$2$, giving $2(25x^2-4)$', true],
          ['Nothing: go straight to $(A-B)(A+B)$', false, '$50$ and $8$ are not perfect squares. Take out the common factor $2$ first.'],
          ['$5$, giving $5(10x^2-8)$', false, '$5$ does not divide $8$, so $5$ is not a common factor.']
        ],
        ok: '$50x^2-8=2(25x^2-4)$.' },
      { q: 'Is $25x^2-4$ a difference of two squares?',
        opts: [
          ['Yes: $(5x)^2-2^2$', true],
          ['No: $25x^2$ is not a square', false, '$25x^2=5x\\times5x$: take the square root of $25$ and halve the power of $x$.'],
          ['Yes: $(25x)^2-4^2$', false, '$(25x)^2=625x^2$. The square root of $25x^2$ is $5x$, of $4$ is $2$.']
        ],
        ok: 'Two terms, a minus sign, each a perfect square: $A=5x$, $B=2$.' },
      { q: 'Write $A^2-B^2$ as $(A-B)(A+B)$.',
        opts: [
          ['$(5x-2)(5x+2)$', true],
          ['$(5x-2)^2$', false, '$(5x-2)^2=25x^2-20x+4$: that has a middle term. A difference of squares gives one minus and one plus bracket.'],
          ['$(5x-4)(5x+4)$', false, '$B$ is the square root of $4$, which is $2$, not $4$.']
        ],
        ok: '$25x^2-4=(5x-2)(5x+2)$.' },
      { q: 'Can either bracket be factorised again?',
        opts: [
          ['No: $5x-2$ and $5x+2$ have no common factor', true],
          ['Yes: $5x+2$ is a sum of squares', false, '$5x+2$ is not a sum of two squares, and it has no common factor.'],
          ['Yes: take out $5$ from each bracket', false, '$5$ does not divide $2$, so there is no common factor in the brackets.']
        ],
        ok: 'So $50x^2-8=2(5x-2)(5x+2)$.' },
      { q: 'Check with $x=1$: the original gives $50-8=42$. What does $2(5x-2)(5x+2)$ give?',
        opts: [
          ['$2\\times3\\times7=42$', true],
          ['$3\\times7=21$', false, 'Do not forget the common factor $2$ in front.'],
          ['$2\\times3\\times3=18$', false, 'With $x=1$, $5x+2=7$, not $3$.']
        ],
        ok: 'Both give $42$. &#10003;' }
    ],
    end: 'Done! <b>Method (Technique 22):</b> take out any common factor first. Then check for two square terms with a minus sign between them, write $(A-B)(A+B)$, and look whether a bracket can be factorised again.'
  },
  t3: {
    title: 'Factorise $x^2-2x-24$',
    steps: [
      { q: 'Write down the sum and the product we want.',
        opts: [
          ['Sum $-2$, product $-24$', true],
          ['Sum $2$, product $24$', false, 'The signs belong to the terms: $b=-2$ and $c=-24$.'],
          ['Sum $-24$, product $-2$', false, 'The product is the constant term $c$; the sum is $b$, the coefficient of $x$.']
        ],
        ok: 'We want $p+q=-2$ and $pq=-24$.' },
      { q: 'What do the signs tell you about $p$ and $q$?',
        opts: [
          ['Opposite signs; the one further from $0$ is negative', true],
          ['Both negative', false, 'Two negatives multiply to a <em>positive</em>. The product $-24$ is negative, so the signs are opposite.'],
          ['Opposite signs; the one further from $0$ is positive', false, 'The sum $-2$ is negative, so the number further from $0$ must be the negative one.']
        ],
        ok: '$c<0$ gives opposite signs, and $b<0$ makes the number further from $0$ negative.' },
      { q: 'Go through the pairs: $(1,-24)$, $(2,-12)$, $(3,-8)$, $(4,-6)$. Which pair has sum $-2$?',
        opts: [
          ['$(4,-6)$', true],
          ['$(3,-8)$', false, '$3+(-8)=-5$, not $-2$.'],
          ['$(2,-12)$', false, '$2+(-12)=-10$, not $-2$.']
        ],
        ok: '$4+(-6)=-2$ and $4\\times(-6)=-24$. &#10003;' },
      { q: 'So $x^2-2x-24=\\;?$',
        opts: [
          ['$(x+4)(x-6)$', true],
          ['$(x-4)(x+6)$', false, 'That gives the sum $-4+6=+2$. The signs are swapped.'],
          ['$(x+4)(x+6)$', false, 'That has product $+24$. One number must be negative.']
        ],
        ok: 'The factors are $(x+4)(x-6)$.' },
      { q: 'Check by expanding $(x+4)(x-6)$.',
        opts: [
          ['$x^2-2x-24$', true],
          ['$x^2+10x-24$', false, 'The middle term is $4x-6x=-2x$, not $10x$.'],
          ['$x^2-2x+24$', false, '$4\\times(-6)=-24$: a positive times a negative is negative.']
        ],
        ok: 'We get the original back. &#10003;' }
    ],
    end: 'Done! <b>Method (Technique 24):</b> write down the sum $b$ and the product $c$, use the signs to decide the signs of the pair, list the factor pairs of $|c|$ until one adds to $b$, then write $(x+p)(x+q)$ and expand to check.'
  },
  t4: {
    title: 'Factorise $2x^2+x-15$',
    steps: [
      { q: 'Is there a common factor of all three terms?',
        opts: [
          ['No', true],
          ['Yes, $2$', false, '$2$ does not divide $1$ or $15$.'],
          ['Yes, $x$', false, 'The term $-15$ has no $x$.']
        ],
        ok: 'No common factor, so we go on with $a=2$, $b=1$, $c=-15$.' },
      { q: 'Work out $a\\times c$.',
        opts: [
          ['$-30$', true],
          ['$-15$', false, 'Multiply $a$ by $c$: $2\\times(-15)$, not just $c$.'],
          ['$30$', false, '$2\\times(-15)$ is negative.']
        ],
        ok: '$ac=2\\times(-15)=-30$.' },
      { q: 'Find two numbers with product $-30$ and sum $1$.',
        opts: [
          ['$6$ and $-5$', true],
          ['$5$ and $-6$', false, '$5+(-6)=-1$. We need the sum $+1$, so the bigger number is positive.'],
          ['$3$ and $-10$', false, '$3+(-10)=-7$, not $1$.']
        ],
        ok: '$6\\times(-5)=-30$ and $6+(-5)=1$.' },
      { q: 'Split $x$ as $6x-5x$ and group: $2x^2+6x-5x-15$. Take out a factor from each pair.',
        opts: [
          ['$2x(x+3)-5(x+3)$', true],
          ['$2x(x+3)-5(x-3)$', false, '$-5x-15=-5(x+3)$: taking out $-5$ flips both signs.'],
          ['$2x(x+6)-5(x+3)$', false, '$2x^2+6x=2x(x+3)$, because $2x\\times3=6x$.']
        ],
        ok: 'Both pairs contain the bracket $(x+3)$.' },
      { q: 'Take out the common bracket. What is the answer?',
        opts: [
          ['$(2x-5)(x+3)$', true],
          ['$(2x+5)(x+3)$', false, 'The second pair was $-5(x+3)$, so the other bracket is $2x-5$.'],
          ['$(2x-5)(x+3)^2$', false, 'The bracket $(x+3)$ is taken out once, not twice.']
        ],
        ok: 'Check: $(2x-5)(x+3)=2x^2+6x-5x-15=2x^2+x-15$. &#10003;' }
    ],
    end: 'Done! <b>Method (Technique 27):</b> take out any common factor, work out $a\\times c$, find two numbers with that product and sum $b$, split the middle term into those two, group in pairs and take out the common bracket. Expand to check.'
  },
  t5: {
    title: 'Simplify $\\dfrac{3x^2-12}{x^2+x-6}$',
    steps: [
      { q: 'Can we cancel the $x^2$ on the top with the $x^2$ on the bottom?',
        opts: [
          ['No: we can only cancel factors, so factorise first', true],
          ['Yes: it gives $\\dfrac{3-12}{x-6}$', false, '$x^2$ is a term, not a factor of the whole top. Cancelling terms gives wrong answers.']
        ],
        ok: 'Factorise the top and the bottom completely first.' },
      { q: 'Factorise the numerator $3x^2-12$.',
        opts: [
          ['$3(x-2)(x+2)$', true],
          ['$3(x^2-4)$', false, 'That is a start, but $x^2-4$ is a difference of two squares: factorise it again.'],
          ['$3(x-2)^2$', false, '$(x-2)^2=x^2-4x+4$. A difference of squares gives $(x-2)(x+2)$.']
        ],
        ok: '$3x^2-12=3(x^2-4)=3(x-2)(x+2)$.' },
      { q: 'Factorise the denominator $x^2+x-6$.',
        opts: [
          ['$(x+3)(x-2)$', true],
          ['$(x-3)(x+2)$', false, 'That expands to $x^2-x-6$. We need the sum $+1$: the pair is $3$ and $-2$.'],
          ['$(x+6)(x-1)$', false, 'That expands to $x^2+5x-6$. The sum must be $1$.']
        ],
        ok: '$3\\times(-2)=-6$ and $3+(-2)=1$, so $(x+3)(x-2)$.' },
      { q: 'Now $\\dfrac{3(x-2)(x+2)}{(x+3)(x-2)}$. Which factor cancels?',
        opts: [
          ['$(x-2)$', true],
          ['$(x+2)$ with $(x+3)$', false, 'These are different brackets. Only an identical factor on the top and the bottom cancels.'],
          ['The $3$ with the $3$ in $(x+3)$', false, 'The $3$ in $x+3$ is part of a sum, not a factor. It cannot cancel.']
        ],
        ok: 'Cancel $(x-2)$: we get $\\dfrac{3(x+2)}{x+3}$.' },
      { q: 'Test with $x=0$. The original gives $\\dfrac{-12}{-6}=2$. What does $\\dfrac{3(x+2)}{x+3}$ give?',
        opts: [
          ['$\\dfrac{6}{3}=2$', true],
          ['$\\dfrac{2}{3}$', false, 'Do not forget the $3$ in front: $3\\times(0+2)=6$.']
        ],
        ok: 'Both give $2$. &#10003; So $\\dfrac{3x^2-12}{x^2+x-6}=\\dfrac{3(x+2)}{x+3}$.' }
    ],
    end: 'Done! <b>Method (Technique 30):</b> factorise the numerator and the denominator completely, cancel only factors that appear in both, and test the answer with a small value of $x$.'
  }
};
