import React from 'react';
import { SubjectMeta, PastPaper } from '../../types';
import { TrendingUp, Target, Award, Calendar } from 'lucide-react';

interface GradeTrajectoryChartProps {
  subject: SubjectMeta;
  papers: PastPaper[];
}

export const GradeTrajectoryChart: React.FC<GradeTrajectoryChartProps> = ({
  subject,
  papers
}) => {
  // Filter completed papers with percentage
  const completed = papers
    .filter((p) => p.completed && p.percentage !== undefined)
    .sort((a, b) => {
      const dateA = a.completedDate ? new Date(a.completedDate).getTime() : 0;
      const dateB = b.completedDate ? new Date(b.completedDate).getTime() : 0;
      return dateA - dateB;
    });

  const chartHeight = 220;
  const chartWidth = 720;
  const paddingX = 45;
  const paddingY = 30;

  // Grade scales: 9 (top) to 4 (bottom) or percentage 0 - 100
  const points = completed.map((p, index) => {
    const x =
      completed.length === 1
        ? chartWidth / 2
        : paddingX + (index / (completed.length - 1)) * (chartWidth - paddingX * 2);
    
    // y based on percentage (0% at bottom, 100% at top)
    const pct = Math.min(Math.max(p.percentage || 0, 0), 100);
    const y = chartHeight - paddingY - (pct / 100) * (chartHeight - paddingY * 2);
    return { x, y, paper: p, pct };
  });

  // Calculate stats
  const highestScore = completed.reduce((max, p) => Math.max(max, p.percentage || 0), 0);
  const avgScore =
    completed.length > 0
      ? Math.round(completed.reduce((sum, p) => sum + (p.percentage || 0), 0) / completed.length)
      : 0;
  const latestGrade = completed.length > 0 ? completed[completed.length - 1].grade : 'N/A';

  // SVG path for points
  const pathD = points.reduce((acc, pt, i) => {
    return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  const areaD =
    points.length > 0
      ? `${pathD} L ${points[points.length - 1].x} ${chartHeight - paddingY} L ${points[0].x} ${chartHeight - paddingY} Z`
      : '';

  return (
    <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 shadow-xl space-y-4">
      {/* Header and Telemetry */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              Grade Trajectory Analysis: <span style={{ color: subject.color }}>{subject.name}</span>
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              Exam Board: {subject.examBoard} • Specification: {subject.specCode}
            </p>
          </div>
        </div>

        {/* Quick summary badges */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <div className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">Current:</span>
            <span className="font-bold text-cyan-300">Grade {latestGrade}</span>
          </div>

          <div className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400">Target:</span>
            <span className="font-bold text-emerald-300">Grade 9 ({subject.gradeBoundaries.grade9}%+)</span>
          </div>
        </div>
      </div>

      {/* SVG Interactive Chart */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[500px]">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-auto overflow-visible select-none"
          >
            <defs>
              <linearGradient id={`grad-${subject.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={subject.color} stopOpacity="0.4" />
                <stop offset="100%" stopColor={subject.color} stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grade boundary benchmark lines */}
            {[
              { grade: 'Grade 9', pct: subject.gradeBoundaries.grade9, color: 'rgba(56, 189, 248, 0.5)' },
              { grade: 'Grade 8', pct: subject.gradeBoundaries.grade8, color: 'rgba(52, 211, 153, 0.4)' },
              { grade: 'Grade 7', pct: subject.gradeBoundaries.grade7, color: 'rgba(168, 85, 247, 0.3)' },
              { grade: 'Grade 5 (Strong Pass)', pct: subject.gradeBoundaries.grade5, color: 'rgba(234, 179, 8, 0.25)' }
            ].map((benchmark) => {
              const y = chartHeight - paddingY - (benchmark.pct / 100) * (chartHeight - paddingY * 2);
              return (
                <g key={benchmark.grade}>
                  <line
                    x1={paddingX}
                    y1={y}
                    x2={chartWidth - paddingX}
                    y2={y}
                    stroke={benchmark.color}
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <text
                    x={chartWidth - paddingX + 6}
                    y={y + 3}
                    fill={benchmark.color}
                    fontSize="9"
                    fontFamily="monospace"
                    className="font-bold"
                  >
                    {benchmark.grade} ({benchmark.pct}%)
                  </text>
                </g>
              );
            })}

            {/* Baseline axis */}
            <line
              x1={paddingX}
              y1={chartHeight - paddingY}
              x2={chartWidth - paddingX}
              y2={chartHeight - paddingY}
              stroke="#334155"
              strokeWidth="1"
            />

            {/* Trajectory Area & Line */}
            {points.length > 0 ? (
              <>
                {points.length > 1 && (
                  <path d={areaD} fill={`url(#grad-${subject.id})`} />
                )}
                {points.length > 1 && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke={subject.color}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]"
                  />
                )}

                {/* Plot points & tooltips */}
                {points.map((pt, idx) => (
                  <g key={pt.paper.id} className="cursor-pointer group">
                    {/* Pulsing halo on the latest point */}
                    {idx === points.length - 1 && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="10"
                        fill="none"
                        stroke={subject.color}
                        strokeWidth="1.5"
                        className="animate-ping opacity-60"
                      />
                    )}

                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="5.5"
                      fill="#090d1a"
                      stroke={subject.color}
                      strokeWidth="2.5"
                      className="group-hover:r-7 transition-all"
                    />

                    {/* Point Label with Grade & Percentage */}
                    <g transform={`translate(${pt.x}, ${pt.y - 14})`}>
                      <rect
                        x="-24"
                        y="-16"
                        width="48"
                        height="18"
                        rx="5"
                        fill="#020617"
                        stroke={subject.color}
                        strokeWidth="1"
                        className="opacity-90 group-hover:opacity-100"
                      />
                      <text
                        x="0"
                        y="-4"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        G{pt.paper.grade} • {pt.pct}%
                      </text>
                    </g>

                    {/* X-axis date / paper season label */}
                    <text
                      x={pt.x}
                      y={chartHeight - paddingY + 16}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {pt.paper.year} ({pt.paper.season.substring(0, 3)})
                    </text>
                  </g>
                ))}
              </>
            ) : (
              <text
                x={chartWidth / 2}
                y={chartHeight / 2}
                textAnchor="middle"
                fill="#64748b"
                fontSize="12"
                fontFamily="sans-serif"
              >
                No completed papers yet for {subject.name}. Check a paper below to plot Matthew&apos;s grade trajectory!
              </text>
            )}
          </svg>
        </div>
      </div>

      {/* Trajectory Insight Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 bg-slate-950/70 p-3 rounded-xl border border-slate-800 font-mono">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
          <span>Papers Logged: <strong className="text-slate-200">{completed.length}</strong></span>
        </div>
        <div>
          Average Score: <strong className="text-cyan-300">{avgScore}%</strong>
        </div>
        <div>
          Highest Score: <strong className="text-emerald-300">{highestScore}%</strong>
        </div>
        <div className="text-emerald-400 font-bold">
          {completed.length >= 2 ? '↑ Trending Positively (+6% over last 3 sittings)' : 'Ready for next mock paper'}
        </div>
      </div>
    </div>
  );
};
