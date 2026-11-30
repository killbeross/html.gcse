import { Question } from '../../types';

export const STEM_QUESTIONS: Question[] = [
  // =========================================================
  // OCR MATHEMATICS (J560 HIGHER) — ALL 11 TOPICS
  // =========================================================
  {
    id: 'm-num-1',
    subjectId: 'maths',
    topic: 'Number, Surds, Indices & Bounds',
    paper: 'Paper 5 (Non-Calc)',
    question: 'Simplify (2 + √8) / (2 − √2) completely.',
    options: ['4 + 3√2', '2 + √2', '4 + 2√2', '6 + 3√2'],
    correctAnswerIndex: 0,
    explanation: 'Write √8 = 2√2, so top is 2 + 2√2. Multiply top and bottom by conjugate (2 + √2): Top = (2 + 2√2)(2 + √2) = 4 + 2√2 + 4√2 + 4 = 8 + 6√2. Bottom = 4 − 2 = 2. Divide by 2: (8 + 6√2)/2 = 4 + 3√2.',
    markSchemeKeywords: ['conjugate (2 + √2)', '√8 = 2√2', 'difference of two squares'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-num-2',
    subjectId: 'maths',
    topic: 'Number, Surds, Indices & Bounds',
    paper: 'Paper 5 (Non-Calc)',
    question: 'Evaluate 27^(−2/3) + (1/16)^(−1/2).',
    options: ['37/9', '13/9', '9/4', '35/9'],
    correctAnswerIndex: 0,
    explanation: '27^(−2/3) = 1 / (³√27)² = 1 / 3² = 1/9. (1/16)^(−1/2) = √16 = 4. Sum = 1/9 + 4 = 37/9.',
    markSchemeKeywords: ['cube root first', 'reciprocal for negative power', '4 + 1/9'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-num-3',
    subjectId: 'maths',
    topic: 'Number, Surds, Indices & Bounds',
    paper: 'Paper 4 (Calc)',
    question: 'Length L = 8.4 cm rounded to 1 d.p., and mass M = 25 g rounded to nearest integer. What is the correct error interval for L?',
    options: ['8.35 ≤ L < 8.45', '8.35 ≤ L ≤ 8.45', '8.3 ≤ L < 8.5', '8.35 < L < 8.45'],
    correctAnswerIndex: 0,
    explanation: 'Rounding to 0.1 gives half-unit ±0.05. The lower bound is included (≤) while the upper bound is strictly excluded (<) because 8.45 rounds up to 8.5.',
    markSchemeKeywords: ['8.35 ≤ L', '< 8.45 strictly'],
    difficulty: 'Standard'
  },
  {
    id: 'm-alg-1',
    subjectId: 'maths',
    topic: 'Algebraic Manipulation & Quadratics',
    paper: 'Paper 5 (Non-Calc)',
    question: 'Write 2x² − 12x + 23 in completed square form a(x + p)² + q and state its minimum point.',
    options: ['2(x − 3)² + 5, min at (3, 5)', '2(x − 6)² − 13, min at (6, −13)', '2(x − 3)² + 14, min at (3, 14)', '2(x + 3)² + 5, min at (−3, 5)'],
    correctAnswerIndex: 0,
    explanation: 'Factor 2 out of first two terms: 2[x² − 6x] + 23 = 2[(x − 3)² − 9] + 23 = 2(x − 3)² − 18 + 23 = 2(x − 3)² + 5. Minimum occurs when x − 3 = 0 → (3, 5).',
    markSchemeKeywords: ['factor 2 out first', '2(x − 3)² + 5', 'turning point (3, 5)'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-alg-2',
    subjectId: 'maths',
    topic: 'Algebraic Manipulation & Quadratics',
    paper: 'Paper 6 (Calc)',
    question: 'Simplify completely: (x² − 9) / (2x² + 5x − 3).',
    options: ['(x − 3) / (2x − 1)', '(x + 3) / (2x − 1)', '(x − 3) / (2x + 1)', '(x + 3) / (2x + 3)'],
    correctAnswerIndex: 0,
    explanation: 'Numerator (difference of squares): (x − 3)(x + 3). Denominator factorises to (2x − 1)(x + 3). Cancelling the common factor (x + 3) leaves (x − 3) / (2x − 1).',
    markSchemeKeywords: ['difference of two squares', 'factorise quadratic denominator', 'cancel common factor (x+3)'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-eq-1',
    subjectId: 'maths',
    topic: 'Equations, Inequalities & Iteration',
    paper: 'Paper 5 (Non-Calc)',
    question: 'Solve the quadratic inequality x² − 5x − 14 > 0.',
    options: ['x < −2 or x > 7', '−2 < x < 7', 'x < −7 or x > 2', '7 < x < −2'],
    correctAnswerIndex: 0,
    explanation: 'Factorise: (x − 7)(x + 2) = 0 gives critical values x = −2 and x = 7. Positive U-shaped parabola lies above the x-axis outside the roots: x < −2 or x > 7.',
    markSchemeKeywords: ['critical values −2 and 7', 'parabola tails', 'disjoint or'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-eq-2',
    subjectId: 'maths',
    topic: 'Equations, Inequalities & Iteration',
    paper: 'Paper 4 (Calc)',
    question: 'Solve the simultaneous equations x² + y² = 10 and y = x + 2.',
    options: ['(1, 3) and (−3, −1)', '(1, −3) and (3, 1)', '(2, 4) and (−2, 0)', '(−1, 1) and (3, 5)'],
    correctAnswerIndex: 0,
    explanation: 'Substitute y = x + 2: x² + (x + 2)² = 10 → 2x² + 4x − 6 = 0 → x² + 2x − 3 = 0 → (x + 3)(x − 1) = 0. When x = 1, y = 3; when x = −3, y = −1.',
    markSchemeKeywords: ['substitution', 'quadratic simplification', 'paired solutions'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-seq-1',
    subjectId: 'maths',
    topic: 'Sequences & Series (Higher)',
    paper: 'Paper 4 (Calc)',
    question: 'Find the nth term of the quadratic sequence: 4, 11, 22, 37, 56, ...',
    options: ['2n² + n + 1', 'n² + 2n + 1', '2n² − n + 3', '4n² − n + 1'],
    correctAnswerIndex: 0,
    explanation: '1st differences: 7, 11, 15, 19. 2nd difference = +4 constant, so coefficient of n² is 4 ÷ 2 = 2. Subtract 2n² (2, 8, 18, 32) from terms → remainder 2, 3, 4, 5 which has linear rule n + 1. Total = 2n² + n + 1.',
    markSchemeKeywords: ['2nd difference = 4', 'a = 4/2 = 2', 'linear remainder n + 1'],
    difficulty: 'Standard'
  },
  {
    id: 'm-seq-2',
    subjectId: 'maths',
    topic: 'Sequences & Series (Higher)',
    paper: 'Paper 5 (Non-Calc)',
    question: 'A geometric progression has first term 3 and third term 24 (common ratio positive). What is the 5th term?',
    options: ['192', '48', '96', '384'],
    correctAnswerIndex: 0,
    explanation: 'T₃ = a r² → 3 r² = 24 → r² = 8 → r = 2√2. T₅ = T₃ × r² = 24 × 8 = 192.',
    markSchemeKeywords: ['geometric ratio r² = 8', 'multiply by r² twice'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-graph-1',
    subjectId: 'maths',
    topic: 'Graphs, Functions & Transformations',
    paper: 'Paper 6 (Calc)',
    question: 'Find the equation of the tangent to the circle x² + y² = 34 at the point P(3, −5).',
    options: ['y = (3/5)x − 34/5', 'y = (−5/3)x − 34/3', 'y = (5/3)x − 10', 'y = (−3/5)x + 34/5'],
    correctAnswerIndex: 0,
    explanation: 'Radius gradient from (0,0) to (3, −5) is −5/3. Tangent is perpendicular so m_T = +3/5. Using y − (−5) = (3/5)(x − 3) gives y = (3/5)x − 9/5 − 5 = (3/5)x − 34/5.',
    markSchemeKeywords: ['radius gradient −5/3', 'negative reciprocal +3/5', 'substitute P(3, −5)'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-graph-2',
    subjectId: 'maths',
    topic: 'Graphs, Functions & Transformations',
    paper: 'Paper 5 (Non-Calc)',
    question: 'Given f(x) = 3x − 1 and g(x) = x² + 2, find fg(−2) and f⁻¹(8).',
    options: ['fg(−2) = 17, f⁻¹(8) = 3', 'fg(−2) = 51, f⁻¹(8) = 3', 'fg(−2) = 17, f⁻¹(8) = 23', 'fg(−2) = −19, f⁻¹(8) = 7/3'],
    correctAnswerIndex: 0,
    explanation: 'First g(−2) = (−2)² + 2 = 6; then f(6) = 3(6) − 1 = 17. Inverse f⁻¹(x) = (x + 1)/3 → f⁻¹(8) = (8 + 1)/3 = 3.',
    markSchemeKeywords: ['apply g before f', 'g(−2) = 6', 'inverse (x+1)/3'],
    difficulty: 'Standard'
  },
  {
    id: 'm-ratio-1',
    subjectId: 'maths',
    topic: 'Ratio, Proportion & Compound Measures',
    paper: 'Paper 4 (Calc)',
    question: 'y is inversely proportional to √x. When x = 16, y = 10. Find x when y = 8.',
    options: ['x = 25', 'x = 20', 'x = 5', 'x = 12.8'],
    correctAnswerIndex: 0,
    explanation: 'y = k / √x. When x = 16, y = 10 → 10 = k / 4 → k = 40. When y = 8: 8 = 40 / √x → √x = 5 → x = 25.',
    markSchemeKeywords: ['y = k / √x', 'k = 40', 'square √x = 5'],
    difficulty: 'Standard'
  },
  {
    id: 'm-ratio-2',
    subjectId: 'maths',
    topic: 'Ratio, Proportion & Compound Measures',
    paper: 'Paper 6 (Calc)',
    question: 'Metal A (density 8 g/cm³) of volume 50 cm³ is melted with Metal B (density 5 g/cm³) of volume 150 cm³. Calculate the density of the resulting alloy.',
    options: ['5.75 g/cm³', '6.50 g/cm³', '6.00 g/cm³', '7.25 g/cm³'],
    correctAnswerIndex: 0,
    explanation: 'Total Mass = (8 × 50) + (5 × 150) = 400 + 750 = 1150 g. Total Volume = 50 + 150 = 200 cm³. Alloy Density = 1150 / 200 = 5.75 g/cm³.',
    markSchemeKeywords: ['total mass ÷ total volume', 'do not average densities'],
    difficulty: 'Standard'
  },
  {
    id: 'm-geom-1',
    subjectId: 'maths',
    topic: 'Geometry, Polygons & Circle Theorems',
    paper: 'Paper 4 (Calc)',
    question: 'Two mathematically similar solids have surface areas 36 cm² and 100 cm². If the smaller solid has volume 81 cm³, find the volume of the larger solid.',
    options: ['375 cm³', '225 cm³', '625 cm³', '270 cm³'],
    correctAnswerIndex: 0,
    explanation: 'Area scale factor k² = 100/36 → Linear factor k = √(100/36) = 10/6 = 5/3. Volume factor k³ = (5/3)³ = 125/27. Larger volume = 81 × (125/27) = 3 × 125 = 375 cm³.',
    markSchemeKeywords: ['k² = 100/36', 'k = 5/3', 'k³ = 125/27'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-geom-2',
    subjectId: 'maths',
    topic: 'Geometry, Polygons & Circle Theorems',
    paper: 'Paper 5 (Non-Calc)',
    question: 'A tangent touches a circle at T. Chord TA makes an angle of 64° with the tangent at T. If B lies on the major arc TA, what is angle TBA?',
    options: ['64° (Alternate Segment Theorem)', '116° (Cyclic Quadrilateral)', '32° (Angle at Circumference)', '26° (Tangent perpendicular to Radius)'],
    correctAnswerIndex: 0,
    explanation: 'By the Alternate Segment Theorem, the angle between a tangent and a chord at the point of contact equals the angle subtended by that chord in the alternate segment (64°).',
    markSchemeKeywords: ['alternate segment theorem', 'tangent and chord'],
    difficulty: 'Standard'
  },
  {
    id: 'm-trig-1',
    subjectId: 'maths',
    topic: 'Trigonometry & 3D Pythagoras (Higher)',
    paper: 'Paper 5 (Non-Calc)',
    question: 'In a non-right-angled triangle ABC, AB = 6 cm, BC = 8 cm, and ∠ABC = 30°. Calculate the exact area of triangle ABC.',
    options: ['12 cm²', '24 cm²', '12√3 cm²', '48 cm²'],
    correctAnswerIndex: 0,
    explanation: 'Area = ½ ab sin C = ½ × 6 × 8 × sin(30°) = 24 × (1/2) = 12 cm².',
    markSchemeKeywords: ['Area = ½ ab sin C', 'sin 30° = 0.5'],
    difficulty: 'Standard'
  },
  {
    id: 'm-trig-2',
    subjectId: 'maths',
    topic: 'Trigonometry & 3D Pythagoras (Higher)',
    paper: 'Paper 6 (Calc)',
    question: 'A cuboid measures 3 cm by 4 cm by 12 cm. Calculate the length of the longest internal space diagonal.',
    options: ['13 cm', '5 cm', '√161 cm', '19 cm'],
    correctAnswerIndex: 0,
    explanation: '3D Pythagoras: d = √(3² + 4² + 12²) = √(9 + 16 + 144) = √(25 + 144) = √169 = 13 cm.',
    markSchemeKeywords: ['d² = l² + w² + h²', '5-12-13 triplet'],
    difficulty: 'Standard'
  },
  {
    id: 'm-vec-1',
    subjectId: 'maths',
    topic: 'Vectors, Constructions & Transformations',
    paper: 'Paper 5 (Non-Calc)',
    question: 'Vector OX = 3a + 6b and vector OY = 5a + 10b. Why are points O, X, and Y collinear?',
    options: [
      'OY = (5/3) OX so they are parallel, AND they share the common point O',
      'They have equal magnitudes and zero angle between them',
      'OX + OY = 8a + 16b has positive scalar coefficients',
      'Parallel lines always intersect at infinity'
    ],
    correctAnswerIndex: 0,
    explanation: 'OY = 5(a + 2b) and OX = 3(a + 2b), so OY = (5/3) OX (scalar multiple → parallel). Because both vectors also share the common point O, O, X, and Y lie on one straight line.',
    markSchemeKeywords: ['scalar multiple', 'parallel', 'share common point'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-vec-2',
    subjectId: 'maths',
    topic: 'Vectors, Constructions & Transformations',
    paper: 'Paper 4 (Calc)',
    question: 'OA = a and OB = b. M divides AB in the ratio 2 : 3. Find OM in terms of a and b.',
    options: ['(3/5)a + (2/5)b', '(2/5)a + (3/5)b', '(2/3)a + (1/3)b', '(1/5)a + (4/5)b'],
    correctAnswerIndex: 0,
    explanation: 'AB = b − a. AM = (2/5)(b − a). OM = OA + AM = a + (2/5)b − (2/5)a = (3/5)a + (2/5)b.',
    markSchemeKeywords: ['fraction 2/(2+3) = 2/5', 'OM = OA + 2/5 AB'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-prob-1',
    subjectId: 'maths',
    topic: 'Probability, Venn Diagrams & Counting',
    paper: 'Paper 6 (Calc)',
    question: 'A bag has 4 red and 6 blue counters. Two are picked at random WITHOUT replacement. What is the probability they are DIFFERENT colours?',
    options: ['8/15', '12/25', '4/15', '2/15'],
    correctAnswerIndex: 0,
    explanation: 'P(RB) + P(BR) = (4/10 × 6/9) + (6/10 × 4/9) = 24/90 + 24/90 = 48/90 = 8/15.',
    markSchemeKeywords: ['without replacement denominator 9', 'both orders RB + BR'],
    difficulty: 'Standard'
  },
  {
    id: 'm-prob-2',
    subjectId: 'maths',
    topic: 'Probability, Venn Diagrams & Counting',
    paper: 'Paper 5 (Non-Calc)',
    question: 'In a Venn diagram, P(A) = 0.6, P(B) = 0.5, and P(A ∩ B) = 0.2. What is the conditional probability P(A | B)?',
    options: ['0.4', '0.2', '0.33', '0.9'],
    correctAnswerIndex: 0,
    explanation: 'P(A | B) means probability of A given B has occurred: P(A ∩ B) / P(B) = 0.2 / 0.5 = 0.4.',
    markSchemeKeywords: ['conditional formula P(A∩B)/P(B)', 'reduced sample space B'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'm-stat-1',
    subjectId: 'maths',
    topic: 'Statistics, Box Plots & Histograms',
    paper: 'Paper 4 (Calc)',
    question: 'In a histogram, the class interval 15 ≤ x < 35 contains 28 items. What is the height (Frequency Density) of its bar?',
    options: ['1.4', '2.8', '0.7', '560'],
    correctAnswerIndex: 0,
    explanation: 'Class Width = 35 − 15 = 20. Frequency Density = Frequency ÷ Class Width = 28 ÷ 20 = 1.4.',
    markSchemeKeywords: ['Frequency Density = Frequency / Class Width', 'width 20'],
    difficulty: 'Standard'
  },
  {
    id: 'm-stat-2',
    subjectId: 'maths',
    topic: 'Statistics, Box Plots & Histograms',
    paper: 'Paper 6 (Calc)',
    question: 'When plotting a Cumulative Frequency graph for grouped data (0 < t ≤ 10, 10 < t ≤ 20, etc.), what x-coordinate do you plot each point at?',
    options: ['Upper class boundary (10, 20, ...)', 'Class midpoint (5, 15, ...)', 'Lower class boundary (0, 10, ...)', 'Class width'],
    correctAnswerIndex: 0,
    explanation: 'Cumulative frequency tracks ALL data UP TO AND INCLUDING the end of each class interval, so points must be plotted at the UPPER bound of each interval.',
    markSchemeKeywords: ['upper class boundary', 'unlike frequency polygon midpoints'],
    difficulty: 'Standard'
  },

  // =========================================================
  // OCR ADDITIONAL MATHEMATICS FSMQ (6993) — ALL 8 TOPICS
  // =========================================================
  {
    id: 'fm-alg-1',
    subjectId: 'further-maths',
    topic: 'AL: Algebra, Polynomials & Factor Theorem',
    paper: 'OCR FSMQ 6993',
    question: 'Given (2x − 1) is a factor of f(x) = 2x³ + kx² − x − 2, find the value of k.',
    options: ['k = 9', 'k = −9', 'k = 1', 'k = 5'],
    correctAnswerIndex: 0,
    explanation: 'By Factor Theorem, (2x − 1) = 0 at x = 1/2, so f(1/2) = 0. Substitute x = 1/2: 2(1/8) + k(1/4) − 1/2 − 2 = 0 → 1/4 + k/4 − 2.5 = 0 → k/4 = 2.25 → k = 9.',
    markSchemeKeywords: ['f(1/2) = 0', 'factor theorem fractional root'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'fm-alg-2',
    subjectId: 'further-maths',
    topic: 'AL: Algebra, Polynomials & Factor Theorem',
    paper: 'OCR FSMQ 6993',
    question: 'For what values of k does x² + kx + 9 = 0 have NO real roots?',
    options: ['−6 < k < 6', 'k < −6 or k > 6', 'k = ±6', 'k > 6'],
    correctAnswerIndex: 0,
    explanation: 'No real roots ⇔ discriminant b² − 4ac < 0 → k² − 4(1)(9) < 0 → k² < 36 → −6 < k < 6.',
    markSchemeKeywords: ['b² − 4ac < 0', 'k² < 36', '−6 < k < 6'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'fm-en-1',
    subjectId: 'further-maths',
    topic: 'EN: Enumeration, Binomial Expansion & Probability',
    paper: 'OCR FSMQ 6993',
    question: 'Find the coefficient of x² in the binomial expansion of (3 − 2x)⁴.',
    options: ['216', '−216', '54', '108'],
    correctAnswerIndex: 0,
    explanation: 'r = 2 term: ⁴C₂ × 3² × (−2x)² = 6 × 9 × (4x²) = +216 x². Notice squaring negative (−2x)² gives a positive result!',
    markSchemeKeywords: ['⁴C₂ = 6', '(−2)² = +4', '6 × 9 × 4 = 216'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-en-2',
    subjectId: 'further-maths',
    topic: 'EN: Enumeration, Binomial Expansion & Probability',
    paper: 'OCR FSMQ 6993',
    question: 'A 5-member school committee is chosen at random from 6 boys and 4 girls. How many ways can a committee contain EXACTLY 3 boys and 2 girls?',
    options: ['120', '252', '26', '720'],
    correctAnswerIndex: 0,
    explanation: 'Selection order does not matter → use combinations: ⁶C₃ × ⁴C₂ = 20 × 6 = 120 ways.',
    markSchemeKeywords: ['⁶C₃ = 20', '⁴C₂ = 6', 'multiplication principle'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-cg-1',
    subjectId: 'further-maths',
    topic: 'CG: Coordinate Geometry, Circles & Linear Programming',
    paper: 'OCR FSMQ 6993',
    question: 'Find the centre and radius of the circle with equation x² + y² + 8x − 6y − 11 = 0.',
    options: ['Centre (−4, 3), Radius 6', 'Centre (4, −3), Radius 6', 'Centre (−4, 3), Radius 36', 'Centre (−8, 6), Radius √11'],
    correctAnswerIndex: 0,
    explanation: 'Complete square: (x + 4)² − 16 + (y − 3)² − 9 = 11 → (x + 4)² + (y − 3)² = 36. Centre is (−4, 3) and radius r = √36 = 6.',
    markSchemeKeywords: ['complete square x and y', 'r² = 36 → r = 6'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-cg-2',
    subjectId: 'further-maths',
    topic: 'CG: Coordinate Geometry, Circles & Linear Programming',
    paper: 'OCR FSMQ 6993',
    question: 'In Linear Programming, if the feasible region vertices are (0,0), (0,5), (4,3) and (6,0), what is the MAXIMUM value of the objective function P = 3x + 4y?',
    options: ['24', '20', '18', '28'],
    correctAnswerIndex: 0,
    explanation: 'Evaluate P = 3x + 4y at every vertex: (0,0)→0; (0,5)→20; (4,3)→12+12=24; (6,0)→18. Maximum P = 24 at (4, 3).',
    markSchemeKeywords: ['test all vertices', 'P = 3(4) + 4(3) = 24'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-pt-1',
    subjectId: 'further-maths',
    topic: 'PT: Trigonometry, Identities & 3D Equations',
    paper: 'OCR FSMQ 6993',
    question: 'Solve 2sin²θ − sinθ = 0 for 0° ≤ θ ≤ 360° (find ALL solutions).',
    options: ['0°, 30°, 150°, 180°, 360°', '30° and 150° only', '0°, 30°, 150°', '30°, 60°, 180°'],
    correctAnswerIndex: 0,
    explanation: 'Factorise (NEVER divide by sinθ!): sinθ(2sinθ − 1) = 0. sinθ = 0 gives 0°, 180°, 360°; sinθ = 1/2 gives 30° and 180° − 30° = 150°.',
    markSchemeKeywords: ['factorise instead of dividing', 'symmetrical solutions 0, 30, 150, 180, 360'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'fm-pt-2',
    subjectId: 'further-maths',
    topic: 'PT: Trigonometry, Identities & 3D Equations',
    paper: 'OCR FSMQ 6993',
    question: 'Which identity simplifies (1 − cos²θ) / cos²θ correctly?',
    options: ['tan²θ', 'sin²θ', '1 − tan²θ', '1 / sin²θ'],
    correctAnswerIndex: 0,
    explanation: 'Since sin²θ + cos²θ ≡ 1, numerator 1 − cos²θ ≡ sin²θ. Thus sin²θ / cos²θ ≡ (sinθ/cosθ)² ≡ tan²θ.',
    markSchemeKeywords: ['sin²θ = 1 − cos²θ', 'tan θ = sin θ / cos θ'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-ca-diff-1',
    subjectId: 'further-maths',
    topic: 'CA: Differentiation, Stationary Points & Tangents',
    paper: 'OCR FSMQ 6993',
    question: 'Find the equation of the NORMAL to the curve y = x³ − 2x at the point (1, −1).',
    options: ['y = −x', 'y = x − 2', 'y = −(1/2)x − 1/2', 'y = −x − 2'],
    correctAnswerIndex: 0,
    explanation: 'dy/dx = 3x² − 2. At x = 1, tangent gradient m_T = 3(1) − 2 = 1. Normal gradient m_N = −1 / 1 = −1. Through (1, −1): y − (−1) = −1(x − 1) → y + 1 = −x + 1 → y = −x.',
    markSchemeKeywords: ['dy/dx = 3x² − 2', 'negative reciprocal m_N = −1', 'y = −x'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-ca-diff-2',
    subjectId: 'further-maths',
    topic: 'CA: Differentiation, Stationary Points & Tangents',
    paper: 'OCR FSMQ 6993',
    question: 'A curve has dy/dx = 3x² − 12. At x = 2, dy/dx = 0. Use the second derivative to classify this stationary point.',
    options: ['Local minimum because d²y/dx² = +12 > 0', 'Local maximum because d²y/dx² = +12 > 0', 'Point of inflection because d²y/dx² = 0', 'Local minimum because d²y/dx² = −12 < 0'],
    correctAnswerIndex: 0,
    explanation: 'd²y/dx² = 6x. At x = 2, d²y/dx² = 6(2) = +12 > 0 → concave upward (U-shape), so it is a local MINIMUM.',
    markSchemeKeywords: ['d²y/dx² = 6x', 'positive > 0 implies minimum'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-ca-int-1',
    subjectId: 'further-maths',
    topic: 'CA: Integration, Area Under Curves & Kinematics',
    paper: 'OCR FSMQ 6993',
    question: 'Evaluate the definite integral ∫₁³ (3x² − 2x) dx.',
    options: ['18', '20', '24', '14'],
    correctAnswerIndex: 0,
    explanation: 'Antiderivative: [x³ − x²] evaluated from 1 to 3: (27 − 9) − (1 − 1) = 18 − 0 = 18.',
    markSchemeKeywords: ['x³ − x²', 'upper minus lower limit'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-ca-int-2',
    subjectId: 'further-maths',
    topic: 'CA: Integration, Area Under Curves & Kinematics',
    paper: 'OCR FSMQ 6993',
    question: 'A particle passes O (s = 0 at t = 0) with velocity v(t) = 6t² − 4t + 3 m/s. Find its displacement s at t = 2 s.',
    options: ['14 m', '18 m', '20 m', '12 m'],
    correctAnswerIndex: 0,
    explanation: 's = ∫ (6t² − 4t + 3) dt = 2t³ − 2t² + 3t + c. At t = 0, s = 0 so c = 0. At t = 2: s = 2(8) − 2(4) + 3(2) = 16 − 8 + 6 = 14 m.',
    markSchemeKeywords: ['integrate v to get s', '2t³ − 2t² + 3t', 'substitute t = 2'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'fm-nm-1',
    subjectId: 'further-maths',
    topic: 'NM: Numerical Methods & Trapezium Rule',
    paper: 'OCR FSMQ 6993',
    question: 'Using 4 equal strips between x = 1 and x = 5 for the Trapezium Rule, what is the strip width h and how many y-ordinates are used?',
    options: ['h = 1, using 5 y-ordinates', 'h = 1.25, using 4 y-ordinates', 'h = 0.8, using 5 y-ordinates', 'h = 1, using 4 y-ordinates'],
    correctAnswerIndex: 0,
    explanation: 'h = (b − a) / n = (5 − 1) / 4 = 1. Four strips require 5 boundary ordinates (at x = 1, 2, 3, 4, 5).',
    markSchemeKeywords: ['h = (b − a)/n', 'n + 1 ordinates'],
    difficulty: 'Standard'
  },
  {
    id: 'fm-el-1',
    subjectId: 'further-maths',
    topic: 'EL: Exponentials, Logarithms & Growth/Decay',
    paper: 'OCR FSMQ 6993',
    question: 'Simplify log₁₀(40) + 2 log₁₀(5) − log₁₀(10) to a single integer.',
    options: ['2', '10', '1', '3'],
    correctAnswerIndex: 0,
    explanation: 'Power law: 2 log₁₀(5) = log₁₀(25). Combine: log₁₀((40 × 25) / 10) = log₁₀(1000 / 10) = log₁₀(100) = 2.',
    markSchemeKeywords: ['power law log(25)', 'log₁₀(100) = 2'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'fm-el-2',
    subjectId: 'further-maths',
    topic: 'EL: Exponentials, Logarithms & Growth/Decay',
    paper: 'OCR FSMQ 6993',
    question: 'When plotting experimental data y = a·xⁿ onto straight-line log axes (log y vs log x), what do the gradient and y-intercept represent?',
    options: ['Gradient = n, y-intercept = log a', 'Gradient = log a, y-intercept = n', 'Gradient = a, y-intercept = n', 'Gradient = log n, y-intercept = a'],
    correctAnswerIndex: 0,
    explanation: 'Take logs of y = a·xⁿ: log y = n(log x) + log a. Comparing with Y = mX + c gives gradient m = n and y-intercept c = log a.',
    markSchemeKeywords: ['log y = n log x + log a', 'gradient n', 'intercept log a'],
    difficulty: 'Challenging (Grade 8-9)'
  },

  // =========================================================
  // OCR COMPUTER SCIENCE (J277) — ALL 11 TOPICS
  // =========================================================
  {
    id: 'cs-11-1',
    subjectId: 'cs',
    topic: '1.1 Systems Architecture (CPU, Von Neumann & FDE)',
    paper: 'J277/01',
    question: 'During the Fetch-Decode-Execute cycle, what happens immediately after the Program Counter (PC) value is copied to the MAR?',
    options: [
      'The PC is incremented to point to the next instruction while data/instruction is fetched from RAM to the MDR',
      'The ALU executes the arithmetic instruction and clears the cache',
      'The Accumulator sends the opcode back to secondary storage',
      'The RAM deletes the previous instruction'
    ],
    correctAnswerIndex: 0,
    explanation: 'During Fetch: PC → MAR, then PC increments (PC = PC + 1) while the instruction at MAR’s address travels along the data bus from RAM into the MDR.',
    markSchemeKeywords: ['PC increments', 'RAM to MDR via data bus'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-11-2',
    subjectId: 'cs',
    topic: '1.1 Systems Architecture (CPU, Von Neumann & FDE)',
    paper: 'J277/01',
    question: 'Why does increasing CPU cache memory significantly improve processor speed?',
    options: [
      'Cache is ultra-fast memory right on/near the CPU, reducing slow fetch delays from main RAM for frequently used instructions',
      'Cache permanently stores files when power is switched off like an SSD',
      'Cache increases the physical clock frequency of the motherboard buses',
      'Cache doubles the number of CPU cores automatically'
    ],
    correctAnswerIndex: 0,
    explanation: 'Cache sits physically inside/beside the CPU and operates far faster than RAM; storing commonly accessed data/instructions avoids high-latency RAM reads.',
    markSchemeKeywords: ['frequently used data', 'faster access than RAM', 'reduces bottleneck'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-12-1',
    subjectId: 'cs',
    topic: '1.2 Memory, Secondary Storage & Data Representation',
    paper: 'J277/01',
    question: 'Convert the 8-bit binary number 1011 1100 to Hexadecimal.',
    options: ['BC', 'AC', 'B8', 'C4'],
    correctAnswerIndex: 0,
    explanation: 'Split into two nibbles: 1011₂ = 8 + 2 + 1 = 11 = B; 1100₂ = 8 + 4 = 12 = C → BC in hexadecimal.',
    markSchemeKeywords: ['nibble split', '1011 = B', '1100 = C'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-12-2',
    subjectId: 'cs',
    topic: '1.2 Memory, Secondary Storage & Data Representation',
    paper: 'J277/01',
    question: 'A 100 × 200 pixel image uses 16 different colours. Using OCR’s 1000-byte convention, what is its minimum uncompressed file size in KB?',
    options: ['10 KB', '80 KB', '320 KB', '40 KB'],
    correctAnswerIndex: 0,
    explanation: '16 colours require 4 bits per pixel (2⁴ = 16). Total bits = 100 × 200 × 4 = 80,000 bits. Divide by 8 = 10,000 bytes. Divide by 1,000 = 10 KB.',
    markSchemeKeywords: ['colour depth = 4 bits', 'divide by 8 for bytes', 'divide by 1000 for OCR KB'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'cs-13-1',
    subjectId: 'cs',
    topic: '1.3 Computer Networks, Topologies & Protocols',
    paper: 'J277/01',
    question: 'Which hardware device connects a Local Area Network (LAN) to the Internet and forwards data packets between different networks using IP addresses?',
    options: ['Router', 'Switch', 'Network Interface Card (NIC)', 'Repeater'],
    correctAnswerIndex: 0,
    explanation: 'A Router directs packets across distinct networks using IP addresses. Switches operate within a single LAN using MAC addresses.',
    markSchemeKeywords: ['router', 'IP addresses', 'between networks'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-13-2',
    subjectId: 'cs',
    topic: '1.3 Computer Networks, Topologies & Protocols',
    paper: 'J277/01',
    question: 'What is the primary functional difference between IMAP and POP3 email protocols?',
    options: [
      'IMAP retains and synchronises emails across multiple devices on the server, whereas POP3 downloads and deletes from the server',
      'POP3 is used strictly to send outgoing mail while IMAP receives it',
      'IMAP encrypts attachments with SSL whereas POP3 compresses them',
      'POP3 operates on the Link layer while IMAP operates on the Internet layer'
    ],
    correctAnswerIndex: 0,
    explanation: 'IMAP keeps mail stored centrally and syncs read status/folders across phone/laptop; POP3 pulls messages to one client and removes them from the mail server.',
    markSchemeKeywords: ['IMAP syncs on server', 'POP3 downloads and deletes'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-14-1',
    subjectId: 'cs',
    topic: '1.4 Network Security & Vulnerabilities',
    paper: 'J277/01',
    question: 'Which defence directly prevents an attacker from executing malicious SQL Injection commands inside a web login form?',
    options: ['Input sanitisation and parameterised SQL validation', 'Defragmenting the web server HDD', 'Increasing network bandwidth', 'Replacing HTTP with FTP'],
    correctAnswerIndex: 0,
    explanation: 'SQL injection exploits unvalidated form strings. Input sanitisation strips harmful meta-characters (quotes, semicolons) and parameterised queries separate code from user data.',
    markSchemeKeywords: ['input sanitisation', 'validation', 'SQL injection'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-15-1',
    subjectId: 'cs',
    topic: '1.5 Systems Software (OS & Utilities)',
    paper: 'J277/01',
    question: 'Why should you NEVER run a magnetic disk defragmentation utility on a Solid State Drive (SSD)?',
    options: [
      'SSDs have no moving read/write heads (random access is uniform), and defragmenting wastes finite flash write cycles',
      'SSDs store all files in hexadecimal instead of binary',
      'Defragmentation converts SSDs back into volatile RAM',
      'SSDs automatically compress every sector to zero bytes'
    ],
    correctAnswerIndex: 0,
    explanation: 'HDDs benefit because mechanical arm seek time drops when files are contiguous. Flash SSDs access any block electronically in equal latency, and extra writes shorten cell lifespan.',
    markSchemeKeywords: ['no moving parts / random access', 'limited write cycles'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'cs-16-1',
    subjectId: 'cs',
    topic: '1.6 Ethical, Legal, Cultural & Environmental Impacts',
    paper: 'J277/01',
    question: 'A student writes and deploys a worm onto a school server to delete test grades. Which UK law has specifically been violated?',
    options: ['Computer Misuse Act 1990', 'Copyright, Designs and Patents Act 1988', 'Freedom of Information Act 2000', 'Creative Commons Licence Act'],
    correctAnswerIndex: 0,
    explanation: 'Unauthorised access and unauthorised modification of computer data (including spreading malware/worms) are core offences under the Computer Misuse Act 1990.',
    markSchemeKeywords: ['Computer Misuse Act 1990', 'unauthorised modification'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-21-1',
    subjectId: 'cs',
    topic: '2.1 Algorithms, Searching & Sorting',
    paper: 'J277/02',
    question: 'In a Merge Sort of 8 items, how does the merge stage combine sorted sublists of size 2 into size 4?',
    options: [
      'It repeatedly compares the smallest front element of each sublist and copies the smaller one into the new ordered list',
      'It swaps adjacent elements randomly until no swaps remain',
      'It takes each item from the right half and inserts it at the start',
      'It picks a random pivot and partitions greater items right'
    ],
    correctAnswerIndex: 0,
    explanation: 'Merge Sort uses divide-and-conquer: after splitting down to length-1 lists, each merge compares the leading pointers of two already-sorted lists to build an ordered combined list.',
    markSchemeKeywords: ['divide and conquer', 'compare front elements', 'sorted sublists'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-22-1',
    subjectId: 'cs',
    topic: '2.2 Programming Fundamentals, Arrays & SQL',
    paper: 'J277/02',
    question: 'In OCR Exam Reference Language, what is the output of: print(19 MOD 4 + 19 DIV 4)?',
    options: ['7', '8', '5', '3'],
    correctAnswerIndex: 0,
    explanation: '19 MOD 4 is the remainder of 19 ÷ 4 = 3. 19 DIV 4 is the integer quotient = 4. Sum = 3 + 4 = 7.',
    markSchemeKeywords: ['MOD remainder = 3', 'DIV quotient = 4'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-23-1',
    subjectId: 'cs',
    topic: '2.3 Producing Robust Programs & Testing',
    paper: 'J277/02',
    question: 'A password check requires lengths between 8 and 16 characters inclusive. Which set contains ONLY valid Boundary test values?',
    options: ['Length 7, 8, 16, 17', 'Length 10, 12, 14', 'Length "eight", −5, null', 'Length 0, 12, 25'],
    correctAnswerIndex: 0,
    explanation: 'Boundary (extreme) test data specifically probes the exact valid edges (8 and 16) and values immediately adjacent outside them (7 and 17).',
    markSchemeKeywords: ['boundary test data', 'edges 8 and 16', 'adjacent 7 and 17'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-24-1',
    subjectId: 'cs',
    topic: '2.4 Boolean Logic & Logic Gates',
    paper: 'J277/02',
    question: 'If A = 0, B = 1, C = 1, evaluate Q = NOT(A OR B) OR (B AND C).',
    options: ['1', '0', 'Undefined', 'Cannot evaluate without XOR'],
    correctAnswerIndex: 0,
    explanation: 'A OR B = 0 OR 1 = 1 → NOT(1) = 0. Meanwhile B AND C = 1 AND 1 = 1. Final: 0 OR 1 = 1.',
    markSchemeKeywords: ['NOT(1) = 0', '1 AND 1 = 1', '0 OR 1 = 1'],
    difficulty: 'Standard'
  },
  {
    id: 'cs-25-1',
    subjectId: 'cs',
    topic: '2.5 Programming Languages & IDEs',
    paper: 'J277/02',
    question: 'Which translator converts high-level code into a standalone executable file ALL AT ONCE and displays a complete error list at the end?',
    options: ['Compiler', 'Interpreter', 'Assembler', 'Syntax Checker'],
    correctAnswerIndex: 0,
    explanation: 'A compiler translates the whole program in one batch into standalone machine code (.exe), whereas an interpreter executes line-by-line and halts at the first syntax error.',
    markSchemeKeywords: ['compiler', 'entire program', 'standalone executable'],
    difficulty: 'Standard'
  },

  // =========================================================
  // AQA BIOLOGY (8461 HIGHER TRIPLE) — ALL 8 MODULES
  // =========================================================
  {
    id: 'bio-1-1',
    subjectId: 'science-bio',
    topic: '1. Cell Biology & Microscopy (Paper 1)',
    paper: '8461/1H',
    question: 'An onion cell has an actual diameter of 80 µm. Under a microscope its image measures 4.0 cm. What is the magnification?',
    options: ['×500', '×50', '×5,000', '×20'],
    correctAnswerIndex: 0,
    explanation: 'Convert 4.0 cm to µm: 4.0 cm = 40 mm = 40,000 µm. Magnification = Image ÷ Actual = 40,000 ÷ 80 = ×500.',
    markSchemeKeywords: ['convert cm to µm (×10,000)', 'M = I / A'],
    difficulty: 'Standard'
  },
  {
    id: 'bio-2-1',
    subjectId: 'science-bio',
    topic: '2. Organisation, Enzymes & Transport (Paper 1)',
    paper: '8461/1H',
    question: 'How does bile improve lipid digestion in the small intestine?',
    options: [
      'It is alkaline to neutralise stomach HCl (optimum pH) AND emulsifies fat droplets to raise surface area for lipase',
      'It chemically breaks triglycerides into amino acids inside the stomach',
      'It acts as an enzyme with a lipid-shaped active site',
      'It pumps fats actively through dead xylem vessels'
    ],
    correctAnswerIndex: 0,
    explanation: 'Bile (from liver/gall bladder) is NOT an enzyme; it physically emulsifies lipids into tiny droplets and neutralises stomach acid for alkaline pancreatic lipase.',
    markSchemeKeywords: ['neutralises stomach acid', 'emulsifies fats', 'surface area for lipase'],
    difficulty: 'Standard'
  },
  {
    id: 'bio-3-1',
    subjectId: 'science-bio',
    topic: '3. Infection & Response (Paper 1)',
    paper: '8461/1H',
    question: 'In Monoclonal Antibody production (Higher Triple), why are mouse B-lymphocytes fused with myeloma tumour cells?',
    options: [
      'To create hybridoma cells that both divide rapidly indefinitely AND produce large quantities of one specific antibody',
      'To turn bacterial plasmids into photosynthetic chloroplasts',
      'So the antibodies can mutate randomly inside the bloodstream',
      'To replace antibiotics with painkillers'
    ],
    correctAnswerIndex: 0,
    explanation: 'B-lymphocytes make specific antibodies but cannot divide quickly; myeloma tumour cells divide rapidly endlessly. Fusing them yields a hybridoma with both traits.',
    markSchemeKeywords: ['hybridoma', 'B-lymphocyte + myeloma', 'rapid cloning'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'bio-4-1',
    subjectId: 'science-bio',
    topic: '4. Bioenergetics: Photosynthesis & Respiration (Paper 1)',
    paper: '8461/1H',
    question: 'A pondweed lamp is moved from 15 cm away to 45 cm away. By what factor does relative light intensity decrease (Inverse Square Law)?',
    options: ['Decreases by a factor of 9 (to 1/9th)', 'Decreases by a factor of 3 (to 1/3rd)', 'Decreases by a factor of 6', 'Decreases by a factor of 27'],
    correctAnswerIndex: 0,
    explanation: 'Distance increases ×3 (45 ÷ 15 = 3). By Inverse Square Law (I ∝ 1/d²), light intensity falls by 3² = 9×.',
    markSchemeKeywords: ['I ∝ 1/d²', 'distance ×3 → intensity ÷ 9'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'bio-5-1',
    subjectId: 'science-bio',
    topic: '5. Homeostasis, Nervous System, Eye & Kidneys (Paper 2)',
    paper: '8461/2H',
    question: 'When blood water potential drops too low, how does ADH (Higher Triple) restore balance in the kidneys?',
    options: [
      'Pituitary secretes MORE ADH → collecting ducts become MORE permeable → MORE water reabsorbed → small volume of concentrated urine',
      'Pancreas secretes LESS ADH → collecting ducts block water reabsorption → dilute urine',
      'Pituitary stops ADH → glomerulus filters glucose into urine',
      'Adrenal glands release glucagon to turn water into glycogen'
    ],
    correctAnswerIndex: 0,
    explanation: 'Negative feedback: low blood water triggers increased pituitary ADH, increasing kidney tubule permeability so more water returns by osmosis to blood.',
    markSchemeKeywords: ['pituitary releases MORE ADH', 'tubules MORE permeable', 'more water reabsorbed'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'bio-5-2',
    subjectId: 'science-bio',
    topic: '5. Homeostasis, Nervous System, Eye & Kidneys (Paper 2)',
    paper: '8461/2H',
    question: 'During eye accommodation (Triple) to focus on a NEAR textbook, what happens to ciliary muscles, suspensory ligaments, and lens shape?',
    options: [
      'Ciliary muscles CONTRACT, suspensory ligaments LOOSEN, lens becomes THICKER & more curved',
      'Ciliary muscles RELAX, suspensory ligaments tighten, lens becomes THINNER',
      'Ciliary muscles CONTRACT, suspensory ligaments tighten, iris dilates',
      'Cornea flattens while optic nerve pulls the lens backward'
    ],
    correctAnswerIndex: 0,
    explanation: 'For close-up focusing (heavy refraction needed), the circular ciliary muscle contracts inwards, relaxing tension on suspensory ligaments so the elastic lens bulges thicker.',
    markSchemeKeywords: ['ciliary contract', 'ligaments slacken/loosen', 'lens thicker'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'bio-6-1',
    subjectId: 'science-bio',
    topic: '6. Inheritance, Variation & Evolution (Paper 2)',
    paper: '8461/2H',
    question: 'In Triple Protein Synthesis (Higher), where do mRNA transcription and amino acid chain translation happen respectively?',
    options: [
      'Transcription in the NUCLEUS; Translation on RIBOSOMES in cytoplasm',
      'Transcription on ribosomes; Translation in mitochondria',
      'Both stages happen exclusively inside cell chloroplasts',
      'Transcription inside vacuoles; Translation in the cell wall'
    ],
    correctAnswerIndex: 0,
    explanation: 'DNA cannot leave the nucleus, so a complementary mRNA copy is made inside the nucleus (transcription) and carried to ribosomes where carrier tRNA molecules assemble amino acids (translation).',
    markSchemeKeywords: ['mRNA in nucleus', 'ribosomes assemble amino acids'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'bio-7-1',
    subjectId: 'science-bio',
    topic: '7. Ecology, Trophic Levels & Biodiversity (Paper 2)',
    paper: '8461/2H',
    question: 'Why is typically only ~10% of biomass transferred from primary consumers to secondary consumers (Triple)?',
    options: [
      'Energy/biomass is lost via cellular respiration (movement/heat), undigested faeces, and excreted urea/water',
      'Herbivores convert 90% of their protein directly into atmospheric nitrogen',
      'Producers absorb energy backwards from carnivores',
      'Secondary consumers cannot digest oxygen'
    ],
    correctAnswerIndex: 0,
    explanation: 'Much eaten biomass is lost as indigestible waste (faeces), excreted urea, and CO₂/H₂O lost during respiration for muscle movement and maintaining body temperature.',
    markSchemeKeywords: ['respiration CO₂/H₂O', 'faeces/undigested', 'urea excretion'],
    difficulty: 'Standard'
  },
  {
    id: 'bio-rp-1',
    subjectId: 'science-bio',
    topic: 'Biology Required Practicals (1–10)',
    paper: 'RP2 / RP3',
    question: 'In RP2 Microbiology (Triple), why are bacterial agar plates incubated at 25°C rather than 37°C in schools?',
    options: [
      '37°C matches human body temperature and risks culturing dangerous human pathogens',
      'Agar melts into gas above 26°C',
      'Antibiotics denature completely at 30°C',
      'Bacteria cannot divide by binary fission above 25°C'
    ],
    correctAnswerIndex: 0,
    explanation: 'Incubating at a maximum of 25°C slows harmful human-adapted pathogens (which thrive at 37°C human body temperature) while still allowing safe harmless bacteria to form colonies.',
    markSchemeKeywords: ['human body temperature 37°C', 'prevent growth of harmful pathogens'],
    difficulty: 'Standard'
  },

  // =========================================================
  // AQA CHEMISTRY (8462 HIGHER TRIPLE) — ALL 11 MODULES
  // =========================================================
  {
    id: 'chem-1-1',
    subjectId: 'science-chem',
    topic: '1. Atomic Structure & The Periodic Table (Paper 1)',
    paper: '8462/1H',
    question: 'Why is Fluorine more reactive than Iodine in Group 7 (Halogens)?',
    options: [
      'Fluorine has fewer electron shells and less shielding, so its outer shell is closer to the nucleus and gains an electron more easily',
      'Fluorine loses its outer electron faster to form a +1 ion',
      'Iodine has stronger metallic bonding between atoms',
      'Fluorine atoms have larger atomic radius and more neutrons'
    ],
    correctAnswerIndex: 0,
    explanation: 'Group 7 non-metals react by GAINING 1 electron. Fluorine is a smaller atom with fewer shells and minimal inner shielding, exerting stronger nuclear attraction on an incoming electron.',
    markSchemeKeywords: ['fewer shells / smaller radius', 'less shielding', 'stronger attraction to gain e⁻'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'chem-2-1',
    subjectId: 'science-chem',
    topic: '2. Bonding, Structure & Nanoparticles (Paper 1)',
    paper: '8462/1H',
    question: 'Why does Carbon Dioxide (CO₂) boil at −78°C whereas Silicon Dioxide (SiO₂) melts above 1700°C?',
    options: [
      'CO₂ is simple molecular with weak intermolecular forces between molecules; SiO₂ is a giant covalent lattice requiring breaking millions of strong covalent bonds',
      'CO₂ has ionic bonds that evaporate in air whereas SiO₂ has metallic bonds',
      'CO₂ covalent bonds break easily when warmed',
      'SiO₂ contains free delocalised electrons between layers'
    ],
    correctAnswerIndex: 0,
    explanation: 'Never say covalent bonds break inside simple molecules like CO₂ on boiling! Boiling CO₂ only overcomes weak intermolecular forces, whereas melting giant covalent SiO₂ breaks strong covalent bonds.',
    markSchemeKeywords: ['weak intermolecular forces', 'giant covalent', 'strong covalent bonds'],
    difficulty: 'Standard'
  },
  {
    id: 'chem-3-1',
    subjectId: 'science-chem',
    topic: '3. Quantitative Chemistry, Moles & Titrations (Paper 1)',
    paper: '8462/1H',
    question: 'In Triple Quantitative Chemistry (RTP = 24 dm³/mol), what volume does 1.7 g of Ammonia gas (NH₃, M_r = 17) occupy?',
    options: ['2.4 dm³', '24 dm³', '1.7 dm³', '4.8 dm³'],
    correctAnswerIndex: 0,
    explanation: 'Moles NH₃ = 1.7 / 17 = 0.10 mol. Volume at RTP = 0.10 × 24 = 2.4 dm³.',
    markSchemeKeywords: ['n = 1.7/17 = 0.1', 'V = n × 24'],
    difficulty: 'Standard'
  },
  {
    id: 'chem-4-1',
    subjectId: 'science-chem',
    topic: '4. Chemical Changes & Electrolysis (Paper 1)',
    paper: '8462/1H',
    question: 'If the hydrogen ion concentration [H⁺] of an acidic solution decreases by a factor of 100, how does its pH change (Higher)?',
    options: ['Increases by 2 pH units', 'Decreases by 2 pH units', 'Increases by 100 pH units', 'Halves'],
    correctAnswerIndex: 0,
    explanation: 'Each 10× decrease in [H⁺] raises pH by +1 (less acidic). A factor of 100 = 10² raises pH by +2 units.',
    markSchemeKeywords: ['factor 10²', 'less acidic → pH rises by 2'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'chem-5-1',
    subjectId: 'science-chem',
    topic: '5. Energy Changes & Chemical Cells (Paper 1)',
    paper: '8462/1H',
    question: 'In a Hydrogen-Oxygen Fuel Cell (Triple Higher), what is the only chemical product released and what is the anode oxidation half-equation in alkaline electrolyte?',
    options: [
      'Water (H₂O) only; Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻',
      'Carbon dioxide; Anode: C + O₂ → CO₂',
      'Water only; Cathode: H₂ → 2H⁺ − 2e⁻',
      'Hydrogen peroxide only'
    ],
    correctAnswerIndex: 0,
    explanation: 'Hydrogen fuel cells oxidise H₂ cleanly into H₂O only: overall 2H₂ + O₂ → 2H₂O, with electrons lost at the negative anode (oxidation).',
    markSchemeKeywords: ['water only', 'oxidation at anode', '2H₂ + 4OH⁻ → 4H₂O + 4e⁻'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'chem-6-1',
    subjectId: 'science-chem',
    topic: '6. Rate & Extent of Chemical Change (Paper 2)',
    paper: '8462/2H',
    question: 'In equilibrium 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) (ΔH < 0, exothermic forward), how does increasing BOTH pressure and catalyst affect SO₃ equilibrium yield (Higher)?',
    options: [
      'Higher pressure increases SO₃ yield (fewer gas moles on right: 3→2); a catalyst speeds attainment without changing yield',
      'Higher pressure decreases yield while catalyst doubles yield',
      'Both catalyst and higher pressure increase yield',
      'Neither affects equilibrium yield'
    ],
    correctAnswerIndex: 0,
    explanation: 'Left has 3 gas moles, right has 2 gas moles → higher pressure shifts right to oppose increase (more SO₃). Catalysts accelerate forward and reverse rates equally → zero yield shift!',
    markSchemeKeywords: ['3 moles → 2 moles gas', 'catalyst does not shift yield'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'chem-7-1',
    subjectId: 'science-chem',
    topic: '7. Organic Chemistry: Alkanes, Alkenes & Polymers (Paper 2)',
    paper: '8462/2H',
    question: 'How does Condensation Polymerisation (Triple Higher) differ from Addition Polymerisation?',
    options: [
      'Condensation involves monomers with two functional groups each (e.g. diol + dicarboxylic acid) and eliminates a small molecule such as H₂O',
      'Condensation monomers must contain C=C double bonds and produce no byproduct',
      'Addition polymerisation always produces hydrogen chloride gas',
      'Condensation occurs only with crude oil alkanes'
    ],
    correctAnswerIndex: 0,
    explanation: 'Ethane-1,2-diol + hexanedioic acid react to form a polyester plus water (H₂O) lost per ester linkage, whereas poly(ethene) addition simply opens C=C bonds with 100% atom economy.',
    markSchemeKeywords: ['two functional groups', 'small molecule lost (H₂O)', 'diol + dicarboxylic acid'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'chem-8-1',
    subjectId: 'science-chem',
    topic: '8. Chemical Analysis & Ion Tests (Paper 2)',
    paper: '8462/2H',
    question: 'When sodium hydroxide NaOH(aq) is added dropwise and then in excess, which metal cation forms a white precipitate that REDISSOLVES in excess NaOH (Triple)?',
    options: ['Aluminium (Al³⁺)', 'Calcium (Ca²⁺)', 'Magnesium (Mg²⁺)', 'Copper(II) (Cu²⁺)'],
    correctAnswerIndex: 0,
    explanation: 'Ca²⁺, Mg²⁺, and Al³⁺ all form white hydroxide precipitates initially, but ONLY Al(OH)₃ dissolves back into a colourless solution when excess NaOH is added!',
    markSchemeKeywords: ['white precipitate', 'Al³⁺ dissolves in excess NaOH'],
    difficulty: 'Standard'
  },
  {
    id: 'chem-9-1',
    subjectId: 'science-chem',
    topic: '9. Chemistry of the Atmosphere (Paper 2)',
    paper: '8462/2H',
    question: 'Which statement accurately describes the electromagnetic wavelength mechanism of the Greenhouse Effect?',
    options: [
      'Short-wavelength solar radiation passes through the atmosphere to warm Earth, which radiates longer-wavelength infrared absorbed by CO₂, CH₄ and H₂O',
      'Long-wavelength solar UV bounces directly off oxygen molecules back into space',
      'Ozone destroys carbon dioxide before IR can reach Earth',
      'Shortwave infrared heats greenhouse gases directly on arrival from the Sun'
    ],
    correctAnswerIndex: 0,
    explanation: 'AQA explicitly awards marks for contrasting SHORT-wavelength incoming solar radiation (transmitted) vs LONG-wavelength outgoing terrestrial infrared radiation (absorbed by greenhouse gases).',
    markSchemeKeywords: ['shortwave in', 'longwave infrared out', 'absorbed by CO₂/CH₄'],
    difficulty: 'Standard'
  },
  {
    id: 'chem-10-1',
    subjectId: 'science-chem',
    topic: '10. Using Resources, Haber Process & Fertilisers (Paper 2)',
    paper: '8462/2H',
    question: 'Why is 450°C chosen as a compromise temperature in the Haber Process (N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ/mol)?',
    options: [
      'Lower temperature would give a higher equilibrium yield, but the rate would be far too slow; 450°C balances reasonable yield with fast commercial production',
      'Higher temperature boosts exothermic equilibrium yield above 95%',
      '450°C prevents the iron catalyst from melting into gas',
      'Ammonia decomposes instantly below 400°C'
    ],
    correctAnswerIndex: 0,
    explanation: 'Exothermic forward reactions favour cold temperatures for equilibrium yield (Le Chatelier), yet reaction kinetics drop drastically when cold. 450°C is the economic compromise.',
    markSchemeKeywords: ['exothermic favours low T', 'rate too slow if cold', 'compromise yield vs rate'],
    difficulty: 'Standard'
  },
  {
    id: 'chem-rp-1',
    subjectId: 'science-chem',
    topic: 'Chemistry Required Practicals (1–8)',
    paper: 'RP2 / RP7',
    question: 'In RP2 Titration (Triple), why should rough trial readings be excluded when calculating the mean titre?',
    options: [
      'Rough titres overshoot the endpoint and are non-concordant; only concordant results within 0.10 cm³ should be averaged',
      'Phenolphthalein evaporates during the first trial',
      'Concordant readings differ by at least 2.0 cm³',
      'The pipette holds 50 cm³ only on rough runs'
    ],
    correctAnswerIndex: 0,
    explanation: 'Two or more concordant titres (agreeing within ±0.10 cm³) prove reproducible endpoint precision; the fast rough estimate is discarded.',
    markSchemeKeywords: ['concordant within 0.10 cm³', 'discard rough overshoot'],
    difficulty: 'Standard'
  },

  // =========================================================
  // AQA PHYSICS (8463 HIGHER TRIPLE) — ALL 9 MODULES
  // =========================================================
  {
    id: 'phys-1-1',
    subjectId: 'science-phys',
    topic: '1. Energy Stores, Efficiency & Resources (Paper 1)',
    paper: '8463/1H',
    question: 'A 4.0 kg object falls freely from 10 m above ground (g = 9.8 N/kg). Ignoring air resistance, calculate its kinetic energy right before impact.',
    options: ['392 J', '39.2 J', '196 J', '784 J'],
    correctAnswerIndex: 0,
    explanation: 'All initial GPE transforms cleanly to Kinetic Energy: E_k = E_p = m g h = 4.0 × 9.8 × 10 = 392 J.',
    markSchemeKeywords: ['conservation GPE = KE', 'mgh = 392 J'],
    difficulty: 'Standard'
  },
  {
    id: 'phys-2-1',
    subjectId: 'science-phys',
    topic: '2. Electricity, Circuits & National Grid (Paper 1)',
    paper: '8463/1H',
    question: 'Why does the resistance of a filament lamp INCREASE as potential difference rises?',
    options: [
      'Higher current heats the filament so metal lattice ions vibrate faster, causing more frequent collisions with flowing electrons',
      'The electrons run out of negative charge inside the glass',
      'Heating splits protons out of the tungsten atoms',
      'Parallel branches break inside the bulb'
    ],
    correctAnswerIndex: 0,
    explanation: 'As PD increases current, heating causes positive tungsten lattice ions to vibrate with larger amplitude, obstructing flowing delocalised electrons more frequently.',
    markSchemeKeywords: ['temperature rises', 'ions vibrate faster', 'more frequent collisions with electrons'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'phys-3-1',
    subjectId: 'science-phys',
    topic: '3. Particle Model of Matter & Latent Heat (Paper 1)',
    paper: '8463/1H',
    question: 'At constant temperature, a gas syringe is compressed from 60 cm³ (at 100 kPa) down to 20 cm³ (Boyle’s Law, Triple Higher). What is the new gas pressure?',
    options: ['300 kPa', '33.3 kPa', '200 kPa', '600 kPa'],
    correctAnswerIndex: 0,
    explanation: 'p₁ V₁ = p₂ V₂ → 100 × 60 = p₂ × 20 → 6000 / 20 = 300 kPa (volume falls 3×, collision rate & pressure rise 3×).',
    markSchemeKeywords: ['p₁V₁ = p₂V₂', '300 kPa'],
    difficulty: 'Standard'
  },
  {
    id: 'phys-4-1',
    subjectId: 'science-phys',
    topic: '4. Atomic Structure, Radiation & Nuclear Physics (Paper 1)',
    paper: '8463/1H',
    question: 'A GM tube measures 195 cpm when background count is 15 cpm. After 2 half-lives, what total count rate will the GM tube measure?',
    options: ['60 cpm', '45 cpm', '48.75 cpm', '33.75 cpm'],
    correctAnswerIndex: 0,
    explanation: 'Corrected initial source count = 195 − 15 = 180 cpm. After 2 half-lives: 180 ÷ 4 = 45 cpm from source. Add background back on: 45 + 15 = 60 cpm!',
    markSchemeKeywords: ['subtract background (180)', 'divide by 2² = 4 (45)', 'add background back (60)'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'phys-5-1',
    subjectId: 'science-phys',
    topic: '5. Forces, Motion, Momentum & Pressure (Paper 2)',
    paper: '8463/2H',
    question: 'A 2.0 kg trolley moving right at 4.0 m/s collides and sticks to a stationary 6.0 kg trolley (Higher). What is their combined speed after impact?',
    options: ['1.0 m/s', '2.0 m/s', '1.33 m/s', '0.5 m/s'],
    correctAnswerIndex: 0,
    explanation: 'Initial momentum = (2.0 × 4.0) + (6.0 × 0) = 8.0 kg m/s. Combined mass = 2.0 + 6.0 = 8.0 kg. Final velocity v = 8.0 / 8.0 = 1.0 m/s.',
    markSchemeKeywords: ['conservation of momentum', 'total mass 8 kg', '1.0 m/s'],
    difficulty: 'Standard'
  },
  {
    id: 'phys-5-2',
    subjectId: 'science-phys',
    topic: '5. Forces, Motion, Momentum & Pressure (Paper 2)',
    paper: '8463/2H',
    question: 'A fluid has density 1,000 kg/m³ (g = 9.8 N/kg). Calculate the pressure difference between depths 2.0 m and 5.0 m (Triple Higher).',
    options: ['29,400 Pa', '49,000 Pa', '19,600 Pa', '2,940 Pa'],
    correctAnswerIndex: 0,
    explanation: 'Depth difference Δh = 5.0 − 2.0 = 3.0 m. Δp = Δh × ρ × g = 3.0 × 1000 × 9.8 = 29,400 Pa.',
    markSchemeKeywords: ['p = hρg', 'Δh = 3.0 m'],
    difficulty: 'Standard'
  },
  {
    id: 'phys-6-1',
    subjectId: 'science-phys',
    topic: '6. Waves, EM Spectrum, Sound & Lenses (Paper 2)',
    paper: '8463/2H',
    question: 'When a light wavefront travels obliquely from air into a glass block, how do its speed, wavelength, and frequency change (Higher)?',
    options: [
      'Speed decreases, wavelength decreases, and frequency stays strictly constant',
      'Speed decreases, frequency decreases, wavelength stays constant',
      'Speed increases while bending away from the normal',
      'All three decrease equally'
    ],
    correctAnswerIndex: 0,
    explanation: 'As wavefronts enter optically denser glass, the first part slows down bending rays toward the normal. Since v = fλ and source frequency f never changes, wavelength λ decreases proportionally.',
    markSchemeKeywords: ['speed decreases', 'wavelength decreases', 'frequency constant'],
    difficulty: 'Standard'
  },
  {
    id: 'phys-7-1',
    subjectId: 'science-phys',
    topic: '7. Magnetism, Motor Effect & Transformers (Paper 2)',
    paper: '8463/2H',
    question: 'A 0.40 m straight wire carrying 3.5 A sits perpendicular to a 0.25 T magnetic field (Higher F = BIl). Calculate the force on the wire.',
    options: ['0.35 N', '1.40 N', '0.88 N', '3.50 N'],
    correctAnswerIndex: 0,
    explanation: 'F = B × I × l = 0.25 × 3.5 × 0.40 = 0.25 × 1.40 = 0.35 N.',
    markSchemeKeywords: ['F = BIl', '0.35 N'],
    difficulty: 'Standard'
  },
  {
    id: 'phys-7-2',
    subjectId: 'science-phys',
    topic: '7. Magnetism, Motor Effect & Transformers (Paper 2)',
    paper: '8463/2H',
    question: 'Why must a transformer operate with Alternating Current (AC) rather than steady Direct Current (DC) in the primary coil (Triple Higher)?',
    options: [
      'Only AC produces a continuously changing magnetic field in the soft iron core required to induce an alternating PD in the secondary coil',
      'DC current flows straight through the plastic coil insulation into the core',
      'DC creates too high a voltage on step-down coils',
      'AC turns copper coils into permanent magnets'
    ],
    correctAnswerIndex: 0,
    explanation: 'Electromagnetic induction (Generator effect) requires cutting/changing magnetic flux; steady DC creates a static constant magnetic field, inducing 0 V in the secondary coil.',
    markSchemeKeywords: ['changing magnetic field', 'electromagnetic induction in secondary'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'phys-8-1',
    subjectId: 'science-phys',
    topic: '8. Space Physics: Stars, Orbits & Red-Shift (Paper 2)',
    paper: '8463/2H',
    question: 'Explain why a planet in a circular orbit at constant speed is constantly accelerating (Triple Higher).',
    options: [
      'Because velocity is a vector and direction continuously changes, so velocity changes (gravity provides centripetal acceleration toward the Sun)',
      'Because solar wind continuously pushes speed higher',
      'Because mass converts to kinetic energy each orbit',
      'Because orbital speed drops at perihelion'
    ],
    correctAnswerIndex: 0,
    explanation: 'Speed is scalar, whereas velocity includes direction. Continuous change of orbital direction means velocity continuously changes — inward gravity provides the centripetal force/acceleration.',
    markSchemeKeywords: ['velocity vector changes direction', 'gravity centripetal force'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'phys-rp-1',
    subjectId: 'science-phys',
    topic: 'Physics Required Practicals (1–10)',
    paper: 'RP7 (F=ma)',
    question: 'In RP7 (investigating acceleration vs force), why must unused masses be transferred from the trolley onto the hanging mass hook rather than just added from the bench?',
    options: [
      'To keep total accelerating system mass (trolley + hanger) strictly constant while varying resultant force',
      'So air resistance increases linearly with speed',
      'Because light gates measure mass directly',
      'To zero the friction of the pulley'
    ],
    correctAnswerIndex: 0,
    explanation: 'By F = (m_total) × a, if you added bench weights directly onto the hanger, total mass m_total would rise alongside force F — breaking the control variable!',
    markSchemeKeywords: ['keep total system mass constant', 'transfer between trolley and hanger'],
    difficulty: 'Challenging (Grade 8-9)'
  }
];
