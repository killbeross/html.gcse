import React, { useState } from 'react';
import { 
  SubjectId, PastPaper 
} from '../../types';
import { SUBJECTS, calculateGrade, getGradeColor } from '../../data/subjects';
import { GradeTrajectoryChart } from './GradeTrajectoryChart';
import { AIMarkingModal } from './AIMarkingModal';
import { 
  CheckSquare, Square, Camera, Sparkles, Filter, 
  Calendar, Award, ExternalLink, HelpCircle, AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PastPapersViewProps {
  pastPapers: PastPaper[];
  onUpdatePaper: (paper: PastPaper) => void;
  selectedSubjectId: SubjectId;
  onSelectSubjectId: (id: SubjectId) => void;
}

export const PastPapersView: React.FC<PastPapersViewProps> = ({
  pastPapers,
  onUpdatePaper,
  selectedSubjectId,
  onSelectSubjectId
}) => {
  const [selectedYear, setSelectedYear] = useState<number | 'ALL'>('ALL');
  const [isAIMarkingOpen, setIsAIMarkingOpen] = useState(false);
  
  // State for Percentage Entry Prompt Modal
  const [promptPaper, setPromptPaper] = useState<PastPaper | null>(null);
  const [enteredPercent, setEnteredPercent] = useState<string>('');
  const [percentError, setPercentError] = useState<string>('');

  const currentSubject = SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];

  // Filter papers for this subject
  const subjectPapers = pastPapers.filter((p) => p.subjectId === selectedSubjectId);
  const filteredPapers = subjectPapers.filter((p) => {
    if (selectedYear !== 'ALL' && p.year !== selectedYear) return false;
    return true;
  });

  // Handle checking completion
  const handleCheckboxClick = (paper: PastPaper) => {
    if (paper.completed) {
      // Toggle off
      onUpdatePaper({
        ...paper,
        completed: false,
        score: undefined,
        percentage: undefined,
        grade: undefined,
        completedDate: undefined
      });
    } else {
      // Prompt for percentage
      setPromptPaper(paper);
      setEnteredPercent(paper.percentage ? String(paper.percentage) : '');
      setPercentError('');
    }
  };

  // Submit entered percentage & assign grade
  const handlePercentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptPaper) return;

    const num = parseFloat(enteredPercent);
    if (isNaN(num) || num < 0 || num > 100) {
      setPercentError('Please enter a valid percentage between 0 and 100%');
      return;
    }

    const assignedGrade = calculateGrade(num, currentSubject.gradeBoundaries);
    const calculatedScore = Math.round((num / 100) * promptPaper.maxMarks);

    onUpdatePaper({
      ...promptPaper,
      completed: true,
      percentage: Math.round(num),
      grade: assignedGrade,
      score: calculatedScore,
      completedDate: new Date().toISOString().split('T')[0]
    });

    if (assignedGrade === '9' || assignedGrade === '8') {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    setPromptPaper(null);
  };

  // AI Marking callback
  const handleApplyAIMark = (paperId: string, percentage: number, grade: string, score: number) => {
    const target = pastPapers.find((p) => p.id === paperId);
    if (target) {
      onUpdatePaper({
        ...target,
        completed: true,
        percentage,
        grade,
        score,
        completedDate: new Date().toISOString().split('T')[0]
      });
    }
  };

  const years = [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017];

  return (
    <div className="space-y-6 pb-16 animate-fade-in">
      
      {/* Top Controls & Subject Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
            <span>Past Papers &amp; Grade Trajectory</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30 font-mono">
              2017–2025
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Pick a subject to view all past papers, update completed scores, inspect your grade trajectory, or snap a photo for instant AI marking.
          </p>
        </div>

        {/* Action Button: AI Past Paper Marker */}
        <button
          onClick={() => setIsAIMarkingOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center gap-2 self-start md:self-auto transition-all"
        >
          <Camera className="w-4 h-4" />
          <span>AI Scan &amp; Mark Past Paper</span>
        </button>
      </div>

      {/* Subject Selector Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {SUBJECTS.map((sub) => {
          const isSelected = sub.id === selectedSubjectId;
          return (
            <button
              key={sub.id}
              onClick={() => onSelectSubjectId(sub.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-lg shadow-cyan-950/50'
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
              <span className="text-[10px] px-1 py-0.2 rounded bg-slate-950 text-slate-400 font-mono">
                {sub.examBoard}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grade Trajectory Graph For Active Subject (User Requirement!) */}
      <GradeTrajectoryChart
        subject={currentSubject}
        papers={subjectPapers}
      />

      {/* Filter Bar & Past Papers List */}
      <div className="rounded-2xl bg-slate-900/40 border border-slate-800 p-5 space-y-4">
        
        {/* Physics & Maths Tutor Conclusive Archive Header Banner */}
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-sky-950/60 via-slate-900 to-indigo-950/40 border border-sky-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <div>
              <span className="font-bold text-sky-200">
                Conclusive Past Paper Archive (2018–2024 Series + Specimen Sets)
              </span>
              <p className="text-[11px] text-slate-400 font-mono">
                Cross-referenced with Physics &amp; Maths Tutor (PMT) &amp; {currentSubject.examBoard} official mark schemes.
              </p>
            </div>
          </div>

          {filteredPapers.length > 0 && filteredPapers[0].pmtUrl && (
            <a
              href={filteredPapers[0].pmtUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-mono font-bold text-[11px] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Explore {currentSubject.name} on PMT</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">
              {currentSubject.name} Past Papers (from 2018 onwards)
            </h3>
            <span className="text-xs font-mono text-slate-400">
              ({filteredPapers.length} papers)
            </span>
          </div>

          {/* Year Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            <button
              onClick={() => setSelectedYear('ALL')}
              className={`px-2.5 py-1 rounded-lg font-mono font-semibold transition-colors ${
                selectedYear === 'ALL'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              All Years
            </button>
            {years.map((y) => (
              <button
                key={y}
                onClick={() => setSelectedYear(y)}
                className={`px-2.5 py-1 rounded-lg font-mono font-semibold transition-colors ${
                  selectedYear === y
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        {/* Paper Cards List */}
        <div className="space-y-3">
          {filteredPapers.map((paper) => {
            return (
              <div
                key={paper.id}
                className={`p-4 rounded-xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  paper.completed
                    ? 'bg-slate-950/80 border-cyan-500/30 shadow-md shadow-cyan-950/20'
                    : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {/* Left: Checkbox & Paper Metadata */}
                <div className="flex items-start gap-3.5">
                  <button
                    onClick={() => handleCheckboxClick(paper)}
                    className="mt-1 text-slate-400 hover:text-cyan-400 transition-colors focus:outline-none"
                    title={paper.completed ? 'Mark uncompleted' : 'Mark completed & enter percentage'}
                  >
                    {paper.completed ? (
                      <CheckSquare className="w-5 h-5 text-cyan-400" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-600 hover:text-slate-400" />
                    )}
                  </button>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                        {paper.year} • {paper.season}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        {paper.paperCode}
                      </span>
                      {paper.tier && paper.tier !== 'Untiered' && (
                        <span className="text-[10px] text-emerald-300 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/30 font-mono uppercase tracking-wider">
                          ▲ {paper.tier}
                        </span>
                      )}
                      {paper.resourceProvider && (
                        <span className="text-[10px] text-sky-400 bg-sky-950/50 px-2 py-0.5 rounded border border-sky-500/30 font-mono">
                          {paper.resourceProvider}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-bold text-slate-100">
                      {paper.paperName}
                    </h4>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mt-1 font-mono">
                      <span>Max Marks: {paper.maxMarks}</span>
                      <span>•</span>
                      <span>Duration: {paper.durationMinutes} mins</span>
                      {paper.completedDate && (
                        <>
                          <span>•</span>
                          <span className="text-emerald-400">Completed on {paper.completedDate}</span>
                        </>
                      )}
                      {paper.pmtUrl && (
                        <>
                          <span>•</span>
                          <a
                            href={paper.pmtUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sky-400 hover:text-sky-300 underline inline-flex items-center gap-1 font-sans font-semibold"
                          >
                            <span>Official Paper &amp; Mark Scheme</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Score, Percentage, Grade & Action */}
                <div className="flex items-center gap-3 self-end sm:self-center">
                  {paper.completed ? (
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-xs font-mono font-bold text-white">
                          {paper.score} / {paper.maxMarks} ({paper.percentage}%)
                        </div>
                        <button
                          onClick={() => {
                            setPromptPaper(paper);
                            setEnteredPercent(String(paper.percentage || ''));
                            setPercentError('');
                          }}
                          className="text-[10px] text-cyan-400 hover:underline font-mono"
                        >
                          Edit score
                        </button>
                      </div>

                      <div className={`px-3 py-1 rounded-xl border text-sm font-black font-mono shadow-sm ${getGradeColor(paper.grade || 'U')}`}>
                        Grade {paper.grade}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleCheckboxClick(paper)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-colors"
                    >
                      Log Completion
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Percentage Entry Prompt Modal (User Requirement!) */}
      {promptPaper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 shadow-2xl shadow-cyan-950/60 space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-400" /> Enter Completed Past Paper Score
              </h3>
              <button
                onClick={() => setPromptPaper(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div>
              <p className="text-xs text-slate-300 font-semibold mb-1">
                {promptPaper.paperName} ({promptPaper.year} {promptPaper.season})
              </p>
              <p className="text-[11px] text-slate-400 font-mono">
                Maximum Available Marks: {promptPaper.maxMarks}
              </p>
            </div>

            <form onSubmit={handlePercentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-cyan-400 mb-1">
                  Enter Matthew&apos;s Percentage achieved (%):
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={enteredPercent}
                    onChange={(e) => {
                      setEnteredPercent(e.target.value);
                      setPercentError('');
                    }}
                    placeholder="e.g. 78"
                    autoFocus
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-base font-mono text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                  />
                  <span className="absolute right-4 top-2.5 text-slate-500 font-mono font-bold">%</span>
                </div>
                {percentError && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {percentError}
                  </p>
                )}
              </div>

              {/* Dynamic preview of awarded grade */}
              {enteredPercent && !isNaN(parseFloat(enteredPercent)) && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">Assigned GCSE Grade:</span>
                  <span className="text-lg font-black font-mono text-cyan-300">
                    Grade {calculateGrade(parseFloat(enteredPercent), currentSubject.gradeBoundaries)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPromptPaper(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wide"
                >
                  Save &amp; Assign Grade
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* AI Past Paper Marking Modal */}
      <AIMarkingModal
        isOpen={isAIMarkingOpen}
        onClose={() => setIsAIMarkingOpen(false)}
        selectedSubjectId={selectedSubjectId}
        onApplyMarkToPaper={handleApplyAIMark}
        papers={subjectPapers}
      />

    </div>
  );
};
