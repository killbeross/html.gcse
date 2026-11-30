import { Flashcard } from '../types';

export const INITIAL_FLASHCARDS: Flashcard[] = [
  // --- OCR COMPUTER SCIENCE ---
  {
    id: 'fc-cs-1',
    subjectId: 'cs',
    topic: '1.1 Systems Architecture (CPU, Von Neumann & FDE)',
    front: 'What are the 4 main CPU registers in the Von Neumann architecture, and what does each hold?',
    back: '1. Program Counter (PC): Holds memory address of next instruction.\n2. Memory Address Register (MAR): Holds address in RAM currently being read/written.\n3. Memory Data Register (MDR): Holds actual data/instruction read from or written to RAM.\n4. Accumulator (ACC): Holds results of ALU calculations.',
    mastered: true,
    timesReviewed: 4,
    lastReviewed: '2026-11-15'
  },
  {
    id: 'fc-cs-2',
    subjectId: 'cs',
    topic: '1.2 Memory, Secondary Storage & Data Representation',
    front: 'Why is Virtual Memory needed, and what is "thrashing"?',
    back: 'Virtual Memory is secondary storage (HDD/SSD) used as an extension of RAM when physical RAM is full. Unused pages in RAM are transferred to swap space.\n"Thrashing" occurs when the CPU spends more time swapping data pages between RAM and disk than executing instructions, causing severe slowdown.',
    mastered: false,
    timesReviewed: 2,
    lastReviewed: '2026-11-18'
  },
  {
    id: 'fc-cs-3',
    subjectId: 'cs',
    topic: '2.1 Algorithms, Searching & Sorting',
    front: 'Compare the time efficiency of Bubble Sort vs Merge Sort in worst-case scenarios.',
    back: 'Bubble Sort: Worst-case O(n²) comparisons and swaps. Highly inefficient for large lists.\nMerge Sort: Worst-case O(n log n). Employs divide-and-conquer; consistently fast but requires additional memory for splitting sub-lists.',
    mastered: true,
    timesReviewed: 3,
    lastReviewed: '2026-11-12'
  },

  // --- OCR MATHEMATICS (HIGHER J560) ---
  {
    id: 'fc-maths-1',
    subjectId: 'maths',
    topic: 'Trigonometry & 3D Pythagoras (Higher)',
    front: 'State the Sine Rule and the Cosine Rule (for finding a side and for finding an angle).',
    back: 'Sine Rule:\na / sin(A) = b / sin(B) = c / sin(C)\n\nCosine Rule for side a:\na² = b² + c² - 2bc cos(A)\n\nCosine Rule for angle A:\ncos(A) = (b² + c² - a²) / (2bc)\n\nArea of non-right triangle = 1/2 a b sin(C)',
    mastered: true,
    timesReviewed: 5,
    lastReviewed: '2026-11-16'
  },
  {
    id: 'fc-maths-2',
    subjectId: 'maths',
    topic: 'Geometry, Polygons & Circle Theorems',
    front: 'State the Alternate Segment Theorem with an exam-ready justification phrase.',
    back: 'Theorem: The angle between a tangent and a chord at the point of contact is equal to the angle subtended by the chord in the alternate segment.\n\nKey exam phrase: "Angle between tangent and chord equals angle in alternate segment."',
    mastered: false,
    timesReviewed: 1,
    lastReviewed: '2026-11-19'
  },
  {
    id: 'fc-maths-3',
    subjectId: 'maths',
    topic: 'Algebraic Manipulation & Quadratics',
    front: 'What is the exact quadratic formula and how does the discriminant (b² - 4ac) indicate the nature of roots?',
    back: 'Formula: x = [-b ± √(b² - 4ac)] / (2a)\n\nDiscriminant:\n• b² - 4ac > 0: Two distinct real roots\n• b² - 4ac = 0: One repeated real root (touches x-axis)\n• b² - 4ac < 0: No real roots (curve does not cross x-axis)',
    mastered: true,
    timesReviewed: 6,
    lastReviewed: '2026-11-20'
  },

  // --- OCR ADDITIONAL MATHEMATICS (FSMQ 6993) ---
  {
    id: 'fc-fm-1',
    subjectId: 'further-maths',
    topic: 'EL: Exponentials, Logarithms & Growth/Decay',
    front: 'State the 3 Laws of Logarithms and how y = a xⁿ becomes a straight line.',
    back: '• log(AB) = log A + log B\n• log(A / B) = log A − log B\n• log(Aⁿ) = n log A\n\nLinearising y = a xⁿ:\nlog y = n log x + log a\n(Plot log y vs log x → Gradient = n, y-intercept = log a)',
    mastered: false,
    timesReviewed: 2,
    lastReviewed: '2026-11-14'
  },
  {
    id: 'fc-fm-2',
    subjectId: 'further-maths',
    topic: 'CA: Differentiation, Stationary Points & Tangents',
    front: 'How do you determine if a stationary point (dy/dx = 0) is a local maximum or minimum using the second derivative?',
    back: '• d²y/dx² > 0: Local MINIMUM (gradient is increasing, curve is concave up)\n• d²y/dx² < 0: Local MAXIMUM (gradient is decreasing, curve is concave down)\n• d²y/dx² = 0: Inconclusive; test gradients on either side of the point.',
    mastered: true,
    timesReviewed: 4,
    lastReviewed: '2026-11-17'
  },

  // --- AQA TRIPLE SCIENCE: PHYSICS ---
  {
    id: 'fc-phys-1',
    subjectId: 'science-phys',
    topic: '2. Electricity, Circuits & National Grid (Paper 1)',
    front: 'Why do step-up transformers improve efficiency in the National Grid? (Give equations).',
    back: '1. Electrical power transmitted is P = V × I.\n2. Stepping up potential difference (V) dramatically lowers current (I) for the same power.\n3. Power dissipated as thermal energy in cables is P_loss = I² × R.\n4. Lower current exponentially reduces heating loss, making high-voltage long-distance transmission highly efficient.',
    mastered: true,
    timesReviewed: 4,
    lastReviewed: '2026-11-10'
  },
  {
    id: 'fc-phys-2',
    subjectId: 'science-phys',
    topic: '3. Particle Model of Matter & Latent Heat (Paper 1)',
    front: 'Distinguish between Specific Heat Capacity (c) and Specific Latent Heat (L).',
    back: '• Specific Heat Capacity (c): Energy required to raise the temperature of 1 kg of a substance by 1°C without a change of state. (ΔE = m c Δθ)\n• Specific Latent Heat (L): Energy required to change the state of 1 kg of a substance with NO change in temperature. (E = m L)\n  - L_fusion: solid <-> liquid\n  - L_vaporisation: liquid <-> gas',
    mastered: false,
    timesReviewed: 3,
    lastReviewed: '2026-11-19'
  },

  // --- AQA TRIPLE SCIENCE: CHEMISTRY ---
  {
    id: 'fc-chem-1',
    subjectId: 'science-chem',
    topic: '4. Chemical Changes & Electrolysis (Paper 1)',
    front: 'What are the rules for predicting products at the cathode and anode in aqueous electrolysis?',
    back: 'CATHODE (Negative electrode - reduction):\n• Hydrogen gas produced UNLESS the metal is LESS reactive than hydrogen (Copper, Silver, Gold).\n\nANODE (Positive electrode - oxidation):\n• Oxygen gas (from OH⁻: 4OH⁻ -> O₂ + 2H₂O + 4e⁻) UNLESS a halide ion (Cl⁻, Br⁻, I⁻) is present in high concentration, in which case the halogen gas is produced.',
    mastered: true,
    timesReviewed: 5,
    lastReviewed: '2026-11-15'
  },

  // --- AQA TRIPLE SCIENCE: BIOLOGY ---
  {
    id: 'fc-bio-1',
    subjectId: 'science-bio',
    topic: '3. Infection & Response (Paper 1)',
    front: 'How are Monoclonal Antibodies produced? (Hybridoma process)',
    back: '1. A mouse is injected with a specific antigen to stimulate B-lymphocyte production.\n2. B-lymphocytes making the required antibody are extracted from the spleen.\n3. Lymphocytes are fused with fast-dividing tumor cells (myeloma cells) to form HYBRIDOMA cells.\n4. Hybridoma cells are cloned and produce identical monoclonal antibodies in large quantities.',
    mastered: false,
    timesReviewed: 2,
    lastReviewed: '2026-11-18'
  },

  // --- AQA RELIGIOUS STUDIES ---
  {
    id: 'fc-rs-1',
    subjectId: 'rs',
    topic: 'Christianity: Beliefs & Teachings (Paper 1)',
    front: 'Give two key Bible quotes for Christian beliefs about Creation and Incarnation.',
    back: 'Creation:\n"In the beginning was the Word, and the Word was with God, and the Word was God." (John 1:1)\n"In the beginning, God created the heavens and the earth." (Genesis 1:1)\n\nIncarnation:\n"The Word became flesh and made his dwelling among us." (John 1:14)',
    mastered: true,
    timesReviewed: 4,
    lastReviewed: '2026-11-11'
  },
  {
    id: 'fc-rs-2',
    subjectId: 'rs',
    topic: 'Hinduism: Beliefs & Teachings (Paper 1)',
    front: 'Define the 4 Purusharthas (aims of human life in Hinduism).',
    back: '1. Dharma: Duty, righteous moral conduct, and living in cosmic balance.\n2. Artha: Material prosperity and financial security earned through honest means.\n3. Kama: Sensual and aesthetic pleasure, love, and cultural enjoyment.\n4. Moksha: Spiritual liberation from Samsara (cycle of rebirth) and eternal union with Brahman.',
    mastered: true,
    timesReviewed: 3,
    lastReviewed: '2026-11-13'
  },

  // --- EDEXCEL GERMAN ---
  {
    id: 'fc-ger-1',
    subjectId: 'german',
    topic: 'Grammar: Word Order, Clauses & Infinitives (Higher)',
    front: 'What are the 3 Golden Rules of German sentence word order?',
    back: '1. Main Clause: The conjugated verb is always in 2nd position (V2).\n2. Subordinate Clause (weil, obwohl, dass, wenn): Conjugated verb goes to the VERY END.\n3. Time-Manner-Place (TeKaMoLo): Wann? (Time) -> Warum? (Reason) -> Wie? (Manner) -> Wo? (Location).',
    mastered: true,
    timesReviewed: 5,
    lastReviewed: '2026-11-20'
  },
  {
    id: 'fc-ger-2',
    subjectId: 'german',
    topic: 'Theme 1: Identity, Culture & Personal World',
    front: 'Translate and use Grade 9 German connectives: "einerseits...andererseits", "sowohl...als auch", "um...zu".',
    back: '• Einerseits...andererseits: On the one hand...on the other hand (inverts verb in second clause: "Andererseits ist es teuer")\n• Sowohl...als auch: As well as / both...and ("Ich mag sowohl Musik als auch Sport")\n• Um...zu + Infinitiv: In order to ("um Geld zu sparen")',
    mastered: false,
    timesReviewed: 2,
    lastReviewed: '2026-11-19'
  },

  // --- AQA HISTORY ---
  {
    id: 'fc-hist-1',
    subjectId: 'history',
    topic: 'Paper 1A: Germany, 1890–1945 (Democracy & Dictatorship)',
    front: 'What was the Enabling Act (March 1933) and how did it establish the Nazi dictatorship?',
    back: 'Passed on 23 March 1933 (after the Reichstag Fire and banning the KPD). It gave Hitler full power to pass laws without the consent of the Reichstag or President Hindenburg for 4 years. It legally dismantled German democracy, paving the way for Gleichschaltung (banning trade unions and rival political parties).',
    mastered: true,
    timesReviewed: 3,
    lastReviewed: '2026-11-14'
  },

  // --- AQA ENGLISH LANGUAGE & LITERATURE ---
  {
    id: 'fc-englit-1',
    subjectId: 'english-lit',
    topic: 'Paper 1 Sec A: Shakespeare (Macbeth / Romeo & Juliet)',
    front: 'Analyze Lady Macbeth\'s quote: "Look like th\' innocent flower, / But be the serpent under \'t." (Act 1, Sc 5)',
    back: 'Technique: Metaphor & Biblical allusion to the serpent in Genesis (temptation and original sin).\nAnalysis: Encourages Macbeth to feign hospitality while concealing murderous regicidal ambition. Explores the central Shakespearean theme of appearance versus reality and Machiavellian deception.',
    mastered: true,
    timesReviewed: 4,
    lastReviewed: '2026-11-16'
  },
  {
    id: 'fc-englang-1',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q3: Structural Analysis (Whole Text)',
    front: 'What structural features earn top marks in AQA English Language Paper 1 Q3?',
    back: 'Focus on whole-text architecture:\n• Opening hook (in media res) vs Ending (cyclical / cliffhanger)\n• Focus shifts (panoramic external scene → narrow internal tension)\n• Temporal shifts (flashback / prolepsis)\n• Pace changes through short sentences or dialogue\nNOTE: Never analyse adjectives/similes in Q3!',
    mastered: false,
    timesReviewed: 2,
    lastReviewed: '2026-11-18'
  }
];

