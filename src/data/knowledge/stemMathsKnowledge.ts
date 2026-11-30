import { TopicKnowledge } from '../../types';

export const STEM_MATHS_KNOWLEDGE: TopicKnowledge[] = [
  // =========================================================
  // OCR MATHEMATICS (J560 HIGHER) — 11 TOPICS
  // =========================================================
  {
    id: 'maths-number-surds-bounds',
    subjectId: 'maths',
    topic: 'Number, Surds, Indices & Bounds',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Product of prime factors, HCF & LCM applications',
      'Recurring decimals to fractions algebraically',
      'Fractional & negative laws of indices',
      'Calculations in Standard Form (×, ÷, +, −)',
      'Simplifying surds & expanding surd brackets',
      'Rationalising binomial denominators (a ± √b)',
      'Upper & lower bounds and error intervals'
    ],
    summary:
      'Higher Tier Number concentrates on exact non-calculator manipulations: converting recurring decimals algebraically, evaluating negative fractional powers, rationalising surd denominators using difference of two squares, and propagating upper/lower bounds through compound calculations.',
    keyPoints: [
      'Negative fractional index: a^(−m/n) = 1 / (ⁿ√a)^m. Always take the root first to keep numbers manageable.',
      'To rationalise 1 / (a + √b), multiply top and bottom by the conjugate (a − √b) so middle terms cancel: (a+√b)(a−√b) = a² − b.',
      'Recurring decimal x = 0.aḃ: multiply by powers of 10 so the repeating digits align identically after the decimal point, then subtract.',
      'Bounds division rule: Upper Bound of (A / B) = UB(A) / LB(B); Lower Bound of (A − B) = LB(A) − UB(B).'
    ],
    formulasOrQuotes: [
      'a^(-m/n) = 1 / (a^(1/n))^m',
      '√(a×b) = √a × √b  |  (a + √b)(a − √b) = a² − b',
      'Error Interval (rounded to unit u): x − u/2 ≤ Value < x + u/2',
      'UB(A ÷ B) = UB(A) ÷ LB(B)  |  UB(A − B) = UB(A) − LB(B)'
    ],
    workedExample: {
      title: 'Rationalising Binomial Denominator + Fractional Indices',
      question: 'Express (6 + √12) / (3 − √3) in the form a + b√3, where a and b are integers.',
      solution:
        '1. Simplify √12 = 2√3, so numerator is 6 + 2√3.\n2. Multiply numerator and denominator by conjugate (3 + √3):\n   Top = (6 + 2√3)(3 + √3) = 18 + 6√3 + 6√3 + 2(3) = 24 + 12√3.\n   Bottom = (3 − √3)(3 + √3) = 9 − 3 = 6.\n3. Divide through by 6: (24 + 12√3) / 6 = 4 + 2√3. Hence a = 4, b = 2.'
    },
    examinerPitfalls: [
      'Forgetting strict < inequality on the Upper Bound of an error interval (e.g. 12.45 ≤ x < 12.55, NOT ≤ 12.55).',
      'Confusing UB(A − B) with UB(A) − UB(B): subtracting the SMALLEST B gives the LARGEST result!',
      'Using the same power of 10 for recurring decimals like 0.27̇ where only 7 repeats (must compute 100x − 10x).'
    ],
    keywords: ['surds', 'rationalise', 'conjugate', 'indices', 'fractional', 'negative power', 'bounds', 'error interval', 'recurring decimal', 'standard form', 'hcf', 'lcm']
  },
  {
    id: 'maths-algebra-quadratics',
    subjectId: 'maths',
    topic: 'Algebraic Manipulation & Quadratics',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Expanding triple brackets & difference of two squares',
      'Factorising harder quadratics (ax² + bx + c, a > 1)',
      'Completing the square a(x + p)² + q & turning points',
      'Quadratic formula & discriminant',
      'Simplifying, adding & multiplying algebraic fractions',
      'Rearranging formulae where the subject appears twice',
      'Formal algebraic proof using 2n, 2n+1 & consecutive integers'
    ],
    summary:
      'Algebraic fluency separates Grades 7–9 candidates in OCR J560. You must factorise quadratics with a > 1 effortlessly, complete the square even when a ≠ 1, manipulate compound algebraic fractions, and write rigorous formal proofs.',
    keyPoints: [
      'Turning point of y = a(x + p)² + q is (−p, q). Remember to factorise a out of the first two terms ONLY before completing the square.',
      'To change the subject when x appears twice: expand brackets, collect all x-terms on one side, FACTORISE x out, then divide.',
      'In algebraic proof: even = 2n, odd = 2n+1, consecutive even = 2n, 2n+2, two DIFFERENT integers = 2m and 2n.',
      'Always factorise numerators and denominators completely before cancelling in algebraic fractions.'
    ],
    formulasOrQuotes: [
      'Quadratic Formula: x = [−b ± √(b² − 4ac)] / (2a)',
      'Difference of Two Squares: a² − b² = (a − b)(a + b)',
      'Completed Square Form: y = a(x + p)² + q → Turning Point (−p, q)',
      'Consecutive integers: n, n+1  |  Arbitrary odd integers: 2n+1, 2m+1'
    ],
    workedExample: {
      title: 'Algebraic Proof (OCR 4-Mark Standard)',
      question: 'Prove algebraically that the difference between the squares of any two consecutive odd integers is always a multiple of 8.',
      solution:
        '1. Let the two consecutive odd integers be (2n + 1) and (2n + 3), where n is an integer.\n2. Difference of squares: (2n + 3)² − (2n + 1)²\n3. Expand: (4n² + 12n + 9) − (4n² + 4n + 1)\n   = 8n + 8\n4. Factor out 8: 8(n + 1).\n5. Concluding statement: Since n is an integer, (n + 1) is an integer, so 8(n + 1) is always a multiple of 8. QED.'
    },
    examinerPitfalls: [
      'Cancelling terms added together across a fraction bar (e.g. cancelling x in (x+3)/x — illegal! Only cancel factors!).',
      'Forgetting the final concluding sentence in a proof ("Since n is an integer, 8(n+1) is a multiple of 8").',
      'Using the same variable n for two independent integers instead of n and m.'
    ],
    keywords: ['quadratic', 'completing the square', 'turning point', 'algebraic fraction', 'rearranging', 'subject', 'proof', 'factorise', 'triple brackets', 'discriminant']
  },
  {
    id: 'maths-equations-inequalities-iteration',
    subjectId: 'maths',
    topic: 'Equations, Inequalities & Iteration',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Linear & non-linear simultaneous equations (line & circle/curve)',
      'Setting up equations from geometric & worded contexts',
      'Linear inequalities & shading graphical regions',
      'Quadratic inequalities (number line & set notation)',
      'Locating roots by sign change',
      'Fixed-point iteration x_{n+1} = f(x_n)'
    ],
    summary:
      'Higher tier equation solving goes beyond linear pairs into non-linear intersections (substituting a linear equation into a quadratic or circle), quadratic inequalities via parabolic sketches, and iterative root finding.',
    keyPoints: [
      'Non-linear simultaneous equations: rearrange the linear equation for y (or x), substitute into the quadratic/circle equation, solve quadratic, then find BOTH paired coordinates.',
      'Quadratic inequalities: ALWAYS find critical values (roots), sketch the parabola (U or ∩), and read off whether > 0 (outside tails) or < 0 (between roots).',
      'Iteration: use the ANS button on your calculator! Write each iterate x₁, x₂, x₃ to full display (at least 5–6 d.p.) before rounding.',
      'Sign change proof: evaluate f(a) and f(b), show one is negative and one positive, and state "change of sign implies root between a and b (f continuous)".'
    ],
    formulasOrQuotes: [
      'Quadratic Inequality (a > 0): (x−α)(x−β) > 0 → x < α or x > β  (for α < β)',
      'Quadratic Inequality (a > 0): (x−α)(x−β) < 0 → α < x < β',
      'Iteration: x_{n+1} = g(x_n) using calculator ANS loop'
    ],
    workedExample: {
      title: 'Linear & Non-Linear Simultaneous Equations',
      question: 'Solve algebraically: x² + y² = 25 and y − 2x = 5.',
      solution:
        '1. Rearrange linear: y = 2x + 5.\n2. Substitute into circle: x² + (2x + 5)² = 25.\n3. Expand: x² + 4x² + 20x + 25 = 25 → 5x² + 20x = 0.\n4. Factorise: 5x(x + 4) = 0 → x = 0 or x = −4.\n5. Substitute back into y = 2x + 5:\n   When x = 0, y = 5.\n   When x = −4, y = −3.\n6. Paired solutions: (0, 5) and (−4, −3).'
    },
    examinerPitfalls: [
      'Writing a disjoint quadratic inequality as "−2 > x > 7" — mathematically impossible! Must use "x < −2 or x > 7".',
      'Forgetting to solve for the second variable (y) or pairing wrong x and y values in simultaneous equations.',
      'Failing to draw dashed lines for strict inequalities (< or >) vs solid lines for ≤ or ≥ on region graphs.'
    ],
    keywords: ['simultaneous', 'inequality', 'inequalities', 'iteration', 'iterative', 'sign change', 'region', 'root']
  },
  {
    id: 'maths-sequences',
    subjectId: 'maths',
    topic: 'Sequences & Series (Higher)',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Linear arithmetic sequences (nth term & membership checks)',
      'Quadratic sequences (second difference method)',
      'Geometric progressions with integer & surd common ratios',
      'Fibonacci-type algebraic sequences'
    ],
    summary:
      'Higher Tier OCR exams routinely test quadratic nth term formulae (where the second difference is constant) and geometric progressions involving fractional or surd ratios like r = √2.',
    keyPoints: [
      'Quadratic sequence method: Find 1st differences, then 2nd differences (constant = d₂). Coefficient of n² is a = d₂ / 2.',
      'Subtract a·n² from every term of the original sequence; the remainder forms a simple linear sequence (bn + c).',
      'Geometric sequence: multiply each term by a constant ratio r. nth term = a · r^(n−1).',
      'Fibonacci algebraic sequence: form u₃ = u₁ + u₂, u₄ = u₂ + u₃, then solve given term equations.'
    ],
    formulasOrQuotes: [
      'Quadratic nth term: T_n = an² + bn + c, where a = (2nd Difference) ÷ 2',
      'Geometric nth term: T_n = a × r^(n−1)',
      'Linear membership check: set T_n = target and check if n is a positive integer'
    ],
    workedExample: {
      title: 'Finding the nth Term of a Quadratic Sequence',
      question: 'Find the nth term of the sequence: 5, 12, 23, 38, 57, ...',
      solution:
        '1. Terms:        5,  12,  23,  38,  57\n2. 1st diff:      +7, +11, +15, +19\n3. 2nd diff:        +4,  +4,  +4 → Constant = 4.\n4. Coefficient a = 4 ÷ 2 = 2 → starts with 2n².\n5. Subtract 2n² (2, 8, 18, 32, 50) from original:\n   Remainder: 3, 4, 5, 6, 7 → Linear sequence with rule n + 2.\n6. Combine: nth term = 2n² + n + 2.'
    },
    examinerPitfalls: [
      'Dividing the FIRST difference by 2 instead of the SECOND difference by 2.',
      'Adding terms incorrectly when working backwards in algebraic Fibonacci sequences.',
      'Forgetting surd rationalisation in geometric progressions where r = √3 or √5.'
    ],
    keywords: ['sequence', 'quadratic sequence', 'second difference', 'geometric progression', 'fibonacci', 'nth term']
  },
  {
    id: 'maths-graphs-functions',
    subjectId: 'maths',
    topic: 'Graphs, Functions & Transformations',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Parallel & perpendicular lines (m₁ × m₂ = −1)',
      'Equation of a circle x² + y² = r² & tangent to a circle',
      'Sketching cubic, reciprocal (k/x), exponential (a^x) & trig graphs',
      'Inverse functions f⁻¹(x) and composite functions fg(x)',
      'Graph transformations: f(x)+a, f(x+a), −f(x), f(−x)',
      'Gradient of a curve via tangent & area under velocity-time graphs'
    ],
    summary:
      'Functions and non-linear graphs connect algebra with geometry. Key Grade 8–9 skills include finding tangent equations to circles centred at the origin, reversing composite order in fg(x), and estimating acceleration/distance using tangents and trapeziums on curved graphs.',
    keyPoints: [
      'Perpendicular gradients multiply to −1: m_tangent = −1 / m_radius (since radius is perpendicular to tangent!).',
      'Composite function fg(x) means apply g FIRST, then substitute the result into f: fg(x) = f(g(x)).',
      'To find f⁻¹(x): write y = f(x), swap x and y, rearrange to make y the subject.',
      'Graph transformation rule: changes INSIDE f( ) affect x INVERSELY (shift left for +a, reflect in y-axis for f(−x)); changes OUTSIDE affect y DIRECTLY.'
    ],
    formulasOrQuotes: [
      'Perpendicular condition: m₁ × m₂ = −1',
      'Circle centred at origin: x² + y² = r²',
      'f(x + a): shift LEFT by a  |  f(x) + a: shift UP by a',
      '−f(x): reflect in x-axis  |  f(−x): reflect in y-axis'
    ],
    workedExample: {
      title: 'Equation of a Tangent to a Circle',
      question: 'Find the equation of the tangent to the circle x² + y² = 25 at the point P(3, 4).',
      solution:
        '1. Radius goes from origin (0, 0) to P(3, 4). Gradient of radius m_r = (4 − 0)/(3 − 0) = 4/3.\n2. Tangent is perpendicular to radius, so m_t = −1 / (4/3) = −3/4.\n3. Use y − y₁ = m(x − x₁) at (3, 4):\n   4 = (−3/4)(3) + c → c = 4 + 9/4 = 25/4.\n4. Tangent equation: y = (−3/4)x + 25/4  (or 3x + 4y = 25).'
    },
    examinerPitfalls: [
      'Computing gf(x) instead of fg(x) — always read right-to-left!',
      'Shifting f(x + a) RIGHT instead of LEFT.',
      'Using secant chord instead of drawing a tangent line touching the curve at exactly one point for instantaneous rate of change.'
    ],
    keywords: ['function', 'inverse function', 'composite', 'circle tangent', 'perpendicular', 'graph transformation', 'exponential', 'reciprocal', 'cubic', 'area under curve', 'tangent gradient']
  },
  {
    id: 'maths-ratio-proportion',
    subjectId: 'maths',
    topic: 'Ratio, Proportion & Compound Measures',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Combining three-part ratios (a:b and b:c)',
      'Ratio change problems using algebraic parts',
      'Direct & inverse algebraic proportion (y ∝ xⁿ, y ∝ 1/x²)',
      'Compound interest, exponential decay & reverse percentages',
      'Speed, density, pressure & compound unit conversions (m/s ↔ km/h, g/cm³ ↔ kg/m³)'
    ],
    summary:
      'OCR loves blending ratio with algebra (changing ratios when items are transferred) and testing inverse-square proportion alongside multi-stage compound units like alloy densities.',
    keyPoints: [
      'Direct proportion: y ∝ xⁿ → y = k·xⁿ. Inverse proportion: y ∝ 1/xⁿ → y = k / xⁿ. ALWAYS find k first.',
      'Ratio algebra trick: if A:B starts as 3:5 and after adding 4 to A becomes 2:3, solve (3x + 4) / (5x) = 2 / 3.',
      'Reverse percentage: Original = New ÷ Multiplier (NEVER subtract the percentage from the new value!).',
      'Density of a mixture = Total Mass / Total Volume (NOT the average of the two densities!).'
    ],
    formulasOrQuotes: [
      'Direct: y = k xⁿ  |  Inverse: y = k / xⁿ',
      'Compound multiplier (n years at r%): P × (1 ± r/100)ⁿ',
      'Density ρ = M / V  |  Pressure P = F / A  |  Speed s = d / t'
    ],
    workedExample: {
      title: 'Inverse Square Proportion',
      question: 'y is inversely proportional to the square of x. When x = 3, y = 8. Find y when x = 6.',
      solution:
        '1. Write proportionality: y = k / x².\n2. Substitute x = 3, y = 8: 8 = k / 3² → 8 = k / 9 → k = 72.\n3. Equation: y = 72 / x².\n4. When x = 6: y = 72 / 6² = 72 / 36 = 2.'
    },
    examinerPitfalls: [
      'Forgetting to square/cube/square-root x in proportion equations like y ∝ √x.',
      'Converting area or volume units linearly (remember 1 m³ = 1,000,000 cm³, NOT 100 cm³!).',
      'Averaging speeds over equal distances without calculating total distance ÷ total time.'
    ],
    keywords: ['ratio', 'proportion', 'inverse proportion', 'direct proportion', 'density', 'pressure', 'compound interest', 'reverse percentage', 'multiplier']
  },
  {
    id: 'maths-geometry-circle-theorems',
    subjectId: 'maths',
    topic: 'Geometry, Polygons & Circle Theorems',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Interior & exterior polygon angle proofs',
      'Arc length & area of sector/segment',
      '3D cones, spheres, pyramids & frustums',
      'Similar shapes: linear (k), area (k²) & volume (k³) scale factors',
      'Formal triangle congruence proofs (SSS, SAS, ASA, RHS)',
      'All 8 Circle Theorems & formal deductive proofs'
    ],
    summary:
      'Higher Tier Geometry demands both mensuration precision (exact multiples of π, frustums, length/area/volume scaling) and watertight verbal/algebraic proofs using Circle Theorems and Congruence.',
    keyPoints: [
      'If linear scale factor is k, Area scales by k² and Volume scales by k³ (to go from Volume ratio to Area ratio, cube-root first, then square!).',
      'Circle theorems you must state word-for-word: Angle at centre = 2× angle at circumference; Angles in same segment are equal; Angle in semicircle = 90°; Opposite angles in cyclic quad sum to 180°; Tangent⊥radius = 90°; Tangents from external point equal; Alternate segment theorem.',
      'Frustum volume = Large Cone Volume − Small Removed Cone Volume (find height using similar triangles!).'
    ],
    formulasOrQuotes: [
      'Sector Area = (θ/360) × πr²  |  Arc Length = (θ/360) × 2πr',
      'Cone Volume = (1/3)πr²h  |  Curved SA = πrl  |  Sphere Volume = (4/3)πr³',
      'Similarity scaling: L_ratio = k → Area_ratio = k² → Volume_ratio = k³'
    ],
    workedExample: {
      title: 'Volume & Surface Area Similarity Scaling',
      question: 'Two mathematically similar cylinders A and B have volumes 24 cm³ and 648 cm³. If A has surface area 18 cm², find the surface area of B.',
      solution:
        '1. Volume scale factor k³ = 648 / 24 = 27.\n2. Linear scale factor k = ³√27 = 3.\n3. Area scale factor k² = 3² = 9.\n4. Surface area of B = 18 × 9 = 162 cm².'
    },
    examinerPitfalls: [
      'Writing "Z-angles" or "F-angles" instead of "alternate angles" or "corresponding angles".',
      'Applying area/volume ratio directly without finding the cube root/square root linear factor k first.',
      'Confusing radius with diameter in circle sectors or spheres.'
    ],
    keywords: ['circle theorem', 'alternate segment', 'cyclic quadrilateral', 'similar', 'congruent', 'frustum', 'sector', 'arc', 'cone', 'sphere', 'scale factor']
  },
  {
    id: 'maths-trigonometry',
    subjectId: 'maths',
    topic: 'Trigonometry & 3D Pythagoras (Higher)',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'SOHCAHTOA & Pythagoras in 2D',
      '3D Pythagoras (space diagonals of cuboids & pyramids)',
      '3D Trigonometry (angle between a line and a plane)',
      'Exact trig values (0°, 30°, 45°, 60°, 90°)',
      'Sine Rule (sides & angles) & Cosine Rule (SAS / SSS)',
      'Area of non-right triangle = ½ab sinC & Trigonometric graphs'
    ],
    summary:
      'Higher Tier Trigonometry unlocks non-right-angled triangles and 3D space. On Non-Calculator Paper 5, exact values of sin/cos/tan for 30°, 45°, 60° are mandatory.',
    keyPoints: [
      'Exact values tip (30°, 45°, 60°): sin goes √1/2, √2/2, √3/2; cos goes √3/2, √2/2, √1/2; tan goes 1/√3 (or √3/3), 1, √3.',
      'Use Cosine Rule when given SAS (two sides + included angle) or SSS (all 3 sides).',
      'Use Sine Rule when you have an opposite side-and-angle pair.',
      'Angle between line AG and base ABCD: drop vertical from G to C, identify triangle ACG, and calculate angle GAC.'
    ],
    formulasOrQuotes: [
      'Sine Rule: a / sin A = b / sin B = c / sin C',
      'Cosine Rule: a² = b² + c² − 2bc cos A  |  cos A = (b² + c² − a²) / (2bc)',
      'Triangle Area: Area = ½ a b sin C',
      'Space diagonal of cuboid: d = √(l² + w² + h²)'
    ],
    workedExample: {
      title: 'Cosine Rule Exact Value (Paper 5 Non-Calculator)',
      question: 'In triangle ABC, AB = 4 cm, AC = 5 cm, and angle BAC = 60°. Find the exact length of BC.',
      solution:
        '1. We have SAS, so use Cosine Rule: BC² = 4² + 5² − 2(4)(5)cos(60°).\n2. Recall exact value cos(60°) = 1/2.\n3. BC² = 16 + 25 − 40 × (1/2) = 41 − 20 = 21.\n4. Therefore BC = √21 cm.'
    },
    examinerPitfalls: [
      'Calculator in Radians/Gradians mode instead of Degrees (DEG)!',
      'Order of operations mistake in Cosine Rule: computing (b² + c² − 2bc) BEFORE multiplying by cos A.',
      'Not noticing the ambiguous case of Sine Rule where sin θ gives an acute answer when an obtuse angle (180° − θ) is required.'
    ],
    keywords: ['sine rule', 'cosine rule', 'trigonometry', '3d pythagoras', 'exact trig', 'sohcahtoa', 'sin 30', 'cos 60', 'tan', 'plane angle']
  },
  {
    id: 'maths-vectors',
    subjectId: 'maths',
    topic: 'Vectors, Constructions & Transformations',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Combined transformations & invariant points',
      'Enlargements with negative & fractional scale factors',
      'Perpendicular bisectors, angle bisectors & loci',
      'Column vector arithmetic & magnitude',
      'Geometric vector proofs (ratio divisions, parallel lines, collinearity)'
    ],
    summary:
      'Vector proof is traditionally one of the final 5-mark questions on OCR Higher papers. Mastery comes from writing clear routes in terms of base vectors a and b, applying ratios correctly, and giving explicit algebraic conclusions.',
    keyPoints: [
      'Negative enlargement factor −k flips the image through the centre of enlargement and stretches distances by factor k on the OPPOSITE side.',
      'Parallel vectors: AB = k × CD (one is a scalar multiple of the other).',
      'Collinear points A, B, C: prove AB and BC (or AC) are scalar multiples AND state "they share a common point B".',
      'Ratio M divides AB in ratio m:n → AM = (m / (m+n)) × AB (never m/n!).'
    ],
    formulasOrQuotes: [
      'AB = AO + OB = −OA + OB = b − a',
      'Parallel: u = λ v (for scalar λ)  |  Collinear: parallel + shared point',
      'Magnitude of column vector (x, y) = √(x² + y²)'
    ],
    workedExample: {
      title: 'Vector Collinearity Proof',
      question: 'OA = 2a, OB = 4b. M is midpoint of AB. Point P satisfies OP = 3a + 6b? No: suppose AB has ratio, or OC = 3a + 6b. Let us check: if X = (2/3)a + (4/3)b and OX = k·OC where OC = a + 2b, show O, X, C are collinear.',
      solution:
        '1. OX = (2/3)(a + 2b).\n2. OC = 1(a + 2b).\n3. Clearly OX = (2/3) OC, so OX and OC are parallel (scalar multiple 2/3).\n4. Since both vectors start at the common point O, O, X and C lie on a straight line (collinear).'
    },
    examinerPitfalls: [
      'Writing ratio 2:3 as fraction 2/3 instead of 2/5.',
      'Saying "they are multiples" for collinearity without mentioning the shared common point.',
      'Measuring distance in negative enlargements from the shape instead of backwards through the centre of enlargement.'
    ],
    keywords: ['vector', 'collinear', 'parallel vectors', 'negative enlargement', 'invariant point', 'loci', 'bisector']
  },
  {
    id: 'maths-probability',
    subjectId: 'maths',
    topic: 'Probability, Venn Diagrams & Counting',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Relative frequency & expected outcomes',
      'Independent & dependent tree diagrams ("without replacement")',
      'Conditional probability (reduced sample space & algebraic trees)',
      'Venn diagrams & set notation (∪, ∩, A′, P(A|B))',
      'Product rule for counting outcomes'
    ],
    summary:
      'Higher Tier Probability tests algebraic probability problems (forming quadratics from "n sweets in a bag without replacement"), Venn set notation, and conditional probability P(A | B).',
    keyPoints: [
      'Without replacement: both numerator AND denominator decrease by 1 on the second draw if the same item is picked.',
      'Algebraic probability (Hannah-sweets style): multiply fractions in terms of n, equate to given probability, cross-multiply to form and solve a quadratic (discard negative n!).',
      'Set notation: A ∩ B = both A AND B; A ∪ B = A OR B OR both; A′ = NOT in A.',
      'Product Rule for Counting: multiply choices at each stage (and divide by 2 if order doesn’t matter!).'
    ],
    formulasOrQuotes: [
      'P(A and B) = P(A) × P(B | A)',
      'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
      'Conditional: P(A | B) = P(A ∩ B) / P(B)'
    ],
    workedExample: {
      title: 'Algebraic Conditional Probability',
      question: 'A bag contains n counters, of which 6 are red. Two counters are taken at random without replacement. Probability both are red is 1/3. Find n.',
      solution:
        '1. P(1st Red) = 6/n. P(2nd Red | 1st Red) = 5/(n − 1).\n2. (6/n) × (5/(n−1)) = 1/3 → 30 / (n² − n) = 1/3.\n3. Cross-multiply: n² − n = 90 → n² − n − 90 = 0.\n4. Factorise: (n − 10)(n + 9) = 0 → n = 10 or n = −9.\n5. Since n > 0, there are n = 10 counters.'
    },
    examinerPitfalls: [
      'Forgetting to add probabilities of multiple winning branches (e.g. Red-Blue PLUS Blue-Red).',
      'Not reducing total items in denominator when selecting without replacement.',
      'Forgetting to reject negative or non-integer quadratic roots at the end.'
    ],
    keywords: ['probability', 'conditional', 'venn diagram', 'set notation', 'tree diagram', 'product rule', 'without replacement']
  },
  {
    id: 'maths-statistics',
    subjectId: 'maths',
    topic: 'Statistics, Box Plots & Histograms',
    paper: 'Papers 4, 5 & 6 (Higher)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Capture-recapture population estimation & assumptions',
      'Comparing distributions: median & IQR in context',
      'Scatter graphs: correlation, interpolation vs extrapolation dangers',
      'Cumulative frequency curves (median, LQ, UQ, IQR)',
      'Histograms with unequal class widths (Frequency Density)'
    ],
    summary:
      'Histograms with unequal class widths and Cumulative Frequency comparisons are guaranteed Higher statistics topics. Frequency in a histogram is always represented by the AREA of each bar.',
    keyPoints: [
      'Histogram fundamental law: Frequency = Frequency Density × Class Width.',
      'When completing an incomplete histogram + table, find ONE matched bar+frequency to calibrate the Frequency Density y-axis scale!',
      'Cumulative Frequency is ALWAYS plotted at the UPPER boundary of each class interval (unlike frequency polygons which use midpoints).',
      'Comparing box plots: always compare BOTH a measure of average (Median) AND spread (IQR), linking each to the question context.'
    ],
    formulasOrQuotes: [
      'Frequency Density = Frequency ÷ Class Width',
      'Frequency = Area of Histogram Bar',
      'Interquartile Range (IQR) = Upper Quartile (Q₃) − Lower Quartile (Q₁)',
      'Capture-Recapture: Population N ≈ (First Caught × Second Caught) / Marked in Second'
    ],
    workedExample: {
      title: 'Interpreting a Histogram for Proportions',
      question: 'In a histogram, the class 20 ≤ t < 35 has frequency density 2.4 and 50 ≤ t < 60 has frequency density 1.8. Find the total frequency across these two bars.',
      solution:
        '1. First class width = 35 − 20 = 15 → Frequency = 15 × 2.4 = 36.\n2. Second class width = 60 − 50 = 10 → Frequency = 10 × 1.8 = 18.\n3. Combined frequency = 36 + 18 = 54.'
    },
    examinerPitfalls: [
      'Using bar height as frequency instead of calculating Frequency × Class Width.',
      'Comparing means or ranges when using Box Plots instead of Medians and IQR.',
      'Stating "positive correlation" when asked to interpret — you must describe the actual relationship in context!'
    ],
    keywords: ['histogram', 'frequency density', 'cumulative frequency', 'box plot', 'interquartile range', 'capture recapture', 'scatter graph']
  },

  // =========================================================
  // OCR ADDITIONAL MATHEMATICS FSMQ (6993) — 8 TOPICS
  // =========================================================
  {
    id: 'fm-algebra-polynomials',
    subjectId: 'further-maths',
    topic: 'AL: Algebra, Polynomials & Factor Theorem',
    paper: 'Paper 1 (OCR 6993)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Polynomial long division & grid method',
      'Remainder Theorem & Factor Theorem f(a) = 0',
      'Solving cubic equations by factorising',
      'Completing the square, discriminant b² − 4ac & quadratic inequalities',
      'Arithmetic, geometric series & recurrence relations u_{n+1} = f(u_n)'
    ],
    summary:
      'Algebra underpins every single question on OCR FSMQ 6993. Crucial AS-bridging skills include dividing cubics by linear factors using the Factor Theorem, analysing roots via the discriminant, and handling sigma/recurrence notation.',
    keyPoints: [
      'Factor Theorem: (x − a) is a factor of polynomial f(x) IF AND ONLY IF f(a) = 0. More generally, (ax − b) is a factor iff f(b/a) = 0.',
      'Once one root x = a is found for a cubic, divide by (x − a) to obtain a quadratic, then factorise or apply formula.',
      'Discriminant: b² − 4ac > 0 (2 distinct real roots), = 0 (equal/repeated root, tangent line!), < 0 (no real roots).'
    ],
    formulasOrQuotes: [
      'Factor Theorem: f(b/a) = 0 ⇔ (ax − b) divides f(x)',
      'Arithmetic Sum: S_n = (n/2)[2a + (n−1)d]  |  Geometric Sum: S_n = a(1 − rⁿ)/(1 − r)',
      'Discriminant: Δ = b² − 4ac'
    ],
    workedExample: {
      title: 'Factor Theorem & Full Cubic Factorisation',
      question: 'Show that (x − 2) is a factor of f(x) = x³ − 4x² + x + 6, and hence solve f(x) = 0.',
      solution:
        '1. Substitute x = 2: f(2) = 2³ − 4(2²) + 2 + 6 = 8 − 16 + 2 + 6 = 0 → Since f(2) = 0, (x − 2) is a factor.\n2. Divide f(x) by (x − 2): x³ − 4x² + x + 6 = (x − 2)(x² − 2x − 3).\n3. Factorise quadratic: x² − 2x − 3 = (x − 3)(x + 1).\n4. Solutions: x = −1, x = 2, x = 3.'
    },
    examinerPitfalls: [
      'Testing f(−2) instead of f(+2) when checking factor (x − 2).',
      'Using (x − b) when a coefficient a exists: for (2x − 1), you must substitute x = +1/2!',
      'Leaving a cubic as (x−2)(quadratic) when the question asks to "factorise completely" or "solve".'
    ],
    keywords: ['factor theorem', 'polynomial', 'cubic', 'remainder', 'discriminant', 'recurrence', 'arithmetic series', 'fsmq']
  },
  {
    id: 'fm-enumeration-binomial',
    subjectId: 'further-maths',
    topic: 'EN: Enumeration, Binomial Expansion & Probability',
    paper: 'Paper 1 (OCR 6993)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Permutations (^nP_r) where order matters & arrangements with constraints',
      'Combinations (^nC_r) where order does not matter',
      'Binomial expansion (a + bx)ⁿ using Pascal’s Triangle & ^nC_r',
      'Probability solved via combinatorial counting'
    ],
    summary:
      'Enumeration introduces formal combinatorics (^nP_r vs ^nC_r) and full Binomial Theorem expansions for positive integer powers n, often tested alongside probability.',
    keyPoints: [
      'Use Permutations (^nP_r = n! / (n−r)!) when ORDER matters (PIN codes, race placements, seating rows).',
      'Use Combinations (^nC_r = n! / [r!(n−r)!]) when selecting groups/committees (order irrelevant).',
      'Binomial expansion: (a + b)ⁿ = Σ ^nC_r · a^(n−r) · b^r. Never drop the power on bx — both b AND x get raised to power r!'
    ],
    formulasOrQuotes: [
      '^nC_r = n! / (r! (n − r)!)  |  ^nP_r = n! / (n − r)!',
      '(a + bx)ⁿ = aⁿ + ^nC₁ a^(n−1)(bx) + ^nC₂ a^(n−2)(bx)² + ... + (bx)ⁿ',
      'Probability = Favourable Combinations ÷ Total Combinations'
    ],
    workedExample: {
      title: 'Coefficient in a Binomial Expansion',
      question: 'Find the coefficient of x³ in the expansion of (2 + 3x)⁵.',
      solution:
        '1. General term for r = 3: ⁵C₃ × 2^(5−3) × (3x)³.\n2. Calculate each piece: ⁵C₃ = 10; 2² = 4; (3x)³ = 27x³.\n3. Multiply together: 10 × 4 × 27 x³ = 1080 x³.\n4. Coefficient = 1080.'
    },
    examinerPitfalls: [
      'Writing (3x)³ as 3x³ instead of 27x³ (forgetting to cube the coefficient!).',
      'Confusing permutations and combinations in committee selection vs queue ordering questions.',
      'Sign errors when expanding (a − bx)ⁿ: odd powers of (−bx) MUST be negative!'
    ],
    keywords: ['binomial', 'pascal', 'permutation', 'combination', 'ncr', 'npr', 'enumeration', 'factorial', 'coefficient']
  },
  {
    id: 'fm-coord-geometry-circles-lp',
    subjectId: 'further-maths',
    topic: 'CG: Coordinate Geometry, Circles & Linear Programming',
    paper: 'Paper 1 (OCR 6993)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Equations of parallel & perpendicular lines',
      'General circle equation (x − a)² + (y − b)² = r² centred at (a, b)',
      'Completing the square in x and y to find circle centre & radius',
      'Tangents, normals & perpendicular bisector of a chord',
      'Linear programming: inequality constraints, feasible region & objective optimisation'
    ],
    summary:
      'Coordinate Geometry in FSMQ extends circles off the origin to arbitrary centres (a, b) and introduces Linear Programming — optimising profit/cost subject to inequality constraints.',
    keyPoints: [
      'Circle (x − a)² + (y − b)² = r² has centre (+a, +b) — watch the signs! — and radius r.',
      'Geometry of circles: perpendicular bisector of ANY chord passes through the circle centre; angle in a semicircle is 90°.',
      'Linear Programming: plot constraint lines, shade out unwanted regions (or keep feasible polygon), test EVERY vertex (corner point) in the objective function P = ax + by (Remember: integer solutions must be strictly inside/on the boundary!).'
    ],
    formulasOrQuotes: [
      'Circle Centre (a, b), Radius r: (x − a)² + (y − b)² = r²',
      'Distance: d = √((x₂ − x₁)² + (y₂ − y₁)²)',
      'Line through (x₁, y₁): y − y₁ = m(x − x₁)'
    ],
    workedExample: {
      title: 'Extracting Circle Centre and Radius',
      question: 'Find the centre and radius of the circle x² + y² − 6x + 4y − 12 = 0.',
      solution:
        '1. Group x and y terms: (x² − 6x) + (y² + 4y) = 12.\n2. Complete the square for both:\n   (x − 3)² − 9 + (y + 2)² − 4 = 12.\n3. Collect constants: (x − 3)² + (y + 2)² = 12 + 9 + 4 = 25.\n4. Centre = (3, −2), Radius = √25 = 5.'
    },
    examinerPitfalls: [
      'Getting signs wrong for centre from (x − 3)² + (y + 2)² → centre is (3, −2), NOT (−3, 2).',
      'Leaving radius as r² = 25 instead of taking √25 = 5.',
      'Choosing a non-integer vertex when Linear Programming asks for an integer number of items/workers.'
    ],
    keywords: ['circle equation', 'centre', 'radius', 'linear programming', 'feasible region', 'objective function', 'chord', 'coordinate geometry']
  },
  {
    id: 'fm-trigonometry-identities',
    subjectId: 'further-maths',
    topic: 'PT: Trigonometry, Identities & 3D Equations',
    paper: 'Paper 1 (OCR 6993)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Trigonometric functions for 0° ≤ θ ≤ 360° (ASTC quadrant symmetry)',
      'Pythagorean identity sin²θ + cos²θ ≡ 1 and tan θ ≡ sin θ / cos θ',
      'Solving linear & quadratic trig equations in [0°, 360°]',
      'Ambiguous case of the Sine Rule',
      '3D Trigonometry (angle between planes & line-plane)'
    ],
    summary:
      'FSMQ Trigonometry goes past triangles to wave symmetry over 0°–360° and formal trigonometric identities, enabling full algebraic solutions to equations like 2sin²x − cosx − 1 = 0.',
    keyPoints: [
      'Two fundamental identities: tan θ ≡ sin θ / cos θ, and sin²θ + cos²θ ≡ 1 (replace sin²θ with 1 − cos²θ when mixing sin and cos).',
      'Finding ALL solutions in 0°–360°: for sin θ = k use θ and (180° − θ); for cos θ = k use θ and (360° − θ); for tan θ = k use θ and (θ + 180°).',
      'Ambiguous Sine Rule: if finding an angle B given acute A and a < b, sin B can yield BOTH an acute angle and obtuse (180° − B).'
    ],
    formulasOrQuotes: [
      'sin²θ + cos²θ ≡ 1',
      'tan θ ≡ sin θ / cos θ',
      'All solutions in 0°–360°: sin→180−θ | cos→360−θ | tan→θ±180'
    ],
    workedExample: {
      title: 'Solving Quadratic Trigonometric Equation',
      question: 'Solve 2cos²θ + 3sinθ = 3 for 0° ≤ θ ≤ 360°.',
      solution:
        '1. Replace cos²θ = 1 − sin²θ: 2(1 − sin²θ) + 3sinθ = 3.\n2. Rearrange: 2 − 2sin²θ + 3sinθ = 3 → 2sin²θ − 3sinθ + 1 = 0.\n3. Factorise: (2sinθ − 1)(sinθ − 1) = 0.\n4. Case 1: sinθ = 1/2 → θ = 30°, 150°.\n5. Case 2: sinθ = 1 → θ = 90°.\n6. Full solution set: θ = 30°, 90°, 150°.'
    },
    examinerPitfalls: [
      'Dividing through by sinθ or cosθ instead of factorising — loses valid roots where sinθ = 0!',
      'Missing secondary solutions in 0°–360° (especially 90°/270° or obtuse solutions).',
      'Writing sin²θ as sin(θ²) — sin²θ means (sin θ)².'
    ],
    keywords: ['identities', 'trig equation', 'sin^2', 'cos^2', 'astc', 'ambiguous case', '360', '3d trigonometry']
  },
  {
    id: 'fm-differentiation',
    subjectId: 'further-maths',
    topic: 'CA: Differentiation, Stationary Points & Tangents',
    paper: 'Paper 1 (OCR 6993)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Gradient function dy/dx of polynomial terms axⁿ',
      'Increasing & decreasing functions',
      'Equations of tangents & normals to curves',
      'Stationary points (dy/dx = 0) & classification via d²y/dx² or sign test',
      'Optimisation problems (maximising volume/area)'
    ],
    summary:
      'Differential Calculus measures instantaneous rates of change. On FSMQ 6993 you must expand brackets into sums of powers of x before differentiating, locate turning points, classify them, and solve real-world optimisation problems.',
    keyPoints: [
      'Power rule: if y = a·xⁿ, dy/dx = a·n·x^(n−1). Constants differentiate to 0.',
      'Tangents have gradient m_T = dy/dx at x = a; Normals are perpendicular with m_N = −1 / m_T.',
      'Stationary points occur where dy/dx = 0. Classify using d²y/dx²: > 0 is a local MINIMUM (smile); < 0 is a local MAXIMUM (frown). If d²y/dx² = 0, test gradients either side!'
    ],
    formulasOrQuotes: [
      'd/dx (a xⁿ) = a n x^(n−1)',
      'Stationary point: dy/dx = 0  |  Minimum: d²y/dx² > 0  |  Maximum: d²y/dx² < 0',
      'Normal gradient: m_normal = −1 / (dy/dx)'
    ],
    workedExample: {
      title: 'Finding & Classifying Stationary Points',
      question: 'Find the coordinates and nature of all stationary points of y = x³ − 3x² − 9x + 5.',
      solution:
        '1. Differentiate: dy/dx = 3x² − 6x − 9.\n2. Set dy/dx = 0: 3(x² − 2x − 3) = 0 → 3(x − 3)(x + 1) = 0 → x = −1 or x = 3.\n3. Find y-coordinates:\n   x = −1 → y = (−1) − 3 + 9 + 5 = 10 → (−1, 10).\n   x = 3 → y = 27 − 27 − 27 + 5 = −22 → (3, −22).\n4. Second derivative: d²y/dx² = 6x − 6.\n   At x = −1: 6(−1) − 6 = −12 < 0 → Local MAXIMUM at (−1, 10).\n   At x = 3: 6(3) − 6 = +12 > 0 → Local MINIMUM at (3, −22).'
    },
    examinerPitfalls: [
      'Confusing d²y/dx² > 0 with maximum — remember > 0 means gradient is rising through 0, which is a U-shaped MINIMUM!',
      'Giving only the x-coordinate of stationary points when full coordinates (x, y) are asked for.',
      'Using the y-equation gradient instead of −1/m for normals.'
    ],
    keywords: ['differentiation', 'derivative', 'stationary point', 'turning point', 'tangent', 'normal', 'maximum', 'minimum', 'optimisation', 'calculus']
  },
  {
    id: 'fm-integration-kinematics',
    subjectId: 'further-maths',
    topic: 'CA: Integration, Area Under Curves & Kinematics',
    paper: 'Paper 1 (OCR 6993)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Indefinite integration (including + c constant of integration)',
      'Finding curve equation given dy/dx and a point (x, y)',
      'Definite integrals & area bounded by curve, x-axis & lines',
      'Total area when part of curve lies below x-axis',
      'Variable acceleration kinematics (s ↔ v ↔ a)'
    ],
    summary:
      'Integration reverses differentiation and calculates exact areas beneath curves as well as displacement/velocity from variable-acceleration functions in kinematics.',
    keyPoints: [
      'Integration power rule: ∫ a·xⁿ dx = [a·x^(n+1) / (n+1)] + c. NEVER omit + c in indefinite integrals!',
      'Areas BELOW the x-axis evaluate to NEGATIVE definite integrals. Split integrals at every x-intercept and add the positive magnitudes separately!',
      'Kinematics chain: Differentiate s → v → a; Integrate a → v → s (using initial conditions like t = 0, v = u to find + c).'
    ],
    formulasOrQuotes: [
      '∫ a xⁿ dx = [a x^(n+1) / (n + 1)] + c  (n ≠ −1)',
      'Area between x=a and x=b: ∫_a^b y dx = [F(b) − F(a)]',
      'Kinematics: v = ds/dt, a = dv/dt  |  v = ∫ a dt, s = ∫ v dt'
    ],
    workedExample: {
      title: 'Kinematics with Variable Acceleration',
      question: 'A particle moves from rest at origin O with acceleration a = 6t − 4 m/s². Find its displacement after 3 seconds.',
      solution:
        '1. Velocity v = ∫ (6t − 4) dt = 3t² − 4t + c.\n2. Starts from rest (v = 0 at t = 0) → c = 0, so v = 3t² − 4t.\n3. Displacement s = ∫ (3t² − 4t) dt = t³ − 2t² + k.\n4. Starts at O (s = 0 at t = 0) → k = 0, so s = t³ − 2t².\n5. At t = 3: s = 3³ − 2(3²) = 27 − 18 = 9 m.'
    },
    examinerPitfalls: [
      'Forgetting that constant k integrates to kx (not 0!), e.g. ∫ 5 dx = 5x + c.',
      'Integrating blindly across an x-intercept so positive and negative areas cancel out!',
      'Omitting "+ c" when finding velocity/displacement from acceleration/velocity when initial value is non-zero.'
    ],
    keywords: ['integration', 'integral', 'area under curve', 'kinematics', 'displacement', 'velocity', 'acceleration', 'constant of integration']
  },
  {
    id: 'fm-numerical-methods',
    subjectId: 'further-maths',
    topic: 'NM: Numerical Methods & Trapezium Rule',
    paper: 'Paper 1 (OCR 6993)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Sign-change root location & accuracy justification',
      'Interval bisection to narrow a root interval',
      'Fixed-point iteration x_{n+1} = g(x_n)',
      'Trapezium rule to approximate definite integrals & over/underestimate reasoning'
    ],
    summary:
      'Numerical methods tackle equations and integrals that have no closed-form algebraic solution. Notice that on OCR 6993, the Trapezium Rule is strictly for approximating areas with equal strip widths h.',
    keyPoints: [
      'Trapezium rule: split [a, b] into n equal strips of width h = (b − a) / n (which creates n + 1 ordinates y₀, y₁, ..., y_n!).',
      'Concave-up curve (like y = x²): chords sit ABOVE the curve → Trapezium Rule gives an OVERESTIMATE. Concave-down: UNDERESTIMATE.',
      'To prove a root α = 1.43 to 2 d.p., test sign change between f(1.425) and f(1.435).'
    ],
    formulasOrQuotes: [
      'Trapezium Rule: Area ≈ (h / 2) × [y₀ + y_n + 2(y₁ + y₂ + ... + y_{n−1})]',
      'Strip width: h = (b − a) ÷ (number of strips n)',
      'Root proof to 2 d.p.: check sign change at x ± 0.005'
    ],
    workedExample: {
      title: 'Trapezium Rule with 4 Strips',
      question: 'Use the Trapezium Rule with 4 equal strips to estimate ∫₀² 2ˣ dx.',
      solution:
        '1. h = (2 − 0) / 4 = 0.5.\n2. x-values: 0, 0.5, 1.0, 1.5, 2.0.\n3. y-values: y₀=1, y₁=√2≈1.4142, y₂=2, y₃=2√2≈2.8284, y₄=4.\n4. Area ≈ (0.5 / 2) × [1 + 4 + 2(1.4142 + 2 + 2.8284)]\n   = 0.25 × [5 + 2(6.2426)] = 0.25 × 17.4852 = 4.371 (3 d.p.).'
    },
    examinerPitfalls: [
      'Confusing number of STRIPS (n) with number of ORDINATES (n + 1) when calculating h!',
      'Rounding intermediate y-values too early (keep 4–5 decimal places before final rounding).',
      'Putting the end values y₀ and y_n inside the ×2 bracket.'
    ],
    keywords: ['numerical methods', 'trapezium rule', 'bisection', 'iteration', 'ordinates', 'strips', 'overestimate']
  },
  {
    id: 'fm-exponentials-logs',
    subjectId: 'further-maths',
    topic: 'EL: Exponentials, Logarithms & Growth/Decay',
    paper: 'Paper 1 (OCR 6993)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Definition of log_a(x) as inverse of aˣ & eˣ curve',
      'Three laws of logarithms (addition, subtraction, power rule)',
      'Solving exponential equations aˣ = b using logs',
      'Exponential growth & decay modelling (y = A e^(kt) or A b^t)',
      'Linearising power/exponential relationships (y = axⁿ or y = abˣ → straight line)'
    ],
    summary:
      'Exponentials & Logarithms introduces base-10/base-a logarithms and Euler’s number e — indispensable for solving unknowns in the exponent and turning curved experimental data into straight-line log graphs.',
    keyPoints: [
      'Core equivalence: y = aˣ ⇔ x = log_a(y). Also log_a(a) = 1 and log_a(1) = 0.',
      'Always collect multiple log terms into ONE single logarithm on each side using log laws before dropping logs!',
      'To solve 3^(2x−1) = 10, take log (base 10 or ln) of both sides and use the power law: (2x − 1) log 3 = log 10.',
      'Reducing y = k·xⁿ to straight line: take logs → log y = n log x + log k (gradient = n, y-intercept = log k).'
    ],
    formulasOrQuotes: [
      'log(AB) = log A + log B  |  log(A/B) = log A − log B  |  log(Aⁿ) = n log A',
      'aˣ = b ⇔ x = log_a(b) = log(b) / log(a)',
      'y = a xⁿ ⇒ log y = n log x + log a  (gradient n, intercept log a)',
      'y = a bˣ ⇒ log y = (log b) x + log a  (gradient log b, intercept log a)'
    ],
    workedExample: {
      title: 'Solving Exponential Equation with Logarithms',
      question: 'Solve 5^(2x + 1) = 40, giving your answer to 3 significant figures.',
      solution:
        '1. Take log₁₀ (or ln) of both sides: log(5^(2x+1)) = log(40).\n2. Apply power law: (2x + 1) log(5) = log(40).\n3. Divide: 2x + 1 = log(40) / log(5) ≈ 2.2920.\n4. Rearrange: 2x = 1.2920 → x = 0.646 (3 s.f.).'
    },
    examinerPitfalls: [
      'Writing log(A + B) = log A + log B — FALSE! Addition of logs multiplies the arguments inside.',
      'Attempting to take log of zero or a negative number (remember domain x > 0!).',
      'Forgetting in log-linear reduction that the y-intercept is log(a), so a = 10^(intercept) (not the intercept directly!).'
    ],
    keywords: ['logarithm', 'log', 'exponential', 'e^x', 'growth', 'decay', 'linearising', 'ln', 'laws of logs']
  }
];
