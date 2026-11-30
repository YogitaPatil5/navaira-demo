"use client";

import { useState } from "react";
import Link from "next/link";
import { SyllabusCarousel } from "@/components/sections/SyllabusCarousel";
import { EnrollButton } from "@/components/ui/EnrollButton";

interface ProgramSlide {
  label: string;
  lead: string;
  content: React.ReactNode;
}

export function ProgramsView({
  slides,
  initialIndex,
}: {
  slides: ProgramSlide[];
  initialIndex: number;
}) {
  const [active, setActive] = useState(initialIndex);
  const current = slides[active] ?? slides[0];

  return (
    <>
      {/* Matches PageHero's exact structure (navy band, breadcrumb, pill,
          grid overlay) so this page feels consistent with every other
          interior page — just with a dynamic heading since it tracks the
          active carousel tab. */}
      <section className="relative overflow-hidden bg-brand-navy py-16 text-white md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />
        <div className="container-wrap relative">
          <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-white/65">
            <Link href="/">Home</Link>
            <span className="mx-1.5">/</span>
            <span>Programs</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
            Programs
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-tight">
            {current?.label}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/75">{current?.lead}</p>
          <div className="mt-6">
            <EnrollButton variant="ghost" className="!border-white/25 !bg-white/10 !text-white hover:!bg-white/20">
              Enroll now
            </EnrollButton>
          </div>
        </div>
      </section>

      <div className="container-wrap py-16 md:py-20">
        <SyllabusCarousel
          slides={slides.map((s) => ({ label: s.label, content: s.content }))}
          initialIndex={initialIndex}
          onIndexChange={setActive}
        />
      </div>
    </>
  );
}
