import { AIMarkingResult, SubjectId } from '../types';

export const DEMO_MARKING_SCENARIOS: Record<string, AIMarkingResult> = {
  'ocr-maths-sample': {
    paperTitle: 'OCR GCSE (9-1) Mathematics J560/01 Non-Calculator (Higher)',
    subjectId: 'maths',
    totalMarksAwarded: 76,
    maxMarks: 100,
    percentage: 76,
    awardedGrade: '8',
    feedbackSummary: 'High-calibre work demonstrated on coordinate geometry, algebraic fractions, and probability tree branches. The primary loss of marks occurred in geometric vector proofs (omitting collinearity explanation) and surd rationalisation with binomial denominators.',
    shortcomings: [
      {
        category: 'Geometric Rigor & Vector Proofs',
        description: 'Failed to explicitly state that because vector AB is a scalar multiple of vector BC and both pass through common point B, ABC is a straight line.',
        marksLost: 3,
        markschemeClause: 'OCR Mark Scheme Q19: M1 for finding scalar multiple k=3/2; A1 for explicit statement: "AB is parallel to BC and they share common point B, hence A, B, C are collinear."',
        severity: 'High'
      },
      {
        category: 'Surd Rationalisation with Binomials',
        description: 'Multiplied numerator and denominator by (3 + √5) instead of the conjugate (3 - √5), leading to an incorrect algebraic denominator.',
        marksLost: 3,
        markschemeClause: 'OCR Mark Scheme Q14: M1 for multiplying by conjugate (3 - √5)/(3 - √5); A1 for denominator 9 - 5 = 4.',
        severity: 'High'
      },
      {
        category: 'Rounding & Significant Figures',
        description: 'Premature rounding in step 2 of compound interest estimation caused an error margin beyond the markscheme tolerance range.',
        marksLost: 2,
        markschemeClause: 'OCR Mark Scheme Q8: A1 cao (correct answer only). Penalise rounding prior to final calculation.',
        severity: 'Medium'
      }
    ],
    strengths: [
      'Flawless quadratic formula expansion with negative coefficients in Q12',
      'Accurate Venn diagram notation and conditional probability calculation in Q16',
      'Clear, methodical simultaneous equations substitution and check'
    ],
    recommendedFocusAreas: [
      'Vectors: Collinear proofs and ratio vectors (OCR Topic 6)',
      'Surds: Conjugate rationalisation a/(b ± √c)',
      'Circle Theorems: Alternate Segment Theorem formal reasons'
    ],
    questionBreakdown: [
      {
        questionNumber: 'Q12',
        topic: 'Algebra: Quadratic Inequalities',
        marksAwarded: 5,
        maxMarks: 5,
        studentWorkingOCR: 'x² - 5x - 14 > 0 => (x - 7)(x + 2) > 0. Critical values x = 7, x = -2. Graph is u-shaped, strictly above x-axis. Therefore x < -2 or x > 7.',
        examinerComment: 'Full marks awarded. Excellent clear sketch and precise set notation with "or".',
        markschemeCriteriaMatched: ['M1 factorising', 'B1 critical values', 'A1 graphical justification', 'A2 correct inequality intervals']
      },
      {
        questionNumber: 'Q14',
        topic: 'Number: Surd Rationalisation',
        marksAwarded: 1,
        maxMarks: 4,
        studentWorkingOCR: '4 / (3 + √5) = 4(3 + √5) / ((3 + √5)(3 + √5)) = (12 + 4√5) / (9 + 6√5 + 5)',
        examinerComment: 'Only 1 mark for attempting multiplication. Failed to use the conjugate pair (3 - √5) to eliminate the radical.',
        markschemeCriteriaMatched: ['M1 for attempt to multiply numerator and denominator']
      },
      {
        questionNumber: 'Q19',
        topic: 'Geometry: Vector Proof of Collinearity',
        marksAwarded: 2,
        maxMarks: 5,
        studentWorkingOCR: 'vector AB = 2a + 3b. vector BC = 3a + 4.5b = 1.5(2a + 3b). They are multiples.',
        examinerComment: 'Method mark awarded for scalar 1.5. Lost 3 marks because the student did not state that the vectors share common point B, nor concluded collinearity in full sentences as demanded by the mark scheme.',
        markschemeCriteriaMatched: ['M1 finding BC in terms of a, b', 'M1 factoring out scalar k=1.5']
      }
    ]
  },
  'ocr-cs-sample': {
    paperTitle: 'OCR GCSE (9-1) Computer Science J277/02 Computational Thinking & Algorithms',
    subjectId: 'cs',
    totalMarksAwarded: 70,
    maxMarks: 80,
    percentage: 88,
    awardedGrade: '9',
    feedbackSummary: 'Outstanding grasp of pseudocode syntax, Big-O algorithmic efficiency, and Boolean logic truth tables. The only area requiring polish is SQL query wildcard syntax and defensive design input sanitisation versus validation.',
    shortcomings: [
      {
        category: 'SQL Query Syntax',
        description: 'Used regex instead of standard SQL LIKE with % wildcard for string pattern matching.',
        marksLost: 2,
        markschemeClause: 'OCR J277/02 Q4(b): SELECT Forename, Surname FROM Students WHERE Postcode LIKE "OX%"',
        severity: 'Medium'
      },
      {
        category: 'Defensive Design Terminology',
        description: 'Confused "Input Validation" (checking format/range) with "Input Sanitisation" (stripping malicious tags/characters).',
        marksLost: 2,
        markschemeClause: 'OCR J277/02 Q6: 1 mark for definition of validation; 1 mark for distinguishing sanitisation/escaping.',
        severity: 'Medium'
      }
    ],
    strengths: [
      'Perfect implementation of 2D array matrix traversal in pseudocode',
      'Flawless binary search trace table with midpoint updates',
      'Accurate De Morgan’s Laws Boolean simplification'
    ],
    recommendedFocusAreas: [
      'SQL standard commands: SELECT, FROM, WHERE, ORDER BY, LIKE %',
      'Defensive Design: Validation checks (Range, Type, Presence, Format, Length)',
      'Subprograms: Passing parameters by value vs by reference'
    ],
    questionBreakdown: [
      {
        questionNumber: 'Q3',
        topic: 'Algorithms: Binary Search Trace',
        marksAwarded: 6,
        maxMarks: 6,
        studentWorkingOCR: 'Low=0, High=7, Mid=3 -> Array[3]=14 < 23 -> Low=4, Mid=5 -> Array[5]=23 == 23 -> Found at index 5. Returns 5.',
        examinerComment: 'Comprehensive trace table executed with complete precision.',
        markschemeCriteriaMatched: ['M1 initial indices', 'M1 mid comparison', 'A1 index update', 'A1 return correct index']
      },
      {
        questionNumber: 'Q4',
        topic: 'Databases: SQL Queries',
        marksAwarded: 3,
        maxMarks: 5,
        studentWorkingOCR: 'SELECT Forename, Surname FROM Students WHERE Postcode = "OX*"',
        examinerComment: 'Lost 2 marks for using asterisk * instead of LIKE operator and % wildcard as required by OCR specification.',
        markschemeCriteriaMatched: ['B1 SELECT fields', 'B1 FROM table']
      }
    ]
  },
  'aqa-physics-sample': {
    paperTitle: 'AQA GCSE Physics 8463/1H Paper 1 (Higher Tier)',
    subjectId: 'science-phys',
    totalMarksAwarded: 82,
    maxMarks: 100,
    percentage: 82,
    awardedGrade: '9',
    feedbackSummary: 'Exceptional calculations across specific latent heat and circuit resistance. Small deductions occurred in the 6-mark extended response on the National Grid due to omitting the quantitative relationship between voltage step-up and current reduction.',
    shortcomings: [
      {
        category: 'Extended Writing: National Grid Physics',
        description: 'Explained that step-up transformers increase potential difference to reduce heat loss, but failed to state that P = I²R and that increasing V proportionally reduces I for constant transmission power.',
        marksLost: 2,
        markschemeClause: 'AQA 8463 Mark Scheme Q5.3: Level 3 (5-6 marks) requires linking V step-up with P = IV and energy lost as thermal dissipation according to P = I²R.',
        severity: 'Medium'
      },
      {
        category: 'Nuclear Half-life Graph Construction',
        description: 'Read count rate from graph without first subtracting background radiation (24 cpm).',
        marksLost: 2,
        markschemeClause: 'AQA 8463 Mark Scheme Q2.4: M1 for subtracting background count (80 - 24 = 56 cpm); A1 for half of 56 = 28 + 24 = 52 cpm read-off.',
        severity: 'High'
      }
    ],
    strengths: [
      'Flawless multi-step E = m × c × Δθ combined with E = m × L equation handling',
      'Superb knowledge of alpha, beta, and gamma penetrating powers and ionisation density',
      'Accurate total resistance calculation for parallel resistors'
    ],
    recommendedFocusAreas: [
      'National Grid: P = IV and P = I²R formal mathematical explanations',
      'Radioactivity: Correcting for background count before determining half-life from decay curves'
    ],
    questionBreakdown: [
      {
        questionNumber: 'Q1',
        topic: 'Energy: Specific Latent Heat of Vaporisation',
        marksAwarded: 6,
        maxMarks: 6,
        studentWorkingOCR: 'E = Pt = 2500W * 300s = 750,000 J. Change in mass = 0.520kg - 0.195kg = 0.325kg. L = E / m = 750000 / 0.325 = 2.31 * 10^6 J/kg.',
        examinerComment: 'Full 6 marks awarded. Perfectly converted time to seconds, determined mass evaporated, and correctly rounded to 3 sig figs with standard index form.',
        markschemeCriteriaMatched: ['M1 power to energy conversion', 'M1 mass difference', 'M1 rearrangement L = E/m', 'A1 correct calculation', 'A1 correct unit J/kg', 'A1 appropriate sig figs']
      }
    ]
  }
};

