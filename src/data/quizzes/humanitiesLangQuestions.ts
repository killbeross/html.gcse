import { Question } from '../../types';

export const HUMANITIES_LANG_QUESTIONS: Question[] = [
  // =========================================================
  // AQA ENGLISH LANGUAGE (8700) — ALL 7 TOPICS
  // =========================================================
  {
    id: 'elang-p1-12',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q1–Q2: Fiction Comprehension & Language Analysis',
    paper: '8700/1',
    question: 'In Paper 1 Question 2 (AO2 Language, 8 marks), what earns Level 4 Grade 8–9 marks instead of lower bands?',
    options: [
      'Analysing connotations of precise micro-quotations and explaining the writer’s intentional psychological/atmospheric effect on the reader',
      'Identifying as many adjectives and similes as possible throughout the whole source without comment',
      'Counting the exact number of paragraphs outside the stated line boundaries',
      'Writing a personal opinion evaluating whether the story ended realistically'
    ],
    correctAnswerIndex: 0,
    explanation: 'AO2 rewards perceptive analysis of WHY specific word choices/imagery create subtle effects inside the specified lines — never shallow feature-spotting.',
    markSchemeKeywords: ['AO2 perceptive analysis', 'zoom in on connotations', 'authorial effect'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'elang-p1-12b',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q1–Q2: Fiction Comprehension & Language Analysis',
    paper: '8700/1',
    question: 'Why does writing "This makes the reader want to read on" score poorly in Paper 1 Q2?',
    options: [
      'It is vague and generic; examiners require a specific emotional, sensory, or thematic effect linked to the extract’s context',
      'Because readers are never allowed to be mentioned in Paper 1 Q2',
      'Because only structural metaphors create tension',
      'It violates AO6 spelling boundaries'
    ],
    correctAnswerIndex: 0,
    explanation: 'Always replace generic phrases with precise reader effects such as "amplifies claustrophobic dread" or "evokes unsettling contrast between calm setting and hidden peril".',
    markSchemeKeywords: ['specific reader effect', 'no generic phrasing'],
    difficulty: 'Standard'
  },
  {
    id: 'elang-p1-3',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q3: Structural Analysis (Whole Text)',
    paper: '8700/1',
    question: 'Which analytical point will score ZERO marks if written in Paper 1 Question 3 (Structure)?',
    options: [
      '"The sinister verb \'crawled\' connotes predatory terror in paragraph two."',
      '"In the opening paragraph the wide panoramic focus narrows suddenly to an internal anxious thought."',
      '"The final short sentence creates a cyclical echo back to the cold wind in line 1."',
      '"Rapid unattributed dialogue accelerates narrative pace at the climax."'
    ],
    correctAnswerIndex: 0,
    explanation: 'Question 3 is STRICTLY structural (focus shifts, pacing, cyclical framing, openings/endings, motifs across the whole extract). Word-level verb connotation belongs in Q2, NOT Q3!',
    markSchemeKeywords: ['structural features only', 'focus shifts & pacing', 'no word-level language marks in Q3'],
    difficulty: 'Standard'
  },
  {
    id: 'elang-p1-4',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q4: Critical Evaluation of Fiction',
    paper: '8700/1',
    question: 'Paper 1 Question 4 (20 marks) tests AO4 ("To what extent do you agree..."). What MUST be combined in every paragraph for Level 4?',
    options: [
      'A clear evaluative judgement + textual evidence + analysis of BOTH the writer’s language AND structural methods',
      'Plot summary of lines 1 to 10 only + personal anecdote',
      'A pure comparison between a 19th-century article and a modern diary',
      'Memorised historical context about Victorian poverty'
    ],
    correctAnswerIndex: 0,
    explanation: 'AO4 evaluates critically WITH sustained reference to the WRITER’S METHODS (language & structure) inside the line range specified in Q4.',
    markSchemeKeywords: ['AO4 evaluation', 'how writer crafts effects', 'methods + judgements'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'elang-p1-5',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q5: Descriptive & Narrative Writing',
    paper: '8700/1',
    question: 'How is the 40-mark Paper 1 Question 5 split between Assessment Objectives, and what error caps AO6?',
    options: [
      '24 marks AO5 (Content & Organisation) + 16 marks AO6 (Technical Accuracy); frequent comma splicing severely caps AO6',
      '30 marks AO2 + 10 marks AO3; missing historical context caps AO6',
      '20 marks AO1 + 20 marks AO4; writing in first person caps AO6',
      '40 marks purely for vocabulary length regardless of punctuation'
    ],
    correctAnswerIndex: 0,
    explanation: 'Always check for comma splices (joining two independent clauses with only a comma) — use full stops, semicolons, or conjunctions alongside varied sentence lengths and a controlled cyclical motif.',
    markSchemeKeywords: ['24 AO5 + 16 AO6', 'avoid comma splicing', 'crafted structure'],
    difficulty: 'Standard'
  },
  {
    id: 'elang-p2-12',
    subjectId: 'english-lang',
    topic: 'Paper 2 Q1–Q2: Non-Fiction Synthesis & Summary',
    paper: '8700/2',
    question: 'In Paper 2 Question 2 (8 marks, Synthesis & Summary of Source A and Source B), what MUST you include alongside details?',
    options: [
      'Perceptive inferences reading between the lines of BOTH sources (without analysing language techniques)',
      'Detailed metaphor, sibilance, and sentence-length analysis',
      'Direct evaluation of which writer was more prejudiced',
      'Only information from Source A'
    ],
    correctAnswerIndex: 0,
    explanation: 'Paper 2 Q2 assesses AO1 synthesis and inference across BOTH texts. Language analysis receives no extra marks here — save AO2 language analysis for Q3 and Q4!',
    markSchemeKeywords: ['AO1 synthesis', 'perceptive inference', 'compare Source A and Source B'],
    difficulty: 'Standard'
  },
  {
    id: 'elang-p2-34',
    subjectId: 'english-lang',
    topic: 'Paper 2 Q3–Q4: Language & Comparing Viewpoints',
    paper: '8700/2',
    question: 'In Paper 2 Question 4 (16 marks, Comparing Viewpoints), what distinguishes Q4 from Q2?',
    options: [
      'Q4 tests AO3: you must compare BOTH writers’ attitudes/perspectives AND analyse HOW language/structural methods convey those feelings',
      'Q4 only asks you to list 4 True/False statements from Source B',
      'Q4 examines only one source without any comparison',
      'Q4 tests creative storytelling from a picture prompt'
    ],
    correctAnswerIndex: 0,
    explanation: 'Q4 demands clear identification of each writer’s perspective/tone (e.g. mocking irony vs urgent alarm) explicitly anchored in their contrasting rhetorical methods.',
    markSchemeKeywords: ['AO3 perspectives + attitudes', 'compare methods across eras'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'elang-p2-5',
    subjectId: 'english-lang',
    topic: 'Paper 2 Q5: Transactional & Persuasive Writing',
    paper: '8700/2',
    question: 'When writing a formal letter beginning "Dear Sir or Madam" for Paper 2 Q5, which complimentary sign-off is grammatically accurate?',
    options: ['"Yours faithfully"', '"Yours sincerely"', '"Kind cheers"', '"Warmly yours"'],
    correctAnswerIndex: 0,
    explanation: 'Formal UK convention: when you do NOT know the recipient’s name ("Dear Sir/Madam"), end with "Yours faithfully"; when addressed by name ("Dear Mrs Smith"), end with "Yours sincerely".',
    markSchemeKeywords: ['Dear Sir/Madam → Yours faithfully', 'Named → Yours sincerely'],
    difficulty: 'Standard'
  },

  // =========================================================
  // AQA ENGLISH LITERATURE (8702) — ALL 6 TOPICS
  // =========================================================
  {
    id: 'elit-shak-1',
    subjectId: 'english-lit',
    topic: 'Paper 1 Sec A: Shakespeare (Macbeth / Romeo & Juliet)',
    paper: '8702/1',
    question: 'How did James I’s political context (Gunpowder Plot 1605 & Basilikon Doron) shape Shakespeare’s presentation of Macbeth’s regicide?',
    options: [
      'Regicide violates the Divine Right of Kings and shatters cosmic order (storms, darkness, Duncan’s horses cannibalising each other), acting as a royalist warning against treason',
      'Shakespeare encourages rebels to seize the crown through witchcraft',
      'Jacobean audiences considered witches purely comic pantomime figures',
      'Macbeth praises democracy over hereditary kingship'
    ],
    correctAnswerIndex: 0,
    explanation: 'Writing shortly after the Gunpowder Plot and King James I’s accession (whom Banquo’s line historically led to), Shakespeare framed regicide as an unnatural sacrilege triggering cosmic chaos.',
    markSchemeKeywords: ['Divine Right of Kings', 'Great Chain of Being', 'King James I / 1605'],
    difficulty: 'Standard'
  },
  {
    id: 'elit-shak-2',
    subjectId: 'english-lit',
    topic: 'Paper 1 Sec A: Shakespeare (Macbeth / Romeo & Juliet)',
    paper: '8702/1',
    question: 'In Macbeth Act 5 Scene 1, Lady Macbeth cries "Out, damned spot! Out, I say!" How does this contrast structurally with Act 2 Scene 2?',
    options: [
      'Earlier she coolly dismissed Duncan’s blood ("A little water clears us of this deed"); by Act 5 her fragmented prose & hallucinated blood prove guilt has destroyed her sanity',
      'It shows she finally succeeded in washing physical blood off a dagger',
      'She is celebrating Duncan’s funeral banquet happily',
      'It demonstrates Macbeth forged her sleepwalking speech'
    ],
    correctAnswerIndex: 0,
    explanation: 'Her confident iambic pentameter and dismissive irony in Act 2 invert into broken prose fragments and obsessive handwashing in Act 5, exposing moral hubris punished.',
    markSchemeKeywords: ['structural inversion Act 2 vs Act 5', 'prose vs verse fragmentation', 'guilt symbolism'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'elit-19c-1',
    subjectId: 'english-lit',
    topic: 'Paper 1 Sec B: 19th-Century Novel (Jekyll & Hyde / Christmas Carol)',
    paper: '8702/1',
    question: 'In Stevenson’s Strange Case of Dr Jekyll and Mr Hyde, why does Stevenson describe Hyde as "ape-like", "troglodytic", and "hardly human"?',
    options: [
      'It taps into late-Victorian post-Darwinian evolutionary anxieties (degeneration theory) suggesting primitive savagery lurks inside respectable Victorian gentlemen',
      'To prove Dr Lanyon conducted biological experiments in Africa',
      'Because Hyde was literally a circus animal escaped from Soho',
      'To celebrate industrialization over rural nature'
    ],
    correctAnswerIndex: 0,
    explanation: 'Written in 1886 after Darwin’s Origin of Species (1859), Hyde’s simian imagery embodies Victorian terror that civilised morality represses savage primal instincts.',
    markSchemeKeywords: ['Darwinian anxiety', 'degeneration', 'Victorian duality'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'elit-mod-1',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec A: Modern Texts (An Inspector Calls)',
    paper: '8702/2',
    question: 'Why did J.B. Priestley set An Inspector Calls in 1912 while writing it for audiences in 1945?',
    options: [
      'To create devastating dramatic irony exposing Edwardian capitalist complacency (Titanic, impending World Wars) and rally 1945 post-war support for collective socialist welfare',
      'Because British theatres banned plays set in the 1940s',
      'To prove Mr Birling’s economic forecasts were entirely accurate',
      'So Eva Smith could vote in the 1910 general election'
    ],
    correctAnswerIndex: 0,
    explanation: 'Audiences in 1945 knew the Titanic sank and two World Wars devastated Europe — shattering Birling’s "unsinkable" / "nobody wants war" arrogance and reinforcing the Inspector’s warning.',
    markSchemeKeywords: ['dramatic irony 1912 vs 1945', 'socialism vs capitalism', 'post-war welfare'],
    difficulty: 'Standard'
  },
  {
    id: 'elit-pc-1',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec B: Power & Conflict Poetry Anthology',
    paper: '8702/2',
    question: 'In Shelley’s Ozymandias, how does the broken sonnet form mirror the poem’s message about human tyranny?',
    options: [
      'Blending Petrarchan octave with unconventional Shakespearean/irregular rhyme decay mirrors how imperial authority and monument structure crumble beneath timeless desert sands',
      'Strictly regular heroic couplets celebrate the Pharaoh’s eternal empire',
      'Dramatic monologue voice celebrates military slaughter',
      'Free verse chaos imitates modern urban traffic'
    ],
    correctAnswerIndex: 0,
    explanation: 'Shelley sets up classical Petrarchan sonnet grandeur only to let the rhyme scheme fracture ("sands stretch far away"), reinforcing that art/nature outlasts transient political arrogance.',
    markSchemeKeywords: ['sonnet form decay', 'transient human power', 'nature outlasts tyranny'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'elit-pc-2',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec B: Power & Conflict Poetry Anthology',
    paper: '8702/2',
    question: 'In William Blake’s London, what does the metaphor "mind-forg\'d manacles" signify?',
    options: [
      'Citizens are psychologically imprisoned by oppressive institutional ideologies (Church, Monarchy, social despair) as well as physical poverty',
      'Blacksmiths in East London literally hammered iron chains inside prisons',
      'Soldiers willingly signed romantic war enlistment contracts',
      'River Thames merchants forged gold jewellery'
    ],
    correctAnswerIndex: 0,
    explanation: 'Blake blames psychological self-censorship enforced by Georgian institutions ("black\'ning Church", "palace walls") trapping Londoners in bleak resignation.',
    markSchemeKeywords: ['institutional oppression', 'psychological entrapment', 'Romantic critique'],
    difficulty: 'Standard'
  },
  {
    id: 'elit-lr-1',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec B: Love & Relationships / Worlds & Lives',
    paper: '8702/2',
    question: 'In Simon Armitage’s "Mother, any distance", what does the metaphor "Anchor. Kite." represent structurally and thematically?',
    options: [
      'The heavy full-stop caesura between the words captures the bittersweet contrast between maternal security (Anchor) and the son’s soaring independence (Kite)',
      'It indicates both characters are sailing across the English Channel',
      'It celebrates staying dependent inside the childhood home forever',
      'It portrays fierce sibling rivalry'
    ],
    correctAnswerIndex: 0,
    explanation: 'Combined with the sonnet’s rogue extra 15th line breaking symmetry, "Anchor. Kite." distils parental love torn between holding safe and letting go.',
    markSchemeKeywords: ['caesura tension', 'security vs independence', '15th line sonnet break'],
    difficulty: 'Standard'
  },
  {
    id: 'elit-unseen-1',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec C: Unseen Poetry & Comparison',
    paper: '8702/2',
    question: 'In Question 27.2 (8-mark Unseen Poetry comparison), what MUST be your exclusive analytical focus to finish cleanly in ~10 minutes?',
    options: [
      'Directly compare similarities/differences in POETIC METHODS (imagery, word choice, form, structure) and how they convey shared themes (zero AO3 history context needed!)',
      'Write four pages of Victorian historical biography on both poets',
      'Only describe what happens in Poem B without mentioning Poem A',
      'Copy out every stanza before writing'
    ],
    correctAnswerIndex: 0,
    explanation: 'Unseen Poetry Q27.2 carries 8 marks purely for comparing writers’ methods (AO2) side-by-side concisely — no AO3 marks exist!',
    markSchemeKeywords: ['AO2 methods comparison', '8 marks concise', 'zero AO3 context'],
    difficulty: 'Standard'
  },

  // =========================================================
  // AQA RELIGIOUS STUDIES A (8062: CHRISTIANITY & HINDUISM) — ALL 8 TOPICS
  // =========================================================
  {
    id: 'rs-cb-1',
    subjectId: 'rs',
    topic: 'Christianity: Beliefs & Teachings (Paper 1)',
    paper: '8062/13',
    question: 'In St Paul’s First Letter to the Corinthians (15:14), why is Jesus’ Resurrection foundational for Christians?',
    options: [
      '"If Christ has not been raised, our preaching is useless and so is your faith" — it proves Jesus conquered sin and death and guarantees eternal life',
      'It proves the Trinity consists of three separate, independent deities',
      'It teaches Christians never need to pray or repent',
      'It marks the physical destruction of Jerusalem'
    ],
    correctAnswerIndex: 0,
    explanation: 'Without physical Resurrection, the Crucifixion would signify defeat; rising on Easter Sunday authenticates Jesus as Son of God and offers believers hope of life after death.',
    markSchemeKeywords: ['1 Corinthians 15', 'victory over death', 'hope of eternal life'],
    difficulty: 'Standard'
  },
  {
    id: 'rs-cp-1',
    subjectId: 'rs',
    topic: 'Christianity: Practices & Festivals (Paper 1)',
    paper: '8062/13',
    question: 'What distinguishes Roman Catholic Eucharist (Mass) from Baptist/Reformed Holy Communion?',
    options: [
      'Catholics teach Transubstantiation (bread and wine literally become Christ’s body and blood), whereas Baptists view it symbolically in remembrance',
      'Catholics never celebrate Communion while Baptists hold Mass daily',
      'Baptists baptise infants during Communion',
      'Catholics exclude the Lord’s Prayer from liturgical worship'
    ],
    correctAnswerIndex: 0,
    explanation: 'Transubstantiation holds that the substance changes into the real presence of Christ; Reformed/Baptist churches treat bread and grape juice purely as a memorial obeying Luke 22:19.',
    markSchemeKeywords: ['Transubstantiation', 'real presence vs memorial', 'Luke 22:19'],
    difficulty: 'Standard'
  },
  {
    id: 'rs-hb-1',
    subjectId: 'rs',
    topic: 'Hinduism: Beliefs & Teachings (Paper 1)',
    paper: '8062/15',
    question: 'In the Chandogya Upanishad, what does the analogy of "salt dissolved in water" illustrate about Brahman?',
    options: [
      'Just as invisible dissolved salt permeates every drop of water, Nirguna Brahman pervades the entire universe and dwells within every Atman',
      'That coastal pilgrimage rivers must stay salty',
      'That Dvaita dualism separates Atman permanently from God',
      'That Karma evaporates after one human lifetime'
    ],
    correctAnswerIndex: 0,
    explanation: 'Though invisible to senses (Nirguna), Brahman’s divine presence underlies all cosmos and forms non-dual identity ("Tat Tvam Asi" — Advaita Vedanta) with the Atman.',
    markSchemeKeywords: ['Chandogya Upanishad', 'Advaita Vedanta', 'Brahman immanent'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'rs-hp-1',
    subjectId: 'rs',
    topic: 'Hinduism: Practices & Festivals (Paper 1)',
    paper: '8062/15',
    question: 'In Hindu worship, what is the spiritual meaning of "Darshan" in front of a Mandir or home Murti?',
    options: [
      'Reciprocal sacred seeing ("seeing and being seen by the divine"), using the consecrated Murti as a focal window to Brahman',
      'Worshipping a hollow stone statue instead of God',
      'Scattering cremated ashes into the Arabian Sea',
      'A silent Quaker meeting without imagery'
    ],
    correctAnswerIndex: 0,
    explanation: 'Hindus do NOT worship inanimate stone — during Darshan the consecrated Murti serves as a sacred focal point allowing intimate visual connection with Bhagavan.',
    markSchemeKeywords: ['sacred seeing', 'focal point not idol', 'Bhagavan'],
    difficulty: 'Standard'
  },
  {
    id: 'rs-ta-1',
    subjectId: 'rs',
    topic: 'Theme A: Relationships & Families (Paper 2)',
    paper: '8062/2A',
    question: 'Why does Roman Catholic teaching (Humanae Vitae) oppose artificial contraception within marriage?',
    options: [
      'It deliberately severs the unitive (love) and procreative (God-given purpose: "Be fruitful and increase") meanings of marital sex',
      'Because Catholic teaching forbids marriage itself',
      'Because Galatians 3:28 forbids family planning',
      'Because Hinduism bans natural rhythm methods'
    ],
    correctAnswerIndex: 0,
    explanation: 'Catholic natural law teaches sex must remain open to transmitting sacred human life; Anglican/Protestant & many Hindus permit contraception for responsible family wellbeing.',
    markSchemeKeywords: ['procreative purpose', 'Genesis 1:28', 'Humanae Vitae'],
    difficulty: 'Standard'
  },
  {
    id: 'rs-tb-1',
    subjectId: 'rs',
    topic: 'Theme B: Religion & Life (Paper 2)',
    paper: '8062/2A',
    question: 'Why do many Hindus reject both Abortion (outside extreme maternal danger) and Voluntary Euthanasia?',
    options: [
      'Both breach Ahimsa (non-harm to an Atman-bearing life) and forcibly cut short a soul’s karmic progress inside Samsara',
      'Because Hinduism teaches there is no afterlife or rebirth',
      'Because Genesis commands dominion over hospitals',
      'Because euthanasia is only permitted during Diwali'
    ],
    correctAnswerIndex: 0,
    explanation: 'Ahimsa + Karma teach that ending physical life intentionally harms the soul’s moral trajectory, though many Hindus distinguish switching off unnatural artificial life-support when recovery is impossible.',
    markSchemeKeywords: ['Ahimsa', 'Atman sanctity', 'karmic cycle Samsara'],
    difficulty: 'Standard'
  },
  {
    id: 'rs-td-1',
    subjectId: 'rs',
    topic: 'Theme D: Religion, Peace & Conflict (Paper 2)',
    paper: '8062/2A',
    question: 'How does the Bhagavad Gita perspective on war (Arjuna’s Kshatriya Dharma) contrast with Mahatma Gandhi’s modern Hinduism?',
    options: [
      'Krishna counsels warrior Arjuna to fulfil Kshatriya duty fighting righteous war against tyranny, whereas Gandhi championed absolute Ahimsa (Satyagraha) non-violent resistance',
      'Gandhi promoted nuclear weapons while Krishna promoted pacifism',
      'Both agree warfare for territorial wealth is blessed',
      'The Bhagavad Gita prohibits any self-defence'
    ],
    correctAnswerIndex: 0,
    explanation: 'Contrast is essential for Grade 9 12-markers: Hinduism contains both warrior-caste duty against evil (Bhagavad Gita) AND radical non-violence ("An eye for an eye leaves the whole world blind" — Gandhi).',
    markSchemeKeywords: ['Kshatriya Dharma', 'Bhagavad Gita vs Gandhi', 'Ahimsa Satyagraha'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'rs-te-1',
    subjectId: 'rs',
    topic: 'Theme E: Religion, Crime & Punishment (Paper 2)',
    paper: '8062/2A',
    question: 'According to the AQA specification, what are the THREE official aims of punishment, and which do most Christians prioritise?',
    options: [
      'Retribution, Deterrence, and Reformation — most Christians prioritise Reformation (helping the sinner repent & transform through Agape/forgiveness)',
      'Execution, Torture, and Exile — prioritising Exile',
      'Imprisonment, Fines, and Community Service',
      'Revenge, Surveillance, and Amnesty'
    ],
    correctAnswerIndex: 0,
    explanation: 'Remember: prisons/fines are FORMS of punishment, while Retribution, Deterrence, and Reformation are the three AIMS of punishment in AQA 8062!',
    markSchemeKeywords: ['Retribution Deterrence Reformation', 'Reformation + Christian Agape'],
    difficulty: 'Standard'
  },

  // =========================================================
  // AQA HISTORY (8145) — ALL 7 TOPICS
  // =========================================================
  {
    id: 'hist-ger-1',
    subjectId: 'history',
    topic: 'Paper 1A: Germany, 1890–1945 (Democracy & Dictatorship)',
    paper: '8145/1A',
    question: 'How did the Night of the Long Knives (June 1934) decisively secure Hitler’s absolute dictatorship?',
    options: [
      'By murdering Ernst Röhm and rival SA leaders, Hitler eliminated internal threat AND won the German Army (Reichswehr) oath of personal loyalty',
      'It passed the Emergency Decree right after the Reichstag burnt down',
      'It ended the 1923 Ruhr hyperinflation using the Rentenmark',
      'It forced Hindenburg to sign the Treaty of Versailles'
    ],
    correctAnswerIndex: 0,
    explanation: 'The German Army feared Röhm’s 3-million strong SA wanted to absorb them; purging SA leaders convinced the generals to swear total allegiance to Hitler as Führer two months later.',
    markSchemeKeywords: ['purge of SA & Ernst Röhm', 'Army oath of loyalty', 'June 1934'],
    difficulty: 'Standard'
  },
  {
    id: 'hist-opt-1',
    subjectId: 'history',
    topic: 'Paper 1A Opt: America 1920–1973 / Russia 1894–1945',
    paper: '8145/1A Opt',
    question: 'Which US Supreme Court ruling (1954) declared segregated public schools unconstitutional ("separate educational facilities are inherently unequal")?',
    options: ['Brown v. Board of Education (Topeka)', 'Plessy v. Ferguson', 'Roe v. Wade', 'Civil Rights Act 1968'],
    correctAnswerIndex: 0,
    explanation: 'Brown v. Board (1954), argued by Thurgood Marshall/NAACP, overturned 1896 Plessy "separate but equal" in education and sparked the Little Rock Nine crisis (1957).',
    markSchemeKeywords: ['Brown v Board 1954', 'desegregation', 'NAACP'],
    difficulty: 'Standard'
  },
  {
    id: 'hist-ww1-1',
    subjectId: 'history',
    topic: 'Paper 1B: Conflict & Tension: First World War, 1894–1918',
    paper: '8145/1B',
    question: 'Why did Germany’s Schlieffen Plan fail in August–September 1914, leading directly to four years of trench stalemate?',
    options: [
      'Unexpected Belgian & BEF resistance delayed Germany, while Russia mobilised in 10 days (forcing Moltke to divert German divisions East) before the Anglo-French stopped them at the Marne',
      'Because Britain deployed atomic weapons on the Western Front',
      'Because Italy launched an immediate amphibious invasion of Berlin',
      'Because the USA declared war on Germany on 4 August 1914'
    ],
    correctAnswerIndex: 0,
    explanation: 'Schlieffen assumed Russia would take 6 weeks to mobilise and Belgium wouldn’t fight. Both failed, supply lines stretched, and the BEF/French counterattack at the Marne forced trenches in the Race to the Sea.',
    markSchemeKeywords: ['Russian rapid mobilisation', 'Belgian/BEF delay', 'Battle of the Marne'],
    difficulty: 'Standard'
  },
  {
    id: 'hist-cold-1',
    subjectId: 'history',
    topic: 'Paper 1B Opt: Inter-War 1918–39 / Cold War 1945–72',
    paper: '8145/1B Opt',
    question: 'How did the Western Allies defeat Stalin’s Berlin Blockade (1948–49) without firing a single shot?',
    options: [
      'Through the 11-month Berlin Airlift ("Operation Vittles"), flying 2.3 million tons of coal and food into West Berlin until Stalin lifted the blockade in May 1949',
      'By tearing down the Berlin Wall with tanks in 1948',
      'By signing the Nazi-Soviet Pact in Warsaw',
      'By deploying nuclear missiles into Turkey immediately'
    ],
    correctAnswerIndex: 0,
    explanation: 'Truman rejected a risky armed convoy through Soviet territory; instead British/US planes landed every 60–90 seconds at Tempelhof/Gatow, turning Western diplomacy into a huge Cold War propaganda victory.',
    markSchemeKeywords: ['Berlin Airlift 1948–49', 'no armed confrontation', 'Stalin backed down'],
    difficulty: 'Standard'
  },
  {
    id: 'hist-med-1',
    subjectId: 'history',
    topic: 'Paper 2A: Britain: Health & the People, c1000–Present',
    paper: '8145/2A',
    question: 'What crucially differed between the 1848 Public Health Act and the 1875 Public Health Act?',
    options: [
      '1848 was purely OPTIONAL/permissive for local councils so most ignored it; 1875 was COMPULSORY, forcing councils to provide clean water, sewers, and Medical Officers of Health',
      '1848 created the NHS whereas 1875 abolished all hospitals',
      '1875 banned Edward Jenner’s smallpox vaccine',
      '1848 applied only after Pasteur published Germ Theory'
    ],
    correctAnswerIndex: 0,
    explanation: 'Between 1848 and 1875, John Snow (1854 Broad Street cholera pump), the 1858 Great Stink (Bazalgette sewers), Pasteur’s Germ Theory (1861), and 1867 working-class vote transformed Parliament from laissez-faire to compulsory action!',
    markSchemeKeywords: ['1848 optional vs 1875 compulsory', 'end of laissez-faire', 'clean water & sewers'],
    difficulty: 'Standard'
  },
  {
    id: 'hist-eliz-1',
    subjectId: 'history',
    topic: 'Paper 2B: Elizabethan England, c1568–1603',
    paper: '8145/2B',
    question: 'Why was Mary, Queen of Scots finally executed in February 1587 after 19 years of English captivity?',
    options: [
      'Walsingham’s spy network intercepted coded letters in the Babington Plot (1586) proving Mary explicitly consented to assassinating Elizabeth',
      'Because Mary personally commanded the 1588 Spanish Armada flagship',
      'Because the 1601 Poor Law outlawed Scottish nobles',
      'Because Elizabeth wanted to convert England back to Catholicism'
    ],
    correctAnswerIndex: 0,
    explanation: 'While Ridolfi (1571) and Throckmorton (1583) failed to convict Mary directly, Anthony Babington’s cipher letters trapped her explicitly backing regicide, leaving Elizabeth no political choice.',
    markSchemeKeywords: ['Babington Plot 1586', 'Walsingham ciphers', 'Elizabeth’s safety threat'],
    difficulty: 'Standard'
  },
  {
    id: 'hist-tech-1',
    subjectId: 'history',
    topic: 'Exam Technique: Sources, Interpretations & 16-Mark Essays',
    paper: '8145 Technique',
    question: 'On Paper 1A Germany Question 3 ("Which interpretation do you find more convincing..."), what earns ZERO marks if you include it?',
    options: [
      'Provenance evaluation ("Interpretation A is biased because a Nazi wrote it in 1960") — Q3 ONLY credits testing CONTENT against contextual knowledge!',
      'Using accurate dates and statistics from your historical knowledge',
      'Comparing both interpretations before concluding which explains more',
      'Identifying specific claims made inside each extract'
    ],
    correctAnswerIndex: 0,
    explanation: 'In AQA History P1A: Q2 ("Why might authors have different interpretations?") rewards Provenance; Q3 ("How convincing?") rewards CONTENT judged against your own contextual knowledge ONLY!',
    markSchemeKeywords: ['Q3 = content vs own knowledge', 'no provenance in Q3', 'provenance in Q2/Source Q2'],
    difficulty: 'Challenging (Grade 8-9)'
  },

  // =========================================================
  // EDEXCEL GERMAN (1GN0 HIGHER) — ALL 8 TOPICS
  // =========================================================
  {
    id: 'ger-t1-1',
    subjectId: 'german',
    topic: 'Theme 1: Identity, Culture & Personal World',
    paper: '1GN0 Higher',
    question: 'What is a classic false-friend translation trap for English speakers writing in German?',
    options: [
      '"bekommen" means TO RECEIVE (NOT to become = werden!); "Gift" means POISON (not present = das Geschenk!)',
      '"Freund" means enemy and "Bruder" means teacher',
      '"Handy" means manual worker in modern German',
      '"Schule" means shoe and "Buch" means bush'
    ],
    correctAnswerIndex: 0,
    explanation: 'Memorise Edexcel’s top false friends: bekommen = receive, werden = become; bald = soon (not bald = glatzköpfig); Gift = poison; Handy = mobile phone!',
    markSchemeKeywords: ['bekommen = receive', 'werden = become', 'false friends'],
    difficulty: 'Standard'
  },
  {
    id: 'ger-t2-1',
    subjectId: 'german',
    topic: 'Theme 2: Local Area, Holiday & Travel',
    paper: '1GN0 Higher',
    question: 'How do you translate "Last year we flew to Austria and stayed in a hotel" accurately in Perfekt tense?',
    options: [
      'Letztes Jahr sind wir nach Österreich geflogen und haben in einem Hotel übernachtet.',
      'Letztes Jahr haben wir nach Österreich geflogen und sind in einem Hotel übernachtet.',
      'Letztes Jahr wir sind nach Österreich gefliegt und haben in einem Hotel geübernachtet.',
      'Letztes Jahr waren wir nach Österreich geflogen.'
    ],
    correctAnswerIndex: 0,
    explanation: '1) Inversion after time phrase ("sind wir"). 2) Motion verb fliegen takes SEIN ("sind ... geflogen"). 3) übernachten starts with inseparable prefix über- → NO "ge-", auxiliary HABEN ("haben ... übernachtet")!',
    markSchemeKeywords: ['sein with motion geflogen', 'inversion sind wir', 'inseparable verb übernachtet'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'ger-t3-1',
    subjectId: 'german',
    topic: 'Theme 3: School Life & Studying',
    paper: '1GN0 Higher',
    question: 'Translate "You must not eat in the classroom" using the exact correct modal verb in German.',
    options: [
      'Man darf im Klassenzimmer nicht essen.',
      'Man muss im Klassenzimmer nicht essen.',
      'Man soll im Klassenzimmer kein essen.',
      'Man mag nicht im Klassenzimmer essen.'
    ],
    correctAnswerIndex: 0,
    explanation: 'CRITICAL distinction: "darf nicht" = MUST NOT (prohibition); "muss nicht" = DOES NOT HAVE TO (no obligation)!',
    markSchemeKeywords: ['darf nicht = must not', 'muss nicht = don’t have to'],
    difficulty: 'Standard'
  },
  {
    id: 'ger-t4-1',
    subjectId: 'german',
    topic: 'Theme 4: Future Aspirations, Study & Work',
    paper: '1GN0 Higher',
    question: 'Which sentence translates "I would like to work as an engineer" with 100% Higher grammatical accuracy?',
    options: [
      'Ich möchte als Ingenieur arbeiten.',
      'Ich möchte als ein Ingenieur arbeiten.',
      'Ich werde als eine Ingenieur arbeiten.',
      'Ich habe als Ingenieur arbeiten.'
    ],
    correctAnswerIndex: 0,
    explanation: 'German omits the indefinite article ("ein/eine") before professions after "sein", "werden", and "als"!',
    markSchemeKeywords: ['omit article before profession', 'als Ingenieur'],
    difficulty: 'Standard'
  },
  {
    id: 'ger-t5-1',
    subjectId: 'german',
    topic: 'Theme 5: International, Global & Lifestyle Issues',
    paper: '1GN0 Higher',
    question: 'What is the grammatical gender of the compound noun "Umweltschutz" (environmental protection) and why?',
    options: [
      'DER Umweltschutz (Masculine) — compound nouns ALWAYS inherit the gender of their LAST root word ("der Schutz")',
      'DIE Umweltschutz — inherits from the first word "die Umwelt"',
      'DAS Umweltschutz — all abstract nouns are neuter',
      'DIE plural Umweltschützen'
    ],
    correctAnswerIndex: 0,
    explanation: 'Every German compound noun inherits the gender and plural ending of its FINAL noun component: die Umwelt + DER Schutz → DER Umweltschutz.',
    markSchemeKeywords: ['last word determines gender', 'der Schutz → der Umweltschutz'],
    difficulty: 'Standard'
  },
  {
    id: 'ger-gr-tenses',
    subjectId: 'german',
    topic: 'Grammar: Tenses, Modals & Passive Voice (Higher)',
    paper: '1GN0 Higher',
    question: 'Spot the true German PASSIVE VOICE sentence (Higher):',
    options: [
      'Die neue Schule wird nächstes Jahr gebaut.',
      'Mein Bruder wird nächstes Jahr Medizin studieren.',
      'Wir wurden sehr müde nach dem Fußballspiel.',
      'Ich habe ein interessantes Buch gelesen.'
    ],
    correctAnswerIndex: 0,
    explanation: 'werden + INFINITIVE ("wird ... studieren") = Future Tense ("will study"); werden + PAST PARTICIPLE ("wird ... gebaut") = Passive Voice ("is being/will be built")!',
    markSchemeKeywords: ['werden + Partizip II = Passive', 'werden + Infinitiv = Future'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'ger-gr-wo',
    subjectId: 'german',
    topic: 'Grammar: Word Order, Clauses & Infinitives (Higher)',
    paper: '1GN0 Higher',
    question: 'Combine correctly with "Obwohl" at the START of the sentence: "Obwohl das Wetter kalt war, ___"',
    options: [
      'sind wir trotzdem im Park spazieren gegangen.',
      'wir sind trotzdem im Park spazieren gegangen.',
      'gegangen sind wir im Park spazieren.',
      'trotzdem wir im Park spazieren sind gegangen.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Because the fronted subordinate clause "Obwohl das Wetter kalt war," occupies Position 1, the main clause immediately obeys V2 Inversion ("Comma, Verb, Subject"): "...war, SIND WIR...".',
    markSchemeKeywords: ['Comma-Verb-Subject rule', 'V2 main clause after subordinate clause'],
    difficulty: 'Challenging (Grade 8-9)'
  },
  {
    id: 'ger-gr-cases',
    subjectId: 'german',
    topic: 'Grammar: Case System & Adjective Endings (Higher)',
    paper: '1GN0 Higher',
    question: 'Complete using a Higher Genitive preposition: "Trotz ___ (schlecht, das Wetter) spielen wir Tennis."',
    options: [
      'des schlechten Wetters',
      'dem schlechten Wetter',
      'das schlechte Wetter',
      'der schlechte Wetter'
    ],
    correctAnswerIndex: 0,
    explanation: '"Trotz" governs the Genitive case. Neuter "das Wetter" becomes "des Wetters" (note "-s" ending on neuter/masculine genitive nouns!), and the adjective takes "-en" → "Trotz des schlechten Wetters".',
    markSchemeKeywords: ['Genitive preposition trotz', 'des + -en + -(e)s'],
    difficulty: 'Challenging (Grade 8-9)'
  }
];
