window.HZ_STEPPERS = {
  t1: {
    title: '$y$ varies directly as $x$, and $y=28$ when $x=8$. Find $y$ when $x=10$.',
    steps: [
      { q: 'Which equation describes &ldquo;$y$ varies directly as $x$&rdquo;?',
        opts: [
          ['$y=kx$', true],
          ['$y=x+k$', false, 'Direct variation multiplies: doubling $x$ must double $y$. Adding a constant does not do that.'],
          ['$y=\\dfrac kx$', false, 'That is <b>inverse</b> variation: there $y$ gets smaller as $x$ grows.']
        ],
        ok: '$y=kx$, where $k$ is the constant of variation.' },
      { q: 'Put in $y=28$ and $x=8$. What is $k$?',
        opts: [
          ['$k=3.5$', true],
          ['$k=224$', false, '$28=8k$ means divide: $k=28\\div8$, not $28\\times8$.'],
          ['$k=20$', false, '$28-8=20$ is a difference. In $y=kx$ the constant is the <b>ratio</b> $y\\div x$.']
        ],
        ok: '$28=8k$, so $k=\\dfrac{28}8=3.5$ (Technique 231).' },
      { q: 'Write the law.',
        opts: [
          ['$y=3.5x$', true],
          ['$y=3.5$', false, 'The law must still contain $x$: $y=kx$ with $k=3.5$.']
        ],
        ok: 'The law is $y=3.5x$.' },
      { q: 'Use the law with $x=10$. What is $y$?',
        opts: [
          ['$35$', true],
          ['$30$', false, 'Adding $2$ to $x$ does not add $2$ to $y$. Work out $3.5\\times10$.'],
          ['$13.5$', false, 'Multiply, do not add: $3.5\\times10$.']
        ],
        ok: '$y=3.5\\times10=35$ (Technique 232).' },
      { q: 'Check with the ratio: is $\\dfrac{35}{10}$ the same as $\\dfrac{28}{8}$?',
        opts: [
          ['Yes, both are $3.5$ &#10003;', true],
          ['No', false, '$35\\div10=3.5$ and $28\\div8=3.5$. Work both out again.']
        ],
        ok: 'Both ratios are $3.5$, so $y=35$.' }
    ],
    end: 'Done! <b>Method (Technique 232):</b> write $y=kx$, put in the known pair to find $k$, write the law with that $k$, then put in the new value. Check that $y\\div x$ is the same for both pairs.'
  },
  t2: {
    title: '$y\\propto x^2$, and $y=12$ when $x=2$. Find $y$ when $x=7$.',
    steps: [
      { q: 'Which equation describes $y\\propto x^2$?',
        opts: [
          ['$y=kx^2$', true],
          ['$y=(kx)^2$', false, 'The constant multiplies the square: $y=k\\times x^2$. It is not inside the bracket.'],
          ['$y=kx+2$', false, 'The $2$ is a power of $x$, not a number to add.']
        ],
        ok: '$y=kx^2$.' },
      { q: 'Put in $y=12$ and $x=2$. What is $k$?',
        opts: [
          ['$k=3$', true],
          ['$k=6$', false, 'That uses $x$, not $x^2$. Here $12=k\\times2^2=4k$.'],
          ['$k=48$', false, '$12=4k$ means divide: $k=12\\div4$.']
        ],
        ok: '$12=k\\times4$, so $k=3$ (Technique 235).' },
      { q: 'Use $y=3x^2$ with $x=7$. What is $y$?',
        opts: [
          ['$147$', true],
          ['$441$', false, 'Square only $x$: $3\\times7^2=3\\times49$, not $(3\\times7)^2$.'],
          ['$42$', false, 'That is $3\\times14$. The law squares $x$: $7^2=49$.']
        ],
        ok: '$y=3\\times49=147$.' },
      { q: 'Check with the scale factor. $x$ goes from $2$ to $7$, so it is multiplied by $3.5$. What is $y$ multiplied by?',
        opts: [
          ['$3.5^2=12.25$', true],
          ['$3.5$', false, 'For $y\\propto x^2$ the factor is squared: $3.5^2$.'],
          ['$7$', false, 'Square the scale factor: $3.5\\times3.5$.']
        ],
        ok: 'The factor is $3.5^2=12.25$ (Technique 236).' },
      { q: 'What is $12\\times12.25$?',
        opts: [
          ['$147$ &#10003;', true],
          ['$42$', false, '$12\\times12=144$ and $12\\times0.25=3$. Add them.']
        ],
        ok: '$12\\times12.25=147$. Both ways agree, so $y=147$.' }
    ],
    end: 'Done! <b>Method (Technique 235):</b> for $y\\propto x^n$ write $y=kx^n$, put in the known pair (raise $x$ to the power first) to find $k$, then use the law. Check with the scale factor: if $x$ is multiplied by $m$, then $y$ is multiplied by $m^n$.'
  },
  t3: {
    title: '$y$ is inversely proportional to $x$, and $y=9$ when $x=4$. Find $y$ when $x=6$.',
    steps: [
      { q: 'Which equation describes this law?',
        opts: [
          ['$y=\\dfrac kx$', true],
          ['$y=kx$', false, 'That is <b>direct</b> variation. Inverse means $y$ falls as $x$ rises.'],
          ['$y=k-x$', false, 'Inverse variation divides, it does not subtract: $y=\\dfrac kx$.']
        ],
        ok: '$y=\\dfrac kx$, so $xy=k$ is constant.' },
      { q: 'Find $k$ from $y=9$ and $x=4$.',
        opts: [
          ['$k=36$', true],
          ['$k=2.25$', false, 'That is $9\\div4$, the ratio. For inverse variation use the <b>product</b>: $k=xy$.'],
          ['$k=13$', false, 'Multiply, do not add: $k=4\\times9$.']
        ],
        ok: '$k=xy=4\\times9=36$ (Technique 239).' },
      { q: 'Use $y=\\dfrac{36}x$ with $x=6$. What is $y$?',
        opts: [
          ['$6$', true],
          ['$13.5$', false, '$13.5=9\\times1.5$: that treats it as direct variation. Here $y=36\\div6$.'],
          ['$216$', false, 'Divide, do not multiply: $y=36\\div6$.']
        ],
        ok: '$y=\\dfrac{36}6=6$.' },
      { q: '$x$ went up from $4$ to $6$. Should $y$ go up or down?',
        opts: [
          ['Down', true],
          ['Up', false, 'In an inverse law a bigger $x$ gives a smaller $y$.']
        ],
        ok: 'Down: $y$ fell from $9$ to $6$, as it should.' },
      { q: 'Check with the product: is $6\\times6$ the same as $4\\times9$?',
        opts: [
          ['Yes, both are $36$ &#10003;', true],
          ['No', false, '$6\\times6=36$ and $4\\times9=36$. Work both out again.']
        ],
        ok: 'Both products are $36$, so $y=6$.' }
    ],
    end: 'Done! <b>Method (Technique 240):</b> for an inverse law use the product, not the ratio: $k=xy$ from the known pair, then $y=\\dfrac kx$ for the new $x$. Check that $xy$ is the same for both pairs and that $y$ moved the opposite way to $x$.'
  },
  t4: {
    title: '$y$ varies directly as $x^2$, and $x$ varies inversely as $z$. $y=12$ when $z=3$. Find $y$ when $z=6$.',
    steps: [
      { q: 'Write both laws with their own constants.',
        opts: [
          ['$y=ax^2$ and $x=\\dfrac bz$', true],
          ['$y=ax^2$ and $x=bz$', false, '&ldquo;$x$ varies <b>inversely</b> as $z$&rdquo; means $x=\\dfrac bz$.'],
          ['$y=kx^2$ and $x=\\dfrac kz$', false, 'The two laws need <b>different</b> constants; there is no reason they are equal.']
        ],
        ok: '$y=ax^2$ and $x=\\dfrac bz$.' },
      { q: 'Put the second law into the first. What is $y$ in terms of $z$?',
        opts: [
          ['$y=\\dfrac{ab^2}{z^2}$', true],
          ['$y=\\dfrac{ab}{z^2}$', false, 'The whole of $\\dfrac bz$ is squared, so $b$ is squared too.'],
          ['$y=\\dfrac{ab^2}{z}$', false, 'Square the whole fraction: $\\left(\\dfrac bz\\right)^2=\\dfrac{b^2}{z^2}$.']
        ],
        ok: '$y=a\\left(\\dfrac bz\\right)^2=\\dfrac{ab^2}{z^2}$ (Technique 243).' },
      { q: 'So $y$ varies how with $z$?',
        opts: [
          ['Inversely as $z^2$', true],
          ['Directly as $z^2$', false, '$z^2$ is on the bottom, so it is an inverse law.'],
          ['Inversely as $z$', false, 'The power of $z$ is $2$: $y=\\dfrac c{z^2}$ with $c=ab^2$.']
        ],
        ok: '$y=\\dfrac c{z^2}$ with one constant $c=ab^2$.' },
      { q: 'Find $c$ from $y=12$ when $z=3$.',
        opts: [
          ['$c=108$', true],
          ['$c=36$', false, 'Use $z^2$: $c=12\\times3^2=12\\times9$.'],
          ['$c=\\dfrac43$', false, 'For an inverse law multiply: $c=y\\times z^2$.']
        ],
        ok: '$c=12\\times9=108$.' },
      { q: 'Find $y$ when $z=6$.',
        opts: [
          ['$3$', true],
          ['$6$', false, '$z$ doubled, so $y$ is divided by $2^2=4$, not by $2$.'],
          ['$18$', false, '$108\\div6=18$ forgets the square: divide by $6^2=36$.']
        ],
        ok: '$y=\\dfrac{108}{36}=3$. Check: $z$ doubled, so $y$ is divided by $4$, and $12\\div4=3$.' }
    ],
    end: 'Done! <b>Method (Technique 243):</b> write each law with its own constant, put the inner law into the outer one, and simplify to a single law $y=cz^n$. Find $c$ from the known values, then use the law. Check with the scale factor.'
  },
  t5: {
    title: '$f(x)=kx^n$ with $f(2)=5$ and $f(4)=40$. Find $n$, then $f(10)$.',
    steps: [
      { q: 'Divide the two values. What is $\\dfrac{f(4)}{f(2)}$?',
        opts: [
          ['$8$', true],
          ['$35$', false, 'That is the difference $40-5$. Divide to cancel $k$: $40\\div5$.'],
          ['$\\dfrac18$', false, 'Put $f(4)$ on top: $\\dfrac{40}5$.']
        ],
        ok: '$\\dfrac{f(4)}{f(2)}=\\dfrac{40}5=8$.' },
      { q: 'In terms of $n$, what is $\\dfrac{k\\,4^n}{k\\,2^n}$?',
        opts: [
          ['$2^n$', true],
          ['$2$', false, 'Keep the power: $\\dfrac{4^n}{2^n}=\\left(\\dfrac42\\right)^n=2^n$.'],
          ['$2^n k$', false, 'The two $k$&rsquo;s cancel. That is why we divide.']
        ],
        ok: '$\\dfrac{4^n}{2^n}=2^n$, so $2^n=8$ (Technique 245).' },
      { q: 'Solve $2^n=8$.',
        opts: [
          ['$n=3$', true],
          ['$n=4$', false, '$2^4=16$. Try $2\\times2\\times2$.'],
          ['$n=2$', false, '$2^2=4$, not $8$.']
        ],
        ok: '$2^3=8$, so $n=3$.' },
      { q: 'Find $k$ from $f(2)=5$.',
        opts: [
          ['$k=\\dfrac58$', true],
          ['$k=\\dfrac56$', false, 'Use $2^3=8$, not $2\\times3$.'],
          ['$k=40$', false, '$5=8k$ means divide: $k=5\\div8$.']
        ],
        ok: '$5=k\\times2^3=8k$, so $k=\\dfrac58$.' },
      { q: 'Find $f(10)$.',
        opts: [
          ['$625$', true],
          ['$100$', false, '$f(10)$ is not $10\\times f(2)$: $x$ is multiplied by $5$, so $f$ is multiplied by $5^3$.'],
          ['$125$', false, 'That is $10^3\\div8$. Multiply by $k=\\dfrac58$: $\\dfrac58\\times1000$.']
        ],
        ok: '$f(10)=\\dfrac58\\times1000=625$. Check: $x$ is multiplied by $5$, so $f$ is multiplied by $5^3=125$, and $5\\times125=625$.' }
    ],
    end: 'Done! <b>Method (Technique 245):</b> divide the two values so that $k$ cancels, write the ratio of the $x$-values to the power $n$, and solve for $n$. Then put one pair back in to find $k$, and use $f(x)=kx^n$. Check with the scale factor $m^n$.'
  }
};
