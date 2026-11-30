import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

function cleanMathLatex(input: string): string {
  return input
    .replace(/\\\[|\\\]|\\\(|\\\)/g, '')
    .replace(/\\quad|\\qquad/g, '  ')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1) / ($2)')
    .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\cdot/g, '·')
    .replace(/\\pm/g, '±')
    .replace(/\\leq|\\le/g, '≤')
    .replace(/\\geq|\\ge/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\equiv/g, '≡')
    .replace(/\\propto/g, '∝')
    .replace(/\\infty/g, '∞')
    .replace(/\\cup/g, '∪')
    .replace(/\\cap/g, '∩')
    .replace(/\\Rightarrow|\\implies/g, '⇒')
    .replace(/\\rightarrow|\\to/g, '→')
    .replace(/\\rightleftharpoons/g, '⇌')
    .replace(/\\theta/g, 'θ')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\Sigma/g, 'Σ')
    .replace(/\\pi/g, 'π')
    .replace(/\^2(?![0-9])/g, '²')
    .replace(/\^3(?![0-9])/g, '³')
    .replace(/\^\{-1\}/g, '⁻¹');
}

function renderInline(text: string): React.ReactNode[] {
  const cleaned = cleanMathLatex(text);
  const parts = cleaned.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|_[^_]+_)/g);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-950 border border-cyan-500/25 text-cyan-300 font-mono text-[0.9em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (
      ((part.startsWith('*') && part.endsWith('*')) ||
        (part.startsWith('_') && part.endsWith('_'))) &&
      part.length > 2
    ) {
      return (
        <em key={idx} className="italic text-slate-200">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const RevealBox: React.FC<{ content: string }> = ({ content }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/20 overflow-hidden my-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-3.5 py-2 flex items-center justify-between text-xs font-mono font-bold text-emerald-300 hover:bg-emerald-950/40 transition-colors"
      >
        <span>{open ? 'Hide Model Solution' : 'Reveal Model Solution & Mark Scheme'}</span>
        {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
      </button>
      {open && (
        <div className="px-3.5 py-3 border-t border-emerald-500/20 text-xs sm:text-sm text-slate-200 space-y-1.5 whitespace-pre-line">
          {renderInline(content.trim())}
        </div>
      )}
    </div>
  );
};

export const RichMarkdown: React.FC<{ content: string }> = ({ content }) => {
  // Extract optional <details_check> blocks cleanly
  const segments = content.split(/(<details_check>[\s\S]*?<\/details_check>|```[\s\S]*?```)/g);

  return (
    <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-slate-200">
      {segments.map((segment, segIdx) => {
        if (!segment.trim()) return null;

        if (segment.startsWith('<details_check>') && segment.endsWith('</details_check>')) {
          const inner = segment
            .replace(/^<details_check>/, '')
            .replace(/<\/details_check>$/, '');
          return <RevealBox key={segIdx} content={inner} />;
        }

        if (segment.startsWith('```') && segment.endsWith('```')) {
          const codeBody = segment.replace(/^```[^\n]*\n?/, '').replace(/```$/, '');
          return (
            <pre
              key={segIdx}
              className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-200 font-mono text-xs overflow-x-auto"
            >
              <code>{codeBody}</code>
            </pre>
          );
        }

        const lines = segment.split('\n');
        return (
          <div key={segIdx} className="space-y-2">
            {lines.map((rawLine, lineIdx) => {
              const line = rawLine.trimEnd();
              if (!line.trim()) return <div key={lineIdx} className="h-1" />;

              if (line.startsWith('### ')) {
                return (
                  <h3
                    key={lineIdx}
                    className="text-sm sm:text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 border-b border-slate-800 pb-1.5 pt-1"
                  >
                    {renderInline(line.slice(4))}
                  </h3>
                );
              }

              if (line.startsWith('#### ')) {
                return (
                  <h4 key={lineIdx} className="text-xs sm:text-sm font-bold text-cyan-300 pt-1.5">
                    {renderInline(line.slice(5))}
                  </h4>
                );
              }

              if (line.startsWith('> ')) {
                const body = line.slice(2);
                const isWarn = body.includes('⚠️') || body.includes('Trap') || body.includes('Pitfall');
                return (
                  <div
                    key={lineIdx}
                    className={`p-3 rounded-xl border text-xs leading-relaxed ${
                      isWarn
                        ? 'bg-amber-950/35 border-amber-500/35 text-amber-100'
                        : 'bg-cyan-950/30 border-cyan-500/30 text-cyan-100'
                    }`}
                  >
                    {renderInline(body)}
                  </div>
                );
              }

              if (/^\s*[-•*]\s+/.test(line)) {
                const itemText = line.replace(/^\s*[-•*]\s+/, '');
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-1">
                    <span className="text-cyan-400 font-bold mt-0.5 shrink-0">•</span>
                    <div className="flex-1">{renderInline(itemText)}</div>
                  </div>
                );
              }

              const numMatch = line.match(/^\s*(\d+\.)\s+(.*)$/);
              if (numMatch) {
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-1">
                    <span className="text-purple-300 font-mono font-bold text-xs mt-0.5 shrink-0">
                      {numMatch[1]}
                    </span>
                    <div className="flex-1">{renderInline(numMatch[2])}</div>
                  </div>
                );
              }

              return <p key={lineIdx}>{renderInline(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
};
