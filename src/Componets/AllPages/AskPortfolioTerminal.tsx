"use client";

import { useState } from "react";

export interface PortfolioQuestion {
  id: string;
  label: string;
  command: string;
  lines: string[];
}

interface AskPortfolioTerminalProps {
  questions: PortfolioQuestion[];
}

const AskPortfolioTerminal = ({
  questions,
}: AskPortfolioTerminalProps) => {
  const [selectedId, setSelectedId] = useState(questions[0]?.id ?? "");
  const selectedQuestion = questions.find(
    (question) => question.id === selectedId,
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080b10] shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3 sm:px-5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-2 truncate font-mono text-xs text-white/35">
          emon@portfolio: ~
        </span>
      </div>

      <div className="grid min-w-0 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="flex flex-col gap-2 border-b border-white/[0.07] p-4 sm:p-5 lg:border-b-0 lg:border-r">
          <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-white/30">
            Select a question
          </p>
          {questions.map((question) => (
            <button
              key={question.id}
              type="button"
              onClick={() => setSelectedId(question.id)}
              aria-pressed={selectedId === question.id}
              className={`w-full rounded-lg border px-3 py-2.5 text-left font-mono text-xs transition-colors sm:text-sm ${
                selectedId === question.id
                  ? "border-cyan-400/25 bg-cyan-400/[0.08] text-cyan-200"
                  : "border-transparent text-white/50 hover:border-white/[0.08] hover:bg-white/[0.03] hover:text-white/80"
              }`}
            >
              <span className="mr-2 text-cyan-400/70">&gt;</span>
              {question.label}
            </button>
          ))}
        </div>

        <div className="min-w-0 p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
          {selectedQuestion ? (
            <>
              <p className="break-words text-emerald-300">
                <span className="text-white/35">emon@portfolio:~$ </span>
                {selectedQuestion.command}
              </p>
              <div
                className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-2 text-white/65"
                aria-live="polite"
              >
                {selectedQuestion.lines.map((line) => (
                  <p key={line} className="break-words">
                    <span className="mr-2 text-cyan-400/70">›</span>
                    {line}
                  </p>
                ))}
              </div>
              <p className="mt-5 text-emerald-400/60">
                {selectedQuestion.lines.length} result
                {selectedQuestion.lines.length === 1 ? "" : "s"}
              </p>
            </>
          ) : (
            <p className="text-white/45">Select a question to view its answer.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AskPortfolioTerminal;
