import { SubjectId, TopicKnowledge } from '../types';
import { SUBJECTS } from './subjects';
import { STEM_MATHS_KNOWLEDGE } from './knowledge/stemMathsKnowledge';
import { STEM_SCIENCE_CS_KNOWLEDGE } from './knowledge/stemScienceCsKnowledge';
import { HUMANITIES_ENGLISH_GERMAN_KNOWLEDGE } from './knowledge/humanitiesEnglishGermanKnowledge';

export const TOPIC_KNOWLEDGE: TopicKnowledge[] = [
  ...STEM_MATHS_KNOWLEDGE,
  ...STEM_SCIENCE_CS_KNOWLEDGE,
  ...HUMANITIES_ENGLISH_GERMAN_KNOWLEDGE
];

export function getTopicsForSubject(subjectId: SubjectId): TopicKnowledge[] {
  return TOPIC_KNOWLEDGE.filter((t) => t.subjectId === subjectId);
}

export function getTopicKnowledge(subjectId: SubjectId, topicName: string): TopicKnowledge | undefined {
  return (
    TOPIC_KNOWLEDGE.find((t) => t.subjectId === subjectId && t.topic === topicName) ||
    TOPIC_KNOWLEDGE.find((t) => t.topic === topicName)
  );
}

export interface AIQueryResult {
  markdown: string;
  matchedTopic?: TopicKnowledge;
  detectedSubjectId: SubjectId;
  followUpSuggestions: string[];
  modeUsed: 'spec-engine' | 'gemini-live';
}

type QueryIntent =
  | 'formulas'
  | 'example'
  | 'pitfalls'
  | 'subtopics'
  | 'quiz'
  | 'grade9'
  | 'overview';

function detectIntent(q: string): QueryIntent {
  if (/(quiz|test me|question on|practice question|mini test|check my knowledge)/.test(q)) return 'quiz';
  if (/(formula|equation|quote|quotation|rule|vocab|laws|theorem|must know|memorise)/.test(q)) return 'formulas';
  if (/(example|worked|solve|calculate|step by step|how do i answer|model answer|essay plan)/.test(q)) return 'example';
  if (/(pitfall|mistake|trap|avoid|lose marks|common error|misconception|examiner)/.test(q)) return 'pitfalls';
  if (/(checklist|subtopic|syllabus|what do i need to know|cover everything)/.test(q)) return 'subtopics';
  if (/(grade 9|grade 8|top band|tips|technique|advice)/.test(q)) return 'grade9';
  return 'overview';
}

function normaliseTokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s²³⁻]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'how', 'what', 'why', 'when', 'does', 'this', 'that',
  'from', 'about', 'explain', 'tell', 'give', 'show', 'into', 'are', 'you', 'can',
  'matthew', 'gcse', 'higher', 'tier', 'aqa', 'ocr', 'edexcel', 'paper', 'topic',
  'between', 'versus', 'some', 'more', 'please', 'help', 'mean', 'work', 'works'
]);

