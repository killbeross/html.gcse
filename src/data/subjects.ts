import { SubjectMeta, SubjectId } from '../types';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'maths',
    name: 'Mathematics',
    category: 'STEM',
    examBoard: 'OCR',
    specCode: 'J560 (Higher)',
    color: '#38bdf8', // sky
    glowColor: 'rgba(56, 189, 248, 0.4)',
    icon: 'calculator',
    topics: [
      'Number, Surds, Indices & Bounds',
      'Algebraic Manipulation & Quadratics',
      'Equations, Inequalities & Iteration',
      'Sequences & Series (Higher)',
      'Graphs, Functions & Transformations',
      'Ratio, Proportion & Compound Measures',
      'Geometry, Polygons & Circle Theorems',
      'Trigonometry & 3D Pythagoras (Higher)',
      'Vectors, Constructions & Transformations',
      'Probability, Venn Diagrams & Counting',
      'Statistics, Box Plots & Histograms'
    ],
    gradeBoundaries: {
      grade9: 78,
      grade8: 64,
      grade7: 50,
      grade6: 40,
      grade5: 32,
      grade4: 22,
      grade3: 15
    }
  },
  {
    id: 'further-maths',
    name: 'Additional Mathematics',
    category: 'STEM',
    examBoard: 'OCR',
    specCode: 'FSMQ (6993)',
    color: '#818cf8', // indigo
    glowColor: 'rgba(129, 140, 248, 0.4)',
    icon: 'sigma',
    topics: [
      'AL: Algebra, Polynomials & Factor Theorem',
      'EN: Enumeration, Binomial Expansion & Probability',
      'CG: Coordinate Geometry, Circles & Linear Programming',
      'PT: Trigonometry, Identities & 3D Equations',
      'CA: Differentiation, Stationary Points & Tangents',
      'CA: Integration, Area Under Curves & Kinematics',
      'NM: Numerical Methods & Trapezium Rule',
      'EL: Exponentials, Logarithms & Growth/Decay'
    ],
    gradeBoundaries: {
      grade9: 80,
      grade8: 68,
      grade7: 56,
      grade6: 46,
      grade5: 36,
      grade4: 26,
      grade3: 16
    }
  },
  {
    id: 'cs',
    name: 'Computer Science',
    category: 'STEM',
    examBoard: 'OCR',
    specCode: 'J277',
    color: '#34d399', // emerald
    glowColor: 'rgba(52, 211, 153, 0.4)',
    icon: 'cpu',
    topics: [
      '1.1 Systems Architecture (CPU, Von Neumann & FDE)',
      '1.2 Memory, Secondary Storage & Data Representation',
      '1.3 Computer Networks, Topologies & Protocols',
      '1.4 Network Security & Vulnerabilities',
      '1.5 Systems Software (OS & Utilities)',
      '1.6 Ethical, Legal, Cultural & Environmental Impacts',
      '2.1 Algorithms, Searching & Sorting',
      '2.2 Programming Fundamentals, Arrays & SQL',
      '2.3 Producing Robust Programs & Testing',
      '2.4 Boolean Logic & Logic Gates',
      '2.5 Programming Languages & IDEs'
    ],
    gradeBoundaries: {
      grade9: 78,
      grade8: 68,
      grade7: 58,
      grade6: 48,
      grade5: 38,
      grade4: 28,
      grade3: 18
    }
  },
  {
    id: 'science-bio',
    name: 'Biology',
    category: 'STEM',
    examBoard: 'AQA',
    specCode: '8461 (Higher)',
    color: '#4ade80', // green
    glowColor: 'rgba(74, 222, 128, 0.4)',
    icon: 'dna',
    topics: [
      '1. Cell Biology & Microscopy (Paper 1)',
      '2. Organisation, Enzymes & Transport (Paper 1)',
      '3. Infection & Response (Paper 1)',
      '4. Bioenergetics: Photosynthesis & Respiration (Paper 1)',
      '5. Homeostasis, Nervous System, Eye & Kidneys (Paper 2)',
      '6. Inheritance, Variation & Evolution (Paper 2)',
      '7. Ecology, Trophic Levels & Biodiversity (Paper 2)',
      'Biology Required Practicals (1–10)'
    ],
    gradeBoundaries: {
      grade9: 68,
      grade8: 58,
      grade7: 48,
      grade6: 40,
      grade5: 32,
      grade4: 24,
      grade3: 15
    }
  },
  {
    id: 'science-chem',
    name: 'Chemistry',
    category: 'STEM',
    examBoard: 'AQA',
    specCode: '8462 (Higher)',
    color: '#f59e0b', // amber
    glowColor: 'rgba(245, 158, 11, 0.4)',
    icon: 'flask-conical',
    topics: [
      '1. Atomic Structure & The Periodic Table (Paper 1)',
      '2. Bonding, Structure & Nanoparticles (Paper 1)',
      '3. Quantitative Chemistry, Moles & Titrations (Paper 1)',
      '4. Chemical Changes & Electrolysis (Paper 1)',
      '5. Energy Changes & Chemical Cells (Paper 1)',
      '6. Rate & Extent of Chemical Change (Paper 2)',
      '7. Organic Chemistry: Alkanes, Alkenes & Polymers (Paper 2)',
      '8. Chemical Analysis & Ion Tests (Paper 2)',
      '9. Chemistry of the Atmosphere (Paper 2)',
      '10. Using Resources, Haber Process & Fertilisers (Paper 2)',
      'Chemistry Required Practicals (1–8)'
    ],
    gradeBoundaries: {
      grade9: 70,
      grade8: 59,
      grade7: 49,
      grade6: 41,
      grade5: 33,
      grade4: 25,
      grade3: 15
    }
  },
  {
    id: 'science-phys',
    name: 'Physics',
    category: 'STEM',
    examBoard: 'AQA',
    specCode: '8463 (Higher)',
    color: '#06b6d4', // cyan
    glowColor: 'rgba(6, 182, 212, 0.4)',
    icon: 'atom',
    topics: [
      '1. Energy Stores, Efficiency & Resources (Paper 1)',
      '2. Electricity, Circuits & National Grid (Paper 1)',
      '3. Particle Model of Matter & Latent Heat (Paper 1)',
      '4. Atomic Structure, Radiation & Nuclear Physics (Paper 1)',
      '5. Forces, Motion, Momentum & Pressure (Paper 2)',
      '6. Waves, EM Spectrum, Sound & Lenses (Paper 2)',
      '7. Magnetism, Motor Effect & Transformers (Paper 2)',
      '8. Space Physics: Stars, Orbits & Red-Shift (Paper 2)',
      'Physics Required Practicals (1–10)'
    ],
    gradeBoundaries: {
      grade9: 70,
      grade8: 60,
      grade7: 50,
      grade6: 42,
      grade5: 34,
      grade4: 25,
      grade3: 15
    }
  },
  {
    id: 'english-lang',
    name: 'English Language',
    category: 'English',
    examBoard: 'AQA',
    specCode: '8700',
    color: '#c084fc', // purple light
    glowColor: 'rgba(192, 132, 252, 0.4)',
    icon: 'book-open',
    topics: [
      'Paper 1 Q1–Q2: Fiction Comprehension & Language Analysis',
      'Paper 1 Q3: Structural Analysis (Whole Text)',
      'Paper 1 Q4: Critical Evaluation of Fiction',
      'Paper 1 Q5: Descriptive & Narrative Writing',
      'Paper 2 Q1–Q2: Non-Fiction Synthesis & Summary',
      'Paper 2 Q3–Q4: Language & Comparing Viewpoints',
      'Paper 2 Q5: Transactional & Persuasive Writing'
    ],
    gradeBoundaries: {
      grade9: 76,
      grade8: 69,
      grade7: 62,
      grade6: 52,
      grade5: 42,
      grade4: 32,
      grade3: 20
    }
  },
  {
    id: 'english-lit',
    name: 'English Literature',
    category: 'English',
    examBoard: 'AQA',
    specCode: '8702',
    color: '#a855f7', // purple
    glowColor: 'rgba(168, 85, 247, 0.4)',
    icon: 'book-open',
    topics: [
      'Paper 1 Sec A: Shakespeare (Macbeth / Romeo & Juliet)',
      'Paper 1 Sec B: 19th-Century Novel (Jekyll & Hyde / Christmas Carol)',
      'Paper 2 Sec A: Modern Texts (An Inspector Calls)',
      'Paper 2 Sec B: Power & Conflict Poetry Anthology',
      'Paper 2 Sec B: Love & Relationships / Worlds & Lives',
      'Paper 2 Sec C: Unseen Poetry & Comparison'
    ],
    gradeBoundaries: {
      grade9: 78,
      grade8: 70,
      grade7: 63,
      grade6: 53,
      grade5: 43,
      grade4: 33,
      grade3: 21
    }
  },
  {
    id: 'rs',
    name: 'Religious Studies',
    category: 'Humanities',
    examBoard: 'AQA',
    specCode: '8062 (Christianity & Hinduism)',
    color: '#ec4899', // pink
    glowColor: 'rgba(236, 72, 153, 0.4)',
    icon: 'book-heart',
    topics: [
      'Christianity: Beliefs & Teachings (Paper 1)',
      'Christianity: Practices & Festivals (Paper 1)',
      'Hinduism: Beliefs & Teachings (Paper 1)',
      'Hinduism: Practices & Festivals (Paper 1)',
      'Theme A: Relationships & Families (Paper 2)',
      'Theme B: Religion & Life (Paper 2)',
      'Theme D: Religion, Peace & Conflict (Paper 2)',
      'Theme E: Religion, Crime & Punishment (Paper 2)'
    ],
    gradeBoundaries: {
      grade9: 80,
      grade8: 72,
      grade7: 64,
      grade6: 54,
      grade5: 44,
      grade4: 34,
      grade3: 22
    }
  },
  {
    id: 'history',
    name: 'History',
    category: 'Humanities',
    examBoard: 'AQA',
    specCode: '8145',
    color: '#f97316', // orange
    glowColor: 'rgba(249, 115, 22, 0.4)',
    icon: 'landmark',
    topics: [
      'Paper 1A: Germany, 1890–1945 (Democracy & Dictatorship)',
      'Paper 1A Opt: America 1920–1973 / Russia 1894–1945',
      'Paper 1B: Conflict & Tension: First World War, 1894–1918',
      'Paper 1B Opt: Inter-War 1918–39 / Cold War 1945–72',
      'Paper 2A: Britain: Health & the People, c1000–Present',
      'Paper 2B: Elizabethan England, c1568–1603',
      'Exam Technique: Sources, Interpretations & 16-Mark Essays'
    ],
    gradeBoundaries: {
      grade9: 76,
      grade8: 68,
      grade7: 60,
      grade6: 50,
      grade5: 40,
      grade4: 30,
      grade3: 20
    }
  },
  {
    id: 'german',
    name: 'German',
    category: 'Languages',
    examBoard: 'Edexcel',
    specCode: '1GN0 (Higher)',
    color: '#eab308', // yellow
    glowColor: 'rgba(234, 179, 8, 0.4)',
    icon: 'languages',
    topics: [
      'Theme 1: Identity, Culture & Personal World',
      'Theme 2: Local Area, Holiday & Travel',
      'Theme 3: School Life & Studying',
      'Theme 4: Future Aspirations, Study & Work',
      'Theme 5: International, Global & Lifestyle Issues',
      'Grammar: Tenses, Modals & Passive Voice (Higher)',
      'Grammar: Word Order, Clauses & Infinitives (Higher)',
      'Grammar: Case System & Adjective Endings (Higher)'
    ],
    gradeBoundaries: {
      grade9: 82,
      grade8: 72,
      grade7: 62,
      grade6: 52,
      grade5: 42,
      grade4: 32,
      grade3: 20
    }
  }
];

