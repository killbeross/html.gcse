import React, { useEffect } from 'react';
import { 
  X, BookOpen, Brain, HelpCircle, Layers, Video, Home, 
  ChevronRight, Sparkles, GraduationCap, Compass,
  Calculator, Cpu, Dna, BookHeart, Languages, Landmark
} from 'lucide-react';
import { ToolTab, SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentTab: ToolTab;
  onSelectTab: (tab: ToolTab) => void;
  onSelectSubject?: (subjectId: SubjectId) => void;
  selectedSubject?: SubjectId;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  currentTab,
  onSelectTab,
  onSelectSubject,
  selectedSubject
}) => {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const tools: { tab: ToolTab; name: string; description: string; icon: React.ReactNode; color: string; badge?: string }[] = [
    {
      tab: 'past-papers',
      name: 'Past papers',
      description: 'Papers from 2018+, Grade Trajectory & Instant AI Marking',
      icon: <BookOpen className="w-5 h-5 text-sky-400" />,
      color: 'from-sky-500/20 to-blue-600/20 border-sky-500/30 text-sky-300',
      badge: '2018-2025'
    },
    {
      tab: 'revision-ai',
      name: 'Revision AI',
      description: 'Ask deep questions across all your GCSE subjects & specs',
      icon: <Brain className="w-5 h-5 text-purple-400" />,
      color: 'from-purple-500/20 to-indigo-600/20 border-purple-500/30 text-purple-300',
      badge: 'Active AI'
    },
    {
      tab: 'quizzes',
      name: 'Quizzes',
      description: 'Targeted topic testing (10-100 Qs) with instant feedback',
      icon: <HelpCircle className="w-5 h-5 text-emerald-400" />,
      color: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30 text-emerald-300',
      badge: '10-100 Qs'
    },
    {
      tab: 'flashcards',
      name: 'Flashcards',
      description: 'Topic-organised flashcards & 3D spaced repetition',
      icon: <Layers className="w-5 h-5 text-amber-400" />,
      color: 'from-amber-500/20 to-orange-600/20 border-amber-500/30 text-amber-300',
      badge: 'Spaced Rep'
    },
    {
      tab: 'videos',
      name: 'Videos',
      description: 'Curated FreeScienceLessons, Craig\'n\'Dave, Corbett & notes',
      icon: <Video className="w-5 h-5 text-rose-400" />,
      color: 'from-rose-500/20 to-pink-600/20 border-rose-500/30 text-rose-300',
      badge: 'Curated'
    }
  ];

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'calculator':
      case 'sigma': return <Calculator className="w-3.5 h-3.5" />;
      case 'cpu': return <Cpu className="w-3.5 h-3.5" />;
      case 'dna':
      case 'flask-conical':
      case 'atom': return <Dna className="w-3.5 h-3.5" />;
      case 'book-heart': return <BookHeart className="w-3.5 h-3.5" />;
      case 'languages': return <Languages className="w-3.5 h-3.5" />;
      case 'landmark': return <Landmark className="w-3.5 h-3.5" />;
      default: return <GraduationCap className="w-3.5 h-3.5" />;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Futuristic Drawer Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-84 max-w-[85vw] bg-slate-950/95 border-r border-cyan-500/25 shadow-2xl shadow-cyan-950/60 z-50 flex flex-col transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-5 border-b border-cyan-900/30 flex items-center justify-between bg-slate-900/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1.5px] shadow-lg shadow-cyan-500/30">
              <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center">
                <Compass className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <h2 className="text-sm font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-200">
                TOOL SELECTION
              </h2>
              <p className="text-[11px] text-slate-400">Matthew&apos;s GCSE Hub</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          
          {/* Main Dashboard / Landing Link */}
          <div>
            <button
              onClick={() => {
                onSelectTab('dashboard');
                onClose();
              }}
              className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                currentTab === 'dashboard'
                  ? 'bg-gradient-to-r from-cyan-950/80 to-slate-900 border-cyan-500/60 text-cyan-300 shadow-md shadow-cyan-950/50'
                  : 'bg-slate-900/40 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-900/70'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-950/60 text-cyan-400 border border-cyan-500/30">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">Hello, Matthew (Overview)</div>
                  <div className="text-[10px] text-slate-400">GCSE Countdown &amp; Grade Telemetry</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          {/* 5 Core Tools Requested By User */}
          <div>
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
                Primary Tools
              </span>
              <span className="text-[10px] text-slate-500 font-mono">5 Available</span>
            </div>

            <div className="space-y-2">
              {tools.map((tool) => {
                const isActive = currentTab === tool.tab;
                return (
                  <button
                    key={tool.tab}
                    onClick={() => {
                      onSelectTab(tool.tab);
                      onClose();
                    }}
                    className={`w-full group p-3 rounded-xl border text-left transition-all duration-200 ${
                      isActive
                        ? `bg-gradient-to-r ${tool.color} shadow-lg shadow-cyan-950/40 scale-[1.01]`
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-slate-950/80 border ${isActive ? 'border-cyan-400/50' : 'border-slate-800'} transition-colors`}>
                          {tool.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                              {tool.name}
                            </span>
                            {tool.badge && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-800/80 text-slate-300 font-mono border border-slate-700">
                                {tool.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 mt-1 transition-transform ${isActive ? 'text-cyan-400 translate-x-0.5' : 'text-slate-600 group-hover:text-slate-400'}`} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Matthew's Specific GCSE Subjects */}
          <div>
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                Matthew&apos;s Subjects &amp; Boards
              </span>
              <span className="text-[10px] text-slate-500 font-mono">11 Courses</span>
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              {SUBJECTS.map((sub) => {
                const isSubSelected = selectedSubject === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => {
                      if (onSelectSubject) onSelectSubject(sub.id);
                      if (currentTab === 'dashboard') {
                        onSelectTab('past-papers');
                      }
                      onClose();
                    }}
                    className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs transition-colors ${
                      isSubSelected
                        ? 'bg-slate-800 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span style={{ color: sub.color }}>{getSubjectIcon(sub.icon)}</span>
                      <span className="truncate font-medium">{sub.name}</span>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 shrink-0 font-mono ml-1">
                      {sub.examBoard}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Target: <strong>Straight Grade 9s</strong></span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1 font-mono">
            Optimized for OCR • AQA • Edexcel
          </p>
        </div>
      </aside>
    </>
  );
};