const SUBJECT_ALIAS_HINTS: { subjectId: SubjectId; patterns: RegExp }[] = [
  { subjectId: 'further-maths', patterns: /\b(further maths|additional maths|fsmq|6993|logarithm|differentiation|integration|binomial|trapezium|factor theorem|kinematics)\b/i },
  { subjectId: 'maths', patterns: /\b(j560|surd|quadratic sequence|circle theorem|alternate segment|histogram|frequency density|sohcahtoa|cosine rule|sine rule|box plot|recurring decimal)\b/i },
  { subjectId: 'cs', patterns: /\b(j277|von neumann|fde|fetch decode|mar|mdr|accumulator|cpu|binary|hexadecimal|sql injection|bubble sort|merge sort|binary search|defragmentation|tcp\/ip|boolean|logic gate|compiler|interpreter|dpa|computer misuse)\b/i },
  { subjectId: 'science-bio', patterns: /\b(8461|osmosis|mitosis|meiosis|monoclonal|hybridoma|amylase|photosynthesis|respiration|insulin|glucagon|adh|kidney|eye accommodation|protein synthesis|transcription|translation|speciation|quadrat|trophic|mycoprotein)\b/i },
  { subjectId: 'science-chem', patterns: /\b(8462|mole|moles|titration|electrolysis|cryolite|le chatelier|alkane|alkene|fractional distillation|cracking|polymer|chromatography|flame test|precipitate|haber|phytomining|bioleaching|bond energy|enthalpy|atom economy)\b/i },
  { subjectId: 'science-phys', patterns: /\b(8463|specific heat capacity|latent heat|national grid|transformer|half life|half-life|kinetic energy|momentum|fleming|motor effect|hooke|boyle|refraction|redshift|red-shift|main sequence|supernova|leslie cube|em spectrum)\b/i },
  { subjectId: 'english-lang', patterns: /\b(8700|english language|paper 1 q2|paper 1 q3|paper 1 q4|paper 1 q5|paper 2 q2|paper 2 q4|paper 2 q5|transactional|creative writing|structural analysis|non-fiction|show don't tell)\b/i },
  { subjectId: 'english-lit', patterns: /\b(8702|english literature|macbeth|lady macbeth|romeo|juliet|jekyll|hyde|scrooge|christmas carol|inspector calls|priestley|birling|ozymandias|duchess|ozymandias|kamikaze|unseen poetry|anthology)\b/i },
  { subjectId: 'rs', patterns: /\b(8062|religious studies|christianity|trinity|incarnation|atonement|transubstantiation|baptism|lourdes|hinduism|brahman|atman|advaita|dvaita|samsara|moksha|karma|puja|diwali|holi|just war|aquinas|euthanasia|abortion|capital punishment)\b/i },
  { subjectId: 'history', patterns: /\b(8145|kaiser|weimar|stresemann|reichstag|enabling act|long knives|kristallnacht|schlieffen|somme|verdun|passchendaele|black death|germ theory|pasteur|koch|jenner|lister|snow|penicillin|elizabethan|armada|mary queen of scots|cold war|cuban missile)\b/i },
  { subjectId: 'german', patterns: /\b(1gn0|german|deutsch|weil|obwohl|tekamolo|perfekt|plusquamperfekt|konjunktiv|dativ|akkusativ|genitiv|wechselpräpositionen|um zu|praktikum|umwelt|schuluniform)\b/i }
];

function scoreTopicMatch(query: string, tokens: string[], tk: TopicKnowledge, preferredSubject: SubjectId): number {
  const qLower = query.toLowerCase();
  let score = 0;

  if (tk.subjectId === preferredSubject) score += 2.5;

  // Exact multi-word keyword hits carry top priority
  for (const kw of tk.keywords) {
    const k = kw.toLowerCase();
    if (qLower.includes(k)) {
      score += k.includes(' ') ? 16 : 10;
    }
  }

  // Match against topic title
  const topicLower = tk.topic.toLowerCase();
  if (qLower === topicLower) score += 40;
  for (const tok of tokens) {
    if (topicLower.includes(tok)) score += 4.5;
  }

  // Match against subtopics, formulas, pitfalls, summary
  const subJoined = tk.subtopics.join(' ').toLowerCase();
  const pointsJoined = [...tk.keyPoints, ...tk.formulasOrQuotes, tk.summary, tk.workedExample.question].join(' ').toLowerCase();

  for (const tok of tokens) {
    if (subJoined.includes(tok)) score += 3.5;
    if (pointsJoined.includes(tok)) score += 1.8;
  }

  return score;
}

function detectExplicitSubject(query: string, fallback: SubjectId): SubjectId {
  for (const hint of SUBJECT_ALIAS_HINTS) {
    if (hint.patterns.test(query)) return hint.subjectId;
  }
  return fallback;
}

function formatTopicResponse(tk: TopicKnowledge, intent: QueryIntent, originalQuery: string): string {
  const sub = SUBJECTS.find((s) => s.id === tk.subjectId);
  const boardHeader = sub ? `${sub.examBoard} ${sub.name} (${sub.specCode})` : tk.paper;

  const badgeLine = `**${boardHeader}** • \`${tk.paper}\` • **${tk.tierFocus}**${
    tk.requiredPracticalOrText ? ` • _${tk.requiredPracticalOrText}_` : ''
  }`;

  if (intent === 'formulas') {
    return `### 🔑 Must-Know Rules, Equations & Quotes: ${tk.topic}
${badgeLine}

#### Core Formulae / Quotations / Specification Rules
${tk.formulasOrQuotes.map((f) => `- **${f}**`).join('\n')}

#### Essential Concepts Tested on the Mark Scheme
${tk.keyPoints.map((p) => `- ${p}`).join('\n')}

> ⚠️ **Examiner Trap to Avoid:** ${tk.examinerPitfalls[0]}`;
  }

  if (intent === 'example') {
    return `### ✍️ Worked Grade 8–9 Higher Example: ${tk.topic}
${badgeLine}

#### ${tk.workedExample.title}
**Exam Question:** ${tk.workedExample.question}

**Full-Mark Model Solution:**
${tk.workedExample.solution}

#### Mark-Winning Formulas / Evidence Used
${tk.formulasOrQuotes.map((f) => `- \`${f}\``).join('\n')}

> 💡 **Grade 9 Examiner Note:** ${tk.examinerPitfalls[0]}`;
  }

  if (intent === 'pitfalls') {
    return `### 🎯 Examiner Traps & High-Mark Checkpoints: ${tk.topic}
${badgeLine}

#### Common Mistakes That Lose Easy Marks
${tk.examinerPitfalls.map((pit, idx) => `${idx + 1}. ${pit}`).join('\n')}

#### Mark-Scheme Must-Haves
${tk.keyPoints.map((p) => `- ${p}`).join('\n')}

> 📝 **Anchor Rules:** ${tk.formulasOrQuotes[0]}`;
  }

  if (intent === 'subtopics') {
    return `### 📋 Full Higher Specification Checklist: ${tk.topic}
${badgeLine}

${tk.summary}

#### Every Subtopic Covered in Exams
${tk.subtopics.map((st, idx) => `${idx + 1}. ${st}`).join('\n')}

> 🎯 **Next Step:** Click **Practice Quiz on Topic** below or ask me for a worked example on any specific subtopic above!`;
  }

  if (intent === 'quiz') {
    return `### ⚡ Quick Knowledge Check: ${tk.topic}
${badgeLine}

Let’s test your Higher-tier grasp of this specification area! Try answering mentally before reading the model check:

**Challenge Prompt:** ${tk.workedExample.question}

<details_check>
**Model Solution:**
${tk.workedExample.solution}
</details_check>

#### Revision Checkpoints for This Topic
${tk.keyPoints.slice(0, 2).map((p) => `- ${p}`).join('\n')}

> 🚀 Want a full 10–100 question interactive test on **${tk.topic}**? Hit **Launch Topic Quiz** in the toolbar!`;
  }

  // Default comprehensive 'overview' response tailored cleanly
  return `### 📘 ${tk.topic}
${badgeLine}

${tk.summary}

#### 1. What You Must Know (Higher Specification Points)
${tk.keyPoints.map((p) => `- ${p}`).join('\n')}

#### 2. Key Equations, Quotes & Definitions
${tk.formulasOrQuotes.map((f) => `- \`${f}\``).join('\n')}

#### 3. Worked Exam Example — *${tk.workedExample.title}*
**Q:** ${tk.workedExample.question}

${tk.workedExample.solution}

#### 4. Subtopics in This Module
${tk.subtopics.map((s) => `- ${s}`).join('\n')}

> ⚠️ **Examiner Pitfalls to Watch Out For:** ${tk.examinerPitfalls.join(' • ')}${
    originalQuery.toLowerCase().includes('flashcard')
      ? '\n\n> 💡 **Tip:** Click **Save to Flashcards** below to turn this directly into a spaced-repetition card!'
      : ''
  }`;
}

export function queryRevisionKnowledgeEngine(
  userQuestion: string,
  activeSubjectId: SubjectId
): AIQueryResult {
  const q = userQuestion.trim();
  const intent = detectIntent(q.toLowerCase());
  const guessedSubject = detectExplicitSubject(q, activeSubjectId);
  const tokens = normaliseTokens(q);

  let bestTopic: TopicKnowledge | undefined;
  let bestScore = -1;

  for (const tk of TOPIC_KNOWLEDGE) {
    const s = scoreTopicMatch(q, tokens, tk, guessedSubject);
    if (s > bestScore) {
      bestScore = s;
      bestTopic = tk;
    }
  }

  // Fallback if query is extremely generic (e.g. "How do I revise Maths?" or "Tips for Grade 9")
  if (!bestTopic || bestScore < 4.5) {
    const subjectTopics = getTopicsForSubject(guessedSubject);
    const subMeta = SUBJECTS.find((s) => s.id === guessedSubject) || SUBJECTS[0];
    const leadTopic = subjectTopics[0];

    const markdown = `### 🧠 ${subMeta.examBoard} ${subMeta.name} (${subMeta.specCode}) — Higher Tier Strategy Guide

Here is the complete breakdown of Matthew’s specification for **${subMeta.name}** (${subMeta.examBoard}):

#### Complete Specification Topics (${subjectTopics.length} Modules)
${subjectTopics
  .map(
    (t, i) =>
      `${i + 1}. **${t.topic}** *(${t.paper})* — ${t.subtopics.slice(0, 3).join('; ')}`
  )
  .join('\n')}

#### Grade 9 Boundaries & Higher Focus
- Target Grade 9 Score: **${subMeta.gradeBoundaries.grade9}%+** (Grade 8: **${subMeta.gradeBoundaries.grade8}%** | Grade 7: **${subMeta.gradeBoundaries.grade7}%**).
- Ask me about **any specific topic above**, for instance: *"Explain ${leadTopic?.topic || subMeta.topics[0]}"* or *"Give me key equations and examiner traps for ${leadTopic?.topic || subMeta.topics[0]}"*.

> 💡 **Pro Tip:** Pick any topic in the **Spec Topic Navigator** on the left to load instant Grade 8–9 summaries, worked exam solutions, and common mark-scheme traps!`;

    return {
      markdown,
      matchedTopic: leadTopic,
      detectedSubjectId: subMeta.id,
      followUpSuggestions: subjectTopics.slice(0, 3).map((t) => `Explain ${t.topic}`),
      modeUsed: 'spec-engine'
    };
  }

  const followUps: string[] = [];
  if (intent !== 'example') followUps.push(`Worked Grade 9 example: ${bestTopic.topic}`);
  if (intent !== 'formulas') followUps.push(`Key rules & equations for ${bestTopic.topic}`);
  if (intent !== 'pitfalls') followUps.push(`Common examiner traps in ${bestTopic.topic}`);
  followUps.push(`Full syllabus checklist for ${bestTopic.topic}`);

  return {
    markdown: formatTopicResponse(bestTopic, intent, q),
    matchedTopic: bestTopic,
    detectedSubjectId: bestTopic.subjectId,
    followUpSuggestions: followUps.slice(0, 3),
    modeUsed: 'spec-engine'
  };
}

export async function generateWithGeminiAPI(
  apiKey: string,
  userQuestion: string,
  subjectId: SubjectId,
  conversationHistory: { sender: 'user' | 'ai'; text: string }[]
): Promise<string> {
  const sub = SUBJECTS.find((s) => s.id === subjectId) || SUBJECTS[0];
  const subKnowledge = getTopicsForSubject(sub.id);
  const specSummary = subKnowledge
    .map((t) => `- ${t.topic} (${t.paper}): ${t.subtopics.join(', ')}`)
    .join('\n');

  const systemPrompt = `You are Matthew's personal Quantum GCSE Higher Tier AI Tutor.
Student profile:
- Name: Matthew (preparing for GCSE exams, sitting HIGHER TIER in every tiered subject, aiming for straight Grade 9s).
- Current active subject: ${sub.examBoard} ${sub.name} (${sub.specCode}).
- Target Grade 9 boundary: ${sub.gradeBoundaries.grade9}%.
- Official specification modules for ${sub.name}:
${specSummary}

Instructions:
1. Give precise, exam-board-specific explanations calibrated to ${sub.examBoard} Higher Tier mark schemes (Grades 7–9).
2. Always format headings cleanly with ### and ####, bullet lists, worked steps, exact terminology/equations/quotes, and conclude with a concise Examiner Pitfall callout starting with "> ⚠️ **Examiner Pitfall:**".
3. Never patronise — treat Matthew as a bright Higher Tier candidate capable of rigorous proofs and nuance.
4. Keep answers clear, high-yield, and concise (~250-450 words unless deeper proof is requested).`;

  const recentTurns = conversationHistory.slice(-6).map((m) => ({
    role: m.sender === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey.trim())}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [
          ...recentTurns,
          { role: 'user', parts: [{ text: userQuestion }] }
        ],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1200
        }
      })
    }
  );

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Gemini API returned ${response.status}: ${errText.slice(0, 150)}`);
  }

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!reply) throw new Error('Empty response from Gemini API');
  return reply;
}
