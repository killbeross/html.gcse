import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  Brain,
  Send,
  Sparkles,
  Volume2,
  Copy,
  Check,
  Plus,
  HelpCircle,
  BookOpen,
  Search,
  Trash2,
  Key,
  Settings,
  ChevronRight,
  ChevronDown,
  Zap,
  X,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { SubjectId, Flashcard, TopicKnowledge } from '../../types';
import { SUBJECTS } from '../../data/subjects';
import {
  getTopicsForSubject,
  queryRevisionKnowledgeEngine,
  generateWithGeminiAPI
} from '../../data/topicKnowledge';
import { RichMarkdown } from './RichMarkdown';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  subjectId?: SubjectId;
  matchedTopicName?: string;
  followUps?: string[];
  modeUsed?: 'spec-engine' | 'gemini-live';
  timestamp: string;
}

interface RevisionAIViewProps {
  onAddFlashcard: (card: Flashcard) => void;
  selectedSubjectId: SubjectId;
  onSelectSubjectId: (id: SubjectId) => void;
  onLaunchTopicQuiz?: (subjectId: SubjectId, topic?: string) => void;
  initialPrompt?: string | null;
  onClearInitialPrompt?: () => void;
}

const WELCOME_MESSAGE: Message = {
  id: 'welcome-msg',
  sender: 'ai',
  text: `### 👋 Hello Matthew! Quantum Revision AI is Ready (Higher Tier)

I now contain complete **Higher Tier specification data** across **all 94 topics in your 11 GCSEs** (*OCR Maths J560 Higher*, *OCR Additional Maths 6993*, *OCR Computer Science J277*, *AQA Triple Science 8461/8462/8463*, *AQA English Language & Literature*, *AQA RS Christianity & Hinduism*, *AQA History*, and *Edexcel German Higher*).

- **Pick any topic** in the Spec Navigator on the left for instant **Grade 8–9 notes, formulae/quotes, worked solutions, and examiner traps**.
- Or ask **any question** below (e.g. *"How does ADH control kidney permeability?"*, *"Explain Le Chatelier's principle"*, *"Check Factor Theorem with an example"*).`,
  timestamp: 'Just now'
};

const GEMINI_KEY_STORAGE = 'matthew_gcse_gemini_key';

