import React, { useState, useEffect } from 'react';
import { ToolTab, SubjectId, PastPaper, Flashcard } from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { BackgroundParticles } from './components/BackgroundParticles';
import { DashboardHome } from './components/DashboardHome';
import { PastPapersView } from './components/PastPapers/PastPapersView';
import { QuizzesView } from './components/Quizzes/QuizzesView';
import { FlashcardsView } from './components/Flashcards/FlashcardsView';
import { RevisionAIView } from './components/RevisionAI/RevisionAIView';
import { VideosView } from './components/Videos/VideosView';
import { getSavedPastPapers, savePastPapers } from './data/pastPapersData';
import { getSavedFlashcards, saveFlashcards } from './data/flashcardsData';

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<ToolTab>('dashboard');
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('maths');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Cross-tool navigation bridge states
  const [quizPreselectedTopic, setQuizPreselectedTopic] = useState<string | null>(null);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | null>(null);

  // Persistent data state
  const [pastPapers, setPastPapers] = useState<PastPaper[]>(() => getSavedPastPapers());
  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => getSavedFlashcards());

  const handleLaunchQuizForTopic = (subjectId: SubjectId, topic?: string) => {
    setSelectedSubjectId(subjectId);
    setQuizPreselectedTopic(topic || null);
    setCurrentTab('quizzes');
  };

  const handleAskAI = (subjectId: SubjectId, prompt: string) => {
    setSelectedSubjectId(subjectId);
    setAiInitialPrompt(prompt);
    setCurrentTab('revision-ai');
  };

  // Past paper updater
  const handleUpdatePaper = (updatedPaper: PastPaper) => {
    const updated = pastPapers.map((p) => (p.id === updatedPaper.id ? updatedPaper : p));
    setPastPapers(updated);
    savePastPapers(updated);
  };

  // Flashcard methods
  const handleAddFlashcard = (card: Flashcard) => {
    const updated = [card, ...flashcards];
    setFlashcards(updated);
    saveFlashcards(updated);
  };

  const handleUpdateFlashcard = (card: Flashcard) => {
    const updated = flashcards.map((c) => (c.id === card.id ? card : c));
    setFlashcards(updated);
    saveFlashcards(updated);
  };

  const handleDeleteFlashcard = (id: string) => {
    const updated = flashcards.filter((c) => c.id !== id);
    setFlashcards(updated);
    saveFlashcards(updated);
  };

  return (
    <div className="relative min-h-screen bg-[#070913] text-slate-100 flex flex-col sci-grid font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Background Quantum Particle Nodes */}
      <BackgroundParticles />

      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Futuristic Burger Drawer Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onSelectSubject={setSelectedSubjectId}
        selectedSubject={selectedSubjectId}
      />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {currentTab === 'dashboard' && (
          <DashboardHome
            onSelectTab={setCurrentTab}
            onSelectSubject={(subId) => {
              setSelectedSubjectId(subId);
              setCurrentTab('past-papers');
            }}
            pastPapers={pastPapers}
            flashcards={flashcards}
          />
        )}

        {currentTab === 'past-papers' && (
          <PastPapersView
            pastPapers={pastPapers}
            onUpdatePaper={handleUpdatePaper}
            selectedSubjectId={selectedSubjectId}
            onSelectSubjectId={setSelectedSubjectId}
          />
        )}

        {currentTab === 'quizzes' && (
          <QuizzesView
            selectedSubjectId={selectedSubjectId}
            onSelectSubjectId={setSelectedSubjectId}
            onAddFlashcard={handleAddFlashcard}
            onAskAI={handleAskAI}
            preselectedTopic={quizPreselectedTopic}
            onClearPreselectedTopic={() => setQuizPreselectedTopic(null)}
          />
        )}

        {currentTab === 'flashcards' && (
          <FlashcardsView
            flashcards={flashcards}
            onAddFlashcard={handleAddFlashcard}
            onUpdateFlashcard={handleUpdateFlashcard}
            onDeleteFlashcard={handleDeleteFlashcard}
            selectedSubjectId={selectedSubjectId}
            onSelectSubjectId={setSelectedSubjectId}
          />
        )}

        {currentTab === 'revision-ai' && (
          <RevisionAIView
            onAddFlashcard={handleAddFlashcard}
            selectedSubjectId={selectedSubjectId}
            onSelectSubjectId={setSelectedSubjectId}
            onLaunchTopicQuiz={handleLaunchQuizForTopic}
            initialPrompt={aiInitialPrompt}
            onClearInitialPrompt={() => setAiInitialPrompt(null)}
          />
        )}

        {currentTab === 'videos' && (
          <VideosView
            selectedSubjectId={selectedSubjectId}
            onSelectSubjectId={setSelectedSubjectId}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-slate-400 font-bold">Quantum GCSE Revision Platform</span>
            <span>•</span>
            <span>Personalised for Matthew</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>OCR • AQA • Edexcel Curricula</span>
            <span>•</span>
            <span className="text-cyan-400 font-bold">Target: Straight Grade 9s</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
