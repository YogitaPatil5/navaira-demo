"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SyllabusCarouselProps {
  slides: { label: string; content: ReactNode }[];
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
}

const AUTO_MS = 6000;

export function SyllabusCarousel({ slides, initialIndex = 0, onIndexChange }: SyllabusCarouselProps) {
  const clampedInitial = Math.min(Math.max(initialIndex, 0), slides.length - 1);
  const [idx, setIdx] = useState(clampedInitial);
  const [height, setHeight] = useState<number | undefined>(undefined);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const measure = (i: number) => {
    const el = slideRefs.current[i];
    if (el) setHeight(el.scrollHeight);
  };

  useEffect(() => {
    measure(idx);
    onIndexChange?.(idx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  useEffect(() => {
    const onResize = () => measure(idx);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [idx]);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, AUTO_MS);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  function goTo(i: number) {
    setIdx((i + slides.length) % slides.length);
    resetTimer();
  }

  return (
    <div className="rounded-lg border border-line bg-surface p-1">
      <div
        className="overflow-hidden transition-[height] duration-300 ease-out"
        style={{ height }}
      >
        <div
          className="flex transition-transform duration-400 ease-out"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {slides.map((s, i) => (
            <div
              key={s.label}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className="w-full flex-none p-6 md:p-8"
              aria-hidden={i !== idx}
            >
              {s.content}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-3">
        <button
          type="button"
          onClick={() => goTo(idx - 1)}
          aria-label="Previous section"
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink2 hover:bg-bg-soft"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${s.label}`}
              aria-current={i === idx}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                i === idx
                  ? "bg-brand-navy text-white"
                  : "bg-bg-soft text-ink2 hover:bg-line/60"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(idx + 1)}
          aria-label="Next section"
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink2 hover:bg-bg-soft"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
