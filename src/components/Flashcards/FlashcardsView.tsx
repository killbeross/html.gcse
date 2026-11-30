import React, { useState } from 'react';
import { 
  SubjectId, Flashcard 
} from '../../types';
import { SUBJECTS } from '../../data/subjects';
import { 
  Layers, Plus, RotateCw, Check, X, Search, Sparkles, 
  Trash2, BookOpen, Filter, ArrowLeft, ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FlashcardsViewProps {
  flashcards: Flashcard[];
  onAddFlashcard: (card: Flashcard) => void;
  onUpdateFlashcard: (card: Flashcard) => void;
  onDeleteFlashcard: (id: string) => void;
  selectedSubjectId: SubjectId;
  onSelectSubjectId: (id: SubjectId) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  flashcards,
  onAddFlashcard,
  onUpdateFlashcard,
  onDeleteFlashcard,
  selectedSubjectId,
  onSelectSubjectId
}) => {
  const currentSubject = SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];

  const [mode, setMode] = useState<'practice' | 'browse'>('practice');
  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Practice session state
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  
  // New Card Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [newFront, setNewFront] = useState<string>('');
  const [newBack, setNewBack] = useState<string>('');
  const [newTopic, setNewTopic] = useState<string>(currentSubject.topics[0] || 'General');

  // Filter cards by subject, topic, and search
  const subjectCards = flashcards.filter(
    (c) => c.subjectId === selectedSubjectId || (selectedSubjectId.startsWith('english') && c.subjectId.startsWith('english'))
  );
  const filteredCards = subjectCards.filter((card) => {
    if (selectedTopic !== 'ALL' && card.topic !== selectedTopic) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        card.front.toLowerCase().includes(q) ||
        card.back.toLowerCase().includes(q) ||
        card.topic.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeCard = filteredCards[currentCardIndex];

  // Practice response
  const handleRateCard = (knowsIt: boolean) => {
    if (!activeCard) return;

    const updated: Flashcard = {
      ...activeCard,
      mastered: knowsIt,
      timesReviewed: (activeCard.timesReviewed || 0) + 1,
      lastReviewed: new Date().toISOString().split('T')[0]
    };
    onUpdateFlashcard(updated);

    if (knowsIt && !activeCard.mastered) {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 }
      });
    }

    // Go to next card
    setIsFlipped(false);
    if (currentCardIndex + 1 < filteredCards.length) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setCurrentCardIndex(0);
    }
  };

  // Submit new custom flashcard (User Requirement!)
  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;

    const newCard: Flashcard = {
      id: `custom-fc-${Date.now()}`,
      subjectId: selectedSubjectId,
      topic: newTopic,
      front: newFront.trim(),
      back: newBack.trim(),
      mastered: false,
      timesReviewed: 0
    };

    onAddFlashcard(newCard);
    setNewFront('');
    setNewBack('');
    setIsAddModalOpen(false);
  };

  const masteredCount = subjectCards.filter((c) => c.mastered).length;
  const masteryPercentage = subjectCards.length > 0 ? Math.round((masteredCount / subjectCards.length) * 100) : 0;

  return (
    <div className="space-y-6 pb-16 animate-fade-in">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-amber-400" />
            <span>Spaced Repetition Flashcards</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-500/30 font-mono">
              Topic-Organised
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Organised by GCSE topic. Create custom cards and practice with 3D flipcards to cement memory.
          </p>
        </div>

        {/* Action Button: Create New Flashcard */}
        <button
          onClick={() => {
            setNewTopic(currentSubject.topics[0] || 'General');
            setIsAddModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Create New Flashcard</span>
        </button>
      </div>

      {/* Subject Selector Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {SUBJECTS.map((sub) => {
          const isSelected = sub.id === selectedSubjectId;
          return (
            <button
              key={sub.id}
              onClick={() => {
                onSelectSubjectId(sub.id);
                setSelectedTopic('ALL');
                setCurrentCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-lg shadow-amber-950/50'
                  : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900/60 hover:text-slate-200'
              }`}
              style={{
                borderColor: isSelected ? sub.color : undefined
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: sub.color }}
              />
              <span>{sub.name}</span>
            </button>
          );
        })}
      </div>

      {/* Mode Switcher & Mastery Telemetry */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-800">
        
        {/* Toggle Mode */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setMode('practice')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'practice'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Practice Deck
          </button>
          <button
            onClick={() => setMode('browse')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'browse'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Browse All ({subjectCards.length})
          </button>
        </div>

        {/* Mastery Telemetry */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-slate-400">
            Mastery: <strong className="text-amber-300">{masteredCount}</strong> / {subjectCards.length}
          </span>
          <div className="w-28 bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${masteryPercentage}%` }}
            />
          </div>
          <span className="text-amber-400 font-bold">{masteryPercentage}%</span>
        </div>
      </div>

      {/* Topic Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <button
          onClick={() => {
            setSelectedTopic('ALL');
            setCurrentCardIndex(0);
            setIsFlipped(false);
          }}
          className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-colors ${
            selectedTopic === 'ALL'
              ? 'bg-slate-800 text-cyan-300 border border-cyan-500/40'
              : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          All Topics ({subjectCards.length})
        </button>

        {currentSubject.topics.map((t) => {
          const count = subjectCards.filter((c) => c.topic === t).length;
          return (
            <button
              key={t}
              onClick={() => {
                setSelectedTopic(t);
                setCurrentCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-colors ${
                selectedTopic === t
                  ? 'bg-slate-800 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {t} {count > 0 && <span className="text-[10px] opacity-70">({count})</span>}
            </button>
          );
        })}
      </div>

      {/* Mode 1: 3D Flipcard Practice Mode */}
      {mode === 'practice' && (
        <div className="max-w-2xl mx-auto space-y-6">
          {filteredCards.length > 0 && activeCard ? (
            <>
              {/* Card Header & Counter */}
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded-lg border border-amber-500/30">
                  <BookOpen className="w-3.5 h-3.5" /> {activeCard.topic}
                </span>

                <div className="flex items-center gap-2">
                  <span>Card {currentCardIndex + 1} of {filteredCards.length}</span>
                  {activeCard.mastered && (
                    <span className="text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                      ✓ Mastered
                    </span>
                  )}
                </div>
              </div>

              {/* 3D Flip Card Container */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full h-80 cursor-pointer perspective-1000 select-none group"
              >
                <div
                  className={`w-full h-full relative duration-500 transform-style-3d transition-transform rounded-3xl ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front Side: Question */}
                  <div className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-amber-500/30 p-8 shadow-2xl shadow-amber-950/30 flex flex-col justify-between group-hover:border-amber-400/60 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30">
                        QUESTION / CONCEPT
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                        <RotateCw className="w-3.5 h-3.5" /> Click to flip
                      </span>
                    </div>

                    <div className="text-center my-auto">
                      <h3 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                        {activeCard.front}
                      </h3>
                    </div>

                    <div className="text-center text-[11px] font-mono text-slate-500">
                      Space or Click to reveal answer
                    </div>
                  </div>

                  {/* Back Side: Answer */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/50 border border-cyan-500/40 p-8 shadow-2xl shadow-cyan-950/40 flex flex-col justify-between overflow-y-auto">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                        DETAILED ANSWER &amp; KEY FACTS
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                        <RotateCw className="w-3.5 h-3.5" /> Click to flip back
                      </span>
                    </div>

                    <div className="my-auto py-2">
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line font-normal">
                        {activeCard.back}
                      </p>
                    </div>

                    <div className="text-center text-[11px] font-mono text-slate-500">
                      Rate your recall below
                    </div>
                  </div>
                </div>
              </div>

              {/* Practice Response Controls */}
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  onClick={() => handleRateCard(false)}
                  className="flex-1 py-3 px-4 rounded-2xl bg-slate-950 hover:bg-rose-950/50 border border-rose-500/40 hover:border-rose-400 text-rose-300 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <X className="w-4 h-4 text-rose-400" />
                  <span>Review Again</span>
                </button>

                <button
                  onClick={() => handleRateCard(true)}
                  className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>I Know This!</span>
                </button>
              </div>

              {/* Prev / Next navigation */}
              <div className="flex items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2">
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentCardIndex((prev) => (prev > 0 ? prev - 1 : filteredCards.length - 1));
                  }}
                  className="hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous
                </button>
                <span>•</span>
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentCardIndex((prev) => (prev + 1 < filteredCards.length ? prev + 1 : 0));
                  }}
                  className="hover:text-white flex items-center gap-1"
                >
                  Next <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <div className="p-12 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-4">
              <Layers className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-base font-bold text-white">No Flashcards in this Topic</h3>
              <p className="text-xs text-slate-400">
                Click &ldquo;Create New Flashcard&rdquo; to add custom questions and formulas for Matthew!
              </p>
            </div>
          )}
        </div>
      )}

      {/* Mode 2: Browse All Cards */}
      {mode === 'browse' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search flashcards by question, answer, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCards.map((card) => (
              <div
                key={card.id}
                className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between gap-4 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                      {card.topic}
                    </span>
                    <button
                      onClick={() => onDeleteFlashcard(card.id)}
                      className="text-slate-600 hover:text-rose-400 transition-colors p-1"
                      title="Delete card"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h4 className="text-xs font-bold text-white mb-2 leading-snug">
                    {card.front}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line border-t border-slate-900 pt-2">
                    {card.back}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-900 text-[10px] font-mono text-slate-500">
                  <span>Reviewed: {card.timesReviewed} times</span>
                  <span className={card.mastered ? 'text-emerald-400' : 'text-slate-500'}>
                    {card.mastered ? '✓ Mastered' : 'Needs Practice'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Create Custom Flashcard (User Requirement!) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-slate-900 border border-amber-500/40 rounded-2xl p-6 shadow-2xl shadow-amber-950/50 space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-amber-400" /> Create Custom Flashcard
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCard} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Topic:
                </label>
                <select
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  {currentSubject.topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Front Side (Question, Term, or Formula):
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. State the formula for Kinetic Energy and required units."
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Back Side (Answer, Key Points, Markscheme phrases):
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="e.g. E_k = 1/2 m v² where m is mass in kg and v is speed in m/s. Unit of energy is Joules (J)."
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wide"
                >
                  Save Flashcard
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
