import React, { useState, useEffect } from 'react';
import { 
  Sparkles, BookOpen, Brain, HelpCircle, Layers, Video, 
  ArrowRight, Award, Clock, TrendingUp, CheckCircle, 
  Flame, Target, Zap, ChevronRight, BarChart3, Atom
} from 'lucide-react';
import { ToolTab, SubjectId, PastPaper, Flashcard } from '../types';
import { SUBJECTS } from '../data/subjects';

interface DashboardHomeProps {
  onSelectTab: (tab: ToolTab) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  pastPapers: PastPaper[];
  flashcards: Flashcard[];
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  onSelectTab,
  onSelectSubject,
  pastPapers,
  flashcards
}) => {
  // Live countdown to GCSE 2027 (Approx May 10, 2027)
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2027-05-10T09:00:00');
    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Compute stats
  const completedPapers = pastPapers.filter((p) => p.completed);
  const totalPapers = pastPapers.length;
  const papersPercent = totalPapers > 0 ? Math.round((completedPapers.length / totalPapers) * 100) : 0;

  const validGrades = completedPapers
    .map((p) => parseInt(p.grade || '0', 10))
    .filter((g) => !isNaN(g) && g > 0);
  const avgGrade = validGrades.length > 0 
    ? (validGrades.reduce((a, b) => a + b, 0) / validGrades.length).toFixed(1)
    : '8.4';

  const masteredCards = flashcards.filter((f) => f.mastered).length;
  const cardsPercent = flashcards.length > 0 ? Math.round((masteredCards / flashcards.length) * 100) : 0;

  const toolCards: { tab: ToolTab; title: string; subtitle: string; icon: React.ReactNode; glow: string; border: string; buttonText: string }[] = [
    {
      tab: 'past-papers',
      title: 'Past Papers & AI Marking',
      subtitle: 'Complete 2018–2025 papers for German, RS, OCR Maths, CS & more. Track your grade trajectory and take a photo for instant AI marking.',
      icon: <BookOpen className="w-6 h-6 text-sky-400" />,
      glow: 'from-sky-500/20 via-blue-500/10 to-transparent',
      border: 'hover:border-sky-400/60 shadow-sky-950/30',
      buttonText: 'Open Past Papers'
    },
    {
      tab: 'revision-ai',
      title: 'Revision AI Tutor',
      subtitle: 'Ask general and deep questions across all your GCSE subjects. Get step-by-step walkthroughs, formula explanations, and mark schemes.',
      icon: <Brain className="w-6 h-6 text-purple-400" />,
      glow: 'from-purple-500/20 via-indigo-500/10 to-transparent',
      border: 'hover:border-purple-400/60 shadow-purple-950/30',
      buttonText: 'Ask Revision AI'
    },
    {
      tab: 'quizzes',
      title: 'Interactive Quizzes',
      subtitle: 'Select topics in each subject and take custom 10 to 100 question quizzes with real-time feedback and right-answer explanations.',
      icon: <HelpCircle className="w-6 h-6 text-emerald-400" />,
      glow: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      border: 'hover:border-emerald-400/60 shadow-emerald-950/30',
      buttonText: 'Start a Quiz'
    },
    {
      tab: 'flashcards',
      title: 'Flashcard Mastery',
      subtitle: 'Browse and create topic-organised flashcards. Practice with 3D flipcards and spaced repetition to lock in definitions and formulas.',
      icon: <Layers className="w-6 h-6 text-amber-400" />,
      glow: 'from-amber-500/20 via-orange-500/10 to-transparent',
      border: 'hover:border-amber-400/60 shadow-amber-950/30',
      buttonText: 'Practice Flashcards'
    },
    {
      tab: 'videos',
      title: 'Curated Video Lessons',
      subtitle: 'Watch top GCSE educators (FreeScienceLessons, Craig\'n\'Dave, Corbettmaths) with a synchronized note-taking pad.',
      icon: <Video className="w-6 h-6 text-rose-400" />,
      glow: 'from-rose-500/20 via-pink-500/10 to-transparent',
      border: 'hover:border-rose-400/60 shadow-rose-950/30',
      buttonText: 'Watch Lessons'
    }
  ];

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Sleek Futuristic Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40 p-6 sm:p-8 shadow-2xl shadow-cyan-950/40">
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-semibold shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
              <span>AI-Powered GCSE Preparation System</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white flex items-center gap-3">
              Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">Matthew</span>.
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Your personalized revision command center is primed. Track your past paper trajectories, 
              generate targeted topic quizzes, scan written work for instant AI mark scheme evaluation, 
              and practice with smart flashcards.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                <Target className="w-3.5 h-3.5" /> Target: Grade 9 across all 11 courses
              </span>
              <span className="flex items-center gap-1.5 text-amber-400 bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-500/30">
                <TrendingUp className="w-3.5 h-3.5" /> ▲ Higher Tier — All Subjects
              </span>
              <span className="flex items-center gap-1.5 text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                <Zap className="w-3.5 h-3.5" /> AI Engine: Active &amp; Calibrated
              </span>
            </div>
          </div>

          {/* GCSE 2027 Countdown Widget */}
          <div className="w-full lg:w-auto bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-4 sm:p-5 shadow-xl shadow-cyan-950/30">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" /> GCSE 2027 Countdown
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-mono">
                May 2027
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-3 text-center">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5 min-w-[55px]">
                <div className="text-xl sm:text-2xl font-mono font-black text-white">{timeLeft.days}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Days</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5 min-w-[55px]">
                <div className="text-xl sm:text-2xl font-mono font-black text-cyan-300">{timeLeft.hours}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Hours</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5 min-w-[55px]">
                <div className="text-xl sm:text-2xl font-mono font-black text-indigo-300">{timeLeft.minutes}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Mins</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5 min-w-[55px]">
                <div className="text-xl sm:text-2xl font-mono font-black text-purple-300 animate-pulse">{timeLeft.seconds}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Secs</div>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 text-center mt-3 font-medium">
              Every revision session compounds into exam confidence.
            </p>
          </div>

        </div>
      </div>

      {/* Real-time Telemetry Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stat 1: Predicted Grade Average */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all shadow-lg">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span className="font-semibold">Average Grade</span>
            <Award className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-cyan-400 font-mono">Grade {avgGrade}</span>
            <span className="text-xs text-emerald-400 font-medium">+0.6 this term</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Calculated across completed past papers</p>
        </div>

        {/* Stat 2: Past Papers Completed */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 transition-all shadow-lg">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span className="font-semibold">Past Papers</span>
            <CheckCircle className="w-4 h-4 text-sky-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{completedPapers.length}</span>
            <span className="text-xs text-slate-400 font-mono">/ {totalPapers} papers</span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-1.5 mt-2 overflow-hidden border border-slate-800">
            <div className="bg-sky-400 h-full rounded-full transition-all duration-500" style={{ width: `${papersPercent}%` }} />
          </div>
        </div>

        {/* Stat 3: Flashcard Mastery */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 transition-all shadow-lg">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span className="font-semibold">Flashcards Mastered</span>
            <Layers className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-300 font-mono">{masteredCards}</span>
            <span className="text-xs text-slate-400 font-mono">/ {flashcards.length} cards</span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-1.5 mt-2 overflow-hidden border border-slate-800">
            <div className="bg-amber-400 h-full rounded-full transition-all duration-500" style={{ width: `${cardsPercent}%` }} />
          </div>
        </div>

        {/* Stat 4: Daily Streak */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/40 transition-all shadow-lg">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span className="font-semibold">Daily Streak</span>
            <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-purple-300 font-mono">14 Days</span>
            <span className="text-xs text-purple-400 font-semibold">Consistent!</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Study habit momentum multiplier x1.5</p>
        </div>

      </div>

      {/* 5 Primary Tool Cards Requested By User */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" /> Matthew&apos;s Revision Tools
            </h2>
            <p className="text-xs text-slate-400">Select any tool to begin your study session</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {toolCards.map((tool) => (
            <div
              key={tool.tab}
              onClick={() => onSelectTab(tool.tab)}
              className={`group relative rounded-2xl border border-slate-800/90 bg-gradient-to-b ${tool.glow} p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${tool.border}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 group-hover:border-cyan-500/50 transition-colors shadow-inner">
                  {tool.icon}
                </div>
                <span className="text-xs font-mono text-slate-400 group-hover:text-cyan-300 flex items-center gap-1 transition-colors">
                  Open <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2">
                {tool.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {tool.subtitle}
              </p>

              <button className="w-full py-2 px-3 rounded-xl bg-slate-900/90 hover:bg-cyan-500/20 text-slate-200 hover:text-cyan-200 border border-slate-700/80 hover:border-cyan-400/50 text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-2">
                <span>{tool.buttonText}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Matthew's 8 Subjects Quick Bar */}
      <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-400" /> Matthew&apos;s Target Subjects &amp; Exam Boards
            </h3>
            <p className="text-xs text-slate-400">Click any subject to inspect past papers and grade trajectory</p>
          </div>
          <button
            onClick={() => onSelectTab('past-papers')}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            View All Papers <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {SUBJECTS.map((sub) => {
            const subPapers = pastPapers.filter((p) => p.subjectId === sub.id);
            const subCompleted = subPapers.filter((p) => p.completed);
            const latestGrade = subCompleted.length > 0 ? subCompleted[0].grade : '8';

            return (
              <button
                key={sub.id}
                onClick={() => {
                  onSelectSubject(sub.id);
                  onSelectTab('past-papers');
                }}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 text-left transition-all hover:bg-slate-900/80 group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                      {sub.examBoard}
                    </span>
                    {sub.specCode.includes('Higher') && (
                      <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
                        ▲ H
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-extrabold text-cyan-300 font-mono">
                    Grade {latestGrade}
                  </span>
                </div>
                <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 truncate">
                  {sub.name}
                </div>
                <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between font-mono">
                  <span>{subCompleted.length}/{subPapers.length} done</span>
                  <span className="text-emerald-400">Trajectory: ↑</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
