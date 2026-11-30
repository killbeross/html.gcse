import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  SubjectId,
  Question,
  Flashcard,
  QuizAttempt
} from '../../types';
import { SUBJECTS, calculateGrade, getGradeColor } from '../../data/subjects';
import {
  generateQuiz,
  getCuratedCountForTopic,
  getSavedQuizHistory,
  saveQuizAttempt,
  computeTopicAccuracy,
  QuizDifficultyFilter,
  QuizOrderMode
} from '../../data/quizData';
import { getTopicsForSubject } from '../../data/topicKnowledge';
import {
  HelpCircle,
  Play,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sliders,
  CheckSquare,
  Square,
  Zap,
  Award,
  BookOpen,
  Search,
  Clock,
  Flag,
  LayoutGrid,
  History,
  Brain,
  Plus,
  ChevronDown,
  ChevronUp,
  Target,
  Sparkles,
  Check,
  AlertTriangle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizzesViewProps {
  selectedSubjectId: SubjectId;
  onSelectSubjectId: (id: SubjectId) => void;
  onAddFlashcard?: (card: Flashcard) => void;
  onAskAI?: (subjectId: SubjectId, prompt: string) => void;
  preselectedTopic?: string | null;
  onClearPreselectedTopic?: () => void;
}

export const QuizzesView: React.FC<QuizzesViewProps> = ({
  selectedSubjectId,
  onSelectSubjectId,
  onAddFlashcard,
  onAskAI,
  preselectedTopic,
  onClearPreselectedTopic
}) => {
  const currentSubject = SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];
  const subjectTopicSpecs = useMemo(
    () => getTopicsForSubject(currentSubject.id),
    [currentSubject.id]
  );

  // Configuration State
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [topicSearch, setTopicSearch] = useState<string>('');
  const [paperFilter, setPaperFilter] = useState<'ALL' | 'P1' | 'P2' | 'HIGHER'>('ALL');
  const [questionCount, setQuestionCount] = useState<number>(15);
  const [quizMode, setQuizMode] = useState<'study' | 'timed'>('study');
  const [difficultyFilter, setDifficultyFilter] = useState<QuizDifficultyFilter>('all');
  const [orderMode, setOrderMode] = useState<QuizOrderMode>('shuffle');
  const [expandedTopicInfo, setExpandedTopicInfo] = useState<string | null>(null);

  // Persistent History & Analytics
  const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>(() => getSavedQuizHistory());
  const [showHistoryDrawer, setShowHistoryDrawer] = useState<boolean>(false);

  // Active Quiz State
  const [isQuizActive, setIsQuizActive] = useState<boolean>(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, { selectedIndex: number; isCorrect: boolean }>>({});
  const [flaggedIndices, setFlaggedIndices] = useState<number[]>([]);
  const [showNavigator, setShowNavigator] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [timeLimitSeconds, setTimeLimitSeconds] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState<boolean>(false);

  // Completion Review & Toast State
  const [showMissedReview, setShowMissedReview] = useState<boolean>(true);
  const [savedFlashcardIds, setSavedFlashcardIds] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  }, []);

  // Preselect topic if jumped here from Revision AI
  useEffect(() => {
    if (preselectedTopic && currentSubject.topics.includes(preselectedTopic)) {
      setSelectedTopics([preselectedTopic]);
      setIsQuizActive(false);
      onClearPreselectedTopic?.();
    }
  }, [preselectedTopic, currentSubject.topics, onClearPreselectedTopic]);

  // Historical accuracy per topic for current subject
  const topicAccuracyMap = useMemo(
    () => computeTopicAccuracy(quizHistory, currentSubject.id),
    [quizHistory, currentSubject.id]
  );

  const subjectHistory = useMemo(
    () => quizHistory.filter((h) => h.subjectId === currentSubject.id),
    [quizHistory, currentSubject.id]
  );

  // Filter topic list by search and Paper/Tier filter
  const visibleTopics = useMemo(() => {
    return currentSubject.topics.filter((topicName) => {
      const spec = subjectTopicSpecs.find((t) => t.topic === topicName);
      if (paperFilter === 'P1') {
        const paperStr = `${spec?.paper || ''} ${topicName}`.toLowerCase();
        if (!/(paper 1|j277\/01|1\.|theme 1|theme 2|theme 3|1a|1b|papers 4)/.test(paperStr)) {
          return false;
        }
      } else if (paperFilter === 'P2') {
        const paperStr = `${spec?.paper || ''} ${topicName}`.toLowerCase();
        if (!/(paper 2|j277\/02|2\.|theme 4|theme 5|theme [abde]|2a|2b)/.test(paperStr)) {
          return false;
        }
      } else if (paperFilter === 'HIGHER') {
        if (spec?.tierFocus !== 'Higher Only') return false;
      }

      if (topicSearch.trim()) {
        const q = topicSearch.toLowerCase();
        const inTitle = topicName.toLowerCase().includes(q);
        const inSubtopics = spec?.subtopics.some((st) => st.toLowerCase().includes(q)) || false;
        const inKeywords = spec?.keywords.some((kw) => kw.toLowerCase().includes(q)) || false;
        return inTitle || inSubtopics || inKeywords;
      }
      return true;
    });
  }, [currentSubject.topics, subjectTopicSpecs, paperFilter, topicSearch]);

  // Live Quiz Timer
  useEffect(() => {
    if (!isQuizActive || isQuizCompleted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isQuizActive, isQuizCompleted]);

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Topic selection helpers
  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const applyPresetTopics = (preset: 'all' | 'p1' | 'p2' | 'higher' | 'weak' | 'clear') => {
    if (preset === 'clear') {
      setSelectedTopics([]);
      return;
    }
    if (preset === 'all') {
      setSelectedTopics([...currentSubject.topics]);
      return;
    }
    if (preset === 'higher') {
      const higherOnly = subjectTopicSpecs
        .filter((s) => s.tierFocus === 'Higher Only')
        .map((s) => s.topic);
      setSelectedTopics(higherOnly.length > 0 ? higherOnly : [...currentSubject.topics]);
      return;
    }
    if (preset === 'weak') {
      const weak = currentSubject.topics.filter((t) => {
        const stat = topicAccuracyMap[t];
        return stat && stat.accuracy < 75;
      });
      if (weak.length > 0) {
        setSelectedTopics(weak);
      } else {
        showToast('No weak topics recorded yet — complete a quiz first!');
      }
      return;
    }
    // P1 or P2
    const matched = currentSubject.topics.filter((tName) => {
      const spec = subjectTopicSpecs.find((s) => s.topic === tName);
      const hay = `${spec?.paper || ''} ${tName}`.toLowerCase();
      return preset === 'p1'
        ? /(paper 1|j277\/01|1\.|theme 1|theme 2|theme 3|1a|1b)/.test(hay)
        : /(paper 2|j277\/02|2\.|theme 4|theme 5|theme [abde]|2a|2b)/.test(hay);
    });
    setSelectedTopics(matched.length > 0 ? matched : [...currentSubject.topics]);
  };

  // Start Quiz (with optional topic override)
  const launchQuiz = useCallback(
    (topicsOverride?: string[]) => {
      const targetTopics = topicsOverride ?? selectedTopics;
      const generated = generateQuiz(
        currentSubject.id,
        targetTopics,
        questionCount,
        difficultyFilter,
        orderMode
      );
      setQuestions(generated);
      setCurrentIndex(0);
      setAnswers({});
      setFlaggedIndices([]);
      setShowNavigator(generated.length > 20);
      setElapsedSeconds(0);
      setTimeLimitSeconds(generated.length * 60);
      setStreak(0);
      setBestStreak(0);
      setIsQuizCompleted(false);
      setIsQuizActive(true);
    },
    [currentSubject.id, selectedTopics, questionCount, difficultyFilter, orderMode]
  );

  // Answer selection
  const handleSelectOption = useCallback(
    (idx: number) => {
      if (answers[currentIndex] !== undefined) return;
      const q = questions[currentIndex];
      if (!q) return;
      const isCorrect = idx === q.correctAnswerIndex;

      setAnswers((prev) => ({
        ...prev,
        [currentIndex]: { selectedIndex: idx, isCorrect }
      }));

      if (isCorrect) {
        setStreak((prev) => {
          const next = prev + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
      } else {
        setStreak(0);
      }
    },
    [answers, currentIndex, questions]
  );

  // Complete Quiz & save attempt
  const finishQuiz = useCallback(() => {
    const totalAnswered = Object.keys(answers).length;
    if (totalAnswered === 0) {
      setIsQuizActive(false);
      return;
    }

    const totalQ = questions.length;
    const correctCount = Object.values(answers).filter((a) => a.isCorrect).length;
    const pct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
    const grade = calculateGrade(pct, currentSubject.gradeBoundaries);

    const breakdown: Record<string, { correct: number; total: number }> = {};
    questions.forEach((q, idx) => {
      if (!breakdown[q.topic]) breakdown[q.topic] = { correct: 0, total: 0 };
      breakdown[q.topic].total += 1;
      if (answers[idx]?.isCorrect) breakdown[q.topic].correct += 1;
    });

    const attempt: QuizAttempt = {
      id: `qa-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      subjectId: currentSubject.id,
      topics: selectedTopics.length > 0 ? selectedTopics : currentSubject.topics,
      score: correctCount,
      total: totalQ,
      percentage: pct,
      grade,
      mode: quizMode,
      durationSeconds: elapsedSeconds,
      topicBreakdown: breakdown
    };

    const updatedHistory = saveQuizAttempt(attempt);
    setQuizHistory(updatedHistory);
    setIsQuizCompleted(true);

    if (pct >= 75) {
      confetti({ particleCount: 110, spread: 75, origin: { y: 0.6 } });
    }
  }, [answers, questions, currentSubject, selectedTopics, quizMode, elapsedSeconds]);

  // Keyboard shortcuts during active quiz (1-4 or A-D, Enter/Right)
  useEffect(() => {
    if (!isQuizActive || isQuizCompleted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      const map: Record<string, number> = { '1': 0, a: 0, '2': 1, b: 1, '3': 2, c: 2, '4': 3, d: 3 };
      if (key in map && answers[currentIndex] === undefined) {
        const optIdx = map[key];
        if (questions[currentIndex]?.options[optIdx] !== undefined) {
          handleSelectOption(optIdx);
        }
      } else if ((key === 'enter' || e.key === 'ArrowRight') && answers[currentIndex] !== undefined) {
        if (currentIndex + 1 < questions.length) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          finishQuiz();
        }
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isQuizActive, isQuizCompleted, currentIndex, answers, questions, handleSelectOption, finishQuiz]);

  const toggleFlagCurrent = () => {
    setFlaggedIndices((prev) =>
      prev.includes(currentIndex) ? prev.filter((i) => i !== currentIndex) : [...prev, currentIndex]
    );
  };

  const handleSaveQuestionAsFlashcard = (q: Question) => {
    if (!onAddFlashcard) return;
    if (savedFlashcardIds.includes(q.id)) {
      showToast('Already saved to Flashcards!');
      return;
    }
    const card: Flashcard = {
      id: `fc-quiz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      subjectId: q.subjectId,
      topic: q.topic,
      front: q.question,
      back: `Answer: ${q.options[q.correctAnswerIndex]}\n\nMark Scheme Rationale:\n${q.explanation}`,
      mastered: false,
      timesReviewed: 0
    };
    onAddFlashcard(card);
    setSavedFlashcardIds((prev) => [...prev, q.id]);
    showToast('Saved question & mark scheme to Matthew’s Flashcards!');
  };

  const currentQ = questions[currentIndex];
  const currentAnswer = answers[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const liveScore = Object.values(answers).filter((a) => a.isCorrect).length;
  const finalPercentage = questions.length > 0 ? Math.round((liveScore / questions.length) * 100) : 0;
  const predictedGrade = calculateGrade(finalPercentage, currentSubject.gradeBoundaries);

  const missedQuestions = useMemo(() => {
    return questions
      .map((q, idx) => ({ q, idx, ans: answers[idx] }))
      .filter((item) => !item.ans || !item.ans.isCorrect);
  }, [questions, answers]);

  const completionTopicStats = useMemo(() => {
    const map: Record<string, { correct: number; total: number }> = {};
    questions.forEach((q, idx) => {
      if (!map[q.topic]) map[q.topic] = { correct: 0, total: 0 };
      map[q.topic].total += 1;
      if (answers[idx]?.isCorrect) map[q.topic].correct += 1;
    });
    return Object.entries(map).map(([topic, s]) => ({
      topic,
      correct: s.correct,
      total: s.total,
      pct: Math.round((s.correct / s.total) * 100)
    }));
  }, [questions, answers]);

  const remainingTimedSeconds = Math.max(0, timeLimitSeconds - elapsedSeconds);

  return (
    <div className="space-y-6 pb-16 animate-fade-in">
      {/* Floating Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 border border-emerald-500/50 text-emerald-300 text-xs font-bold shadow-2xl shadow-emerald-950/60 flex items-center gap-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5 flex-wrap">
            <HelpCircle className="w-6 h-6 text-emerald-400" />
            <span>Higher Tier Topic Quizzes</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30 font-mono">
              10–100 Questions • All {SUBJECTS.reduce((acc, s) => acc + s.topics.length, 0)} Spec Modules
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Filter by Paper or Higher-Only modules, preview every specification subtopic, configure Study or Timed sprints, and track your accuracy.
          </p>
        </div>

        {!isQuizActive && (
          <button
            onClick={() => setShowHistoryDrawer((v) => !v)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-2 self-start sm:self-auto transition-colors"
          >
            <History className="w-4 h-4 text-cyan-400" />
            <span>Quiz History ({subjectHistory.length})</span>
            {showHistoryDrawer ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Collapsible Subject History & Weak Topic Analytics */}
      {!isQuizActive && showHistoryDrawer && (
        <div className="rounded-2xl bg-slate-900/70 border border-cyan-500/30 p-5 space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-cyan-400" />
              {currentSubject.name} Quiz Performance Log
            </h3>
            {subjectHistory.length > 0 && (
              <button
                onClick={() => applyPresetTopics('weak')}
                className="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-950/70 border border-amber-500/40 text-amber-300 hover:bg-amber-900/60 transition-colors"
              >
                Auto-Select Weak Topics (&lt;75%)
              </button>
            )}
          </div>

          {subjectHistory.length === 0 ? (
            <p className="text-xs text-slate-400 font-mono">
              No completed quizzes yet in {currentSubject.name}. Complete your first session below to unlock topic accuracy tracking!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-h-56 overflow-y-auto pr-1">
              {subjectHistory.slice(0, 9).map((h) => (
                <div
                  key={h.id}
                  className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-bold text-white">
                      {h.score}/{h.total} ({h.percentage}%)
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      {h.date} • {h.mode === 'timed' ? 'Timed' : 'Study'} • {h.topics.length} topic(s)
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-lg border text-xs font-black font-mono ${getGradeColor(h.grade)}`}>
                    G{h.grade}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subject Tabs */}
      {!isQuizActive && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {SUBJECTS.map((sub) => {
            const isSelected = sub.id === selectedSubjectId;
            return (
              <button
                key={sub.id}
                onClick={() => {
                  onSelectSubjectId(sub.id);
                  setSelectedTopics([]);
                  setTopicSearch('');
                  setPaperFilter('ALL');
                  setExpandedTopicInfo(null);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-lg shadow-emerald-950/50'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900/60 hover:text-slate-200'
                }`}
                style={{ borderColor: isSelected ? sub.color : undefined }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: sub.color }} />
                <span>{sub.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 font-mono">
                  {sub.topics.length}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* SCREEN 1: UPGRADED QUIZ MENU */}
      {!isQuizActive && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Columns: Full Specification Topic Explorer & Selector */}
          <div className="lg:col-span-2 rounded-2xl bg-slate-900/50 border border-slate-800 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>{currentSubject.examBoard} {currentSubject.name} ({currentSubject.specCode})</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedTopics.length === 0
                    ? `All ${currentSubject.topics.length} modules included by default — click any topics to narrow focus`
                    : `${selectedTopics.length} of ${currentSubject.topics.length} modules selected`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                <button onClick={() => applyPresetTopics('all')} className="px-2 py-1 rounded bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800">
                  All
                </button>
                <button onClick={() => applyPresetTopics('p1')} className="px-2 py-1 rounded bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800">
                  Paper 1
                </button>
                <button onClick={() => applyPresetTopics('p2')} className="px-2 py-1 rounded bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800">
                  Paper 2
                </button>
                <button onClick={() => applyPresetTopics('higher')} className="px-2 py-1 rounded bg-emerald-950/60 hover:bg-emerald-900/50 text-emerald-300 border border-emerald-500/30">
                  ▲ Higher Only
                </button>
                <button onClick={() => applyPresetTopics('clear')} className="px-2 py-1 rounded bg-slate-950 hover:bg-slate-800 text-rose-300 border border-slate-800">
                  Clear
                </button>
              </div>
            </div>

            {/* Search & Paper Filter Strip */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder={`Search ${currentSubject.name} topics, equations, texts or practicals...`}
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-mono">
                {(['ALL', 'P1', 'P2', 'HIGHER'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setPaperFilter(f)}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${
                      paperFilter === f
                        ? 'bg-emerald-500/20 text-emerald-300 font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {f === 'ALL' ? 'All' : f === 'P1' ? 'P1' : f === 'P2' ? 'P2' : '▲ Higher'}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[540px] overflow-y-auto pr-1">
              {visibleTopics.map((topicName) => {
                const isChecked = selectedTopics.includes(topicName);
                const spec = subjectTopicSpecs.find((s) => s.topic === topicName);
                const curatedCount = getCuratedCountForTopic(currentSubject.id, topicName);
                const stat = topicAccuracyMap[topicName];
                const isExpanded = expandedTopicInfo === topicName;

                return (
                  <div
                    key={topicName}
                    className={`rounded-xl border transition-all flex flex-col justify-between ${
                      isChecked
                        ? 'bg-emerald-950/30 border-emerald-500/60 shadow-md shadow-emerald-950/20'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                    }`}
                  >
                    <div
                      onClick={() => toggleTopic(topicName)}
                      className="p-3 cursor-pointer flex items-start gap-2.5"
                    >
                      <div className="mt-0.5 shrink-0">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-600" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="text-xs font-bold text-slate-100 leading-snug">
                          {topicName}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                          {spec?.paper && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300 border border-slate-800">
                              {spec.paper}
                            </span>
                          )}
                          {spec?.tierFocus === 'Higher Only' && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                              ▲ Higher
                            </span>
                          )}
                          <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                            {curatedCount}+ Qs ∞
                          </span>
                          {stat && (
                            <span
                              className={`px-1.5 py-0.5 rounded border font-bold ${
                                stat.accuracy >= 80
                                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                                  : stat.accuracy >= 60
                                  ? 'bg-amber-950 text-amber-300 border-amber-500/40'
                                  : 'bg-rose-950 text-rose-300 border-rose-500/40'
                              }`}
                            >
                              {stat.accuracy}%
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {spec && (
                      <div className="px-3 pb-2.5 border-t border-slate-900/70 pt-1.5 flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedTopicInfo(isExpanded ? null : topicName);
                          }}
                          className="text-[10px] font-mono text-slate-400 hover:text-cyan-300 flex items-center justify-between w-full"
                        >
                          <span className="truncate">
                            {spec.subtopics.length} subtopics {spec.requiredPracticalOrText ? `• ${spec.requiredPracticalOrText}` : ''}
                          </span>
                          {isExpanded ? <ChevronUp className="w-3 h-3 shrink-0" /> : <ChevronDown className="w-3 h-3 shrink-0" />}
                        </button>

                        {isExpanded && (
                          <ul className="text-[11px] text-slate-300 space-y-1 pt-1 pl-2 border-l border-cyan-500/30">
                            {spec.subtopics.map((st, idx) => (
                              <li key={idx} className="leading-snug">
                                • {st}
                              </li>
                            ))}
                            {onAskAI && (
                              <li className="pt-1">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onAskAI(currentSubject.id, `Explain ${topicName} with worked Higher Tier examples`);
                                  }}
                                  className="text-[10px] font-mono text-purple-300 hover:text-purple-200 underline flex items-center gap-1"
                                >
                                  <Brain className="w-3 h-3" /> Ask Revision AI to revise this topic first
                                </button>
                              </li>
                            )}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {visibleTopics.length === 0 && (
                <div className="sm:col-span-2 p-8 text-center rounded-xl bg-slate-950/50 border border-slate-800 text-xs text-slate-400">
                  No specification topics match &ldquo;{topicSearch}&rdquo; under the current filter.
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Upgraded Quiz Configuration & Launch */}
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/30 p-5 space-y-5 flex flex-col justify-between shadow-xl">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-emerald-400">
                <Sliders className="w-5 h-5" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Quiz Configuration
                </h3>
              </div>

              {/* Mode Selector */}
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1.5">
                  Assessment Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setQuizMode('study')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      quizMode === 'study'
                        ? 'bg-emerald-950/50 border-emerald-400 text-emerald-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Study Mode
                    </div>
                    <div className="text-[10px] opacity-80 mt-0.5">Untimed + Instant Rationale</div>
                  </button>
                  <button
                    onClick={() => setQuizMode('timed')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      quizMode === 'timed'
                        ? 'bg-amber-950/50 border-amber-400 text-amber-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> Timed Sprint
                    </div>
                    <div className="text-[10px] opacity-80 mt-0.5">1 min / Q Pace Timer</div>
                  </button>
                </div>
              </div>

              {/* Tier / Difficulty Filter */}
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1.5">
                  Higher Tier Target Difficulty
                </label>
                <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold">
                  {[
                    { id: 'all', label: 'Mixed (4–9)' },
                    { id: 'standard', label: 'Core (5–7)' },
                    { id: 'stretch', label: 'Push (8–9)' }
                  ].map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDifficultyFilter(d.id as QuizDifficultyFilter)}
                      className={`py-2 px-2 rounded-xl border transition-all ${
                        difficultyFilter === d.id
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 10-100 Questions */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-300 font-medium">Question Volume:</span>
                  <span className="text-lg font-black font-mono text-emerald-300">
                    {questionCount} Questions
                  </span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>10 (Sprint)</span>
                  <span>50 (Mock Half)</span>
                  <span>100 (Full Exam)</span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 mt-3">
                  {[10, 20, 30, 50, 75, 100].map((count) => (
                    <button
                      key={count}
                      onClick={() => setQuestionCount(count)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-colors ${
                        questionCount === count
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                          : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ordering Toggle */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Question Ordering:</span>
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-[11px] font-mono">
                  <button
                    onClick={() => setOrderMode('shuffle')}
                    className={`px-2 py-0.5 rounded ${
                      orderMode === 'shuffle' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400'
                    }`}
                  >
                    Shuffled
                  </button>
                  <button
                    onClick={() => setOrderMode('by-topic')}
                    className={`px-2 py-0.5 rounded ${
                      orderMode === 'by-topic' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400'
                    }`}
                  >
                    By Topic
                  </button>
                </div>
              </div>

              {/* Telemetry Summary */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono space-y-1.5 text-slate-400">
                <div className="flex justify-between">
                  <span>Modules Covered:</span>
                  <span className="text-white font-bold">
                    {selectedTopics.length === 0 ? `All ${currentSubject.topics.length}` : selectedTopics.length} Topics
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Right Answer Feedback:</span>
                  <span className="text-emerald-300 font-bold">Shown Each Question</span>
                </div>
                <div className="flex justify-between">
                  <span>Target Boundaries:</span>
                  <span className="text-cyan-300">G9: {currentSubject.gradeBoundaries.grade9}%+</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => launchQuiz()}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs tracking-wider uppercase shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Launch {questionCount}-Question Quiz</span>
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 2: ACTIVE QUIZ IN PROGRESS */}
      {isQuizActive && !isQuizCompleted && currentQ && (
        <div className="max-w-4xl mx-auto space-y-4">
          {/* HUD Bar */}
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="text-slate-400">
                  Question <strong className="text-white text-sm">{currentIndex + 1}</strong> / {questions.length}
                </span>
                <span className="text-emerald-400 font-bold">
                  Score: {liveScore} / {answeredCount}
                </span>
                {streak >= 2 && (
                  <span className="text-amber-400 font-bold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> {streak} Streak
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-1 rounded-lg border flex items-center gap-1.5 ${
                    quizMode === 'timed' && remainingTimedSeconds < 60
                      ? 'bg-rose-950/70 border-rose-500/50 text-rose-300 animate-pulse'
                      : 'bg-slate-950 border-slate-800 text-cyan-300'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {quizMode === 'timed' ? formatDuration(remainingTimedSeconds) : formatDuration(elapsedSeconds)}
                </span>

                <button
                  onClick={toggleFlagCurrent}
                  className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-colors ${
                    flaggedIndices.includes(currentIndex)
                      ? 'bg-amber-950/70 border-amber-400 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                  title="Flag question for review"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{flaggedIndices.includes(currentIndex) ? 'Flagged' : 'Flag'}</span>
                </button>

                <button
                  onClick={() => setShowNavigator((v) => !v)}
                  className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-colors ${
                    showNavigator
                      ? 'bg-cyan-950/70 border-cyan-500/50 text-cyan-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Grid</span>
                </button>

                <button
                  onClick={() => {
                    if (answeredCount > 0) finishQuiz();
                    else setIsQuizActive(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-rose-300 hover:border-rose-500/40"
                >
                  {answeredCount > 0 ? 'End & Grade' : 'Exit'}
                </button>
              </div>
            </div>

            <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${(answeredCount / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Navigator Palette */}
            {showNavigator && (
              <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                {questions.map((_, idx) => {
                  const ans = answers[idx];
                  const isCurr = idx === currentIndex;
                  const isFlagged = flaggedIndices.includes(idx);

                  let cls = 'bg-slate-950 text-slate-400 border-slate-800';
                  if (ans?.isCorrect) cls = 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40';
                  else if (ans && !ans.isCorrect) cls = 'bg-rose-950/70 text-rose-300 border-rose-500/40';

                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-7 h-7 rounded-lg text-[10px] font-mono font-bold border transition-all relative ${cls} ${
                        isCurr ? 'ring-2 ring-cyan-400 scale-105' : ''
                      }`}
                    >
                      {idx + 1}
                      {isFlagged && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Question Card */}
          <div className="rounded-3xl bg-slate-900 border border-cyan-500/30 p-6 sm:p-8 shadow-2xl shadow-cyan-950/40 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                  {currentQ.topic}
                </span>
                {currentQ.paper && (
                  <span className="text-[11px] font-mono text-indigo-300 bg-indigo-950/50 px-2 py-0.5 rounded border border-indigo-500/30">
                    {currentQ.paper}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Difficulty: <span className="text-slate-200">{currentQ.difficulty}</span>
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {currentQ.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSubmitted = currentAnswer !== undefined;
                const isSelected = currentAnswer?.selectedIndex === idx;
                const isCorrect = idx === currentQ.correctAnswerIndex;

                let buttonStyle =
                  'bg-slate-950/80 border-slate-800 text-slate-200 hover:border-cyan-500/40 hover:bg-slate-800/60';
                if (isSubmitted) {
                  if (isCorrect) {
                    buttonStyle =
                      'bg-emerald-950/80 border-emerald-400 text-emerald-200 font-bold shadow-lg shadow-emerald-950/50';
                  } else if (isSelected && !isCorrect) {
                    buttonStyle = 'bg-rose-950/80 border-rose-500 text-rose-300';
                  } else {
                    buttonStyle = 'bg-slate-950/40 border-slate-900 text-slate-500 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all duration-200 flex items-center justify-between gap-3 ${buttonStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </div>

                    {isSubmitted && (
                      <div className="shrink-0">
                        {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                        {isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400" />}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Keyboard Tip before answering */}
            {!currentAnswer && (
              <p className="text-[10px] font-mono text-slate-500 text-right">
                Shortcut: Press keys 1–4 (or A–D) to answer • Enter / → for next
              </p>
            )}

            {/* Instant Right Answer + Markscheme Feedback + AI/Flashcard Actions */}
            {currentAnswer && (
              <div className="rounded-2xl bg-slate-950 border border-cyan-500/40 p-5 space-y-3 animate-fade-in shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold font-mono px-2.5 py-1 rounded-lg ${
                      currentAnswer.isCorrect
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                        : 'bg-rose-950 text-rose-300 border border-rose-500/40'
                    }`}
                  >
                    {currentAnswer.isCorrect
                      ? '✓ Correct Answer!'
                      : `✗ Incorrect — Correct Option: ${String.fromCharCode(65 + currentQ.correctAnswerIndex)}`}
                  </span>
                  <span className="text-xs font-mono text-cyan-400">
                    {currentSubject.examBoard} Higher Mark Scheme Rationale
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  <strong className="text-white">Explanation: </strong>
                  {currentQ.explanation}
                </p>

                {((currentQ.markSchemeKeywords && currentQ.markSchemeKeywords.length > 0) ||
                  (currentQ.markschemeKeywords && currentQ.markschemeKeywords.length > 0)) && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(currentQ.markSchemeKeywords || currentQ.markschemeKeywords || []).map((kw, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-cyan-300 border border-slate-800"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
                  {onAddFlashcard && (
                    <button
                      onClick={() => handleSaveQuestionAsFlashcard(currentQ)}
                      className="px-3 py-1.5 rounded-lg bg-amber-950/60 hover:bg-amber-900/60 border border-amber-500/40 text-amber-300 text-[11px] font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>
                        {savedFlashcardIds.includes(currentQ.id) ? 'Saved to Deck ✓' : 'Turn into Flashcard'}
                      </span>
                    </button>
                  )}
                  {onAskAI && (
                    <button
                      onClick={() =>
                        onAskAI(
                          currentSubject.id,
                          `Explain this question step by step (${currentQ.topic}): "${currentQ.question}"`
                        )
                      }
                      className="px-3 py-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/40 text-purple-300 text-[11px] font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Brain className="w-3.5 h-3.5" />
                      <span>Explain Further in Revision AI</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex items-center justify-between pt-2">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 disabled:opacity-30 text-xs font-semibold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous
              </button>

              {currentAnswer && (
                <button
                  onClick={() => {
                    if (currentIndex + 1 < questions.length) {
                      setCurrentIndex((prev) => prev + 1);
                    } else {
                      finishQuiz();
                    }
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center gap-2"
                >
                  <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'Finish & View Analytics'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 3: ENHANCED TELEMETRY & PER-TOPIC MASTERY REPORT */}
      {isQuizCompleted && (
        <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
          <div className="rounded-3xl bg-slate-900 border border-cyan-500/40 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 mx-auto p-[1px] shadow-xl shadow-cyan-500/30">
                <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center">
                  <Award className="w-8 h-8 text-cyan-400" />
                </div>
              </div>
              <span className="text-xs font-mono uppercase text-cyan-400 tracking-wider block">
                Higher Tier Quiz Telemetry
              </span>
              <h3 className="text-2xl font-black text-white">
                {finalPercentage >= 80 ? 'Grade 9 Pace, Matthew!' : finalPercentage >= 65 ? 'Strong Effort, Matthew!' : 'Diagnostic Complete, Matthew'}
              </h3>
              <p className="text-xs text-slate-400">
                {questions.length} questions in {currentSubject.name} • Completed in {formatDuration(elapsedSeconds)} • Best Streak: {bestStreak}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
              <div>
                <div className="text-xs font-mono text-slate-400">Score</div>
                <div className="text-xl font-bold font-mono text-white mt-0.5">
                  {liveScore} / {questions.length}
                </div>
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">Accuracy</div>
                <div className="text-xl font-bold font-mono text-cyan-300 mt-0.5">
                  {finalPercentage}%
                </div>
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">Est. Grade</div>
                <div className="text-xl font-black font-mono text-emerald-400 mt-0.5">
                  Grade {predictedGrade}
                </div>
              </div>
            </div>

            {/* Per-Topic Breakdown Bars */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Topic-by-Topic Mastery Breakdown
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {completionTopicStats.map((st) => (
                  <div key={st.topic} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-200 font-medium truncate">{st.topic}</span>
                      <span
                        className={`font-mono font-bold shrink-0 ${
                          st.pct >= 80 ? 'text-emerald-400' : st.pct >= 60 ? 'text-amber-300' : 'text-rose-400'
                        }`}
                      >
                        {st.correct}/{st.total} ({st.pct}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          st.pct >= 80 ? 'bg-emerald-400' : st.pct >= 60 ? 'bg-amber-400' : 'bg-rose-400'
                        }`}
                        style={{ width: `${st.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => launchQuiz()}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Fresh Quiz Same Topics
              </button>

              {missedQuestions.length > 0 && (
                <button
                  onClick={() => {
                    const weakTopicList = Array.from(new Set(missedQuestions.map((m) => m.q.topic)));
                    setSelectedTopics(weakTopicList);
                    launchQuiz(weakTopicList);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4" /> Drill Missed Topics ({missedQuestions.length} Qs missed)
                </button>
              )}

              <button
                onClick={() => {
                  setIsQuizActive(false);
                  setIsQuizCompleted(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider"
              >
                Configure New Quiz
              </button>
            </div>
          </div>

          {/* Review Wrong / Unanswered Questions */}
          {missedQuestions.length > 0 && (
            <div className="rounded-3xl bg-slate-900/60 border border-rose-500/30 p-6 space-y-4">
              <button
                onClick={() => setShowMissedReview((v) => !v)}
                className="w-full flex items-center justify-between text-left"
              >
                <h4 className="text-sm font-bold text-rose-300 flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Review Missed Questions ({missedQuestions.length})
                </h4>
                {showMissedReview ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>

              {showMissedReview && (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {missedQuestions.map(({ q, idx, ans }) => (
                    <div key={q.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                        <span>Q{idx + 1} • {q.topic}</span>
                        {ans && (
                          <span className="text-rose-400">
                            Picked: {q.options[ans.selectedIndex]}
                          </span>
                        )}
                      </div>
                      <div className="font-bold text-white">{q.question}</div>
                      <div className="text-emerald-300 font-semibold">
                        ✓ Right Answer: {q.options[q.correctAnswerIndex]}
                      </div>
                      <div className="text-slate-300 leading-relaxed">{q.explanation}</div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {onAddFlashcard && (
                          <button
                            onClick={() => handleSaveQuestionAsFlashcard(q)}
                            className="text-[11px] font-bold text-amber-300 hover:underline flex items-center gap-1"
                          >
                            <Plus className="w-3 h-3" /> {savedFlashcardIds.includes(q.id) ? 'Saved ✓' : 'Save to Flashcards'}
                          </button>
                        )}
                        {onAskAI && (
                          <button
                            onClick={() => onAskAI(currentSubject.id, `Explain: ${q.question}`)}
                            className="text-[11px] font-bold text-purple-300 hover:underline flex items-center gap-1"
                          >
                            <Brain className="w-3 h-3" /> Ask Revision AI
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