export function getSavedFlashcards(): Flashcard[] {
  try {
    const raw = localStorage.getItem('matthew_gcse_flashcards');
    if (!raw) return INITIAL_FLASHCARDS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_FLASHCARDS;

    const initialMap = new Map(INITIAL_FLASHCARDS.map((c) => [c.id, c]));
    const seenIds = new Set<string>();
    const migrated: Flashcard[] = parsed.map((card: Flashcard) => {
      seenIds.add(card.id);
      const fresh = initialMap.get(card.id);
      if (fresh) {
        // Refresh official spec topic/subjectId/OCR 6993 accuracy while preserving progress
        return {
          ...fresh,
          mastered: card.mastered,
          timesReviewed: card.timesReviewed,
          lastReviewed: card.lastReviewed,
          notes: card.notes
        };
      }
      // Migrate deprecated fc-eng-1 ID -> fc-englit-1 progress if present
      if (card.id === 'fc-eng-1') {
        seenIds.add('fc-englit-1');
        const litCard = initialMap.get('fc-englit-1')!;
        return {
          ...litCard,
          mastered: card.mastered,
          timesReviewed: card.timesReviewed,
          lastReviewed: card.lastReviewed
        };
      }
      return card;
    });

    // Append any newly added default cards missing from earlier saves
    for (const def of INITIAL_FLASHCARDS) {
      if (!seenIds.has(def.id)) {
        migrated.push(def);
      }
    }
    return migrated;
  } catch {
    return INITIAL_FLASHCARDS;
  }
}

export function saveFlashcards(cards: Flashcard[]) {
  try {
    localStorage.setItem('matthew_gcse_flashcards', JSON.stringify(cards));
  } catch (e) {
    console.error('Failed to save flashcards:', e);
  }
}
