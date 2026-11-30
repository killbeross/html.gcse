import React from 'react';
import { Menu, X, Atom, Sparkles, Flame, Target, BookOpen, Brain, HelpCircle, Layers, Video, Home } from 'lucide-react';
import { ToolTab } from '../types';

interface NavbarProps {
  currentTab: ToolTab;
  onSelectTab: (tab: ToolTab) => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  isSidebarOpen,
  onToggleSidebar
}) => {
  const navItems: { tab: ToolTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'dashboard', label: 'Overview', icon: <Home className="w-4 h-4" /> },
    { tab: 'past-papers', label: 'Past Papers', icon: <BookOpen className="w-4 h-4" /> },
    { tab: 'revision-ai', label: 'Revision AI', icon: <Brain className="w-4 h-4" /> },
    { tab: 'quizzes', label: 'Quizzes', icon: <HelpCircle className="w-4 h-4" /> },
    { tab: 'flashcards', label: 'Flashcards', icon: <Layers className="w-4 h-4" /> },
    { tab: 'videos', label: 'Videos', icon: <Video className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-cyan-900/30 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Burger Menu Button & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-xl bg-slate-900/90 text-cyan-400 hover:text-cyan-200 border border-cyan-500/30 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div 
            onClick={() => onSelectTab('dashboard')} 
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px] shadow-lg shadow-cyan-500/25 group-hover:shadow-cyan-400/40 transition-shadow">
              <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center">
                <Atom className="w-5 h-5 text-cyan-400 animate-spin-slow group-hover:rotate-180 transition-transform duration-700" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 text-base">
                  QUANTUM GCSE
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 font-mono">
                  v2.8
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> Matthew&apos;s Revision OS
              </p>
            </div>
          </div>
        </div>

        {/* Center: Desktop Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-2xl border border-slate-800/80 shadow-inner">
          {navItems.map((item) => {
            const isActive = currentTab === item.tab;
            return (
              <button
                key={item.tab}
                onClick={() => onSelectTab(item.tab)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-300 border border-cyan-500/50 shadow-md shadow-cyan-950/50'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <span className={isActive ? 'text-cyan-400' : 'text-slate-500'}>{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Personal Greeting & Stats */}
        <div className="flex items-center gap-3">
          {/* Streak Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/30 border border-amber-500/30 text-amber-300 text-xs font-semibold shadow-sm">
            <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>14d Streak</span>
          </div>

          {/* Target Grade Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-xs font-semibold shadow-sm">
            <Target className="w-4 h-4 text-emerald-400" />
            <span>Target: Grade 9</span>
          </div>

          {/* User Badge */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-600 flex items-center justify-center text-slate-950 font-extrabold text-xs shadow-md shadow-cyan-500/20">
              M
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-bold text-slate-200">Matthew</div>
              <div className="text-[10px] text-cyan-400 font-mono">GCSE 2027 Cohort</div>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};
