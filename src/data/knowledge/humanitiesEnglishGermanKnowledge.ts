import { TopicKnowledge } from '../../types';

export const HUMANITIES_ENGLISH_GERMAN_KNOWLEDGE: TopicKnowledge[] = [
  // =========================================================
  // AQA ENGLISH LANGUAGE (8700) — 7 MODULES
  // =========================================================
  {
    id: 'englang-p1-q1-q2',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q1–Q2: Fiction Comprehension & Language Analysis',
    paper: 'Paper 1 (8700/1)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Q1 (4 marks, ~5 mins): Explicit & inferred detail retrieval (lines specified)',
      'Q2 (8 marks, ~12 mins): AO2 Language analysis (word classes, imagery, semantic fields, sentence forms)',
      'Grade 9 Zoom-in Technique: Connotations, Tone shifts & Writer’s Intentionality'
    ],
    summary:
      'Paper 1 Section A opens with an unseen 20th/21st-century fiction extract. Q1 demands crisp accuracy on ONLY the given line range; Q2 rewards perceptive AO2 language analysis over feature-spotting.',
    keyPoints: [
      'Q1 strict rule: ONLY extract evidence from inside the stated line numbers (lines outside earn 0 marks!). Short sentences quoting or paraphrasing are safest.',
      'Q2 Grade 8–9 structure: Topic sentence identifying tone/atmosphere → Embedded microscopic quote → Subject terminology (sibilance, semantic field of decay, dynamic verb) → Deep connotation analysis ("suggests... further implying...") → Writer’s effect on the reader.',
      'Never write "this makes the reader want to read on" — specify the precise emotional or cognitive effect (e.g. "evokes claustrophobic dread / amplifies the protagonist’s alienation").'
    ],
    formulasOrQuotes: [
      'AO2 Analysing Formula: What method + How (zoomed-in connotation) + Why (authorial effect)',
      'Q2 Timing Rule: Spend 10–12 minutes maximum; write 2–3 dense analytical paragraphs'
    ],
    workedExample: {
      title: 'Grade 9 AO2 Single-Word Zoom (Paper 1 Q2)',
      question: 'How does the writer use language in: "The wind clawed relentlessly at the shivering shutters"?',
      solution:
        'Through the zoomorphic dynamic verb "clawed", the writer personifies the wind as a predatory beast besieging human shelter. Paired with the adverb "relentlessly", it creates an oppressive semantic field of violent persistence, contrasted against the fragile, almost fearful "shivering" shutters to intensify the reader’s sense of imminent danger.'
    },
    examinerPitfalls: [
      'Feature spotting without analysis ("The writer uses a metaphor. This is a good image.").',
      'Quoting full 3-line sentences instead of embedding sharp 1–3 word micro-quotations.',
      'Drifting outside the printed line box specified in Q1 or Q2.'
    ],
    keywords: ['paper 1 q1', 'paper 1 q2', 'fiction language', 'semantic field', 'connotation', 'imagery', 'ao2', 'english language']
  },
  {
    id: 'englang-p1-q3',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q3: Structural Analysis (Whole Text)',
    paper: 'Paper 1 (8700/1)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'AO2 Structural shifts: Wide panoramic focus → Narrow zoom-in',
      'Openings (in media res), Turning points (volta / climax), Cyclical endings',
      'Juxtaposition, Foreshadowing, Pace acceleration/deceleration & Dialogue shifts'
    ],
    summary:
      'Question 3 (8 marks) assesses WHOLLY structural choices across the entire source — NOT individual word meanings! Track how the writer acts like a film camera moving the reader’s focus from start to finish.',
    keyPoints: [
      'Think of the extract in 3 acts: Beginning (how does the writer establish setting/character?), Middle (where does focus shift — external→internal, calm→chaotic, weather→dialogue?), Ending (resolution, cliffhanger, cyclical echo?).',
      'Always use structural terminology: spatial shift, temporal flashback/prolepsis, narrative perspective zoom, pace acceleration through dialogue/short sentences, motif repetition.',
      'Ask WHY now? ("By introducing the flashback immediately after the argument, the writer delays tension while explaining the character’s motive...")'
    ],
    formulasOrQuotes: [
      'Structural Lens: Start (Macro/Establish) → Shift (Zoom/Pivot/Contrast) → End (Climax/Echo)',
      'Zero marks for zooming in on adjectives or similes in Q3 — stay strictly structural!'
    ],
    workedExample: {
      title: 'Paper 1 Q3 Structural Paragraph Template',
      question: 'How has the writer structured the text to interest you as a reader?',
      solution:
        'At the outset, the writer establishes an expansive external focus on the misty moorland, situating the character in serene isolation. Midway through paragraph three, the narrative perspective abruptly narrows to an internal focus on racing thoughts as footsteps interrupt, compressing the pace and pivoting the reader’s curiosity from tranquil landscape to immediate psychological threat.'
    },
    examinerPitfalls: [
      'Analysing language devices (similes/verbs) in Q3 — examiners cannot credit language analysis here!',
      'Using vague phrases like "the structure flows well" or "the cliffhanger makes us want to read on".'
    ],
    keywords: ['paper 1 q3', 'structure', 'structural analysis', 'focus shift', 'cyclical', 'foreshadowing', 'in media res', 'juxtaposition', 'pacing']
  },
  {
    id: 'englang-p1-q4',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q4: Critical Evaluation of Fiction',
    paper: 'Paper 1 (8700/1)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'AO4 Evaluation (20 marks, ~25 mins): Responding critically to a reviewer’s statement',
      'Balancing nuanced agreement ("Whilst X initially invites sympathy, the writer subtly undermines...")',
      'Synthesising BOTH language AND structure as deliberate writer’s methods supporting your evaluation'
    ],
    summary:
      'Worth half of Paper 1 Section A (20 marks!), Q4 demands a sustained, critical personal judgement evaluating HOW effectively the writer crafts the statement’s effect using BOTH language and structure.',
    keyPoints: [
      'Start with a clear, nuanced thesis directly addressing the prompt statement (e.g. "I largely agree that the writer creates overwhelming tension, although this is deliberately punctuated by fleeting moments of dark humour...").',
      'Evaluative verbs score Level 4 (16–20/20): successfully crafts, masterfully juxtaposes, effectively underscores, subverts, intensifies, ironically reveals.',
      'Combine BOTH language methods (lexical choices/imagery) AND structural methods (foreshadowing/pacing/perspective) within every paragraph.'
    ],
    formulasOrQuotes: [
      'AO4 Mantra: Judgements + Judicious Evidence + Writer’s Methods (Language + Structure)',
      'Address BOTH halves of a two-part statement!'
    ],
    workedExample: {
      title: 'Addressing a Two-Part Q4 Statement',
      question: 'Statement: "The character seems foolish at first, yet we end up admiring their courage." To what extent do you agree?',
      solution:
        'Paragraphs 1–2 evaluate early comic naivety (hyperbolic dialogue, chaotic short sentences); Paragraphs 3–4 examine the structural shift toward quiet resolve during the storm, concluding with an evaluative judgement comparing both phases of the extract.'
    },
    examinerPitfalls: [
      'Only answering ONE half of a two-part Q4 prompt statement.',
      'Writing outside the specified line numbers (usually lines 20 to the end!).',
      'Summarising plot events instead of evaluating the WRITER’S deliberate craft.'
    ],
    keywords: ['paper 1 q4', 'evaluation', 'ao4', 'to what extent', 'critical evaluation', 'writer methods']
  },
  {
    id: 'englang-p1-q5',
    subjectId: 'english-lang',
    topic: 'Paper 1 Q5: Descriptive & Narrative Writing',
    paper: 'Paper 1 (8700/1)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'AO5 Content & Organisation (24 marks): Cyclical structure, sensory drop-in/zoom-in, Extended metaphor/motif',
      'Show-Don’t-Tell techniques & Restraining melodrama ("less plot, richer atmosphere!")',
      'AO6 Technical Accuracy (16 marks): Semicolons, colons, dashes, minor sentences, ambitious vocabulary'
    ],
    summary:
      'Question 5 carries 40 marks — 25% of the entire English Language GCSE! Top-band Grade 9 scripts write tight, atmospheric vignettes with one central extended motif, varied syntax rhythm, and immaculate punctuation.',
    keyPoints: [
      'Quality over sprawling plot: A focused 6-paragraph piece zooming across 15 minutes outperforms a rushed 4-page action epic every single time.',
      '4-Part Cyclical Architecture: (1) Atmospheric wide drop-in (weather/motif), (2) Zoom onto detail/contrast, (3) Internal tension shift / single pivotal moment, (4) Cyclical return echoing the opening motif shifted by tone.',
      'Checklist for 14–16/16 AO6 marks: 1 semicolon linking closely related clauses, 1 colon introducing a dramatic reveal, 1 em-dash pair, 1 deliberate single-sentence paragraph for pace impact!'
    ],
    formulasOrQuotes: [
      '40 Marks = 24 AO5 (Craft, Motif, Structure, Vocab) + 16 AO6 (SPaG, Sentence Variety)',
      'Rule of writing: Drop-in → Shift → Zoom → Resonate (Cyclical Motif)'
    ],
    workedExample: {
      title: 'Upgrading Telling into Show-Don’t-Tell',
      question: 'Upgrade: "He was very nervous waiting for the exam to begin."',
      solution:
        '"His thumb traced the brittle edge of the timetable in rhythmic, mechanical arcs; above him, the hall clock ticked like a slow pulse. Three deep breaths refused to steady his cold fingers."'
    },
    examinerPitfalls: [
      'Comma splicing ("The fog rolled in, everything went silent.") — ALWAYS separate independent clauses with a full stop, semicolon, or conjunction!',
      'Using thesaurus words inappropriately that clash in register or meaning.'
    ],
    keywords: ['paper 1 q5', 'creative writing', 'descriptive', 'narrative', 'ao5', 'ao6', 'cyclical structure', 'motif', 'semicolon']
  },
  {
    id: 'englang-p2-q1-q2',
    subjectId: 'english-lang',
    topic: 'Paper 2 Q1–Q2: Non-Fiction Synthesis & Summary',
    paper: 'Paper 2 (8700/2)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Q1 (4 marks): Shade 4 True statements out of 8 (careful close reading)',
      'Q2 (8 marks, AO1): Synthesising & Inferring differences/similarities between Source A (Modern) & Source B (19th Century)',
      'SQI Method: Statement → Quotation → Inference ("This implies...") — ZERO language analysis!'
    ],
    summary:
      'Paper 2 Section A compares two non-fiction sources from different eras (one modern, one 19th-century). Question 2 rewards PERCEPTIVE INFERENCE (reading between the lines), NOT language feature analysis.',
    keyPoints: [
      'Q2 Golden Rule: DO NOT analyse metaphors or adjectives in Q2! You are tested strictly on AO1 (identifying details AND making clever inferences across BOTH sources).',
      'Write 2 comparative SQI paragraphs: Quote from Source A + deep inference about what it suggests → Comparative connective ("Whereas / Conversely / Similarly...") → Quote from Source B + deep inference.',
      'Always stick strictly to the FOCUS noun in the question (e.g. "differences in the writers’ BEHAVIOUR" or "differences in the BOATS" — don’t compare food if the prompt asked about boats!).'
    ],
    formulasOrQuotes: [
      'Q2 SQI Pattern: Point on Topic → Quote Source A → "From this we can infer..." → Whereas Source B Quote → Comparative Inference',
      'Q2 = AO1 Synthesis & Inference ONLY (save AO2 language methods for Q3 & Q4!)'
    ],
    workedExample: {
      title: 'Inferential Comparison (Paper 2 Q2 Grade 9)',
      question: 'Summarise the differences between children’s leisure experiences in Source A and Source B.',
      solution:
        'In Source A, children’s play is tightly choreographed with "structured coding academies", from which we can infer modern childhood is anxiously curated toward future careers. By contrast, Source B’s Victorian street urchins race barefoot over "cobbles slick with river mud", implying stark socio-economic neglect yet resilient, fiercely autonomous camaraderie.'
    },
    examinerPitfalls: [
      'Writing AO2 language analysis ("uses a simile...") in Q2 — earns zero extra credit!',
      'Retelling details literally without offering perceptive "between-the-lines" inferences.'
    ],
    keywords: ['paper 2 q1', 'paper 2 q2', 'synthesis', 'summary', 'inference', 'non fiction', 'sqi', 'ao1']
  },
  {
    id: 'englang-p2-q3-q4',
    subjectId: 'english-lang',
    topic: 'Paper 2 Q3–Q4: Language & Comparing Viewpoints',
    paper: 'Paper 2 (8700/2)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Q3 (12 marks, AO2): Rhetorical & persuasive language analysis of one source (hyperbole, irony, anecdote, tricolon)',
      'Q4 (16 marks, AO3): Comparing BOTH writers’ attitudes/perspectives AND HOW methods convey them across eras',
      'Tracking subtle tone shifts (e.g. sarcastic amusement shifting to righteous indignation)'
    ],
    summary:
      'Q3 asks how non-fiction language persuades or stirs emotion; Q4 asks how BOTH writers feel (attitude/perspective), why they differ (era/audience), and which rhetorical methods showcase those feelings.',
    keyPoints: [
      'Q4 requires THREE ingredients in every paragraph: (1) Both writers’ clear ATTITUDE/TONE (critical, nostalgic, sardonic, indignant, reverent), (2) Sharp COMPARISON, (3) Specific WRITER’S METHODS with micro-quotes from BOTH texts!',
      'Notice tonal shifts INSIDE a single source: a 19th-century writer might open with condescending Victorian propriety before ending with genuine awe.',
      'Contrast historical context cleanly without drifting into a history essay: link audience and form (e.g. a modern Guardian opinion column vs a 1890s formal diary entry).'
    ],
    formulasOrQuotes: [
      'Q4 AO3 Equation: Attitude/Perspective (A vs B) + Method + Quote + Effect/Context',
      'High-value Tone Words: Scornful, Reverent, Melancholic, Pragmatic, Indignant, Stoic, Sardonic'
    ],
    workedExample: {
      title: 'Grade 9 AO3 Comparative Paragraph (Paper 2 Q4)',
      question: 'Compare how the writers convey their different perspectives on train travel.',
      solution:
        'While Source A adopts a wistful, romanticised perspective, employing extended light imagery as the carriages "glide like lanterns through velvet valleys" to celebrate nostalgia, Source B conveys visceral Victorian terror. Using aggressive plosive alliteration ("clattering, choking pistons") and medical lexicon, Source B frames the locomotive as an unnatural mechanical monster invading rural sanity.'
    },
    examinerPitfalls: [
      'Writing about WHAT happens instead of HOW the writers’ ATTITUDES differ in Q4.',
      'Analysing Source A for two pages and tacking on two hurried lines about Source B!'
    ],
    keywords: ['paper 2 q3', 'paper 2 q4', 'comparing viewpoints', 'perspectives', 'tone', 'attitude', 'rhetoric', 'ao3']
  },
  {
    id: 'englang-p2-q5',
    subjectId: 'english-lang',
    topic: 'Paper 2 Q5: Transactional & Persuasive Writing',
    paper: 'Paper 2 (8700/2)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      '5 Forms: Formal Letter, Speech, Newspaper/Magazine Article, Essay, Leaflet Text',
      'Aristotelian Triad: Ethos (credibility), Logos (logic/statistics), Pathos (empathy/urgency)',
      'Counter-argument & Rebuttal Paragraph + Cyclical rhetorical ending'
    ],
    summary:
      'Paper 2 Question 5 tests purposeful, persuasive non-fiction writing for a defined audience and form. Grade 9 responses avoid exaggerated ranting — instead adopting measured authority, sharp wit, and dismantling counter-arguments cleanly.',
    keyPoints: [
      'Match form features immediately: Article (punchy Headline + Strapline), Formal Letter ("Dear Sir/Madam" → "Yours faithfully" or named → "Yours sincerely"), Speech (direct second-person audience hook & rhetorical cadence).',
      '5-Paragraph Master Persuasion Plan: (1) Hook anecdote / striking premise, (2) Logos argument + fabricated plausible expert stat, (3) Social/moral Pathos impact, (4) Acknowledge & DEMOLISH strongest counter-argument ("Critics invariably contend... Yet this shortsighted logic collapses when..."), (5) Call to action echoing opening hook.',
      'Technical accuracy (16/40 marks) demands complex syntax (fronted adverbials, colon lists, parenthetic dashes) without comma splices.'
    ],
    formulasOrQuotes: [
      'DAFORESTI + Sophistication: Ethos + Logos + Pathos + Counter-Argument Rebuttal + Anaphora',
      'Letter sign-off: Dear Sir/Madam → Yours faithfully | Dear Mr/Ms X → Yours sincerely'
    ],
    workedExample: {
      title: 'Constructing a Balanced Counter-Argument Paragraph',
      question: 'Show how to rebut opposition to banning smartphones in schools.',
      solution:
        '"Detractors routinely argue that phones foster emergency safety and independent time management. However, while connectivity has theoretical merit, empirical reality proves far starker: algorithmic notifications fracture teenage concentration every twelve minutes. Safeguarding wellbeing requires courage, not convenient compromises."'
    },
    examinerPitfalls: [
      'Using obviously fake slang or informal shouting ("OMG this is totally stupid!!!") — keep tone sophisticated and authoritative.',
      'Forgetting form conventions (writing an essay instead of addressing listeners in a speech).'
    ],
    keywords: ['paper 2 q5', 'transactional writing', 'persuasive', 'speech', 'article', 'letter', 'ethos', 'logos', 'pathos', 'counter argument', 'rhetoric']
  },

  // =========================================================
  // AQA ENGLISH LITERATURE (8702) — 6 MODULES
  // =========================================================
  {
    id: 'englit-shakespeare',
    subjectId: 'english-lit',
    topic: 'Paper 1 Sec A: Shakespeare (Macbeth / Romeo & Juliet)',
    paper: 'Paper 1 (8702/1)',
    tierFocus: 'Untiered Spec',
    requiredPracticalOrText: 'Set Play: Macbeth (or Romeo & Juliet / Merchant of Venice / Tempest)',
    subtopics: [
      'Macbeth: Regicide, Divine Right of Kings, Vaulting Ambition, Hamartia, Guilt & Lady Macbeth',
      'Macbeth Context (AO3): King James I, Daemonologie, Gunpowder Plot (1605), Patriarchal expectations',
      'Romeo & Juliet: Courtly vs passionate love, Patriarchy & Honour culture, Fate vs Free Will, Dramatic irony',
      'Extract-to-Whole Essay Craft: Conceptual thesis + Language/Structural zoom + Contextual weave'
    ],
    summary:
      'Paper 1 Section A (30 marks + 4 SPaG) asks an extract-to-whole question on your studied Shakespeare play. Grade 9 essays treat characters NOT as real people, but as deliberate dramatic CONSTRUCTS built by Shakespeare to warn or challenge his audience.',
    keyPoints: [
      'Conceptual Thesis: Always explain WHY Shakespeare constructed the character’s trajectory as a warning to a Jacobean/Elizabethan audience (e.g. Macbeth as cautionary tragedy for James I after the 1605 Gunpowder Plot confirming regicide unravels Cosmic Great Chain of Being).',
      'Macbeth Essential Quotes: "Stars, hide your fires; Let not light see my black and deep desires"; "Look like th\' innocent flower, But be the serpent under \'t"; "Full of scorpions is my mind"; "Will all great Neptune\'s ocean wash this blood clean from my hand?"; "Out, damned spot!"; "Tomorrow, and tomorrow, and tomorrow... a tale told by an idiot".',
      'Romeo & Juliet Essential Quotes: "star-cross\'d lovers"; "It is the east, and Juliet is the sun"; "My only love sprung from my only hate!"; "O, I am fortune\'s fool!"; "hang, beg, starve, die in the streets".'
    ],
    formulasOrQuotes: [
      'Macbeth Key Concepts: Regicide | Great Chain of Being | Equivocation | Tragic Anagnorisis & Hubris',
      'AQA Lit Essay Ratio: ~50% deep analysis of the printed extract + ~50% key moments from across the whole play'
    ],
    workedExample: {
      title: 'Grade 9 Thesis + Micro-Analysis on Guilt in Macbeth',
      question: 'Starting with this speech ("Will all great Neptune\'s ocean..."), explore how Shakespeare presents guilt in Macbeth.',
      solution:
        'Shakespeare presents guilt as an inescapable psychological contagion that punishes regicidal tyranny long before political justice arrives. The hyperbolic Classical allusion to "great Neptune’s ocean" coupled with the visceral contrast of turning green seas "one red" dramatises the permanent cosmic stain of murdering God’s anointed king, foreshadowing Lady Macbeth’s own tragic inversion by Act 5 Scene 1 where "all the perfumes of Arabia" similarly fail to cleanse her sanity.'
    },
    examinerPitfalls: [
      'Only writing about the printed extract — you are capped low if you omit moments from elsewhere in the play!',
      'Bolting on "AO3 facts" mechanically ("In 1606 women had no rights...") instead of weaving context organically into why Shakespeare used a metaphor.'
    ],
    keywords: ['macbeth', 'shakespeare', 'romeo and juliet', 'lady macbeth', 'regicide', 'ambition', 'guilt', 'supernatural', 'jacobean', 'great chain of being', 'ao3']
  },
  {
    id: 'englit-19th-century-novel',
    subjectId: 'english-lit',
    topic: 'Paper 1 Sec B: 19th-Century Novel (Jekyll & Hyde / Christmas Carol)',
    paper: 'Paper 1 (8702/1)',
    tierFocus: 'Untiered Spec',
    requiredPracticalOrText: 'Set Novel: Jekyll & Hyde or A Christmas Carol (Dickens / Stevenson)',
    subtopics: [
      'Jekyll & Hyde: Duality of Human Nature, Victorian Repression & Respectability, Gothic Secrecy, Science vs Religion (Darwinism)',
      'A Christmas Carol: Social Inequality & Malthusian Economics, Christian Redemption, Generosity, Ghosts as Structural Catalysts',
      'Structural Framing: Epistolary / Multiple narrators (J&H) vs Stave musical allegory (ACC)'
    ],
    summary:
      'Paper 1 Section B pairs extract close reading with whole-novel thematic mastery across Victorian Gothic duality (Stevenson) or moral social reform (Dickens).',
    keyPoints: [
      'Jekyll & Hyde Key Quotes: "ape-like fury" & "trampled calmly" (oxymoron + Darwinian regression anxieties); "man is not truly one, but truly two"; "troglodytic"; "aura of queer mustiness"; "Satan\'s signature". Utterson represents repressed Victorian gentlemen desperate to hide scandal.',
      'A Christmas Carol Key Quotes: "Solitary as an oyster" (simile suggesting buried pearl of warmth); "Are there no prisons? Are there no workhouses?" (condemning Malthusian Poor Law indifference); "decrease the surplus population"; "Mankind was my business!"; "Ignorance" and "Want" (allegorical warning children).',
      'Notice structural contrast: In A Christmas Carol, Stave 1 mirrors Stave 5 identically ("I am as light as a feather, I am as happy as an angel") to celebrate Scrooge’s complete moral rebirth.'
    ],
    formulasOrQuotes: [
      'J&H Context: Victorian Gentlemanly Hypocrisy | Degeneration Theory (Darwin / Lombroso) | Fog & Labyrinthine Soho',
      'ACC Context: 1834 Poor Law Amendment Act | Malthusianism | Dickens’ Christian Philanthropic Allegory'
    ],
    workedExample: {
      title: 'Examining Stevenson’s Presentation of Victorian Duality',
      question: 'How does Stevenson use Hyde’s appearance to unsettle Victorian readers?',
      solution:
        'Stevenson describes Hyde with evolutionary regression imagery ("ape-like fury", "troglodytic"), tapping directly into post-Darwinian anxieties following On the Origin of Species (1859): the terrifying suspicion that primitive, uncivilised savagery is not external to civilised London gentlemen, but dormant within respectable men like Henry Jekyll himself.'
    },
    examinerPitfalls: [
      'Treating Scrooge or Jekyll literally without connecting to Dickens’ anti-capitalist Poor Law critique or Stevenson’s critique of Victorian moral hypocrisy.',
      'Using quotes inaccurately — remember even brief 2-word accurate embedded references score better than mangled long quotes!'
    ],
    keywords: ['jekyll', 'hyde', 'stevenson', 'duality', 'christmas carol', 'scrooge', 'dickens', 'victorian', 'malthusian', 'gothic', 'redemption']
  },
  {
    id: 'englit-modern-texts',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec A: Modern Texts (An Inspector Calls)',
    paper: 'Paper 2 (8702/2)',
    tierFocus: 'Untiered Spec',
    requiredPracticalOrText: 'Modern Drama: J.B. Priestley’s An Inspector Calls (or Blood Brothers / Lord of the Flies)',
    subtopics: [
      '1912 Setting vs 1945 Audience (Post-WWII NHS/Welfare State dramatic irony)',
      'Generational Divide (Arthur & Sybil Birling stubborn ego vs Sheila & Eric moral awakening)',
      'Capitalist Individualism ("a man has to mind his own business") vs Socialist Collective Responsibility ("members of one body")',
      'Dramatic Stagecraft: Lighting shift (pink/intimate → brighter/harder), Sound cues (sharp doorbell), Entrances/Exits'
    ],
    summary:
      'Worth 30 + 4 SPaG marks with NO printed extract! Matthew must select his own essay from two choices and argue from memorised textual evidence & stage directions how Priestley uses drama as a political morality play.',
    keyPoints: [
      'Priestley’s Structural Masterstroke: Set in 1912 (just before Titanic & WWI) yet first performed in 1945 (post-WWII). Every boast Mr Birling makes ("unsinkable, absolutely unsinkable", "nobody wants war") renders Edwardian capitalism foolish via stark dramatic irony.',
      'Arthur Birling quotes: "hard-headed practical man of business"; "lower costs and higher prices"; "unsinkable"; "like bees in a hive — community and all that nonsense".',
      'Sheila’s Arc: shifts from childish "Mummy"/"pretty?" to moral mouthpiece echoing the Inspector ("we really must stop these silly pretences", "between us we drove that girl to commit suicide").',
      'Inspector Goole ("ghoul" / omniscient socialist conscience): "We don’t live alone. We are members of one body. We are responsible for each other... taught in fire and blood and anguish."'
    ],
    formulasOrQuotes: [
      'Stagecraft Alert: Always analyse Priestley’s italicised OPENING STAGE DIRECTIONS ("pink and intimate" → "brighter and harder")!',
      'Birling’s Dramatic Irony (1912 vs 1945): Titanic sank + Two World Wars proved him disastrously wrong!'
    ],
    workedExample: {
      title: 'How Priestley Presents Generational Change (Grade 9 Paragraph)',
      question: 'Explore how Priestley presents differences between the older and younger generations in An Inspector Calls.',
      solution:
        'Priestley constructs the younger Birlings, Sheila and Eric, as vehicles of post-war socialist optimism, starkly contrasted against the calcified selfishness of Arthur and Sybil. Whereas Arthur dismisses social unity as "nonsense", Sheila’s language rapidly mirrors the Inspector’s moral lexicon, acknowledging collective culpability. Through Sheila and Eric’s horrified defiance at the play’s climax, Priestley urges his 1945 audience to reject Edwardian class complacency and embrace the post-war welfare ethos.'
    },
    examinerPitfalls: [
      'Forgetting this is a PLAY (calling the "audience" the "reader", or forgetting to mention lighting/sound stagecraft and dramatic irony!).',
      'Spending 80% of the essay retelling the plot chain of who sacked/abused Eva Smith instead of answering WHY Priestley shaped those events.'
    ],
    keywords: ['inspector calls', 'priestley', 'birling', 'sheila', 'inspector goole', 'socialism', 'capitalism', 'dramatic irony', 'stage directions', 'eva smith', 'generational']
  },
  {
    id: 'englit-power-conflict',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec B: Power & Conflict Poetry Anthology',
    paper: 'Paper 2 (8702/2)',
    tierFocus: 'Untiered Spec',
    requiredPracticalOrText: '15 Poems: Ozymandias, London, Prelude, Last Duchess, Charge, Exposure, Storm, Bayonet, Remains, Poppies, War Photographer, Tissue, Emigrée, History, Kamikaze',
    subtopics: [
      'Power of Humans / Tyranny / Pride: Ozymandias, My Last Duchess, London, Checking Out Me History, Tissue',
      'Power of Nature vs Human Insignificance: The Prelude, Storm on the Island, Exposure, Kamikaze',
      'Reality, Trauma & Guilt of War: Exposure, Charge of the Light Brigade, Bayonet Charge, Remains, War Photographer, Poppies',
      'Loss of Identity & Conflict: The Emigrée, Checking Out Me History, Kamikaze, Tissue',
      'Form & Structure Comparison: Sonnet breaks, Dramatic Monologue, Blank Verse, Ballad rhythm, Rhyme vs Free Verse'
    ],
    summary:
      'Section B prints ONE anthology poem and asks you to compare how poets present a theme (e.g. power, war reality, memory, nature) in THAT poem and ONE chosen poem from memory. Compare ideas AND poetic methods/forms throughout!',
    keyPoints: [
      'High-value pairings ready for any question:\n• Tyranny/Power abuse: Ozymandias + My Last Duchess (sonnet decay of empire vs dramatic monologue controlling ego)\n• Brutal futility of War: Exposure ("But nothing happens", harsh nature kills more than bullets) + Bayonet Charge / Remains (PTSD "blood-shadow stays on the street")\n• Institutional Power & Oppression: London ("mind-forg\'d manacles", Blake’s critique of Church/State) + Checking Out Me History ("Dem tell me", oral rhythm reclaiming erased Black history)\n• Inner Conflict / Identity / Memory: Kamikaze (honour vs family nature) + The Emigrée / War Photographer.',
      'Always integrate Form & Structure alongside Language: e.g. Browning’s relentless enjambment & single unbroken stanza in My Last Duchess mirrors the Duke’s tyrannical dominance over speech; Owen’s ABBAC half-rhyme ("snow-dazed/silent/happens") mimics monotonous freezing exhaustion.'
    ],
    formulasOrQuotes: [
      'Compare Ideas + Form/Structure + Language in EVERY paragraph (Alternating A→B→A→B works best!)',
      'Must-know micro-quotes: "sneer of cold command" | "mind-forg\'d manacles" | "huge and mighty forms" | "Will\'t please you look at her?" | "merciless iced east winds that knive us" | "his bloody life in my bloody hands" | "spools of suffering"'
    ],
    workedExample: {
      title: 'Top-Band Anthology Comparison Pairing',
      question: 'Compare how poets present the effects of conflict in Remains and Exposure.',
      solution:
        'Both Armitage and Owen strip war of propagandistic glory, yet whilst Owen foregrounds physical endurance against tyrannical winter ("merciless iced east winds that knive us"), Armitage explores enduring psychological PTSD back on civilian streets ("his bloody life in my bloody hands"). Formally, Owen’s suffocating cyclic refrain "But nothing happens" traps soldiers in static despair, whereas Armitage’s abrupt conversational enjambment dissolves into fragmented short stanzas reflecting an unravelling mind.'
    },
    examinerPitfalls: [
      'Writing two completely separate mini-essays with zero integrated comparative connectives ("Similarly", "Conversely", "In stark contrast").',
      'Comparing poems purely on content without comparing FORM, RHYTHM, and POETIC METHODS.'
    ],
    keywords: ['poetry', 'power and conflict', 'ozymandias', 'london', 'my last duchess', 'exposure', 'remains', 'bayonet charge', 'kamikaze', 'war photographer', 'tissue', 'emigree', 'prelude']
  },
  {
    id: 'englit-love-worlds',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec B: Love & Relationships / Worlds & Lives',
    paper: 'Paper 2 (8702/2)',
    tierFocus: 'Untiered Spec',
    requiredPracticalOrText: 'Optional Anthology Clusters (15 Poems per Cluster)',
    subtopics: [
      'Love & Relationships: Romantic passion & yearning (Sonnet 29, Love’s Philosophy, Letters from Yorkshire, Winter Swans)',
      'Love & Relationships: Dark possessiveness & loss (When We Two Parted, Porphyria’s Lover, Neutral Tones, The Farmer’s Bride)',
      'Love & Relationships: Parent-Child bonds & growing apart (Follower, Walking Away, Before You Were Mine, Eden Rock, Mother Any Distance, Climbing My Grandfather)',
      'Worlds & Lives: Migration, heritage, ecology & belonging (Lines Written in Early Spring, England in 1819, With Birds You’re Never Lonely)'
    ],
    summary:
      'For Love & Relationships or Worlds & Lives candidates, AQA assesses the identical AO1/AO2/AO3 comparative framework — linking thematic bonds across time/generations to sonnet shifts, dramatic monologues, and natural symbolism.',
    keyPoints: [
      'Parent-child turning points: Walking Away ("a winged seed loosened from its parent stem") pairs powerfully with Mother, any distance ("anchor. Kite.") or Follower ("stumbling behind me").',
      'Dark possessiveness & bitter distance: Compare Browning’s chilling dramatic monologue Porphyria’s Lover with Hardy’s bleak monochrome imagery in Neutral Tones ("Your smile was the deadest thing").'
    ],
    formulasOrQuotes: [
      'Mother, Any Distance: "Anchor. Kite." (caesura mimics tension vs liberation)',
      'Walking Away: "like a winged seed loosened from its parent stem"'
    ],
    workedExample: {
      title: 'Comparing Parent-Child Separation',
      question: 'Compare how distance in family relationships is presented in Mother, any distance and Walking Away.',
      solution:
        'Both Armitage and Day-Lewis employ natural and domestic metaphors of physical tethering ("Anchor. Kite." vs "satellite/wrenched from its orbit") to mourn yet accept inevitable parental separation. Armitage’s breaking of strict Petrarchan sonnet conventions via a rogue 15th line symbolises the child’s step beyond maternal reach toward "an endless sky".'
    },
    examinerPitfalls: [
      'Answering on a poem from Power & Conflict if your school entered Love & Relationships (only compare two poems from YOUR studied cluster!).'
    ],
    keywords: ['love and relationships', 'worlds and lives', 'porphyria', 'sonnet 29', 'neutral tones', 'walking away', 'follower', 'mother any distance']
  },
  {
    id: 'englit-unseen-poetry',
    subjectId: 'english-lit',
    topic: 'Paper 2 Sec C: Unseen Poetry & Comparison',
    paper: 'Paper 2 (8702/2)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      '27.1 (24 marks, ~35 mins): Deep solo analysis of an unseen poem (meaning, tone, imagery, stanza shifts)',
      '27.2 (8 marks, ~10 mins): Crisp methods comparison between Unseen Poem 1 & Unseen Poem 2',
      'Decoding unseen poetry rapidly: Title → First/Last line contrast → Volta shift → Metaphor + Form'
    ],
    summary:
      'Unseen Poetry tests pure independent reading agility (no AO3 historical context needed!). Notice 27.2 is ONLY worth 8 marks — never overwrite 27.2 at the expense of 27.1!',
    keyPoints: [
      'ZERO AO3 marks exist in Unseen Poetry — never invent historical background! Score comes entirely from AO1 (perceptive interpretation) + AO2 (writer’s methods).',
      '5-Minute Annotation Drill for 27.1: (1) What is literally happening + deeper metaphorical theme? (2) Notice ANY volta / mood shift across stanzas (e.g. stanzas 1–2 joyful, final stanza solitary); (3) Pick 3–4 juicy methods (diction, enjambment, caesura, rhyme break, extended imagery).',
      '27.2 (8 marks) Golden Formula: Write TWO focused comparative paragraphs ONLY comparing the SIMILARITIES/DIFFERENCES IN POETIC METHODS ("Both poets utilise natural imagery to convey... However, whereas Poet A employs strict quatrains..., Poet B uses fragmented free verse...").'
    ],
    formulasOrQuotes: [
      '27.1 (24 marks) = Theme + Tone Shifts + Language + Structural Choices (NO AO3 context!)',
      '27.2 (8 marks) = Compare HOW methods create meaning in 10 concise minutes!'
    ],
    workedExample: {
      title: '10-Minute 8-Mark Unseen Comparison Paragraph (27.2)',
      question: 'Both poems describe winter mornings. Compare the methods the poets use.',
      solution:
        'Whereas Poet A creates stillness through sustained visual personification ("frost drapes silent lace across the sill") and regular ABAB quatrains mirroring calm routine, Poet B employs harsh plosive alliteration ("cracked, brittle, biting gale") and erratic enjambment to force the reader to feel the frantic unpredictability of extreme cold.'
    },
    examinerPitfalls: [
      'Spending 25 minutes on 27.2 (only 8 marks!) and running out of time.',
      'Paraphrasing what the unseen poem says instead of analysing HOW the poet’s methods construct mood.'
    ],
    keywords: ['unseen poetry', '27.1', '27.2', 'poetic methods', 'volta', 'enjambment', 'caesura']
  },

  // =========================================================
  // AQA RELIGIOUS STUDIES A (8062: CHRISTIANITY & HINDUISM) — 8 MODULES
  // =========================================================
  {
    id: 'rs-christianity-beliefs',
    subjectId: 'rs',
    topic: 'Christianity: Beliefs & Teachings (Paper 1)',
    paper: 'Paper 1 (8062/13)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Nature of God (Omnipotent, Omnibenevolent, Just) & The Problem of Evil / Theodicies',
      'Oneness of God & The Trinity (Father, Son, Holy Spirit; Nicene Creed)',
      'Creation (Genesis 1–3 literal vs liberal, Role of the Word John 1:1 & Spirit)',
      'Incarnation ("The Word became flesh" John 1:14), Crucifixion, Resurrection & Ascension',
      'Sin (Original Sin), Salvation (Law, Grace, Spirit) & Atonement',
      'Afterlife & Eschatology (Resurrection, Judgement, Sheep & Goats Matthew 25, Heaven/Hell/Purgatory)'
    ],
    summary:
      'Paper 1 Christianity Beliefs demands pinpoint scriptural authority (John, Genesis, Luke, 1 Corinthians, Matthew 25) and contrasting conservative/literalist vs liberal Christian interpretations.',
    keyPoints: [
      'Trinity: One God in three distinct Persons (Father, Son, Holy Spirit) — NOT three separate gods (monotheism!).',
      'Incarnation & Atonement: God became fully human in Jesus so His sacrificial crucifixion atoned ("at-one-ment") for human sin, restoring humanity’s broken relationship with God.',
      'Resurrection (St Paul, 1 Cor 15:14): "If Christ has not been raised, our preaching is useless and so is your faith" — proves Jesus conquered sin and death and guarantees eternal life for believers.',
      'Two paths to Salvation: By Works/Faith + Sacraments (Catholic tradition; Parable of Sheep & Goats) vs Faith & Grace Alone (Protestant/Reformation emphasis: Ephesians 2:8–9).'
    ],
    formulasOrQuotes: [
      '"In the beginning was the Word, and the Word was with God..." (John 1:1) | "...became flesh" (John 1:14)',
      '"For God so loved the world that he gave his one and only Son..." (John 3:16)',
      'Parable of Sheep & Goats (Matthew 25): Care for hungry/poor/imprisoned = caring for Christ!'
    ],
    workedExample: {
      title: '12-Mark Evaluation Outline: Resurrection Necessity',
      question: '"The resurrection is the most important Christian belief." Evaluate (12 marks).',
      solution:
        '• FOR: Proves Jesus was divine Son of God; validates Atonement & victory over death; 1 Cor 15:14 states Christianity collapses without it; underpins Easter.\n• CONTRA: Without the Incarnation (John 1:14) or Crucifixion, there would be no sacrifice to rise from; Monotheism/Love ("Love thy neighbour") guides daily ethics more immediately.\n• JUDGEMENT: Weigh logically — Resurrection is the decisive climax confirming Jesus’ sacrifice worked.'
    },
    examinerPitfalls: [
      'Describing the Trinity as "three parts of God" or "three gods" — orthopraxy/theology insists on ONE God in three PERSONS.',
      'Omitting Christian diversity (e.g. fundamentalist 6-day literal Genesis vs liberal scientific Big Bang compatibility).'
    ],
    keywords: ['christianity beliefs', 'trinity', 'incarnation', 'atonement', 'salvation', 'resurrection', 'crucifixion', 'ascension', 'creation', 'problem of evil', 'heaven', 'hell']
  },
  {
    id: 'rs-christianity-practices',
    subjectId: 'rs',
    topic: 'Christianity: Practices & Festivals (Paper 1)',
    paper: 'Paper 1 (8062/13)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Liturgical (Catholic/Anglican fixed structure), Non-Liturgical & Informal/Charismatic Worship + Quakers',
      'Prayer (Set prayers e.g. Lord’s Prayer vs Informal extempore prayer)',
      'Sacraments: Infant Baptism vs Believer’s Baptism; Eucharist / Holy Communion (Transubstantiation vs Memorial)',
      'Pilgrimage: Lourdes (France — Marian healing shrine) vs Iona (Scotland — monastic simplicity)',
      'Festivals: Christmas (Incarnation) & Easter (Resurrection)',
      'Role of Church in Local Community (Food banks, Street Pastors) & Worldwide Mission, Evangelism, Reconciliation & Persecution'
    ],
    summary:
      'Christianity Practices tests denominational contrasts (Catholic vs Baptist vs Quaker) over worship, sacraments, and pilgrimage, alongside active Christian agape love in society.',
    keyPoints: [
      'Transubstantiation (Roman Catholic): bread & wine literally become body and blood of Christ. Baptist/Reformed Memorialism: symbolic act obeying "Do this in remembrance of me".',
      'Infant Baptism (Catholic/Anglican): cleanses Original Sin and welcomes baby into the Church. Believer’s Baptism (Baptist): full immersion only when old enough to consciously declare adult faith (follows Jesus’ own baptism in Jordan).',
      'Local Agape Action ("Faith without deeds is dead" James 2:17): Trussell Trust Food Banks and Street Pastors patrolling night streets offering non-judgemental aid.',
      'Reconciliation examples: Corrymeela (Northern Ireland) or Coventry Cathedral Cross of Nails after WWII.'
    ],
    formulasOrQuotes: [
      '"Faith by itself, if it is not accompanied by action, is dead." (James 2:17)',
      '"Do this in remembrance of me" (Luke 22:19)  |  Great Commission (Matthew 28:19)'
    ],
    workedExample: {
      title: 'Comparing Two Views on Eucharist (AQA 5-Mark)',
      question: 'Explain two contrasting ways Christians celebrate Holy Communion.',
      solution:
        '1. Roman Catholics celebrate Mass believing in Transubstantiation: through the priest’s consecration, the bread and wine become the literal body and blood of Christ (grace received).\n2. Baptists view Communion purely symbolically ("Do this in remembrance of me"), sharing bread and non-alcoholic grape juice roughly monthly as a community memorial rather than a miracle.'
    },
    examinerPitfalls: [
      'Writing "all Christians celebrate Eucharist every Sunday" — Quakers and Salvation Army do NOT practice water baptism or Eucharist sacraments!',
      'Mixing up Lourdes (Catholic pilgrimage to St Bernadette spring) and Iona (ecumenical Scottish retreat island).'
    ],
    keywords: ['liturgical', 'baptism', 'eucharist', 'transubstantiation', 'pilgrimage', 'lourdes', 'iona', 'street pastors', 'food bank', 'evangelism', 'persecution']
  },
  {
    id: 'rs-hinduism-beliefs',
    subjectId: 'rs',
    topic: 'Hinduism: Beliefs & Teachings (Paper 1)',
    paper: 'Paper 1 (8062/15)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Brahman (Ultimate Reality): Nirguna (without attributes) vs Saguna (with form), Antaryami (inner controller) & Bhagavan',
      'Tri-murti (Brahma Creator, Vishnu Preserver, Shiva Destroyer), Deities & Avatars (Rama, Krishna)',
      'Nature of Human Being: Atman (eternal soul), Advaita Vedanta (non-dual: Atman = Brahman) vs Dvaita (dualism)',
      'Maya (illusion), Samsara (cycle of rebirth), Karma (action & consequence) & Moksha (liberation)',
      '4 Purusharthas (Dharma, Artha, Kama, Moksha), Varnashrama Dharma (4 Varnas & 4 Ashramas/Life stages) & Tri-gunas (Sattva, Rajas, Tamas)',
      '4 Yogas / Paths to Moksha: Karma, Jnana, Raja (Astanga meditation) & Bhakti (loving devotion)'
    ],
    summary:
      'AQA Hinduism requires precise Sanskrit terms (Brahman, Atman, Samsara, Moksha, Varnashrama Dharma, Purusharthas, Tri-gunas) anchored in scripture (Upanishads, Bhagavad Gita) and Advaita vs Dvaita philosophy.',
    keyPoints: [
      'Nirguna vs Saguna Brahman: Nirguna Brahman transcends all form, gender, and time; Saguna Brahman manifests lovingly through personal deities (Krishna, Shiva, Lakshmi, Ganesha) so humans can focus Bhakti devotion.',
      'Salt-in-Water Analogy (Chandogya Upanishad): Just as salt dissolved in water becomes invisible yet permeates every drop, Brahman invisibly pervades the whole cosmos and forms the true inner self (Atman) of all beings.',
      'Dvaita (Madhva — Two waves in an ocean / Sugar vs Taster) vs Advaita (Shankara — "Tat Tvam Asi" / salt in water: Atman & Brahman are identical!).',
      'Sanatana Dharma (eternal moral duties like ahimsa/honesty) vs Varnashrama Dharma (duties relative to one’s varna vocation AND 4 life ashramas: Student, Householder, Forest-Dweller/Retiree, Renunciant Sannyasin).'
    ],
    formulasOrQuotes: [
      'Chandogya Upanishad: "Tat Tvam Asi" ("That thou art") & Salt in Water analogy',
      'Bhagavad Gita 2:22–23: Atman changes bodies like worn-out clothes; weapons cannot cut it',
      '4 Yogas: Karma (selfless action), Jnana (wisdom), Bhakti (devotion), Raja/Astanga (meditation)'
    ],
    workedExample: {
      title: 'How Belief in Karma & Atman Shapes Daily Hindu Action (5-Mark)',
      question: 'Explain how beliefs about Karma and Moksha influence a Hindu’s daily life.',
      solution:
        'Because every intentional action generates Karma shaping future rebirth in Samsara, Hindus strive to fulfil their Dharma selflessly (Karma Yoga) and show Ahimsa (non-violence) to all living beings containing an Atman. Furthermore, devotion (Bhakti) helps overcome Maya (attachment/illusion) to ultimately achieve Moksha and escape rebirth (Bhagavad Gita teachings on selfless duty).'
    },
    examinerPitfalls: [
      'Calling Hinduism simply "polytheistic" without explaining that mainstream Hindus view diverse deities as manifestations of ONE ultimate Brahman!',
      'Confusing Dharma (duty/righteousness) with Karma (causal law of moral action and consequence).'
    ],
    keywords: ['hinduism', 'brahman', 'atman', 'nirguna', 'saguna', 'trimurti', 'advaita', 'dvaita', 'samsara', 'karma', 'moksha', 'dharma', 'purushartha', 'varnashrama', 'yogas', 'maya']
  },
  {
    id: 'rs-hinduism-practices',
    subjectId: 'rs',
    topic: 'Hinduism: Practices & Festivals (Paper 1)',
    paper: 'Paper 1 (8062/15)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Worship: Puja (5-sense sensory offering), Arti (camphor flame blessing), Havan (fire sacrifice), Bhajan/Kirtan, Darshan (sacred seeing)',
      'Home Shrine vs Mandir worship + Murti imagery & Meditation (Dhyana / Mantra / Om)',
      'Pilgrimage: River Ganges (Varanasi / Haridwar), Kumbh Mela & Sacred places',
      'Festivals: Diwali (Festival of Lights — Rama & Sita / Lakshmi) & Holi (Spring/Colour — Prahlad/Holika & Radha-Krishna)',
      'Respect for the Environment, Cow Protection (Mother / Kamadhenu), Ahimsa & Charities (Dana / Seva / Food for Life)'
    ],
    summary:
      'Hinduism Practices explores sensory devotion (Darshan & Puja), key sacred pilgrimages along the Ganga, major celebratory festivals (Diwali & Holi), and practical Dharma through Ahimsa and Seva.',
    keyPoints: [
      'Murti is NOT an idol worshipped instead of God — it is a focal point consecrated to invite divine presence, allowing Darshan (seeing and being seen by the divine).',
      'Puja activates all 5 senses: Ringing bell (sound), Incense/flowers (smell), Arti lamp (sight), Applying kumkum/tilak mark (touch), Sharing blessed Prasad food (taste).',
      'Ganges & Varanasi: River goddess Ganga spiritually purifies sins; Hindus bathe in the ghats or scatter cremated ashes so the soul is aided toward Moksha.',
      'Ahimsa & Cow sanctity: Many Hindus practice vegetarianism (lacto-vegetarian — cows are protected/venerated for sustaining life through milk, ghee, and agricultural strength without taking life).'
    ],
    formulasOrQuotes: [
      '5-Sense Puja: Bell | Incense | Arti Flame | Tilak | Prasad (blessed food offering)',
      'Seva = Selfless service to others/community; Dana = Generous charitable giving'
    ],
    workedExample: {
      title: 'Significance of Mandir vs Home Shrine Worship (4-Mark)',
      question: 'Explain two contrasts between Hindu worship at a home shrine and at a Mandir.',
      solution:
        '1. Home shrine Puja is performed daily as an intimate family/individual ritual at any convenient hour, whereas Mandir visits are communal (often Sundays/festivals in the UK) with a Brahmin priest (pujari) ringing bells and leading congregational Arti and Bhajan singing.\n2. Home shrines typically focus on a family’s chosen personal deity (ishta-devata), whereas a Mandir houses multiple murtis across diverse Hindu traditions.'
    },
    examinerPitfalls: [
      'Referring to Murtis disrespectfully as "statues/idols of false gods" — always explain their symbolic role as a spiritual focal point for Brahman.',
      'Confusing Diwali (Autumn lights, Rama’s return, Lakshmi prosperity) with Holi (Spring colours, triumph of Prahlad’s devotion over Holika).'
    ],
    keywords: ['puja', 'arti', 'murti', 'darshan', 'mandir', 'varanasi', 'ganges', 'kumbh mela', 'diwali', 'holi', 'ahimsa', 'seva', 'dana', 'prasad']
  },
  {
    id: 'rs-theme-a',
    subjectId: 'rs',
    topic: 'Theme A: Relationships & Families (Paper 2)',
    paper: 'Paper 2 (8062/2A)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Human Sexuality (heterosexual/homosexual) & Sex before/outside marriage',
      'Contraception & Family Planning (Artificial vs Natural / Sacred Sanctity of Life)',
      'Nature & Purpose of Marriage, Cohabitation, Arranged vs Forced Marriage',
      'Divorce & Remarriage (Catholic annulment vs Protestant compassionate allowance; Hindu Vivaha Samskara)',
      'Nature of Families (Nuclear, Extended, Single-Parent) & Gender Equality / Prejudice'
    ],
    summary:
      'Paper 2 Thematic Studies require comparing TWO contrasting religious perspectives (e.g. Catholic vs Anglican/Liberal Christian, OR Christian vs Hindu) plus non-religious/humanist arguments where appropriate.',
    keyPoints: [
      'Contraception: Roman Catholic teaching (Humanae Vitae) rejects artificial contraception as blocking God’s natural purpose of procreation; Church of England & Hinduism broadly permit responsible family planning/contraception to protect mother/family wellbeing.',
      'Divorce: Catholics view marriage as an unbreakable sacrament ("What God has joined together, let no one separate" Mark 10:9; remarriage without annulment = adultery). Protestants & many Hindus allow divorce as a tragic last resort.',
      'Gender Equality: Traditional complementarity ("Wives, submit to your husbands" Eph 5:22; Laws of Manu) vs Egalitarian liberation ("There is neither Jew nor Gentile... male nor female, for you are all one in Christ Jesus" Galatians 3:28; equal Atman in every gender in Hinduism).'
    ],
    formulasOrQuotes: [
      '"Be fruitful and increase in number" (Genesis 1:28) | "no longer two, but one flesh" (Mark 10:8)',
      '"There is neither male nor female, for you are all one in Christ" (Galatians 3:28)'
    ],
    workedExample: {
      title: 'Evaluating Gender Roles in Religion (Theme A 12-Mark Plan)',
      question: '"Religious teachings perpetuate gender discrimination." Evaluate (12 marks).',
      solution:
        '• AGREE: Literal readings of Eph 5:22 ("wives submit") or excluding women from Catholic priesthood; historical Laws of Manu restrictions.\n• DISAGREE: Galatians 3:28 teaches radical equality; Anglican/Methodist female bishops & ministers; Hindu Shakti goddess worship reveres divine feminine power & Atman has no gender.\n• JUDGEMENT: Textual interpretations rather than core spiritual theology account for historical patriarchy.'
    },
    examinerPitfalls: [
      'Confusing Arranged Marriage (consensual family introductions, widely respected in Hinduism) with Forced Marriage (illegal coercion condemned by all major religions!).',
      'Remembering that in Paper 2 you MUST quote scriptural or religious reasons rather than purely secular opinions!'
    ],
    keywords: ['theme a', 'marriage', 'divorce', 'contraception', 'cohabitation', 'gender equality', 'sexuality', 'family']
  },
  {
    id: 'rs-theme-b',
    subjectId: 'rs',
    topic: 'Theme B: Religion & Life (Paper 2)',
    paper: 'Paper 2 (8062/2A)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Origins of the Universe (Big Bang vs Genesis literalist/compatible readings & Hindu cycles)',
      'Stewardship vs Dominion, Climate Change, Pollution & Use/Abuse of Animals (vegetarianism, animal testing)',
      'Origins of Human Life (Evolution vs Design)',
      'Abortion (Sanctity of Life vs Quality of Life, Pro-life vs Pro-choice)',
      'Euthanasia (Active vs Passive, Voluntary vs Non-voluntary, Hospices vs Assisted Dying)',
      'Death & Afterlife Beliefs'
    ],
    summary:
      'Theme B explores bioethics (abortion and euthanasia) and ecological ethics (dominion vs stewardship, animal experimentation, evolution vs creationism) across Christian, Hindu, and Humanist frameworks.',
    keyPoints: [
      'Sanctity of Life: All human life is sacred/God-given ("Before I formed you in the womb I knew you" Jeremiah 1:5; Hindu Ahimsa & Atman in every creature). Quality of Life: suffering or dignity can outweigh bare biological survival (Compassion / Situation Ethics "most loving thing").',
      'Dominion ("rule over the fish" Genesis 1:26) vs Stewardship ("work and take care of the garden" Genesis 2:15; Hindu Vasudhaiva Kutumbakam / Earth goddess Bhumi Devi).',
      'Hinduism on Abortion & Euthanasia: Generally rejects both under Ahimsa and disrupting Karma (prematurely cutting off the Atman’s karmic trajectory), though some Hindus allow exceptions to save the mother’s life or stop artificial life-prolongation.'
    ],
    formulasOrQuotes: [
      '"Before I formed you in the womb I knew you" (Jeremiah 1:5) | "Do not murder" (Exodus 20:13)',
      'Active Euthanasia (illegal in UK) vs Passive withdrawal of life support vs Hospice palliative care'
    ],
    workedExample: {
      title: 'Two Contrasting Christian Attitudes to Animal Testing (4-Mark)',
      question: 'Explain two contrasting religious beliefs about using animals for medical testing.',
      solution:
        '1. Many Christians permit essential medical testing on animals if suffering is minimised, arguing humans are uniquely made in God’s image (Genesis 1:27) and hold Dominion to save human lives.\n2. Other Christians (e.g. Quakers) and Hindus oppose animal testing due to Stewardship ("a righteous man cares for the needs of his animal" Proverbs 12:10) and Ahimsa (non-harm to sentient creatures carrying Atman).'
    },
    examinerPitfalls: [
      'Mixing up "Sanctity of Life" (life is sacred) with "Quality of Life" (happiness/freedom from pain) in Abortion/Euthanasia 12-markers!',
      'Using vague secular language without tying back to Karma/Ahimsa or Agape/Sanctity of Life.'
    ],
    keywords: ['theme b', 'abortion', 'euthanasia', 'sanctity of life', 'quality of life', 'stewardship', 'dominion', 'animal rights', 'evolution', 'big bang']
  },
  {
    id: 'rs-theme-d',
    subjectId: 'rs',
    topic: 'Theme D: Religion, Peace & Conflict (Paper 2)',
    paper: 'Paper 2 (8062/2A)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Peace, Justice, Forgiveness & Reconciliation + Reasons for War (Greed, Self-defence, Retaliation)',
      'Violent Protest, Terrorism & Holy War',
      'Christian Just War Theory (Thomas Aquinas: Jus ad Bellum & Jus in Bello)',
      'Hindu Perspectives on War (Kshatriya Dharma in Bhagavad Gita vs Gandhi’s Ahimsa Satyagraha)',
      'Nuclear Weapons & WMD (Deterrence vs Unacceptable indiscriminate casualties)',
      'Pacifism (Quakers / MLK Jr / Gandhi) & Religious Victims-of-War Aid (Christian Aid, Islamic Relief)'
    ],
    summary:
      'Theme D examines when violence can ever be justified, contrasting Aquinas’ Just War Theory and Arjuna’s Kshatriya Dharma in the Bhagavad Gita with absolute Quaker/Gandhian pacifism.',
    keyPoints: [
      'Just War Criteria (must know at least 5!): (1) Legitimate authority, (2) Just cause (never greed!), (3) Right intention (restore peace), (4) Last resort, (5) Reasonable chance of success, (6) Proportionality (minimal force), (7) Protect innocent civilians.',
      'Nuclear Weapons fail Just War theory on Proportionality and Innocent Protection — even Catholics who accept limited self-defence strongly oppose using WMD (though some debate nuclear deterrence).',
      'Pacifism quotes: Jesus "Blessed are the peacemakers" (Matt 5:9), "Turn the other cheek" (Matt 5:39), Quakers reject ALL war because "God is in every person". Compare with Gita: Krishna urges warrior Arjuna to fight a righteous war against tyranny as Kshatriya Dharma vs Gandhi’s modern non-violent Satyagraha!'
    ],
    formulasOrQuotes: [
      '"Blessed are the peacemakers" (Matt 5:9) | "All who draw the sword will die by the sword" (Matt 26:52)',
      'Gandhi: "An eye for an eye only ends up making the whole world blind" (Ahimsa & Satyagraha)'
    ],
    workedExample: {
      title: 'Why No Modern Nuclear War Can Satisfy Just War Theory',
      question: 'Explain why Christian Just War Theory rejects the use of nuclear weapons.',
      solution:
        'Just War rules strictly demand proportionality and discrimination (protecting non-combatant civilians). Nuclear weapons obliterate entire cities indiscriminately, inflict catastrophic generational radiation injury, and violate proportionality — making a nuclear war inherently unjust.'
    },
    examinerPitfalls: [
      'Claiming ALL Christians or ALL Hindus are absolute pacifists — state contrasting views (Just War / Kshatriya duty vs Quakers / Gandhi)!',
      'Confusing Holy War (commanded by religious authority for spiritual rewards) with Just War (secular-compatible ethical rules protecting civilians).'
    ],
    keywords: ['theme d', 'just war', 'pacifism', 'nuclear weapons', 'holy war', 'terrorism', 'aquinas', 'kshatriya', 'gandhi', 'quakers', 'reconciliation']
  },
  {
    id: 'rs-theme-e',
    subjectId: 'rs',
    topic: 'Theme E: Religion, Crime & Punishment (Paper 2)',
    paper: 'Paper 2 (8062/2A)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Good & Evil Intentions, Reasons for Crime (Poverty, Upbringing, Mental illness, Greed, Hate) & Types of Crime',
      '3 Aims of Punishment: Retribution, Deterrence & Reformation',
      'Treatment of Criminals: Prisons, Community Service & Corporal Punishment',
      'Forgiveness ("Seventy-seven times" Matt 18:22) & Restorative Justice',
      'The Death Penalty (Capital Punishment): Sanctity of Life vs "Eye for an eye" / Karma'
    ],
    summary:
      'Theme E explores justice, mercy, and the ethical purpose of punishment, culminating in balanced 12-mark debates on Forgiveness and Capital Punishment.',
    keyPoints: [
      '3 Aims of Punishment (AQA exam specifies these 3!): Retribution (payback matching severity), Deterrence (fear prevents others reoffending), Reformation (rehabilitate offender so they transform behaviour — MOST favoured by modern Christians & Buddhists/Hindus!).',
      'Christian Prison Ethos: "I was in prison and you came to visit me" (Matthew 25:36) + Hate the sin, love the sinner → prison reform & chaplaincy.',
      'Death Penalty Tension: Old Testament "Whoever sheds human blood, by humans shall their blood be shed" (Genesis 9:6) vs New Testament Jesus rejecting stoning ("Let any one of you who is without sin be the first to throw a stone" John 8:7), Sanctity of Life, risk of executing innocents, and removing chance for Reformation! Hinduism values Ahimsa & allows karmic growth rather than execution (though India retains it for rarest of rare crimes).'
    ],
    formulasOrQuotes: [
      'Jesus on Forgiveness: "Not seven times, but seventy-seven times" (Matt 18:22)',
      'Jesus on Judgement: "Let he who is without sin cast the first stone" (John 8:7) | Prison visits (Matt 25)'
    ],
    workedExample: {
      title: '12-Mark Evaluation Outline: Reformation vs Deterrence',
      question: '"Reformation should always be the primary aim of punishment." Evaluate (12 marks).',
      solution:
        '• AGREE: Embodies Christian Agape & Jesus’ forgiveness (Zacchaeus, Adulteress); cuts long-term reoffending rates; upholds dignity of every person made in Imago Dei; compatible with Hindu Karma/personal improvement.\n• DISAGREE: Victims require Retribution ("eye for an eye" justice proportional to harm); severe Deterrence protects wider public safety by discouraging violent crime.\n• CONCLUSION: Combined justice is ideal, yet Reformation yields lasting peace.'
    },
    examinerPitfalls: [
      'Confusing the 3 AQA Aims (Retribution, Deterrence, Reformation) with forms of punishment (prison, fine, community service)!',
      'Saying Christians completely ignore punishment when forgiving — forgiveness does NOT abolish earthly justice or accountability.'
    ],
    keywords: ['theme e', 'crime', 'punishment', 'retribution', 'deterrence', 'reformation', 'death penalty', 'capital punishment', 'forgiveness', 'corporal punishment']
  },

  // =========================================================
  // AQA HISTORY (8145) — 7 MODULES
  // =========================================================
  {
    id: 'hist-germany-1890-1945',
    subjectId: 'history',
    topic: 'Paper 1A: Germany, 1890–1945 (Democracy & Dictatorship)',
    paper: 'Paper 1 Section A (8145/1)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Kaiser Wilhelm II: Weltpolitik, Naval Laws, Growth of Socialism (SPD) & WWI impact',
      'Weimar Republic (1918–29): Treaty of Versailles, Spartacist/Kapp Putsches, 1923 Ruhr Crisis & Hyperinflation, Stresemann Golden Age (Dawes/Young Plans, Locarno)',
      'Rise of Nazis (1929–33): Wall Street Crash impact, SA intimidation, Goebbels propaganda, Backstairs Intrigue (Papen/Hindenburg)',
      'Consolidation of Dictatorship: Reichstag Fire (Feb 1933), Enabling Act (Mar 1933), Night of the Long Knives (Jun 1934), Führer (Aug 1934)',
      'Life in Nazi Germany: Economy (Schacht/Autarky), Women (Kinder, Küche, Kirche), Hitler Youth / Edelweiss Pirates, Jews/Nuremberg Laws/Kristallnacht, Terror (SS/Gestapo) & Churches (Confessing Church/Niemöller)'
    ],
    summary:
      'Paper 1 Section A assesses thematic causation, interpretation analysis ("How convincing...?"), and narrative change across Imperial Germany, Weimar’s fragile recovery, and Nazi totalitarian control.',
    keyPoints: [
      '1923 Hyperinflation winners/losers: Savers, pensioners, fixed-income workers lost everything; Industrialists & debtors repaid loans in worthless paper marks!',
      'Stresemann Recovery (1924–29): Rentenmark stopped hyperinflation, Dawes Plan loans fuelled industry — BUT depended fatally on short-term US Wall Street loans!',
      'Consolidation Ladder (1933–34): Reichstag Fire (Emergency Decree suspends rights, bans KPD) → Enabling Act (4-year dictatorship without Reichstag) → Trade Unions & rival parties banned → Night of Long Knives (removes Röhm/SA rivals, wins Army oath) → Hindenburg dies → Führer.',
      'Youth & Church Resistance: Swing Youth & Edelweiss Pirates defied Hitler Youth; Martin Niemöller & Dietrich Bonhoeffer led Confessing Church; White Rose (1943).'
    ],
    formulasOrQuotes: [
      'Weimar Timeline: 1919 Versailles/Constitution → 1923 Ruhr & Hyperinflation → 1924–29 Stresemann → 1929 Crash → 1933 Chancellor',
      'Nazi Consolidation: Fire (Feb 33) → Enabling Act (Mar 33) → Long Knives (Jun 34) → Army Oath (Aug 34)'
    ],
    workedExample: {
      title: '12-Mark Evaluation Essay Plan: Why Hitler Became Chancellor (1933)',
      question: '"The Wall Street Crash was the main reason Hitler became Chancellor in 1933." How far do you agree?',
      solution:
        '1. Crash Factor: US recalled Dawes loans; 6 million unemployed by 1932; middle/working classes disillusioned with Weimar coalition deadlocks; Nazi vote surged from 2.6% (1928) to 37% (July 1932).\n2. Other Factors: Goebbels propaganda targeting specific demographics; SA street strength; Weimar Constitutional flaws (Article 48/PR) & Von Papen/Hindenburg miscalculating they could "control" Hitler.\n3. Judgement: Depression created the crisis preconditions, yet elite backstairs intrigue handed him power!'
    },
    examinerPitfalls: [
      'Writing "the Treaty of Versailles caused the Wall Street Crash" — NO! The US stock market crashed in Oct 1929 and recalled American Dawes Plan loans!',
      'Confusing the Enabling Act (Mar 1933 — suspended parliament) with the Night of the Long Knives (Jun 1934 — purged Rohm & SA).'
    ],
    keywords: ['germany', 'kaiser', 'weimar', 'stresemann', 'hyperinflation', 'versailles', 'wall street crash', 'reichstag fire', 'enabling act', 'long knives', 'gestapo', 'edelweiss', 'hitler youth', 'kristallnacht']
  },
  {
    id: 'hist-p1a-alternatives',
    subjectId: 'history',
    topic: 'Paper 1A Opt: America 1920–1973 / Russia 1894–1945',
    paper: 'Paper 1 Section A Options (8145/1)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'America (1920–73): Roaring Twenties Boom (Ford Model T), Prohibition/Al Capone, Jim Crow & KKK, Wall Street Crash & FDR’s New Deal (Alphabet Agencies)',
      'America Post-War: McCarthyism, Civil Rights (Brown v Board, Rosa Parks, MLK vs Malcolm X, 1964/65 Acts) & Feminism (NOW / Roe v Wade)',
      'Russia (1894–1945): Nicholas II, 1905 Bloody Sunday, Rasputin & WWI collapse, 1917 Feb & Oct Revolutions (Lenin/Bolsheviks), Civil War/War Communism/NEP',
      'Stalin’s USSR: Socialism in One Country, Collectivisation (Kulaks/Holodomor), Five-Year Plans, Great Terror Show Trials & WWII Great Patriotic War'
    ],
    summary:
      'Optional Paper 1A coverage for students taking USA: Opportunity & Inequality or Russia: Tsardom & Communism — equipping you with full chronological anchors, interpretations, and key legislation.',
    keyPoints: [
      'USA Boom Limits: Farmers, African Americans, and traditional coal/textile workers were excluded from 1920s prosperity long before 1929.',
      'FDR New Deal: Relief, Recovery, Reform (CCC, WPA, AAA, Social Security) cut unemployment sharply and restored banking confidence, though WWII ultimately ended the Depression.',
      'Civil Rights Shift: Legal/Non-violent direct action (NAACP Brown 1954, Montgomery Bus Boycott 1955, March on Washington 1963) secured Civil Rights Act 1964 & Voting Rights Act 1965; northern ghetto poverty sparked Black Power.',
      'Russia 1917 & Stalin: Lenin’s "Peace, Bread, Land" exploited Provisional Government failures; Stalin crushed rivals (Trotsky, Bukharin) using NKVD purges while rapid Five-Year Plan industrialisation forged USSR’s ability to survive 1941 Nazi invasion.'
    ],
    formulasOrQuotes: [
      'USA Key Landmarks: 1920 Prohibition → 1929 Crash → 1933 New Deal → 1954 Brown → 1964 Civil Rights Act',
      'USSR Key Landmarks: 1917 Dual Power/Bolsheviks → 1921 NEP → 1928 Five-Year Plans → 1936–38 Great Terror'
    ],
    workedExample: {
      title: 'Why Did Stalin Defeat Trotsky (1924–29)?',
      question: 'Write an account of how Stalin secured leadership over the Communist Party after Lenin’s death.',
      solution:
        'As General Secretary (1922), Stalin controlled party membership & promotions, packing congresses with loyalists. He outmanoeuvred Trotsky politically by tricking him into missing Lenin’s funeral, advocating popular "Socialism in One Country", and oscillating between Right and Left wings to expel rivals piecemeal.'
    },
    examinerPitfalls: [
      'Mixing up the February Revolution (spontaneous abdication of Tsar) with the October Revolution (Bolshevik armed seizure of Winter Palace).',
      'Ignoring Supreme Court & Southern state resistance to the New Deal / Civil Rights.'
    ],
    keywords: ['america 1920', 'new deal', 'civil rights', 'martin luther king', 'prohibition', 'russia 1894', 'tsar', 'lenin', 'bolshevik', 'stalin', 'collectivisation', 'five year plans']
  },
  {
    id: 'hist-ww1-1894-1918',
    subjectId: 'history',
    topic: 'Paper 1B: Conflict & Tension: First World War, 1894–1918',
    paper: 'Paper 1 Section B (8145/1)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Long-Term Causes (MAIN): Militarism (Anglo-German Dreadnought race), Alliances (Triple Entente vs Triple Alliance), Imperialism (Moroccan Crises 1905/11), Nationalism (Bosnian Crisis 1908/Balkan Wars)',
      'July 1914 Trigger: Assassination of Franz Ferdinand → Blank Cheque → Mobilisation → Schlieffen Plan → Belgian Neutrality (Treaty of London 1839)',
      'Stalemate & Attrition: Failure of Schlieffen Plan (Battle of the Marne), Race to the Sea, Trenches & Weapons (Artillery, Machine Guns, Gas, Tanks)',
      'Key Battles: Verdun (bleed France white), The Somme 1916 (Haig, 420k British casualties), Passchendaele 1917 (mud) & Gallipoli / War at Sea (Jutland, U-Boats, Convoys)',
      '1918 Endgame: Russian exit (Brest-Litovsk), US entry (1917, Zimmermann Telegram), Ludendorff Spring Offensive → Hundred Days Allied Counter-offensive → Kiel Mutiny → 11 Nov Armistice'
    ],
    summary:
      'Paper 1 Section B requires sharp source provenance evaluation ("How useful are Sources E and F..."), crisp "Write an account..." causal chains, and nuanced 16+4 judgement essays.',
    keyPoints: [
      'Why Did the Schlieffen Plan Fail? (1) Belgium resisted unexpectedly, (2) BEF fought bravely at Mons & Marne, (3) Russia mobilised in 10 days instead of expected 6 weeks forcing Moltke to divert German troops East, (4) Supply lines overstretched past Paris.',
      'Somme Controversy: Day 1 suffered 57,470 British casualties (19,240 killed) when barrage failed to cut barbed wire; yet later revisionists argue Haig drained German elite reserves and improved creeping barrage / tank tactics.',
      'Why Germany Surrendered (Nov 1918): British Naval Blockade caused severe Turnip Winter starvation & home-front collapse; 2 million fresh US troops offset Russian exit; Hundred Days offensive shattered Hindenburg Line morale.'
    ],
    formulasOrQuotes: [
      'MAIN Causes: Militarism | Alliances | Imperialism | Nationalism',
      'Somme (Jul–Nov 1916) | Passchendaele (1917) | Jutland (1916) | Spring Offensive & Hundred Days (1918)'
    ],
    workedExample: {
      title: 'AQA "Write an Account..." (8 Marks) Causal Sequence',
      question: 'Write an account of how events in the Balkans and July 1914 led to an international war.',
      solution:
        'Following Austria-Hungary’s annexation of Bosnia (1908) and Serbian expansion in the Balkan Wars, Slavic nationalism flared. When Gavrilo Princip assassinated Archduke Franz Ferdinand on 28 June 1914, Germany issued its unconditional "Blank Cheque". Austria’s harsh ultimatum and invasion of Serbia triggered Russian mobilisation to defend fellow Slavs, activating Germany’s rigid Schlieffen Plan against France via neutral Belgium — pulling Britain into war on 4 August.'
    },
    examinerPitfalls: [
      'Treating "Write an account" as a story without showing CAUSE AND CONSEQUENCE turning a local crisis into an international war!',
      'Claiming only Haig was incompetent without mentioning German deep concrete dugouts or evolving combined-arms learning by 1918.'
    ],
    keywords: ['first world war', 'ww1', 'schlieffen plan', 'moroccan crisis', 'bosnian crisis', 'franz ferdinand', 'somme', 'verdun', 'passchendaele', 'gallipoli', 'jutland', 'u-boat', 'armistice', 'haig']
  },
  {
    id: 'hist-p1b-alternatives',
    subjectId: 'history',
    topic: 'Paper 1B Opt: Inter-War 1918–39 / Cold War 1945–72',
    paper: 'Paper 1 Section B Options (8145/1)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Inter-War 1918–39: Big Three (Wilson/Clemenceau/Lloyd George), Treaty of Versailles (GARGLE), League of Nations Successes (Aaland/Upper Silesia) & Failures (Manchuria 1931, Abyssinia 1935)',
      'Road to WWII: Rearmament, Rhineland 1936, Anschluss, Sudetenland & Munich Agreement 1938, Appeasement Debate, Nazi-Soviet Pact Aug 1939',
      'Cold War 1945–72: Yalta & Potsdam, Iron Curtain, Truman Doctrine & Marshall Plan, Berlin Blockade & Airlift 1948–49',
      'Cold War Flashpoints: Korean War, Hungarian Uprising 1956, U2 Crisis, Berlin Wall 1961, Cuban Missile Crisis Oct 1962, Prague Spring 1968 & SALT I Détente'
    ],
    summary:
      'Optional Paper 1B coverage for Inter-War Peacemaking/Appeasement or Origins & Evolution of the Cold War — packed with precise treaty clauses, crises, and historiography.',
    keyPoints: [
      'Treaty of Versailles (GARGLE): Guilt (Article 231), Armed forces capped (100k army, 0 subs/airforce), Reparations (£6.6bn in 1921), German land lost (Alsace-Lorraine, Polish Corridor), League excluded Germany, Empire mandates.',
      'Why Did League Fail in the 1930s? No standing army, slow unanimous voting, absent USA (plus USSR/Germany), and Great Depression self-interest caused Britain & France to appease aggressors in Manchuria (1931) & Abyssinia (1935/Hoare-Laval Pact).',
      'Cuban Missile Crisis (1962): JFK’s naval "quarantine" avoided immediate invasion; 13-day brinkmanship ended with Soviet missile removal in return for non-invasion pledge + secret removal of US Jupiter missiles in Turkey, creating the Hotline & Test Ban Treaty.'
    ],
    formulasOrQuotes: [
      'Versailles: GARGLE | League Failures: Manchuria (1931) & Abyssinia (1935)',
      'Cold War Peaks: Berlin Airlift (1948) | Hungary (1956) | Berlin Wall (1961) | Cuba (1962) | Prague (1968)'
    ],
    workedExample: {
      title: 'Evaluating Appeasement (1937–39)',
      question: '"Chamberlain’s policy of Appeasement was a complete mistake." How far do you agree?',
      solution:
        '• CRITIQUE: Betrayed Czechoslovakia at Munich (1938); failed to deter Hitler who absorbed Bohemia & signed the Nazi-Soviet Pact; convinced Stalin Britain was unreliable.\n• DEFENCE: Britain was economically crippled by Depression and militarily unready for 2-front war (1938 bought vital 1 year for Spitfire radar rearmament & brought Commonwealth Dominions unitedly into war by Sept 1939).'
    },
    examinerPitfalls: [
      'Confusing the 1948–49 Berlin Blockade/Airlift (Stalin cut off land routes; West flew supplies) with the 1961 Berlin Wall (Khrushchev/Ulbricht sealed East Berlin border to stop brain-drain!).'
    ],
    keywords: ['inter-war', 'league of nations', 'appeasement', 'munich', 'nazi-soviet', 'manchuria', 'abyssinia', 'cold war', 'truman doctrine', 'marshall plan', 'berlin blockade', 'berlin wall', 'cuban missile crisis', 'prague spring']
  },
  {
    id: 'hist-health-people',
    subjectId: 'history',
    topic: 'Paper 2A: Britain: Health & the People, c1000–Present',
    paper: 'Paper 2 Section A (8145/2)',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Medieval: Four Humours (Hippocrates/Galen), Christian Church vs Islamic Hospitals (Avicenna/Rhazes), Black Death 1348 & Monastic vs Town sanitation',
      'Renaissance: Vesalius (Fabrica anatomy), Paré (ligatures/ointment), Harvey (blood circulation), Great Plague 1665 & Edward Jenner (1796 Smallpox vaccination)',
      '19th Century Revolution: Pasteur Germ Theory (1861) vs Robert Koch (bacteriology), Simpson (Chloroform) & Lister (Carbolic Acid antiseptic), John Snow (Broad Street Cholera 1854) & Public Health Acts (1848 vs 1875 compulsory!)',
      'Modern 20th Century: Fleming, Florey & Chain (Penicillin 1928–45), WWI/WWII Surgery (McIndoe plastic surgery, blood transfusions), Welfare Reforms & Creation of the NHS (Bevan 1948, Beveridge 1942)'
    ],
    summary:
      'Paper 2 Section A (Health & the People) is a 1000-year thematic study. Remember the 7 AQA Factors driving or hindering change: War, Chance, Government, Religion/Superstition, Individuals, Science/Technology, and Communication.',
    keyPoints: [
      'Medieval Stagnation vs Islamic Progress: Christian Church preserved Galen’s dissection-free anatomy as infallible dogma; meanwhile Arab scholars (Al-Razi distinguished measles/smallpox; Ibn Sina’s Canon of Medicine) advanced surgical knowledge.',
      'Crucial 19th-Century Turning Points: (1) John Snow (1854) spotted Cholera clustered around the Broad Street pump BEFORE Germ Theory proved water contamination! (2) 1848 Public Health Act was OPTIONAL so towns ignored it; the 1858 Great Stink funded Bazalgette’s London sewers, and the 1875 Public Health Act made clean water & sewage COMPULSORY!',
      'Penicillin Synergy (Multiple Factors!): Fleming noticed mould by CHANCE (1928), yet WWII GOVERNMENT funding & US industrial mass-fermentation turned Florey & Chain’s lab breakthrough into millions of war-saving doses!'
    ],
    formulasOrQuotes: [
      '7 Thematic Factors: War | Chance | Government | Religion | Individuals | Science & Tech | Communication',
      'Surgical 3 Obstacles Solved: Pain (Simpson Chloroform 1847) | Infection (Lister Carbolic 1867) | Blood Loss (Landsteiner Groups + Citrate WWI)'
    ],
    workedExample: {
      title: '16-Mark Thematic Significance Essay: Role of Government vs Science',
      question: '"Has Science & Technology been the main factor in improving public health since 1800?"',
      solution:
        '1. Science/Tech: Pasteur’s Germ Theory disproved Miasma (1861); Koch isolated TB/cholera bacilli; antibiotics & genomic medicine.\n2. Compare with Government: Scientific discovery did nothing until 1875 Public Health Act forced councils to build sewers, Booth/Rowntree social surveys spurred 1906–11 Liberal Welfare Reforms, and Bevan launched the 1948 NHS free at the point of need.\n3. Judgement: Science provided the solutions, yet Government intervention transformed knowledge into mass population survival.'
    },
    examinerPitfalls: [
      'Confusing Edward Jenner (1796 Smallpox vaccination using cowpox — couldn’t explain WHY it worked!) with Louis Pasteur (1861 Germ Theory + later vaccines for anthrax/rabies)!',
      'Forgetting you must span MULTIPLE centuries (Medieval/Renaissance/Industrial/Modern) in the 16-mark Paper 2A Factors essay!'
    ],
    keywords: ['health and the people', 'four humours', 'galen', 'black death', 'vesalius', 'pare', 'harvey', 'jenner', 'pasteur', 'germ theory', 'koch', 'lister', 'snow', 'cholera', 'public health act', 'penicillin', 'nhs', 'beveridge']
  },
  {
    id: 'hist-elizabethan-england',
    subjectId: 'history',
    topic: 'Paper 2B: Elizabethan England, c1568–1603',
    paper: 'Paper 2 Section B (8145/2)',
    tierFocus: 'Untiered Spec',
    requiredPracticalOrText: 'Includes Rotating Historic Environment Case Study (16 Marks)',
    subtopics: [
      'Elizabeth’s Court & Parliament: Privy Council (William Cecil, Francis Walsingham, Robert Dudley), Progresses, Marriage Problem & Essex Rebellion (1601)',
      'Life in Golden Age: Gentry & Hardwick Hall, Theatre (Globe/Shakespeare/opposition), Poor Law (1576/1601 deserving vs idle poor)',
      'Voyages of Discovery: Francis Drake (circumnavigation & Golden Hind), Walter Raleigh (Roanoke) & East India Company',
      'Religious Troubles: Via Media Religious Settlement (1559), Puritans (Prophesyings, Archbishop Whitgift), Catholic Plots (Northern Rebellion, Ridolfi, Throckmorton, Babington 1586 & Mary Queen of Scots execution 1587)',
      'Spanish Armada (1588): Causes, Fireships at Gravelines, Drake’s tactics, Spanish flaws (Medina Sidonia) & Storms'
    ],
    summary:
      'Paper 2 Section B dives deeply into the late Elizabethan crisis (1568–1603) AND culminates in a mandatory 16-mark essay evaluating your studied Historic Environment site (e.g. Hardwick Hall, Drake’s Circumnavigation, Globe Theatre, Burghley House, Spanish Armada channel, Sheffield Manor Lodge).',
    keyPoints: [
      'Elizabethan Poor Law (1601) landmark: Ended harsh random whipping of all beggars by separating the IMPOTENT/DESERVING poor (elderly/sick received outdoor relief) from ABLE-BODIED IDLE beggars (given work in houses of correction or whipped).',
      'Why Mary Queen of Scots Executed (1587): Her very existence as a legitimate Catholic cousin triggered Ridolfi, Throckmorton, and Babington Plots; Walsingham’s double-agent ciphers caught Mary red-handed approving Elizabeth’s assassination.',
      'Why the Armada Failed (July–Aug 1588): English sleek fast race-built galleons outranged heavy Spanish transports; fireships scattered tight Crescent formation at Calais; English Battle of Gravelines damaged ships; terrible Atlantic gales wrecked remaining fleet around Scotland/Ireland.'
    ],
    formulasOrQuotes: [
      'Catholic Plots: Northern Rebellion (1569) → Ridolfi (1571) → Throckmorton (1583) → Babington (1586)',
      'Armada 1588 Factors: English Tactics (Fireships + Race-built galleons) + Spanish Mistakes (Sidonia/Parma delay) + Weather'
    ],
    workedExample: {
      title: 'Why the 1601 Poor Law Was Significant (8-Mark)',
      question: 'Explain what was important about the Elizabethan Poor Law of 1601.',
      solution:
        '1. It established the first national framework funded by compulsory local Parish Poor Rates rather than sporadic charity.\n2. It categorised the deserving sick/elderly separately from idle vagrants, providing apprenticeships and work materials — serving as the backbone of English welfare policy for over 200 years until 1834.'
    },
    examinerPitfalls: [
      'Writing about early 1558 events in detail when the AQA 8145 course specifies c1568–1603!',
      'Answering the Historic Environment 16-mark essay without integrating SPECIFIC architectural/historical details of the designated site!'
    ],
    keywords: ['elizabeth', 'elizabethan', 'privy council', 'cecil', 'walsingham', 'essex', 'poor law', 'drake', 'raleigh', 'puritan', 'catholic', 'mary queen of scots', 'babington', 'armada', 'hardwick hall', 'globe']
  },
  {
    id: 'hist-exam-technique',
    subjectId: 'history',
    topic: 'Exam Technique: Sources, Interpretations & 16-Mark Essays',
    paper: 'All AQA 8145 Question Types',
    tierFocus: 'Untiered Spec',
    subtopics: [
      'Paper 1A Q1–3 Interpretations: "How does Interpretation B differ from A?" (Content), "Why might authors differ?" (Provenance/Author/Purpose), "How convincing?" (Content vs Own Knowledge!)',
      'Paper 1B Q1–2 Sources: "Supports/Opposes" (4m), "How useful are Sources E and F?" (12m: Content + Provenance + Context for BOTH!)',
      'Paper 1B Q3 "Write an account..." (8m): Chronological cause→event→consequence chain',
      'Paper 2A Q2 "Explain the significance..." (8m): Immediate impact + Long-term legacy',
      'Paper 2A Q3 "Compare two events/individuals..." (8m): 2 specific similarities (or differences) in Causes/Events/Results',
      '16+4 SPaG Judgement Essays (Paper 1B Q4 & Paper 2A/2B Q4): Stated factor vs 2 other factors + Sustained Final Judgement'
    ],
    summary:
      'Knowing history facts isn’t enough in AQA 8145 — examiners mark strictly by Question Type! Confusing an Interpretation ("How convincing?" = NO provenance!) with a Primary Source ("How useful?" = YES provenance!) loses huge chunks of marks.',
    keyPoints: [
      'CRITICAL DISTINCTION — Paper 1A Interpretation Q3 ("Which interpretation do you find more convincing?"): ONLY test CONTENT against your own contextual knowledge! DO NOT talk about who wrote it or bias in Q3 (Save provenance for Q2 "Why do the authors have different interpretations?")!',
      'Paper 1B Source Q2 ("How useful are Sources E & F?"): Cover Content (what it shows + what it misses), Provenance (Author, Date, Audience, Purpose — "reliable/unreliable" is banned! Say "useful for revealing propaganda/attitudes BECAUSE..."), and Contextual Knowledge for BOTH sources.',
      '16-Mark Essay Structure: Intro naming your line of judgement → Para 1 Stated Factor (with PEE + link to impact) → Para 2 Factor B → Para 3 Factor C → Strong Comparative Judgement Conclusion weighing how factors interacted.'
    ],
    formulasOrQuotes: [
      'P1A Q2 (4m) = PROVENANCE ONLY | P1A Q3 (8m) = CONTENT + OWN KNOWLEDGE ONLY!',
      'P1B Q2 (12m) = BOTH Sources: Content + Provenance (NOP) + Historical Context',
      'NEVER write "the source is biased so it is useless" — bias makes a source HIGHLY USEFUL for studying propaganda/viewpoints!'
    ],
    workedExample: {
      title: 'How to Judge Provenance Without Saying "Biased = Useless"',
      question: 'A 1916 British Daily Mail cartoon exaggerates German cowardice. How is it useful?',
      solution:
        '"Despite being British wartime propaganda aimed at boosting home-front morale and mocking the enemy — making it unrepresentative of actual battlefield statistics — it is highly useful to a historian studying how the British press shaped public hatred and sustained civilian support for conscription in 1916."'
    },
    examinerPitfalls: [
      'Using "bias makes the source unreliable/not useful" — instant Level 2 cap!',
      'Writing about Provenance in P1A Q3 ("How convincing?") where provenance receives ZERO marks!'
    ],
    keywords: ['exam technique', 'convincing', 'interpretation', 'how useful', 'provenance', 'write an account', 'significance', '16 mark', 'spag']
  },

  // =========================================================
  // EDEXCEL GERMAN (1GN0 / 1GN1 HIGHER) — 8 MODULES
  // =========================================================
  {
    id: 'ger-theme-1',
    subjectId: 'german',
    topic: 'Theme 1: Identity, Culture & Personal World',
    paper: 'Speaking, Listening, Reading & Writing (Higher)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Family & Relationships (auskommen mit, sich streiten, Persönlichkeit, Ehe/Zukunft)',
      'Role Models (Vorbild) & Cultural Festivals (Weihnachten, Karneval, Silvester)',
      'Technology & Social Media (Chancen vs Risiken, Cybermobbing, Datenschutz)',
      'Free Time: Sports, Music, Cinema, Reading & Eating Out'
    ],
    summary:
      'Theme 1 opens conversations in Paper 1/2/3/4 around family dynamics, character adjectives, digital ethics, and free-time routines — ideal terrain for showing off reflexive verbs and Higher idiomatic connectives.',
    keyPoints: [
      'High-scoring relationship verbs (mostly reflexive/prepositional!): sich gut verstehen mit (+ Dativ), auskommen mit, sich streiten mit, Vertrauen haben zu, unterstützen.',
      'Balanced Technology phrases for Grade 8–9 Writing/Speaking: Einerseits ermöglicht soziale Medien schnelle Kommunikation... andererseits besteht die Gefahr von Cybermobbing und Sucht (addiction).',
      'Use past + future contrast inside Theme 1: "Als ich jünger war, verbrachte ich viel Zeit online; jetzt treibe ich lieber Sport, und nächstes Jahr werde ich..."'
    ],
    formulasOrQuotes: [
      'Grade 9 Idioms: "Wir gehen durch dick und dünn" | "Das bringt mich auf die Palme" | "Im Großen und Ganzen"',
      'Vocab alerts: das Vorbild (role model) | die Beziehung (relationship) | die Privatsphäre (privacy) | abhängig von (addicted/dependent on)'
    ],
    workedExample: {
      title: 'Grade 9 Paragraph: Technology Pros & Cons',
      question: 'Write a short Grade 9 paragraph comparing social media advantages and dangers.',
      solution:
        '"Meiner Meinung nach ist das Internet heutzutage unentbehrlich, weil man sofort mit Freunden weltweit kommunizieren kann. Jedoch verbringen viele Jugendliche zu viel Zeit vor dem Bildschirm, was schädlich für die Gesundheit sein könnte. Deswegen sollte man abends das Handy ausschalten."'
    },
    examinerPitfalls: [
      'Forgetting reflexive pronouns ("Ich verstehe mich gut mit..." NOT "Ich verstehe gut mit...").',
      'Misusing false friends: bekommen = TO RECEIVE (not become = werden!); Gift = POISON (not present = das Geschenk!).'
    ],
    keywords: ['theme 1', 'identity', 'family', 'relationships', 'technology', 'social media', 'free time', 'vorbild', 'festivals']
  },
  {
    id: 'ger-theme-2',
    subjectId: 'german',
    topic: 'Theme 2: Local Area, Holiday & Travel',
    paper: 'Speaking, Listening, Reading & Writing (Higher)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Home, Town & Region (Vorteile/Nachteile auf dem Land vs in der Stadt, öffentliche Verkehrsmittel)',
      'Shopping, Lost Property & Tourist Information Transactions',
      'Holidays: Past disaster holiday narratives (Imperfekt + Perfekt), Weather (in Past/Future), Hotel/Camping complaints',
      'Travel across German-speaking countries (Deutschland, Österreich, Schweiz)'
    ],
    summary:
      'Theme 2 blends transactional roleplay language (directions, hotel complaints, train delays) with descriptive comparisons of city vs countryside living and Higher multi-tense holiday narratives.',
    keyPoints: [
      'Countryside vs City vocabulary: das Verkehrsstau (traffic jam), die Umweltverschmutzung (pollution), die Ruhe (peace/quiet), die Einkaufsmöglichkeiten (shopping facilities), langweilig vs lebendig.',
      'Past Holiday Storytelling Power: Mix Perfekt ("Wir sind nach München geflogen") with Imperfekt ("Das Hotel war schmutzig, das Wetter hat unaufhörlich geregnet und ich hatte Pech!").',
      'Use Conditional for ideal future holiday: "Wenn ich genug Geld hätte, würde ich eine Rundreise durch die Schweiz machen."'
    ],
    formulasOrQuotes: [
      'Two-Way Travel Prepositions: Wo? (+ Dativ: in dem Bahnhof / am Strand) vs Wohin? (+ Akkusativ: an den Strand / in die Stadt)',
      'Modes of transport: mit dem Zug / Flugzeug / Bus / Auto  |  zu Fuß (on foot)'
    ],
    workedExample: {
      title: 'Conditional Hypothetical Clause (Wäre / Hätte)',
      question: 'Express where you would live in the future if you had the choice.',
      solution:
        '"Obwohl ich momentan in einem ruhigen Dorf wohne, würde ich später lieber am Stadtrand wohnen, weil es dort bessere Verkehrsverbindungen gibt. Wenn es in meiner Heimatstadt weniger Verkehr gäbe, wäre das Leben noch angenehmer."'
    },
    examinerPitfalls: [
      'Using "haben" instead of "sein" for movement verbs: "Ich BIN nach Berlin gefahren / geflogen / gewandert" (NEVER "ich habe gefahren"!).',
      'Forgetting "Es gibt + Akkusativ" ("Es gibt keinen Supermarkt" — masculine Akkusativ!).'
    ],
    keywords: ['theme 2', 'local area', 'holiday', 'travel', 'town', 'city', 'countryside', 'transport', 'hotel', 'urlaub']
  },
  {
    id: 'ger-theme-3',
    subjectId: 'german',
    topic: 'Theme 3: School Life & Studying',
    paper: 'Speaking, Listening, Reading & Writing (Higher)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'School Subjects, Timetable, Facilities & Describing Teachers (streng, gerecht, geduldig)',
      'School Rules, Uniform Debate (die Schuluniform) & Exam Stress (Prüfungsdruck)',
      'German School System vs UK (Gymnasium, Grundschule, Sitzenbleiben, Notensystem 1–6!)',
      'School Trips (Klassenfahrt), Exchanges (Austausch) & Extracurricular Clubs (AGs)'
    ],
    summary:
      'Theme 3 regularly appears in Writing Tasks 1 & 2 and Speaking general conversation: arguing for/against uniforms, comparing strict rules with modal verbs (dürfen/müssen), and recounting school trips.',
    keyPoints: [
      'Cultural awareness check for Reading/Listening: In Germany, Grade 1 (sehr gut) is the BEST mark and Grade 6 (ungenügend) is the WORST; most German schools do NOT wear uniforms!',
      'Modal verbs in Past Imperfekt impress examiners: "Man durfte kein Kaugummi kauen", "Wir mussten eine Krawatte tragen", "Ich konnte mich nicht konzentrieren".',
      'Opinion starters beyond "Ich mag": "Mein Lieblingsfach ist... weil...", "Ich interessiere mich besonders für...", "Es fällt mir leicht/schwer".'
    ],
    formulasOrQuotes: [
      'German School Modals: man muss (must) | man darf nicht (must not!) | man sollte (should)',
      'Um... zu + Infinitiv: "Ich lerne fleißig, um gute Prüfungsnoten zu bekommen."'
    ],
    workedExample: {
      title: 'Debating School Uniforms (Higher Opinion + Subjunctive)',
      question: 'Write a nuanced Grade 9 opinion on school uniform.',
      solution:
        '"Meiner Ansicht nach hat eine Schuluniform sowohl Vor- als auch Nachteile. Einerseits fördert sie ein Gemeinschaftsgefühl, da niemand wegen teurer Markenkleidung gemobbt wird. Andererseits schränkt sie die Individualität ein. Wenn ich Schulleiter wäre, würde ich den Dresscode lockern."'
    },
    examinerPitfalls: [
      'Using "müssen nicht" to mean "must not" — HUGE false friend! "Du musst nicht" means "You DON’T HAVE TO"; "Du DARFST NICHT" means "You MUST NOT"!',
      'Writing "die Schule beginnt um acht Uhr" with capitalised verbs — remember ONLY NOUNS are capitalised in German!'
    ],
    keywords: ['theme 3', 'school', 'schule', 'subjects', 'uniform', 'rules', 'teachers', 'exchange', 'prüfungsdruck']
  },
  {
    id: 'ger-theme-4',
    subjectId: 'german',
    topic: 'Theme 4: Future Aspirations, Study & Work',
    paper: 'Speaking, Listening, Reading & Writing (Higher)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Part-time Jobs (Taschengeld verdienen, kellnern, Zeitungen austragen) & Chores',
      'Work Experience (das Betriebspraktikum) in Past Tense',
      'Career Ambitions (als + Beruf — NO indefinite article!), University (das Studium) vs Apprenticeship (die Ausbildung)',
      'Importance of Languages in International Careers & Gap Year (das Auslandsjahr)'
    ],
    summary:
      'Theme 4 combines future-plans grammar (Futur I + Conditional + "um...zu") with past work-experience narratives (Praktikum) and formal job-application vocabulary.',
    keyPoints: [
      'Critical Grammar Rule for Professions: Omit "ein/eine" after "als" or "sein"! Say "Ich möchte als Ingenieur arbeiten" or "Meine Mutter ist Ärztin" (NOT "als ein Ingenieur"!).',
      'Describing Work Experience cleanly: "Letzten Sommer habe ich ein zweiwöchiges Praktikum in einem IT-Büro absolviert. Obwohl die Arbeit manchmal anstrengend war, habe ich viel über Teamarbeit gelernt."',
      'Future vs Conditional variety: "Nach dem Abitur werde ich Informatik studieren" + "Ich hätte gern einen gut bezahlten Beruf mit Aufstiegschancen."'
    ],
    formulasOrQuotes: [
      'Profession rule: Ich bin Lehrer / Ich arbeite als Softwareentwickler (NO "ein"!)',
      'Vocab: das Praktikum | die Ausbildung | das Gehalt (salary) | die Sprachkenntnisse | sich bewerben um (apply for)'
    ],
    workedExample: {
      title: 'Why Languages Help Future Careers (Higher Writing)',
      question: 'Translate/express: "Learning German is essential to find a good job abroad."',
      solution:
        '"Fremdsprachen zu lernen ist heutzutage unerlässlich, um eine gute Arbeitsstelle im Ausland zu finden. Außerdem verbessern gute Sprachkenntnisse die Karrierechancen bei internationalen Firmen erheblich."'
    },
    examinerPitfalls: [
      'Inserting "ein/eine" before professions after "als" or "werden/sein".',
      'Using "bekommen" for "to become" — "bekommen" means TO GET/RECEIVE! To become = WERDEN!'
    ],
    keywords: ['theme 4', 'future', 'work', 'job', 'career', 'praktikum', 'work experience', 'ausbildung', 'university', 'languages']
  },
  {
    id: 'ger-theme-5',
    subjectId: 'german',
    topic: 'Theme 5: International, Global & Lifestyle Issues',
    paper: 'Speaking, Listening, Reading & Writing (Higher)',
    tierFocus: 'Core + Higher',
    subtopics: [
      'Environment & Climate Change (Klimawandel, Erderwärmung, erneuerbare Energien, Müll trennen)',
      'Healthy vs Unhealthy Lifestyle (Ernährung, Bewegung, Alkohol, Rauchen, Stress)',
      'Social Issues: Homelessness (Obdachlosigkeit), Poverty (Armut), Volunteering (Ehrenamt / Wohltätigkeit)',
      'Global Events: Olympics, Music Festivals, Ethical Tourism & Fairtrade'
    ],
    summary:
      'Theme 5 frequently appears as the challenging higher-mark 150-word Writing option and Reading inference passages — requiring persuasive global vocabulary on climate change, volunteering, and public health.',
    keyPoints: [
      'High-value Environment Clauses: "Wir müssen den Energieverbrauch reduzieren, indem wir mehr erneuerbare Energien nutzen" (Notice "indem" = by doing, verb goes to end!).',
      'Action verbs for Sustainability: Wasser sparen, das Licht ausschalten, Müll recyceln/trennen, öffentliche Verkehrsmittel benutzen, auf Plastik verzichten (give up).',
      'Volunteering & Social Issues: die Obdachlosigkeit (homelessness), für wohltätige Zwecke spenden (donate to charity), ehrenamtlich helfen (volunteer).'
    ],
    formulasOrQuotes: [
      'Higher Idiom: "Die Umwelt liegt mir sehr am Herzen" | "Jeder kann einen Beitrag leisten"',
      'Key Compound Nouns: der Umweltschutz | die Klimakrise | die Luftverschmutzung | das Ehrenamt'
    ],
    workedExample: {
      title: '150-Word Essay Paragraph: Solving Climate Change',
      question: 'Explain what individuals and governments should do to protect the environment.',
      solution:
        '"Um den Klimawandel wirksam zu bekämpfen, sollten sowohl Privatpersonen als auch Regierungen handeln. Einerseits kann jeder Energie sparen und weniger Fleisch essen; andererseits muss der Staat den öffentlichen Nahverkehr bezahlbarer machen, bevor die Schäden irreversibel werden."'
    },
    examinerPitfalls: [
      'Remembering gender on environmental compounds follows the LAST word: die Luft + der Schutz → DER Umweltschutz; die Kraft + das Werk → DAS Kraftwerk!',
      'Using only present tense in a Higher essay — always embed past action ("Früher habe ich...") + modal advice ("sollte") + future consequence!'
    ],
    keywords: ['theme 5', 'environment', 'umwelt', 'climate change', 'klimawandel', 'healthy', 'lifestyle', 'charity', 'volunteering', 'global']
  },
  {
    id: 'ger-grammar-tenses-passive',
    subjectId: 'german',
    topic: 'Grammar: Tenses, Modals & Passive Voice (Higher)',
    paper: 'All 4 Papers (Higher Tier Grammar)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Präsens (stem-changers fahren/lesen/sprechen & separable verbs anfangen/fernsehen)',
      'Perfekt: haben vs sein (movement A→B / state change!) + strong vs weak past participles & inseparable prefixes (ver-, be-, er-, ent- NO "ge-"!)',
      'Imperfekt/Präteritum (war, hatte, es gab, wollte, musste, ging, sah)',
      'Plusquamperfekt (Pluperfect: hatte/war + Partizip II — "had done") & Futur I (werden + Infinitiv)',
      'Konjunktiv II / Conditional (würde + Inf, wäre, hätte, könnte) & Modal Verbs across tenses',
      'Higher Passive Voice: werden + Partizip II (Präsens) & wurden + Partizip II (Präteritum)'
    ],
    summary:
      'To hit Grade 8–9 in Edexcel German Higher, Examiners actively count accurate handling of AT LEAST THREE TIME FRAMES plus complex verb forms (Pluperfect, Konjunktiv II, and Passive Voice).',
    keyPoints: [
      'Perfekt Auxiliary Rule: Use SEIN with intransitive verbs of motion from A→B (gehen, fahren, fliegen, kommen, laufen) OR change of state (aufwachen, sterben, werden) + bleiben/sein! Everything else takes HABEN.',
      'Past Participle Trap: Verbs starting with inseparable prefixes (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) or ending in -ieren NEVER take "ge-"! E.g. besuchen → besucht; studieren → studiert; vergessen → vergessen!',
      'Pluperfect ("Before we ate, I had already washed"): "Bevor wir gegessen haben, hatte ich mir schon die Hände gewaschen."',
      'Passive Voice (Higher): Present = wird / werden + Partizip II ("Das Auto wird repariert"); Past = wurde / wurden + Partizip II ("Die Schule wurde 1990 gebaut").'
    ],
    formulasOrQuotes: [
      'Perfekt = haben/sein (Pos 2) ... ge-...t/-en (End)  |  Pluperfect = hatte/war ... Partizip II',
      'Passive = werden (conjugated) ... Partizip II (End)  |  No "ge-" on: ver-/be-/er-/ent-/-ieren!'
    ],
    workedExample: {
      title: 'Triple-Tense Grade 9 Showcase Sentence',
      question: 'Combine Pluperfect, Imperfect, and Conditional in a short sequence.',
      solution:
        '"Nachdem ich meine Hausaufgaben gemacht hatte (Pluperfect), ging ich ins Kino (Imperfect). Wenn ich mehr Zeit gehabt hätte, wäre ich noch länger geblieben (Konjunktiv II Past!)."'
    },
    examinerPitfalls: [
      'Writing "Ich habe gegangt" or "gebesucht" instead of "Ich BIN geGANGEN" and "besucht"!',
      'Leaving "werden + verb" looking like English "will be": Remember "wird + Infinitive" = FUTURE ("Er wird kommen"), whereas "wird + Past Participle" = PASSIVE ("Es wird gemacht")!'
    ],
    keywords: ['tense', 'perfekt', 'imperfekt', 'pluperfect', 'plusquamperfekt', 'futur', 'conditional', 'konjunktiv', 'passive voice', 'modal verb', 'haben', 'sein']
  },
  {
    id: 'ger-grammar-word-order',
    subjectId: 'german',
    topic: 'Grammar: Word Order, Clauses & Infinitives (Higher)',
    paper: 'All 4 Papers (Higher Tier Grammar)',
    tierFocus: 'Higher Only',
    subtopics: [
      'V2 Rule (Conjugated Verb ALWAYS 2nd IDEA in main clauses) & TeKaMoLo (Time-Manner-Place)',
      'TMP Inversion after fronted Time Phrases ("Gestern bin ich..." NOT "Gestern ich bin...")',
      'Coordinating Conjunctions (Position 0 — no change: und, aber, oder, denn, sondern)',
      'Subordinating Conjunctions (Verb to END!: weil, obwohl, dass, wenn, als, da, während, bevor, nachdem, damit)',
      'Clause-First Inversion: "Comma, Verb, Subject" ("Obwohl es regnete, gingen wir spazieren.")',
      'Infinitive Clauses (um... zu, ohne... zu, anstatt... zu) & Higher Relative Clauses (der/die/das/den/dem/dessen)'
    ],
    summary:
      'German word order follows strict algorithmic rules. Mastering V2 Inversion, TeKaMoLo, Verb-Kicker subordinate clauses, and relative pronouns separates Grade 9 accuracy from clumsy English word-for-word translation.',
    keyPoints: [
      'Coordinating vs Subordinating Conjunctions: "denn" (because) keeps normal order ("...denn ich habe keine Zeit"); "weil" (because) kicks verb to END ("...weil ich keine Zeit HABE")!',
      '"Wenn" vs "Als" for "when": Use ALS ONLY for a single completed event in the past ("Als ich acht Jahre alt war..."); use WENN for present, future, "whenever", or repeated past events!',
      'um... zu + Infinitive vs damit: Both mean "in order to", BUT "um... zu" requires the SAME subject in both clauses ("Ich lerne, um zu bestehen"); if the subject CHANGES ("so that my parents are proud"), you MUST use "damit" (+ verb at end)!',
      'Relative clauses: comma + relative pronoun matching gender/number of noun + CASE inside relative clause + verb at END ("Das ist der Film, DEN ich gestern gesehen habe").'
    ],
    formulasOrQuotes: [
      'ADUSO (Position 0, no verb shift): Aber | Denn | Und | Sondern | Oder',
      'Verb Kickers (Verb End): weil | obwohl | dass | wenn | als | während | damit | bevor | nachdem',
      'Order of adverbs: TeKaMoLo (Temporal → Kausal → Modal → Lokal)'
    ],
    workedExample: {
      title: 'Separable Verb inside um...zu and Subordinate Clauses',
      question: 'Combine "Ich stehe früh auf" with "weil" and "um...zu".',
      solution:
        '• With weil (rejoins prefix!): "Ich bin müde, weil ich heute früh AUFSTEHE."\n• With um...zu ("zu" squeezes BETWEEN prefix and stem!): "Ich stelle den Wecker, um früh AUFZUSTEHEN."'
    },
    examinerPitfalls: [
      'Leaving Subject BEFORE Verb after starting a sentence with a Time phrase ("Am Montag ich spiele..." → WRONG! Must invert: "Am Montag SPIELE ich...").',
      'Writing "weil ich habe keine Lust" (verb must go to very end: "...weil ich keine Lust HABE")!'
    ],
    keywords: ['word order', 'v2', 'tekamolo', 'weil', 'obwohl', 'dass', 'wenn', 'als', 'subordinate clause', 'um zu', 'damit', 'relative clause', 'inversion']
  },
  {
    id: 'ger-grammar-cases-adjectives',
    subjectId: 'german',
    topic: 'Grammar: Case System & Adjective Endings (Higher)',
    paper: 'All 4 Papers (Higher Tier Grammar)',
    tierFocus: 'Higher Only',
    subtopics: [
      'Nominative (Subject), Accusative (Direct Object), Dative (Indirect Object) & Genitive (Possession/Prepositions)',
      'Fixed Prepositions: Accusative (DOGFU: durch, ohne, gegen, für, um) vs Dative (aus, bei, mit, nach, seit, von, zu, gegenüber)',
      'Two-Way Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen): Wo? = Dativ vs Wohin? = Akkusativ',
      'Genitive Prepositions (Higher Grade 9!): trotz, wegen, während, statt (+ des/der/eines/einer)',
      'Adjective Endings (Preceded by der-words, ein-words, or unpreceded) & Comparatives/Superlatives'
    ],
    summary:
      'Precision in the 4-case system, prepositional government, and adjective declension eliminates small slip-ups in translation into German (Paper 4 Q3) and earns top Accuracy scores.',
    keyPoints: [
      'Masc Changes Fast! In Accusative, ONLY Masculine changes (der → DEN, ein → EINEN, mein → MEINEN). In Dative, ALL change: der→DEM, die→DER, das→DEM, die(pl)→DEN (+ -n on plural noun!).',
      'Contractions Examiners Love: zu+dem=zum, zu+der=zur, in+dem=im, in+das=ins, an+dem=am, bei+dem=beim, von+dem=vom.',
      'Genitive Grade 9 Boosters: "Trotz des schlechten Wetters..." (Despite the bad weather), "Wegen meines Bruders..." (+ -(e)s on masc/neut noun!).',
      'Adjective endings quick rule: After der/die/das → almost always -e (Nom sg / Fem/Neut Akk) or -en (Masc Akk, ALL Dative, ALL Plural!). After ein/mein → must show the gender missing on Masc Nom (-er: ein guter Freund) and Neut Nom/Akk (-es: ein neues Handy)!'
    ],
    formulasOrQuotes: [
      'Accusative Preps (DOGFU): Durch | Ohne | Gegen | Für | Um',
      'Dative Preps: Aus | Außer | Bei | Mit | Nach | Seit | Von | Zu | Gegenüber',
      'Comparative: größer als (bigger than) | so groß wie (as big as) | Superlative: am größten / der größte'
    ],
    workedExample: {
      title: 'English-to-German Case + Adjective Translation (Higher Paper 4)',
      question: 'Translate: "Despite the cold weather, I went with my best friend to the new cinema."',
      solution:
        '"Trotz des kalten Wetters (Genitive neut: des + -en + -s) bin ich mit meinem besten Freund (Dative masc after mit) ins neue Kino (Akkusativ motion in + das = ins, -e) gegangen."'
    },
    examinerPitfalls: [
      'Saying "für mein Vater" or "mit mein Bruder" — ALWAYS check preposition case: für → "für meinen Vater" (Akk), mit → "mit meinem Bruder" (Dat)!',
      'Using "wie" instead of "als" in unequal comparisons ("besser ALS" = better than; "so gut WIE" = as good as).'
    ],
    keywords: ['cases', 'nominative', 'accusative', 'dative', 'genitive', 'prepositions', 'wechselpräpositionen', 'adjective endings', 'comparative', 'superlative', 'trotz', 'wegen']
  }
];
