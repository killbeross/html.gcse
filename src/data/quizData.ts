import { Question, QuizAttempt, SubjectId } from '../types';
import { SUBJECTS } from './subjects';
import { STEM_QUESTIONS } from './quizzes/stemQuestions';
import { HUMANITIES_LANG_QUESTIONS } from './quizzes/humanitiesLangQuestions';
import { generateDynamicQuestion, shuffleOptions } from './quizzes/parametricGenerator';

export const CORE_QUESTION_BANK: Question[] = [
  ...STEM_QUESTIONS,
  ...HUMANITIES_LANG_QUESTIONS
];

export type QuizDifficultyFilter = 'all' | 'standard' | 'stretch';
export type QuizOrderMode = 'shuffle' | 'by-topic';

export interface GenerateQuizOptions {
  subjectId: SubjectId;
  selectedTopics: string[];
  questionCount: number;
  difficultyFilter?: QuizDifficultyFilter;
  orderMode?: QuizOrderMode;
}

function matchesDifficulty(q: Question, filter: QuizDifficultyFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'stretch') return q.difficulty === 'Challenging (Grade 8-9)';
  return q.difficulty === 'Standard';
}

export function getCuratedCountForTopic(subjectId: SubjectId, topic: string): number {
  return CORE_QUESTION_BANK.filter((q) => q.subjectId === subjectId && q.topic === topic).length;
}

export function generateQuiz(
  subjectId: SubjectId,
  selectedTopics: string[],
  questionCount: number,
  difficultyFilter: QuizDifficultyFilter = 'all',
  orderMode: QuizOrderMode = 'shuffle'
): Question[] {
  const subjectMeta = SUBJECTS.find((s) => s.id === subjectId);
  const targetTopics =
    selectedTopics.length > 0 ? selectedTopics : subjectMeta?.topics || [];

  // 1. Gather curated questions for selected subject & topics
  let curatedPool = CORE_QUESTION_BANK.filter(
    (q) =>
      q.subjectId === subjectId &&
      (targetTopics.length === 0 || targetTopics.includes(q.topic))
  );

  const filteredCurated = curatedPool.filter((q) => matchesDifficulty(q, difficultyFilter));
  if (filteredCurated.length > 0) {
    curatedPool = filteredCurated;
  }

  // Shuffle curated pool first
  const shuffledCurated = curatedPool
    .map((q, i) => shuffleOptions({ ...q, id: `${q.id}-pick-${i}` }))
    .sort(() => Math.random() - 0.5);

  const result: Question[] = [];
  const seenPrompts = new Set<string>();

  for (const q of shuffledCurated) {
    if (result.length >= questionCount) break;
    if (!seenPrompts.has(q.question)) {
      seenPrompts.add(q.question);
      result.push(q);
    }
  }

  // 2. Dynamically synthesise fresh unique Higher-tier questions to fill up to 100
  let safetyCounter = 0;
  let seq = 1;
  while (result.length < questionCount && safetyCounter < 400) {
    safetyCounter++;
    const topicPick =
      targetTopics.length > 0
        ? targetTopics[(seq - 1) % targetTopics.length]
        : subjectMeta?.topics[0] || 'General';

    const dynamicQ = generateDynamicQuestion(subjectId, topicPick, seq++);
    if (
      difficultyFilter !== 'all' &&
      !matchesDifficulty(dynamicQ, difficultyFilter) &&
      safetyCounter < 220
    ) {
      // Allow mismatch later only if strict filter prevents filling volume
      continue;
    }

    if (!seenPrompts.has(dynamicQ.question)) {
      seenPrompts.add(dynamicQ.question);
      result.push({
        ...dynamicQ,
        id: `${dynamicQ.id}-${result.length + 1}`
      });
    } else if (safetyCounter > 250) {
      // Fallback unique prefix only if finite knowledge permutations were exhausted for single humanities topic
      const fallbackBase =
        shuffledCurated.length > 0
          ? shuffledCurated[result.length % shuffledCurated.length]
          : dynamicQ;
      result.push(
        shuffleOptions({
          ...fallbackBase,
          id: `${fallbackBase.id}-ext-${result.length + 1}`,
          question: `[Extended Drill #${result.length + 1}] ${fallbackBase.question}`
        })
      );
    }
  }

  // 3. Apply final ordering
  const finalSlice = result.slice(0, questionCount);
  if (orderMode === 'by-topic') {
    const topicRank = new Map<string, number>();
    targetTopics.forEach((t, idx) => topicRank.set(t, idx));
    return finalSlice.sort(
      (a, b) => (topicRank.get(a.topic) ?? 999) - (topicRank.get(b.topic) ?? 999)
    );
  }
  return finalSlice.sort(() => Math.random() - 0.5);
}

// =========================================================
// PERSISTENT QUIZ ANALYTICS & WEAK-TOPIC TRACKER
// =========================================================
const QUIZ_HISTORY_KEY = 'matthew_gcse_quiz_history';

export function getSavedQuizHistory(): QuizAttempt[] {
  try {
    const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveQuizAttempt(attempt: QuizAttempt): QuizAttempt[] {
  const existing = getSavedQuizHistory();
  const updated = [attempt, ...existing].slice(0, 60);
  try {
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save quiz history:', e);
  }
  return updated;
}

export function computeTopicAccuracy(
  history: QuizAttempt[],
  subjectId: SubjectId
): Record<string, { correct: number; total: number; accuracy: number }> {
  const acc: Record<string, { correct: number; total: number; accuracy: number }> = {};
  for (const h of history) {
    if (h.subjectId !== subjectId || !h.topicBreakdown) continue;
    for (const [topic, stats] of Object.entries(h.topicBreakdown)) {
      if (!acc[topic]) acc[topic] = { correct: 0, total: 0, accuracy: 0 };
      acc[topic].correct += stats.correct;
      acc[topic].total += stats.total;
    }
  }
  for (const topic of Object.keys(acc)) {
    const t = acc[topic];
    t.accuracy = t.total > 0 ? Math.round((t.correct / t.total) * 100) : 0;
  }
  return acc;
}
