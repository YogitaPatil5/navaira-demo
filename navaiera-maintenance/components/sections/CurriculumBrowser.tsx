"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { CourseModule } from "@/types/course-syllabus";

export function CurriculumBrowser({ modules }: { modules: CourseModule[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = modules[activeIdx];

  return (
    <div className="grid gap-5 md:grid-cols-[280px_1fr]">
      <div className="flex gap-2 overflow-x-auto md:block md:max-h-[420px] md:overflow-y-auto md:overflow-x-visible md:pr-1">
        {modules.map((m, i) => (
          <button
            key={`${m.num}-${m.title}`}
            type="button"
            onClick={() => setActiveIdx(i)}
            className={`flex w-full flex-none items-center gap-2.5 whitespace-nowrap rounded-md px-3.5 py-2.5 text-left text-sm font-semibold transition-colors md:mb-1.5 md:whitespace-normal ${
              i === activeIdx
                ? "bg-brand-navy text-white"
                : "bg-bg-soft text-ink2 hover:bg-line/60"
            }`}
          >
            <span
              className={`grid h-6 w-6 flex-none place-items-center rounded-full text-[11px] font-bold ${
                i === activeIdx ? "bg-white/20" : "bg-surface"
              }`}
            >
              {m.num === "Capstone" ? <Check className="h-3.5 w-3.5" /> : m.num}
            </span>
            {m.title}
          </button>
        ))}
      </div>

      {active && (
        <div className="rounded-lg border border-line bg-surface p-6">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-purple">
            {active.phase}
          </span>
          <h3 className="mt-1.5 font-display text-xl font-bold">{active.title}</h3>
          <ul className="mt-4 grid gap-2.5">
            {active.topics.map((t, i) => (
              <li key={t} className="flex items-start gap-3 text-sm text-muted">
                <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-brand-blue/10 text-[11px] font-bold text-brand-blue">
                  {i + 1}
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
