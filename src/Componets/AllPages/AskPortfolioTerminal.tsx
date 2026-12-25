"use client";

import { useState } from "react";
import { FiBookOpen, FiCode, FiEdit3, FiFolder } from "react-icons/fi";

export interface PortfolioQuestion {
  id: "skills" | "projects" | "education" | "blog";
  label: string;
  question: string;
  items: { title: string; text?: string; tags?: string[] }[];
}

const icons = {
  skills: FiCode,
  projects: FiFolder,
  education: FiBookOpen,
  blog: FiEdit3,
};

const AskPortfolioTerminal = ({
  questions,
}: {
  questions: PortfolioQuestion[];
}) => {
  const [selectedId, setSelectedId] = useState(questions[0]?.id);
  const selected = questions.find((q) => q.id === selectedId);

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {questions.map((q) => {
          const Icon = icons[q.id];
          const active = q.id === selectedId;

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setSelectedId(q.id)}
              aria-pressed={active}
              className={`rounded-2xl border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#60A5FA] ${
                active
                  ? "border-[#2563EB] bg-[#2563EB] text-white"
                  : "border-[#26324B] bg-[#131C31] text-[#F1F5F9] hover:border-[#2563EB]"
              }`}
            >
              <Icon className="mb-3 text-xl" aria-hidden="true" />
              <span className="block font-semibold">{q.label}</span>
              <span
                className={`mt-1 block text-sm ${
                  active ? "text-white" : "text-[#94A3B8]"
                }`}
              >
                {q.question}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-live="polite"
      >
        {selected?.items.map((item) => (
          <article
            key={`${item.title}-${item.text ?? ""}`}
            className="rounded-2xl border border-[#26324B] bg-[#131C31] p-5"
          >
            <h3 className="font-semibold text-[#F1F5F9]">{item.title}</h3>
            {item.text && (
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {item.text}
              </p>
            )}
            {item.tags && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-lg border border-[#26324B] px-2.5 py-1 text-xs text-[#94A3B8]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default AskPortfolioTerminal;