export const RevisionAIView: React.FC<RevisionAIViewProps> = ({
  onAddFlashcard,
  selectedSubjectId,
  onSelectSubjectId,
  onLaunchTopicQuiz,
  initialPrompt,
  onClearInitialPrompt
}) => {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Spec Explorer Sidebar state
  const [showTopicExplorer, setShowTopicExplorer] = useState<boolean>(true);
  const [topicSearch, setTopicSearch] = useState<string>('');
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);

  // Optional Gemini API Key Mode
  const [geminiApiKey, setGeminiApiKey] = useState<string>(() => {
    try {
      return localStorage.getItem(GEMINI_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  });
  const [useLiveGemini, setUseLiveGemini] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(GEMINI_KEY_STORAGE));
    } catch {
      return false;
    }
  });
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const [apiKeyDraft, setApiKeyDraft] = useState<string>(geminiApiKey);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const currentSubject = SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];
  const subjectTopics = useMemo(
    () => getTopicsForSubject(currentSubject.id),
    [currentSubject.id]
  );

  const filteredSubjectTopics = useMemo(() => {
    if (!topicSearch.trim()) return subjectTopics;
    const q = topicSearch.toLowerCase();
    return subjectTopics.filter(
      (tk) =>
        tk.topic.toLowerCase().includes(q) ||
        tk.subtopics.some((s) => s.toLowerCase().includes(q)) ||
        tk.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [subjectTopics, topicSearch]);

  const starterPrompts: { subject: SubjectId; label: string; prompt: string }[] = [
    {
      subject: 'cs',
      label: 'OCR CS: FDE Cycle & Registers',
      prompt: 'Explain 1.1 Systems Architecture (CPU, Von Neumann & FDE)'
    },
    {
      subject: 'maths',
      label: 'OCR Maths: Quadratic Inequalities',
      prompt: 'Worked Grade 9 example for Equations, Inequalities & Iteration'
    },
    {
      subject: 'science-phys',
      label: 'Physics: National Grid & Transformers',
      prompt: 'Why do step-up transformers increase efficiency in the National Grid?'
    },
    {
      subject: 'science-bio',
      label: 'Biology: Kidney ADH & Negative Feedback',
      prompt: 'Explain ADH, kidney osmoregulation and eye accommodation'
    },
    {
      subject: 'rs',
      label: 'AQA RS: Brahman & Atman',
      prompt: 'Explain Hinduism Beliefs: Brahman, Atman, Advaita and salt in water'
    },
    {
      subject: 'german',
      label: 'German: Passive & Word Order',
      prompt: 'Explain German Tenses, Passive Voice and Subordinate Word Order'
    },
    {
      subject: 'english-lit',
      label: 'AQA Lit: Macbeth Guilt & Regicide',
      prompt: 'Explain Macbeth guilt motifs, regicide and Grade 9 quotes'
    }
  ];

  const handleSendMessage = useCallback(
    async (textToSend?: string, explicitSubject?: SubjectId) => {
      const query = (textToSend ?? inputPrompt).trim();
      if (!query || isTyping) return;

      const activeSub = explicitSubject || selectedSubjectId;
      if (explicitSubject && explicitSubject !== selectedSubjectId) {
        onSelectSubjectId(explicitSubject);
      }

      const userMessage: Message = {
        id: `msg-${Date.now()}`,
        sender: 'user',
        text: query,
        subjectId: activeSub,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, userMessage]);
      if (!textToSend) setInputPrompt('');
      setIsTyping(true);

      // Always run fast local Spec Engine to capture topic linkage + offline fallback
      const localResult = queryRevisionKnowledgeEngine(query, activeSub);
      if (localResult.detectedSubjectId !== activeSub && !explicitSubject) {
        onSelectSubjectId(localResult.detectedSubjectId);
      }

      if (useLiveGemini && geminiApiKey.trim()) {
        try {
          const liveMarkdown = await generateWithGeminiAPI(
            geminiApiKey,
            query,
            localResult.detectedSubjectId,
            messages.filter((m) => m.id !== 'welcome-msg')
          );
          const aiMsg: Message = {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: liveMarkdown,
            subjectId: localResult.detectedSubjectId,
            matchedTopicName: localResult.matchedTopic?.topic,
            followUps: localResult.followUpSuggestions,
            modeUsed: 'gemini-live',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages((prev) => [...prev, aiMsg]);
          setIsTyping(false);
          return;
        } catch (err) {
          console.warn('Gemini Live failed, falling back to Built-in Spec Engine:', err);
          showToast('Live Gemini unavailable — answered using Built-in Higher Spec Engine');
        }
      }

      setTimeout(() => {
        const aiMessage: Message = {
          id: `ai-msg-${Date.now()}`,
          sender: 'ai',
          text: localResult.markdown,
          subjectId: localResult.detectedSubjectId,
          matchedTopicName: localResult.matchedTopic?.topic,
          followUps: localResult.followUpSuggestions,
          modeUsed: 'spec-engine',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, aiMessage]);
        setIsTyping(false);
      }, 320);
    },
    [
      inputPrompt,
      isTyping,
      selectedSubjectId,
      onSelectSubjectId,
      useLiveGemini,
      geminiApiKey,
      messages,
      showToast
    ]
  );

  // Auto-send prompt passed from QuizzesView or other tabs
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      const promptToRun = initialPrompt;
      onClearInitialPrompt?.();
      handleSendMessage(promptToRun, selectedSubjectId);
    }
  }, [initialPrompt, onClearInitialPrompt, selectedSubjectId, handleSendMessage]);

  const handleSaveAsFlashcard = (msg: Message) => {
    const cleanLines = msg.text
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !l.startsWith('---'));
    const title =
      cleanLines[0]?.replace(/^[#>*\s📘🔑✍️🎯📋⚡🧠👋]+/g, '').replace(/\*\*/g, '').trim() ||
      msg.matchedTopicName ||
      'GCSE Key Concept';

    const bodyLines = cleanLines
      .slice(1, 8)
      .filter((l) => !l.startsWith('###'))
      .join('\n')
      .replace(/[#*`]/g, '');

    const targetSub = msg.subjectId || selectedSubjectId;
    const subMeta = SUBJECTS.find((s) => s.id === targetSub) || currentSubject;

    const newCard: Flashcard = {
      id: `fc-from-ai-${Date.now()}`,
      subjectId: targetSub,
      topic: msg.matchedTopicName || subMeta.topics[0] || 'General',
      front: title,
      back: bodyLines || msg.text.slice(0, 350),
      mastered: false,
      timesReviewed: 0
    };

    onAddFlashcard(newCard);
    showToast(`Flashcard added to ${subMeta.name} deck!`);
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      const cleanText = text.replace(/[#*_`>\[\]\\]/g, ' ');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.02;
      utterance.onend = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveGeminiKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = apiKeyDraft.trim();
    setGeminiApiKey(cleaned);
    try {
      if (cleaned) localStorage.setItem(GEMINI_KEY_STORAGE, cleaned);
      else localStorage.removeItem(GEMINI_KEY_STORAGE);
    } catch {
      // ignore storage errors
    }
    setUseLiveGemini(Boolean(cleaned));
    setShowSettingsModal(false);
    showToast(cleaned ? 'Live Gemini AI Mode enabled!' : 'Switched to Built-in Higher Spec Engine');
  };

  const handleTopicQuickAction = (tk: TopicKnowledge, actionPromptPrefix: string) => {
    handleSendMessage(`${actionPromptPrefix}: ${tk.topic}`, tk.subjectId);
  };

  return (
    <div className="space-y-4 pb-10 animate-fade-in flex flex-col lg:h-[calc(100vh-120px)] lg:max-h-[860px]">
      {/* Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 border border-cyan-500/50 text-cyan-200 text-xs font-bold shadow-2xl flex items-center gap-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5 flex-wrap">
            <Brain className="w-6 h-6 text-purple-400" />
            <span>Revision AI Tutor</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 font-mono">
              {useLiveGemini && geminiApiKey ? 'Gemini Live + Spec Brain' : 'All 94 Higher Topics Indexed'}
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Instant Higher Tier explanations, formulas, set quotes, worked solutions &amp; examiner mark-scheme guidance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowTopicExplorer((v) => !v)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5"
          >
            {showTopicExplorer ? <PanelLeftClose className="w-3.5 h-3.5 text-cyan-400" /> : <PanelLeftOpen className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{showTopicExplorer ? 'Hide Syllabus' : 'Spec Syllabus'}</span>
          </button>

          <button
            onClick={() => {
              setApiKeyDraft(geminiApiKey);
              setShowSettingsModal(true);
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              useLiveGemini && geminiApiKey
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>{useLiveGemini && geminiApiKey ? 'Live AI Active' : 'AI Mode'}</span>
          </button>

          <button
            onClick={() => setMessages([WELCOME_MESSAGE])}
            className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-rose-300 text-xs flex items-center gap-1"
            title="Clear chat history"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Subject Context Selector Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none shrink-0">
        {SUBJECTS.map((sub) => {
          const isSelected = sub.id === selectedSubjectId;
          return (
            <button
              key={sub.id}
              onClick={() => {
                onSelectSubjectId(sub.id);
                setTopicSearch('');
                setExpandedTopicId(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 border ${
                isSelected
                  ? 'bg-purple-950/60 text-purple-200 border-purple-500/50 shadow-md shadow-purple-950/40'
                  : 'bg-slate-950/50 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: sub.color }} />
              <span>{sub.name}</span>
              <span className="text-[10px] text-slate-500 font-mono">{sub.examBoard}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace: Spec Topic Navigator + Chat Column */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-4">
        {/* Left Sidebar: Interactive Specification Topic Navigator */}
        {showTopicExplorer && (
          <aside className="lg:w-80 shrink-0 rounded-3xl bg-slate-900/60 border border-slate-800 p-4 flex flex-col gap-3 max-h-[380px] lg:max-h-full">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div>
                <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{currentSubject.name} Spec ({subjectTopics.length})</span>
                </h3>
                <p className="text-[10px] font-mono text-slate-400">
                  {currentSubject.examBoard} • {currentSubject.specCode}
                </p>
              </div>
              {onLaunchTopicQuiz && (
                <button
                  onClick={() => onLaunchTopicQuiz(currentSubject.id)}
                  className="text-[10px] font-mono font-bold px-2 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/60"
                >
                  Subject Quiz →
                </button>
              )}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Filter spec topics or keywords..."
                value={topicSearch}
                onChange={(e) => setTopicSearch(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {filteredSubjectTopics.map((tk) => {
                const isExpanded = expandedTopicId === tk.id;
                return (
                  <div
                    key={tk.id}
                    className={`rounded-xl border transition-all ${
                      isExpanded
                        ? 'bg-slate-950 border-purple-500/50 shadow-lg'
                        : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <button
                      onClick={() => setExpandedTopicId(isExpanded ? null : tk.id)}
                      className="w-full p-2.5 text-left flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-200 leading-snug">
                          {tk.topic}
                        </div>
                        <div className="flex flex-wrap items-center gap-1 mt-1">
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-900 text-cyan-300 border border-slate-800">
                            {tk.paper}
                          </span>
                          {tk.tierFocus === 'Higher Only' && (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                              ▲ Higher
                            </span>
                          )}
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="px-2.5 pb-2.5 pt-1 border-t border-slate-900 space-y-2">
                        <div className="text-[10px] text-slate-400 space-y-0.5">
                          {tk.subtopics.slice(0, 4).map((st, idx) => (
                            <div key={idx} className="truncate">
                              • {st}
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                          <button
                            onClick={() => handleTopicQuickAction(tk, 'Explain')}
                            className="py-1.5 px-2 rounded-lg bg-purple-950/70 hover:bg-purple-900/70 text-purple-200 border border-purple-500/30 text-center"
                          >
                            Full Deep Dive
                          </button>
                          <button
                            onClick={() => handleTopicQuickAction(tk, 'Key formulas equations quotes rules for')}
                            className="py-1.5 px-2 rounded-lg bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-200 border border-cyan-500/30 text-center"
                          >
                            Key Eqns/Quotes
                          </button>
                          <button
                            onClick={() => handleTopicQuickAction(tk, 'Worked Grade 9 example for')}
                            className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-center"
                          >
                            Worked Example
                          </button>
                          <button
                            onClick={() => handleTopicQuickAction(tk, 'Common examiner traps pitfalls in')}
                            className="py-1.5 px-2 rounded-lg bg-amber-950/60 hover:bg-amber-900/60 text-amber-200 border border-amber-500/30 text-center"
                          >
                            Examiner Traps
                          </button>
                        </div>

                        {onLaunchTopicQuiz && (
                          <button
                            onClick={() => onLaunchTopicQuiz(tk.subjectId, tk.topic)}
                            className="w-full py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold flex items-center justify-center gap-1"
                          >
                            <HelpCircle className="w-3 h-3" /> Launch Quiz on This Topic
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Right Column: Chat Feed & Input */}
        <div className="flex-1 min-w-0 flex flex-col gap-3 min-h-[450px]">
          {/* Cross-Subject Quick Starters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs shrink-0">
            <span className="text-slate-500 font-mono text-[11px] whitespace-nowrap flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan-400" /> Quick Prompts:
            </span>
            {starterPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.prompt, p.subject)}
                className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 whitespace-nowrap transition-colors text-[11px] font-medium"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Chat Message Log */}
          <div className="flex-1 overflow-y-auto rounded-3xl bg-slate-950/75 border border-slate-800/80 p-4 sm:p-5 space-y-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span className="text-[10px] font-mono text-slate-500">
                    {msg.sender === 'user'
                      ? 'Matthew'
                      : msg.modeUsed === 'gemini-live'
                      ? 'Quantum AI • Gemini Live'
                      : 'Quantum AI • Higher Spec Engine'}
                  </span>
                  <span className="text-[9px] font-mono text-slate-600">{msg.timestamp}</span>
                </div>

                <div
                  className={`max-w-3xl p-4 sm:p-5 rounded-2xl shadow-lg ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none text-xs sm:text-sm'
                      : 'bg-slate-900/95 border border-slate-800 rounded-bl-none w-full'
                  }`}
                >
                  {msg.sender === 'user' ? (
                    <div className="whitespace-pre-line font-medium">{msg.text}</div>
                  ) : (
                    <RichMarkdown content={msg.text} />
                  )}

                  {/* Interactive Follow-Up Suggestion Pills */}
                  {msg.sender === 'ai' && msg.followUps && msg.followUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-800/70">
                      {msg.followUps.map((fup, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(fup, msg.subjectId)}
                          className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-purple-500/40 text-purple-300 transition-colors flex items-center gap-1"
                        >
                          <Zap className="w-3 h-3 text-cyan-400" />
                          <span>{fup}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* AI Action Bar */}
                  {msg.sender === 'ai' && msg.id !== 'welcome-msg' && (
                    <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400 font-mono">
                      <button
                        onClick={() => handleSpeak(msg.text)}
                        className="hover:text-cyan-300 flex items-center gap-1 transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{isSpeaking ? 'Stop Audio' : 'Listen'}</span>
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-cyan-300 flex items-center gap-1 transition-colors"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => handleSaveAsFlashcard(msg)}
                        className="hover:text-amber-300 flex items-center gap-1 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Save Flashcard</span>
                      </button>
                      {onLaunchTopicQuiz && msg.matchedTopicName && (
                        <>
                          <span>•</span>
                          <button
                            onClick={() =>
                              onLaunchTopicQuiz(
                                msg.subjectId || selectedSubjectId,
                                msg.matchedTopicName
                              )
                            }
                            className="hover:text-emerald-300 flex items-center gap-1 transition-colors text-emerald-400"
                          >
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>Quiz on Topic</span>
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-slate-900 p-3 rounded-2xl w-64 border border-slate-800">
                <Sparkles className="w-4 h-4 animate-spin-slow" />
                <span>Consulting Higher Tier specs...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <div className="shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="relative flex items-center"
            >
              <input
                type="text"
                placeholder={`Ask anything about ${currentSubject.name} or any GCSE topic (e.g. "Explain Le Chatelier", "Quiz me on Factor Theorem", "Fleming's left-hand rule")...`}
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                className="w-full bg-slate-900 border border-cyan-500/30 rounded-2xl pl-5 pr-28 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 shadow-xl shadow-cyan-950/30"
              />
              <button
                type="submit"
                disabled={!inputPrompt.trim() || isTyping}
                className="absolute right-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-40 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Optional Gemini Live API Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-purple-500/40 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Settings className="w-4 h-4 text-purple-400" /> Revision AI Engine Mode
              </h3>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>
                <strong>Built-in Higher Spec Engine (Default):</strong> Works instantly offline with zero API key across all 94 indexed GCSE Higher topics.
              </p>
              <p>
                <strong>Optional Live Gemini Tutor:</strong> Paste a Google Gemini API key below (stored only inside Matthew&apos;s local browser storage) for completely open-ended conversational follow-ups, essay marking feedback, or custom maths walkthroughs.
              </p>
            </div>

            <form onSubmit={handleSaveGeminiKey} className="space-y-3">
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">
                  Gemini API Key (leave blank for Offline Spec Engine):
                </label>
                <input
                  type="password"
                  value={apiKeyDraft}
                  onChange={(e) => setApiKeyDraft(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs uppercase tracking-wide"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