export function calculateGrade(percentage: number, boundaries: SubjectMeta['gradeBoundaries']): string {
  if (percentage >= boundaries.grade9) return '9';
  if (percentage >= boundaries.grade8) return '8';
  if (percentage >= boundaries.grade7) return '7';
  if (percentage >= boundaries.grade6) return '6';
  if (percentage >= boundaries.grade5) return '5';
  if (percentage >= boundaries.grade4) return '4';
  if (percentage >= boundaries.grade3) return '3';
  if (percentage >= 10) return '2';
  return 'U';
}

export function getGradeColor(grade: string): string {
  switch (grade) {
    case '9': return 'text-cyan-400 border-cyan-400 bg-cyan-950/40 shadow-cyan-500/20';
    case '8': return 'text-emerald-400 border-emerald-400 bg-emerald-950/40 shadow-emerald-500/20';
    case '7': return 'text-green-400 border-green-400 bg-green-950/40 shadow-green-500/20';
    case '6': return 'text-blue-400 border-blue-400 bg-blue-950/40 shadow-blue-500/20';
    case '5': return 'text-yellow-400 border-yellow-400 bg-yellow-950/40 shadow-yellow-500/20';
    case '4': return 'text-orange-400 border-orange-400 bg-orange-950/40 shadow-orange-500/20';
    default: return 'text-rose-400 border-rose-400 bg-rose-950/40 shadow-rose-500/20';
  }
}
