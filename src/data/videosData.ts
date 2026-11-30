import { VideoResource } from '../types';

export const GCSE_VIDEOS: VideoResource[] = [
  // --- OCR COMPUTER SCIENCE (J277) ---
  {
    id: 'vid-cs-1',
    subjectId: 'cs',
    title: 'OCR J277 Paper 1: The Entire Specification in One Revision Video',
    channel: 'Craig \'n\' Dave (OCR GCSE Specialists)',
    topic: '1.1 Systems Architecture (CPU, Von Neumann & FDE)',
    duration: '48:15',
    youtubeId: '7dpWbC_yM6Q',
    description: 'Comprehensive, specification-exact review of Von Neumann architecture, cache memory levels, registers, RAM/ROM, virtual memory, secondary storage technologies, network topologies, protocols, and security threats.',
    keyExamTips: [
      'Be clear on the distinct function of the MAR vs MDR',
      'Remember that Virtual Memory slows performance due to thrashing',
      'Protocols: Always match the protocol to its exact layer in the TCP/IP stack'
    ]
  },
  {
    id: 'vid-cs-2',
    subjectId: 'cs',
    title: 'OCR J277 Paper 2: Searching & Sorting Algorithms Masterclass',
    channel: 'Craig \'n\' Dave',
    topic: '2.1 Algorithms, Searching & Sorting',
    duration: '26:30',
    youtubeId: 'vS_sUeK0g_M',
    description: 'Step-by-step trace tables for Binary Search, Linear Search, Bubble Sort, Merge Sort, and Insertion Sort. Includes OCR pseudocode conventions and efficiency comparisons.',
    keyExamTips: [
      'Binary search requires the dataset to be in sorted order first',
      'In Bubble Sort, track the boolean flag that detects if any swaps occurred in a pass',
      'Trace tables must show every variable update on a new line'
    ]
  },

  // --- OCR MATHEMATICS (J560) ---
  {
    id: 'vid-maths-1',
    subjectId: 'maths',
    title: 'The Ultimate GCSE Maths Higher Revision Checklist (Grades 7, 8 & 9)',
    channel: 'The GCSE Maths Tutor',
    topic: 'Algebraic Manipulation & Quadratics',
    duration: '1:12:40',
    youtubeId: 'qQG3j9tWlYc',
    description: 'Walkthrough of top exam topics: algebraic fractions, completing the square, quadratic inequalities, iteration, simultaneous equations with one non-linear equation, and circle theorems.',
    keyExamTips: [
      'When completing the square a(x + p)² + q, always factor out a from the first two terms first',
      'Quadratic inequalities: ALWAYS sketch the parabola to determine the correct interval',
      'Check algebraic fraction denominators for difference of two squares: a² - b² = (a-b)(a+b)'
    ]
  },
  {
    id: 'vid-maths-2',
    subjectId: 'maths',
    title: 'Vectors and Geometric Proof for GCSE Maths Higher',
    channel: 'Corbettmaths',
    topic: 'Vectors, Constructions & Transformations',
    duration: '21:18',
    youtubeId: 'R7Yy6m32h2Q',
    description: 'Detailed explanation of finding path vectors, ratio divisions along line segments, proving two vectors are parallel, and establishing collinearity of three points.',
    keyExamTips: [
      'To prove parallel: show vector 1 = k × vector 2 where k is a scalar',
      'To prove collinear: show they are parallel AND share a common point'
    ]
  },

  // --- OCR ADDITIONAL MATHEMATICS (FSMQ 6993) ---
  {
    id: 'vid-fm-1',
    subjectId: 'further-maths',
    title: 'OCR FSMQ 6993 Additional Mathematics: Calculus Crash Course',
    channel: 'Bicen Maths',
    topic: 'CA: Differentiation, Stationary Points & Tangents',
    duration: '38:45',
    youtubeId: 'a7zHkR6Yv-Q',
    description: 'Complete FSMQ calculus overview: differentiating powers of x, finding equations of tangents and normals (m_normal = -1/m_tangent), second derivatives, and stationary points.',
    keyExamTips: [
      'The gradient of the normal is the negative reciprocal of the tangent gradient',
      'Stationary points: set dy/dx = 0, solve for x, then substitute back into original y equation'
    ]
  },

  // --- AQA TRIPLE SCIENCE: PHYSICS (8463) ---
  {
    id: 'vid-phys-1',
    subjectId: 'science-phys',
    title: 'AQA GCSE Physics Paper 1 in 40 Minutes (Triple Science Higher)',
    channel: 'FreeScienceLessons',
    topic: '1. Energy Stores, Efficiency & Resources (Paper 1)',
    duration: '42:10',
    youtubeId: '0WqCgN2wz-U',
    description: 'Concise, high-yield walkthrough covering energy stores, specific heat capacity required practical, electricity, National Grid, internal energy, and radiation.',
    keyExamTips: [
      'Power loss equation: P = I²R. Memorise this for transformer explanation questions',
      'Specific latent heat: temperature remains strictly constant during state change',
      'Half-life: Remember to deduct background radiation count before halving'
    ]
  },

  // --- AQA TRIPLE SCIENCE: CHEMISTRY (8462) ---
  {
    id: 'vid-chem-1',
    subjectId: 'science-chem',
    title: 'AQA GCSE Chemistry Paper 1 Revision: Everything You Need to Know',
    channel: 'Cognito',
    topic: '3. Quantitative Chemistry, Moles & Titrations (Paper 1)',
    duration: '35:22',
    youtubeId: 'gT23a0m12vE',
    description: 'Visual animated guide to atomic structure, periodic table trends, ionic/covalent/metallic bonding, electrolysis rules, moles, titrations, and energy level diagrams.',
    keyExamTips: [
      'Moles = Mass / Mr and Moles = Concentration × Volume (dm³)',
      'Cathode: Hydrogen is released unless copper, silver or gold is present',
      'Anode: Halogen is discharged if concentrated halide is present, otherwise Oxygen'
    ]
  },

  // --- AQA TRIPLE SCIENCE: BIOLOGY (8461) ---
  {
    id: 'vid-bio-1',
    subjectId: 'science-bio',
    title: 'AQA GCSE Biology Paper 1 Full Spec Overview',
    channel: 'FreeScienceLessons',
    topic: '1. Cell Biology & Microscopy (Paper 1)',
    duration: '39:50',
    youtubeId: 'kPqN1Vw9R7Y',
    description: 'Complete coverage of cell structure, microscopy calculations (Magnification = Image / Actual), stem cells, enzymes and digestion, cardiovascular system, and monoclonal antibodies.',
    keyExamTips: [
      'Magnification formula: IAM triangle (Image = Actual size × Magnification)',
      'Convert all measurement units to micrometres (µm) before calculating (1 mm = 1000 µm)',
      'Enzymes: High temperatures denature the active site; they do not "die"'
    ]
  },

  // --- AQA RELIGIOUS STUDIES (Christianity & Hinduism) ---
  {
    id: 'vid-rs-1',
    subjectId: 'rs',
    title: 'AQA RS Paper 1: Christianity Beliefs, Teachings & Practices in 30 Mins',
    channel: 'Ben Wardle RS',
    topic: 'Christianity: Beliefs & Teachings (Paper 1)',
    duration: '29:40',
    youtubeId: 'Y9y8T9qP8_U',
    description: 'Detailed analysis of the Trinity (Nicene Creed), Creation (Genesis & John 1), the problem of evil (Job & Irenaeus), Incarnation, Crucifixion, Resurrection, Ascension, and Atonement.',
    keyExamTips: [
      'Always quote relevant scripture: "The Word became flesh" (John 1:14)',
      'In 12-mark questions, evaluate both conservative/fundamentalist and liberal perspectives'
    ]
  },
  {
    id: 'vid-rs-2',
    subjectId: 'rs',
    title: 'AQA RS Hinduism Beliefs: Brahman, Atman, Samsara, Karma and Moksha',
    channel: 'Mr McManners RS Revision',
    topic: 'Hinduism: Beliefs & Teachings (Paper 1)',
    duration: '24:15',
    youtubeId: 'F9r8H3wL9zM',
    description: 'In-depth guide to Hindu cosmology, Nirguna vs Saguna Brahman, the Trimurti, Avatars of Vishnu (Rama and Krishna), the cycle of Samsara, Karma, Maya, and the paths of Yoga to Moksha.',
    keyExamTips: [
      'Explain the analogy of the salt in water (Chandogya Upanishad) for Brahman',
      'Use the Bhagavad Gita quotes on performing duty (Svadharma) without attachment to fruits'
    ]
  },

  // --- EDEXCEL GERMAN (1GN0) ---
  {
    id: 'vid-ger-1',
    subjectId: 'german',
    title: 'German GCSE Higher: Master Complex Grammar & Word Order for Grade 9',
    channel: 'Learn German with Herr Antrim',
    topic: 'Grammar: Word Order, Clauses & Infinitives (Higher)',
    duration: '19:45',
    youtubeId: 'N9e8X5wK1_A',
    description: 'How to score maximum marks in Edexcel German Paper 4 (Writing) using subordinate clauses, modal verbs in past tense, relative pronouns, and idiomatic subjunctive structures (würde / hätte / wäre).',
    keyExamTips: [
      'Always conjugate the auxiliary verb (haben/sein) correctly in the Perfekt tense',
      'Use connectives that invert word order: "deshalb", "jedoch", "trotzdem" (Verb comes second right after adverb!)',
      'Include at least two opinions with justified complex reasons ("Meiner Meinung nach...")'
    ]
  },

  // --- AQA HISTORY (8145) ---
  {
    id: 'vid-hist-1',
    subjectId: 'history',
    title: 'AQA History: Germany 1890-1945 (Democracy and Dictatorship)',
    channel: 'History with Mr E',
    topic: 'Paper 1A: Germany, 1890–1945 (Democracy & Dictatorship)',
    duration: '34:20',
    youtubeId: 'H9x7D2wJ9qK',
    description: 'Comprehensive review of Kaiser Wilhelm II\'s reign, the Weimar Republic\'s golden age (Stresemann), the Wall Street Crash, the rise of Hitler, the Reichstag Fire, Enabling Act, and life in Nazi Germany.',
    keyExamTips: [
      'In 8-mark "In what ways..." questions, explain two distinct aspects with detailed historical evidence',
      'In 12-mark and 16-mark essay questions, compare stated factor against other causes and give a sustained judgement'
    ]
  },

  // --- AQA ENGLISH LANGUAGE & LITERATURE (8700 & 8702) ---
  {
    id: 'vid-englang-1',
    subjectId: 'english-lang',
    title: 'How to Get a Grade 9 in AQA English Language Paper 1 (Q1–Q5 Guide)',
    channel: 'Mr Bruff',
    topic: 'Paper 1 Q1–Q2: Fiction Comprehension & Language Analysis',
    duration: '31:55',
    youtubeId: 'B9m8L4wR6_k',
    description: 'Step-by-step masterclass on breaking down Q1 (4 marks), Q2 Language (8 marks), Q3 Structure (8 marks), Q4 Evaluation (20 marks), and Q5 Creative Writing (40 marks).',
    keyExamTips: [
      'Q2 Language: Focus on semantic fields, connotations, and authorial intention',
      'Q3 Structure: Trace the shift in perspective or focus from beginning, middle, to end',
      'Q5 Writing: Use a cyclical structure and vary sentence lengths for dramatic impact'
    ]
  },
  {
    id: 'vid-englit-1',
    subjectId: 'english-lit',
    title: 'Macbeth & An Inspector Calls: Top Band Grade 9 Essay Walkthrough',
    channel: 'Mr Everything English',
    topic: 'Paper 1 Sec A: Shakespeare (Macbeth / Romeo & Juliet)',
    duration: '28:10',
    youtubeId: 'N9fK8kX3x2A',
    description: 'Master conceptual theses, Jacobean Divine Right of Kings context (AO3), dramatic irony, and micro-quotation analysis for AQA Paper 1 & 2.',
    keyExamTips: [
      'Treat characters as deliberate dramatic constructs by Shakespeare / Priestley',
      'Balance ~50% printed extract analysis with ~50% wider play references'
    ]
  }
];
