window.FORMULAS_MATHS = [
  {
    id: "m10-1",
    board: "Both",
    class: 10,
    subject: "Maths",
    chapter: "Triangles",
    topic: "Right triangle sides",
    title: "Pythagoras Theorem",
    formulaHtml: "a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>",
    symbols: [
      { s: "a", meaning: "One shorter side (leg) of the right triangle" },
      { s: "b", meaning: "The other shorter side (leg) of the right triangle" },
      { s: "c", meaning: "Hypotenuse, the longest side, opposite the right angle" }
    ],
    steps: [
      "It works only in a right triangle, one angle is 90 degrees.",
      "The side opposite the right angle is the hypotenuse, c.",
      "Square each shorter side and add the squares.",
      "That sum equals the square of the hypotenuse.",
      "Take the square root to find a missing side."
    ],
    example: "Find c when a = 3 and b = 4.\nc^2 = 3^2 + 4^2 = 9 + 16 = 25\nc = sqrt(25) = 5",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><polygon points="40,100 40,25 160,100" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2"/><polyline points="40,85 55,85 55,100" fill="none" stroke="#1B2A4A" stroke-width="1.5"/><text x="28" y="65" font-size="13" fill="#5B3EDB">a</text><text x="95" y="115" font-size="13" fill="#1B2A4A">b</text><text x="105" y="55" font-size="13" fill="#5B3EDB">c</text></svg>',
    diagramCaption: "A right triangle with legs a and b and hypotenuse c.",
    video: { title: "Intro to the Pythagorean theorem - Khan Academy", url: "https://www.khanacademy.org/math/in-in-class-7th-math-cbse/x939d838e80cf9307:the-triangle-and-its-properties/x939d838e80cf9307:pythagoras-theorem/v/the-pythagorean-theorem", chapter: false }
  },
  {
    id: "m10-2",
    board: "Both",
    class: 10,
    subject: "Maths",
    chapter: "Quadratic Equations",
    topic: "Roots of a quadratic",
    title: "Quadratic Formula",
    formulaHtml: "x = (-b &plusmn; &radic;(b<sup>2</sup> - 4ac)) / 2a",
    symbols: [
      { s: "x", meaning: "The unknown, the root of the equation" },
      { s: "a", meaning: "Coefficient of x squared (a is not 0)" },
      { s: "b", meaning: "Coefficient of x" },
      { s: "c", meaning: "Constant term" }
    ],
    steps: [
      "Write the equation as ax squared plus bx plus c equals 0.",
      "Read off a, b and c, keeping their signs.",
      "Work out the discriminant, b squared minus 4ac.",
      "Take its square root, with plus or minus in front.",
      "Divide by 2a to get the two roots."
    ],
    example: "Solve x^2 - 5x + 6 = 0. Here a = 1, b = -5, c = 6.\nDiscriminant = (-5)^2 - 4(1)(6) = 25 - 24 = 1\nx = (5 +/- 1) / 2, so x = 3 or x = 2",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><line x1="20" y1="60" x2="185" y2="60" stroke="#1B2A4A" stroke-width="1.5"/><line x1="100" y1="10" x2="100" y2="110" stroke="#1B2A4A" stroke-width="1.5"/><path d="M55 95 Q100 10 145 95" fill="none" stroke="#5B3EDB" stroke-width="2.5"/><circle cx="75" cy="60" r="3.5" fill="#5B3EDB"/><circle cx="125" cy="60" r="3.5" fill="#5B3EDB"/><text x="72" y="50" font-size="12" fill="#1B2A4A">x=2</text><text x="122" y="50" font-size="12" fill="#1B2A4A">x=3</text></svg>',
    diagramCaption: "A parabola crossing the x-axis at its two roots.",
    video: { title: "The quadratic formula - Khan Academy", url: "https://www.khanacademy.org/math/algebra-1-illustrative-math/x6418b49dfbc9d0c9:quadratic-equations-part2/x6418b49dfbc9d0c9:the-quadratic-formula/v/using-the-quadratic-formula", chapter: false }
  },
  {
    id: "m10-3",
    board: "Both",
    class: 10,
    subject: "Maths",
    chapter: "Circles",
    topic: "Area of a circle",
    title: "Area of a Circle",
    formulaHtml: "A = &pi;r<sup>2</sup>",
    symbols: [
      { s: "A", meaning: "Area of the circle" },
      { s: "r", meaning: "Radius, centre to edge" },
      { s: "pi", meaning: "Pi, about 3.14" }
    ],
    steps: [
      "Find the radius, half the diameter if needed.",
      "Square the radius, multiply it by itself.",
      "Multiply that by pi.",
      "The answer is in square units."
    ],
    example: "A circle has radius r = 7 cm.\nA = pi x 7^2 = pi x 49 = 49 pi\nA is about 49 x 3.14 = 153.86 sq cm",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><circle cx="100" cy="60" r="45" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2"/><circle cx="100" cy="60" r="3" fill="#5B3EDB"/><line x1="100" y1="60" x2="145" y2="60" stroke="#5B3EDB" stroke-width="2.5"/><text x="115" y="52" font-size="13" fill="#5B3EDB">r</text><text x="88" y="105" font-size="12" fill="#1B2A4A">A = pi r squared</text></svg>',
    diagramCaption: "A circle with centre dot and radius r marked.",
    video: { title: "Area of a circle - Khan Academy", url: "https://www.khanacademy.org/math/cc-seventh-grade-math/cc-7th-geometry/cc-7th-area-circumference/v/area-of-a-circle", chapter: false }
  },
  {
    id: "m10-4",
    board: "Both",
    class: 10,
    subject: "Maths",
    chapter: "Surface Areas and Volumes",
    topic: "Sphere surface area",
    title: "Surface Area of a Sphere",
    formulaHtml: "A = 4&pi;r<sup>2</sup>",
    symbols: [
      { s: "A", meaning: "Total surface area of the sphere" },
      { s: "r", meaning: "Radius of the sphere" },
      { s: "pi", meaning: "Pi, about 3.14" }
    ],
    steps: [
      "Find the radius of the sphere.",
      "Square the radius.",
      "Multiply by 4 and by pi.",
      "That is 4 times the area of a great circle.",
      "The answer is in square units."
    ],
    example: "A sphere has radius r = 3 cm.\nA = 4 x pi x 3^2 = 4 x pi x 9 = 36 pi\nA is about 36 x 3.14 = 113.04 sq cm",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><circle cx="100" cy="60" r="45" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2"/><ellipse cx="100" cy="60" rx="45" ry="16" fill="none" stroke="#5B3EDB" stroke-width="1.5"/><line x1="100" y1="60" x2="132" y2="28" stroke="#5B3EDB" stroke-width="2.5"/><text x="128" y="22" font-size="13" fill="#5B3EDB">r</text></svg>',
    diagramCaption: "A sphere shown as a circle with its curved surface and radius r.",
    video: { title: "Surface area of sphere: computation and sense of formula - Khan Academy", url: "https://en.khanacademy.org/math/geometry-tx/x790e3ac3e338c450:measurement-of-3d-figures/x790e3ac3e338c450:surface-area/v/surface-area-of-sphere-computation-and-sense-of-formula", chapter: false }
  },
  {
    id: "m10-5",
    board: "Both",
    class: 10,
    subject: "Maths",
    chapter: "Arithmetic Progressions",
    topic: "nth term of an AP",
    title: "nth Term of an AP",
    formulaHtml: "a<sub>n</sub> = a + (n - 1)d",
    symbols: [
      { s: "a(n)", meaning: "The nth term to find" },
      { s: "a", meaning: "First term of the AP" },
      { s: "n", meaning: "Term number" },
      { s: "d", meaning: "Common difference between terms" }
    ],
    steps: [
      "In an AP, each term adds the same number d.",
      "To reach term n, you add d a total of (n - 1) times.",
      "So start at a and add (n - 1) lots of d.",
      "That gives the nth term directly, with no listing."
    ],
    example: "AP: 2, 5, 8, ... Here a = 2, d = 3. Find the 10th term.\na(10) = 2 + (10 - 1) x 3 = 2 + 27 = 29",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><line x1="25" y1="85" x2="180" y2="30" stroke="#5B3EDB" stroke-width="2.5"/><circle cx="35" cy="82" r="4" fill="#1B2A4A"/><circle cx="80" cy="66" r="4" fill="#1B2A4A"/><circle cx="125" cy="50" r="4" fill="#1B2A4A"/><circle cx="170" cy="34" r="4" fill="#5B3EDB"/><text x="28" y="100" font-size="12" fill="#1B2A4A">2</text><text x="73" y="84" font-size="12" fill="#1B2A4A">5</text><text x="118" y="68" font-size="12" fill="#1B2A4A">8</text><text x="158" y="52" font-size="12" fill="#5B3EDB">11</text></svg>',
    diagramCaption: "Terms of an AP rising by the same step d each time.",
    video: { title: "Using arithmetic sequences formulas - Khan Academy", url: "https://www.khanacademy.org/math/mappers/operations-and-algebraic-thinking-231/x261c2cc7:introduction-to-arithmetic-sequences/v/using-arithmetic-sequences-formulas", chapter: false }
  },
  {
    id: "m10-6",
    board: "Both",
    class: 10,
    subject: "Maths",
    chapter: "Introduction to Trigonometry",
    topic: "Pythagorean trig identity",
    title: "Trigonometric Identity",
    formulaHtml: "sin<sup>2</sup> &theta; + cos<sup>2</sup> &theta; = 1",
    symbols: [
      { s: "theta", meaning: "The angle" },
      { s: "sin", meaning: "Sine of the angle" },
      { s: "cos", meaning: "Cosine of the angle" }
    ],
    steps: [
      "On the unit circle, cos theta is the x coordinate.",
      "On the unit circle, sin theta is the y coordinate.",
      "Any point on the unit circle obeys x squared plus y squared equals 1.",
      "Replace x and y with cos theta and sin theta.",
      "So the two squares always add to 1."
    ],
    example: "Take theta = 30 degrees. sin 30 = 0.5, cos 30 is about 0.866.\nsin^2 + cos^2 = 0.25 + 0.75 = 1.00",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><circle cx="100" cy="60" r="42" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2"/><line x1="58" y1="60" x2="142" y2="60" stroke="#1B2A4A" stroke-width="1.5"/><line x1="100" y1="18" x2="100" y2="102" stroke="#1B2A4A" stroke-width="1.5"/><line x1="100" y1="60" x2="130" y2="24" stroke="#5B3EDB" stroke-width="2.5"/><line x1="130" y1="60" x2="130" y2="24" stroke="#5B3EDB" stroke-width="1.5"/><text x="108" y="50" font-size="12" fill="#5B3EDB">sin</text><text x="112" y="72" font-size="12" fill="#1B2A4A">cos</text></svg>',
    diagramCaption: "A unit circle point with cos as x and sin as y.",
    video: { title: "Proof of the Pythagorean trig identity - Khan Academy", url: "https://www.khanacademy.org/math/get-ready-for-ap-calc/xa350bf684c056c5c:get-ready-for-limits-and-continuity/xa350bf684c056c5c:the-pythagorean-identity/v/pythagorean-trig-identity-from-unit-circle", chapter: false }
  },
  {
    id: "m11-1",
    board: "Both",
    class: 11,
    subject: "Maths",
    chapter: "Straight Lines",
    topic: "Distance between points",
    title: "Distance Between Two Points",
    formulaHtml: "d = &radic;((x<sub>2</sub> - x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> - y<sub>1</sub>)<sup>2</sup>)",
    symbols: [
      { s: "d", meaning: "Distance between the two points" },
      { s: "x1, y1", meaning: "Coordinates of the first point" },
      { s: "x2, y2", meaning: "Coordinates of the second point" }
    ],
    steps: [
      "Join the two points and draw a right triangle.",
      "The horizontal side is the change in x.",
      "The vertical side is the change in y.",
      "The distance is the hypotenuse, so use Pythagoras.",
      "Square the changes, add, then take the square root."
    ],
    example: "Points (1, 2) and (4, 6).\nd = sqrt((4 - 1)^2 + (6 - 2)^2) = sqrt(9 + 16)\nd = sqrt(25) = 5 units",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><line x1="20" y1="100" x2="185" y2="100" stroke="#1B2A4A" stroke-width="1.5"/><line x1="30" y1="110" x2="30" y2="15" stroke="#1B2A4A" stroke-width="1.5"/><line x1="50" y1="90" x2="150" y2="35" stroke="#5B3EDB" stroke-width="2.5"/><line x1="50" y1="90" x2="150" y2="90" stroke="#1B2A4A" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="150" y1="90" x2="150" y2="35" stroke="#1B2A4A" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="50" cy="90" r="4" fill="#1B2A4A"/><circle cx="150" cy="35" r="4" fill="#5B3EDB"/><text x="95" y="55" font-size="13" fill="#5B3EDB">d</text></svg>',
    diagramCaption: "Two points joined, with the distance d as the hypotenuse.",
    video: { title: "Distance formula - Khan Academy", url: "https://www.khanacademy.org/math/get-ready-for-precalculus/x65c069afc012e9d0:get-ready-for-vectors-and-matrices/x65c069afc012e9d0:distance-formula/v/distance-formula", chapter: false }
  },
  {
    id: "m11-2",
    board: "Both",
    class: 11,
    subject: "Maths",
    chapter: "Binomial Theorem",
    topic: "Expanding (a + b)^n",
    title: "Binomial Expansion",
    formulaHtml: "(a + b)<sup>n</sup> = &Sigma; C(n, k) a<sup>n-k</sup> b<sup>k</sup>",
    symbols: [
      { s: "a, b", meaning: "The two terms of the binomial" },
      { s: "n", meaning: "The power, a whole number" },
      { s: "k", meaning: "Term index, running from 0 to n" },
      { s: "C(n, k)", meaning: "n choose k, the binomial coefficient" }
    ],
    steps: [
      "The expansion has n + 1 terms.",
      "In each term, the powers of a fall from n to 0.",
      "The powers of b rise from 0 to n.",
      "In every term, the two powers add to n.",
      "The coefficient of each term is n choose k."
    ],
    example: "Expand (2 + 1)^3 using a = 2, b = 1, n = 3.\n= 2^3 + 3(2^2)(1) + 3(2)(1^2) + 1^3\n= 8 + 12 + 6 + 1 = 27, and 3^3 = 27",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><text x="70" y="30" font-size="14" fill="#1B2A4A">1</text><text x="55" y="55" font-size="14" fill="#1B2A4A">1  2  1</text><text x="40" y="80" font-size="14" fill="#5B3EDB">1  3  3  1</text><text x="25" y="105" font-size="14" fill="#1B2A4A">1  4  6  4  1</text></svg>',
    diagramCaption: "Pascal's triangle, the rows give the binomial coefficients.",
    video: { title: "Intro to the Binomial Theorem - Khan Academy", url: "https://www.khanacademy.org/math/precalculus/x9e81a4f98389efdf:series/x9e81a4f98389efdf:binomial/v/binomial-theorem", chapter: false }
  },
  {
    id: "m11-3",
    board: "Both",
    class: 11,
    subject: "Maths",
    chapter: "Sequences and Series",
    topic: "Sum of natural numbers",
    title: "Sum of First n Natural Numbers",
    formulaHtml: "S = n(n + 1) / 2",
    symbols: [
      { s: "S", meaning: "Sum of 1 + 2 + ... + n" },
      { s: "n", meaning: "Last natural number in the sum" }
    ],
    steps: [
      "Write the sum forwards: 1 + 2 + ... + n.",
      "Write the same sum backwards: n + ... + 2 + 1.",
      "Add the two rows, each pair adds to n + 1.",
      "There are n such pairs, so twice the sum is n(n + 1).",
      "Halve it to get the sum."
    ],
    example: "Sum of 1 to 100.\nS = 100 x 101 / 2 = 10100 / 2 = 5050",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><text x="30" y="35" font-size="14" fill="#1B2A4A">1 + 2 + 3 + ... + n</text><text x="30" y="60" font-size="14" fill="#5B3EDB">n + ... + 3 + 2 + 1</text><line x1="30" y1="72" x2="170" y2="72" stroke="#1B2A4A" stroke-width="1.5"/><text x="30" y="95" font-size="14" fill="#1B2A4A">2S = n (n + 1)</text></svg>',
    diagramCaption: "Adding the sum forwards and backwards pairs each column to n + 1.",
    video: { title: "Proof of finite arithmetic series formula - Khan Academy", url: "https://www.khanacademy.org/math/algebra-home/alg-series-and-induction/alg-finite-arithmetic-series/v/alternate-proof-to-induction-for-integer-sum", chapter: false }
  },
  {
    id: "m11-4",
    board: "Both",
    class: 11,
    subject: "Maths",
    chapter: "Trigonometric Functions",
    topic: "Sine of a sum",
    title: "Sine Addition Formula",
    formulaHtml: "sin(A + B) = sin A cos B + cos A sin B",
    symbols: [
      { s: "A", meaning: "First angle" },
      { s: "B", meaning: "Second angle" },
      { s: "sin", meaning: "Sine function" },
      { s: "cos", meaning: "Cosine function" }
    ],
    steps: [
      "You cannot just add the sines, sin(A + B) is not sin A plus sin B.",
      "Split the combined angle into its two parts.",
      "Take sin of the first times cos of the second.",
      "Add cos of the first times sin of the second.",
      "That sum is the sine of the combined angle."
    ],
    example: "Find sin 75 degrees as sin(30 + 45).\n= sin 30 cos 45 + cos 30 sin 45\n= 0.5 x 0.7071 + 0.8660 x 0.7071 = 0.3536 + 0.6124 = 0.9660",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><circle cx="100" cy="60" r="42" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2"/><line x1="100" y1="60" x2="142" y2="60" stroke="#1B2A4A" stroke-width="1.5"/><line x1="100" y1="60" x2="130" y2="24" stroke="#5B3EDB" stroke-width="2.5"/><line x1="100" y1="60" x2="112" y2="20" stroke="#1B2A4A" stroke-width="1.5"/><text x="118" y="38" font-size="12" fill="#5B3EDB">A+B</text><text x="105" y="18" font-size="12" fill="#1B2A4A">A</text></svg>',
    diagramCaption: "Two angles A and B added on the unit circle to make A + B.",
    video: { title: "Proof of the sine angle addition identity - Khan Academy", url: "https://www.khanacademy.org/math/engageny-precalc/precalc-4/precalc-4a-add-sub/v/proof-angle-addition-sine", chapter: false }
  },
  {
    id: "m11-5",
    board: "CBSE",
    class: 11,
    subject: "Maths",
    chapter: "Limits and Derivatives",
    topic: "Standard trig limit",
    title: "Standard Limit",
    formulaHtml: "lim (x&rarr;0) sin x / x = 1",
    symbols: [
      { s: "x", meaning: "Angle, measured in radians" },
      { s: "sin x", meaning: "Sine of x" },
      { s: "lim", meaning: "Limit, the value approached" }
    ],
    steps: [
      "At x = 0, sin x over x is 0 over 0, so it is not defined there.",
      "For small x, sin x is very close to x itself.",
      "So the ratio sin x over x is very close to 1.",
      "A squeeze argument pins it between cos x and 1.",
      "Both sides tend to 1, so the limit is 1."
    ],
    example: "Find lim (x -> 0) sin(3x) / x.\n= 3 x lim (x -> 0) sin(3x) / (3x)\n= 3 x 1 = 3",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><line x1="20" y1="60" x2="185" y2="60" stroke="#1B2A4A" stroke-width="1.5"/><line x1="100" y1="10" x2="100" y2="110" stroke="#1B2A4A" stroke-width="1.5"/><path d="M20 95 Q100 20 180 25" fill="none" stroke="#5B3EDB" stroke-width="2.5"/><text x="150" y="45" font-size="12" fill="#5B3EDB">sin x / x</text><text x="105" y="55" font-size="12" fill="#1B2A4A">1</text></svg>',
    diagramCaption: "The curve sin x over x flattening to 1 as x nears 0.",
    video: { title: "Determining the limit of sin(x)/x as x approaches 0 - Khan Academy", url: "https://www.khanacademy.org/math/old-ap-calculus-ab/ab-limits-continuity/ab-trig-and-squeeze/v/sinx-over-x-as-x-approaches-0", chapter: false }
  },
  {
    id: "m11-6",
    board: "Both",
    class: 11,
    subject: "Maths",
    chapter: "Limits and Derivatives",
    topic: "Power rule",
    title: "Power Rule for Derivatives",
    formulaHtml: "d/dx (x<sup>n</sup>) = n x<sup>n-1</sup>",
    symbols: [
      { s: "x", meaning: "Variable" },
      { s: "n", meaning: "Power (n is not 0)" },
      { s: "d/dx", meaning: "Derivative with respect to x" }
    ],
    steps: [
      "Bring the power n down in front as a multiplier.",
      "Reduce the power by 1.",
      "That is the whole rule, no limit work needed.",
      "It works for positive, negative and fractional powers."
    ],
    example: "Find the derivative of f(x) = x^4.\nf'(x) = 4 x^(4 - 1) = 4 x^3\nAt x = 2, f'(2) = 4 x 8 = 32",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><line x1="20" y1="60" x2="185" y2="60" stroke="#1B2A4A" stroke-width="1.5"/><line x1="100" y1="10" x2="100" y2="110" stroke="#1B2A4A" stroke-width="1.5"/><path d="M35 95 Q100 90 165 15" fill="none" stroke="#5B3EDB" stroke-width="2.5"/><line x1="120" y1="75" x2="155" y2="40" stroke="#1B2A4A" stroke-width="1.5"/><text x="120" y="95" font-size="12" fill="#1B2A4A">slope = 4x cubed</text></svg>',
    diagramCaption: "A rising curve with a tangent line, its slope given by the power rule.",
    video: { title: "Exploring the power rule - Khan Academy", url: "https://www.khanacademy.org/math/differential-calculus/dc-diff-intro/dc-power-rule/v/power-rule", chapter: false }
  },
  {
    id: "m12-1",
    board: "Both",
    class: 12,
    subject: "Maths",
    chapter: "Integrals",
    topic: "Integrating x^n",
    title: "Integration of x^n",
    formulaHtml: "&int; x<sup>n</sup> dx = x<sup>n+1</sup> / (n + 1) + C",
    symbols: [
      { s: "x", meaning: "Variable" },
      { s: "n", meaning: "Power (n is not -1)" },
      { s: "C", meaning: "Constant of integration" },
      { s: "dx", meaning: "Integrate with respect to x" }
    ],
    steps: [
      "Integration reverses differentiation.",
      "Add 1 to the power n.",
      "Divide by the new power, n + 1.",
      "Add C, because any constant vanishes on differentiating.",
      "Check by differentiating: the power rule gives back x to the n."
    ],
    example: "Find the integral of x^2 dx.\n= x^(2 + 1) / (2 + 1) + C = x^3 / 3 + C\nCheck: d/dx (x^3 / 3) = x^2",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><line x1="20" y1="95" x2="185" y2="95" stroke="#1B2A4A" stroke-width="1.5"/><line x1="30" y1="110" x2="30" y2="15" stroke="#1B2A4A" stroke-width="1.5"/><path d="M35 90 Q110 85 165 20 L165 95 L35 95 Z" fill="#5B3EDB" opacity="0.25" stroke="#5B3EDB" stroke-width="2"/><text x="100" y="70" font-size="12" fill="#1B2A4A">area</text></svg>',
    diagramCaption: "The area under a curve, found by its antiderivative.",
    video: { title: "Determining the reverse power rule - Khan Academy", url: "https://en.khanacademy.org/math/calculus-all-old/integration-calc/indefinite-integrals-intro-calc/a/v/indefinite-integrals-of-x-raised-to-a-power", chapter: false }
  },
  {
    id: "m12-2",
    board: "Both",
    class: 12,
    subject: "Maths",
    chapter: "Determinants",
    topic: "2x2 determinant",
    title: "Determinant of a 2x2 Matrix",
    formulaHtml: "|A| = ad - bc",
    symbols: [
      { s: "A", meaning: "The 2 by 2 matrix" },
      { s: "a, d", meaning: "Main diagonal entries (top left, bottom right)" },
      { s: "b, c", meaning: "Other diagonal entries (top right, bottom left)" }
    ],
    steps: [
      "Write the matrix with a, b on the top row and c, d below.",
      "Multiply the main diagonal: a times d.",
      "Multiply the other diagonal: b times c.",
      "Subtract the second product from the first.",
      "If the result is 0, the matrix has no inverse."
    ],
    example: "Matrix [[2, 3], [1, 4]].\n|A| = (2 x 4) - (3 x 1) = 8 - 3 = 5",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><rect x="55" y="20" width="90" height="70" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2"/><line x1="60" y1="25" x2="140" y2="85" stroke="#5B3EDB" stroke-width="2.5"/><line x1="140" y1="25" x2="60" y2="85" stroke="#1B2A4A" stroke-width="1.5" stroke-dasharray="4 3"/><text x="62" y="45" font-size="14" fill="#5B3EDB">a</text><text x="125" y="45" font-size="14" fill="#1B2A4A">b</text><text x="62" y="80" font-size="14" fill="#1B2A4A">c</text><text x="125" y="80" font-size="14" fill="#5B3EDB">d</text></svg>',
    diagramCaption: "A 2 by 2 matrix, with the main diagonal ad in grape.",
    video: { title: "Determinant of a 2x2 matrix - Khan Academy", url: "https://www.khanacademy.org/math/algebra-home/alg-matrices/alg-determinant-of-2x2-matrix/v/finding-the-determinant-of-a-2x2-matrix", chapter: false }
  },
  {
    id: "m12-3",
    board: "Both",
    class: 12,
    subject: "Maths",
    chapter: "Probability",
    topic: "Addition rule",
    title: "Addition Rule of Probability",
    formulaHtml: "P(A &cup; B) = P(A) + P(B) - P(A &cap; B)",
    symbols: [
      { s: "P(A)", meaning: "Probability that event A happens" },
      { s: "P(B)", meaning: "Probability that event B happens" },
      { s: "A union B", meaning: "A or B (at least one happens)" },
      { s: "A cap B", meaning: "A and B (both happen)" }
    ],
    steps: [
      "Add the two probabilities together.",
      "The overlap, where both happen, is now counted twice.",
      "Subtract the overlap once to fix the double count.",
      "If the events cannot both happen, the overlap is 0.",
      "Then the rule is just P(A) plus P(B)."
    ],
    example: "P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.2.\nP(A or B) = 0.5 + 0.4 - 0.2 = 0.7",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><circle cx="80" cy="60" r="35" fill="#5B3EDB" opacity="0.25" stroke="#1B2A4A" stroke-width="2"/><circle cx="120" cy="60" r="35" fill="#5B3EDB" opacity="0.25" stroke="#1B2A4A" stroke-width="2"/><text x="62" y="64" font-size="13" fill="#1B2A4A">A</text><text x="128" y="64" font-size="13" fill="#1B2A4A">B</text><text x="92" y="64" font-size="11" fill="#5B3EDB">both</text></svg>',
    diagramCaption: "A Venn diagram of A and B, with the overlap counted twice.",
    video: { title: "Addition rule for probability - Khan Academy", url: "https://www.khanacademy.org/math/math2/xe2ae2386aa2e13d6:prob/xe2ae2386aa2e13d6:prob-add-rule/v/addition-rule-for-probability", chapter: false }
  },
  {
    id: "m12-4",
    board: "Both",
    class: 12,
    subject: "Maths",
    chapter: "Vector Algebra",
    topic: "Dot product",
    title: "Dot Product of Vectors",
    formulaHtml: "a &middot; b = |a| |b| cos &theta;",
    symbols: [
      { s: "a, b", meaning: "The two vectors" },
      { s: "|a|, |b|", meaning: "Lengths (magnitudes) of the vectors" },
      { s: "theta", meaning: "Angle between the two vectors" },
      { s: "cos", meaning: "Cosine of that angle" }
    ],
    steps: [
      "The dot product gives a single number, not a vector.",
      "Take the length of a times the length of b.",
      "Multiply by cos theta, the angle between them.",
      "If the vectors are at right angles, cos theta is 0.",
      "So perpendicular vectors have dot product 0."
    ],
    example: "|a| = 3, |b| = 4, angle = 60 degrees, cos 60 = 0.5.\na . b = 3 x 4 x 0.5 = 6",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><line x1="40" y1="90" x2="150" y2="90" stroke="#1B2A4A" stroke-width="2.5"/><line x1="40" y1="90" x2="130" y2="30" stroke="#5B3EDB" stroke-width="2.5"/><path d="M75 90 A35 35 0 0 1 68 66" fill="none" stroke="#1B2A4A" stroke-width="1.5"/><text x="95" y="105" font-size="13" fill="#1B2A4A">b</text><text x="135" y="35" font-size="13" fill="#5B3EDB">a</text><text x="78" y="72" font-size="12" fill="#1B2A4A">theta</text></svg>',
    diagramCaption: "Two vectors a and b with angle theta between them.",
    video: { title: "The dot product - Khan Academy", url: "https://www.khanacademy.org/science/in-in-class11th-physics/in-in-class11th-physics-motion-in-a-plane/x7183bffa9768c609:scalar-and-vector-product-of-vectors/v/the-dot-product", chapter: false }
  },
  {
    id: "m12-5",
    board: "CBSE",
    class: 12,
    subject: "Maths",
    chapter: "Probability",
    topic: "Bayes theorem",
    title: "Bayes Theorem",
    formulaHtml: "P(A|B) = P(B|A) P(A) / P(B)",
    symbols: [
      { s: "P(A|B)", meaning: "Probability of A given that B happened" },
      { s: "P(B|A)", meaning: "Probability of B given that A happened" },
      { s: "P(A)", meaning: "Prior probability of A" },
      { s: "P(B)", meaning: "Total probability of B" }
    ],
    steps: [
      "Start with the chance of A and B both happening.",
      "It equals P(B given A) times P(A).",
      "It also equals P(A given B) times P(B).",
      "Set the two equal and divide by P(B).",
      "That flips the condition: from B given A to A given B."
    ],
    example: "A test is 90% right when ill. 1% are ill. Overall 10.8% test positive.\nP(ill | positive) = 0.9 x 0.01 / 0.108\n= 0.009 / 0.108 = 0.083 (about 8.3%)",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><rect x="30" y="25" width="140" height="70" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2"/><line x1="100" y1="25" x2="100" y2="95" stroke="#5B3EDB" stroke-width="2"/><text x="55" y="65" font-size="13" fill="#1B2A4A">A</text><text x="130" y="65" font-size="13" fill="#1B2A4A">B</text><text x="55" y="110" font-size="12" fill="#5B3EDB">update with new evidence</text></svg>',
    diagramCaption: "New evidence B updates the chance of A.",
    video: { title: "Conditional probability with Bayes' Theorem - Khan Academy", url: "https://www.khanacademy.org/math/ap-statistics/probability-ap/stats-conditional-probability/v/bayes-theorem-visualized", chapter: false }
  },
  {
    id: "m12-6",
    board: "TN State Board",
    class: 12,
    subject: "Maths",
    chapter: "Continuity and Differentiability",
    topic: "Derivative of sin x",
    title: "Derivative of sin x",
    formulaHtml: "d/dx (sin x) = cos x",
    symbols: [
      { s: "x", meaning: "Angle, in radians" },
      { s: "sin x", meaning: "Sine function" },
      { s: "cos x", meaning: "Cosine function" },
      { s: "d/dx", meaning: "Derivative with respect to x" }
    ],
    steps: [
      "The derivative is the slope of the tangent to sin x.",
      "Where sin x is steepest, at x = 0, the slope is 1.",
      "Where sin x peaks, the slope is 0.",
      "Those slope values trace out cos x exactly.",
      "So the derivative of sin x is cos x."
    ],
    example: "f(x) = sin x, so f'(x) = cos x.\nAt x = 0, f'(0) = cos 0 = 1, so the slope is 1.\nAt x = pi/2, f'(pi/2) = cos(pi/2) = 0",
    diagram: '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="190" height="110" fill="#FFFFFF"/><line x1="20" y1="60" x2="185" y2="60" stroke="#1B2A4A" stroke-width="1.5"/><path d="M25 60 Q60 15 100 60 Q140 105 175 60" fill="none" stroke="#5B3EDB" stroke-width="2.5"/><path d="M25 95 Q60 50 100 15 Q140 -20 175 25" fill="none" stroke="#1B2A4A" stroke-width="1.5" stroke-dasharray="4 3"/><text x="150" y="35" font-size="12" fill="#5B3EDB">sin x</text><text x="150" y="95" font-size="12" fill="#1B2A4A">cos x</text></svg>',
    diagramCaption: "The sin x wave in grape and its slope curve cos x below it.",
    video: { title: "Exploring derivatives of sin(x) and cos(x) - Khan Academy", url: "https://www.khanacademy.org/math/ap-calculus-bc/bc-differentiation-1-new/bc-2-7/v/derivatives-of-sinx-and-cosx", chapter: false }
  }
];