export function simulateInstantAIMarking(subjectId: SubjectId, fileName: string): AIMarkingResult {
  // If we have a matching demo scenario, use it
  if (subjectId === 'maths' && DEMO_MARKING_SCENARIOS['ocr-maths-sample']) {
    return DEMO_MARKING_SCENARIOS['ocr-maths-sample'];
  }
  if (subjectId === 'cs' && DEMO_MARKING_SCENARIOS['ocr-cs-sample']) {
    return DEMO_MARKING_SCENARIOS['ocr-cs-sample'];
  }
  if (subjectId === 'science-phys' && DEMO_MARKING_SCENARIOS['aqa-physics-sample']) {
    return DEMO_MARKING_SCENARIOS['aqa-physics-sample'];
  }

  // Dynamic intelligent rubric generator for any other subject or image
  const marksMap: Record<SubjectId, { maxMarks: number; grade: string; percent: number; paperTitle: string }> = {
    'maths': { maxMarks: 100, grade: '8', percent: 78, paperTitle: 'OCR GCSE (9-1) Mathematics Higher' },
    'further-maths': { maxMarks: 100, grade: '8', percent: 75, paperTitle: 'OCR Further Maths 6993 Additional Pure' },
    'cs': { maxMarks: 80, grade: '9', percent: 86, paperTitle: 'OCR Computer Science J277' },
    'science-bio': { maxMarks: 100, grade: '8', percent: 76, paperTitle: 'AQA GCSE Biology 8461/1H' },
    'science-chem': { maxMarks: 100, grade: '8', percent: 79, paperTitle: 'AQA GCSE Chemistry 8462/1H' },
    'science-phys': { maxMarks: 100, grade: '9', percent: 83, paperTitle: 'AQA GCSE Physics 8463/1H' },
    'rs': { maxMarks: 96, grade: '9', percent: 85, paperTitle: 'AQA RS 8062 Christianity & Hinduism' },
    'german': { maxMarks: 60, grade: '8', percent: 78, paperTitle: 'Edexcel GCSE German 1GN0/4H' },
    'history': { maxMarks: 84, grade: '8', percent: 77, paperTitle: 'AQA GCSE History 8145 Paper 1' },
    'english': { maxMarks: 80, grade: '9', percent: 84, paperTitle: 'AQA GCSE English Language 8700/1' },
    'english-lang': { maxMarks: 80, grade: '9', percent: 84, paperTitle: 'AQA GCSE English Language 8700/1' },
    'english-lit': { maxMarks: 64, grade: '9', percent: 86, paperTitle: 'AQA GCSE English Literature 8702/1' }
  };

  const meta = marksMap[subjectId] || { maxMarks: 100, grade: '8', percent: 78, paperTitle: 'GCSE Past Paper Assessment' };
  const marksAwarded = Math.round((meta.percent / 100) * meta.maxMarks);

  return {
    paperTitle: `${meta.paperTitle} [Analyzed from ${fileName}]`,
    subjectId,
    totalMarksAwarded: marksAwarded,
    maxMarks: meta.maxMarks,
    percentage: meta.percent,
    awardedGrade: meta.grade,
    feedbackSummary: `AI Scan & OCR Verification completed for Matthew's submission. The student demonstrates secure command of foundational definitions and multi-step methodologies. Markscheme deductions are concentrated on exam-board specific command words and formal reasoning clauses.`,
    shortcomings: [
      {
        category: 'Command Word Precision',
        description: 'Failed to fully address "Evaluate" by providing a balanced alternative viewpoint before concluding.',
        marksLost: 3,
        markschemeClause: 'Official Mark Scheme: Level 3 criterion demands counter-argument with nuanced comparative judgement.',
        severity: 'High'
      },
      {
        category: 'Technical Terminology',
        description: 'Used informal phrasing rather than the mandatory exam-board technical nomenclature.',
        marksLost: 2,
        markschemeClause: 'Mark Scheme General Guidance: Award 0 marks for vague descriptions where standard scientific/spec terms exist.',
        severity: 'Medium'
      }
    ],
    strengths: [
      'Comprehensive method layout allowing full carry-forward / follow-through marks',
      'Strong recall of core formulas and key definitions',
      'Superb pacing and time management across the paper'
    ],
    recommendedFocusAreas: [
      'Focus on 6-mark and 12-mark structured answers using PEEAL / Point-Evidence-Explain-Link',
      'Review official mark scheme specimen answers for keyword exactness',
      'Take high-yield topical quizzes in the Quizzes tool to consolidate weak areas'
    ],
    questionBreakdown: [
      {
        questionNumber: 'Q1',
        topic: 'Foundational Concepts & Knowledge Recall',
        marksAwarded: 4,
        maxMarks: 4,
        studentWorkingOCR: 'Accurate definitions provided with appropriate examples from the curriculum.',
        examinerComment: 'Spot on. Full marks awarded according to indicative content in the markscheme.',
        markschemeCriteriaMatched: ['B1 recall', 'B1 definition', 'A2 exemplar']
      },
      {
        questionNumber: 'Q2',
        topic: 'Analytical & Method Application',
        marksAwarded: 5,
        maxMarks: 7,
        studentWorkingOCR: 'Method executed clearly with correct interim values; final justification omitted.',
        examinerComment: 'Method marks secured. Lost 2 marks for omitting final linking evaluation.',
        markschemeCriteriaMatched: ['M1 step 1', 'M1 step 2', 'A1 interim result']
      }
    ]
  };
}
