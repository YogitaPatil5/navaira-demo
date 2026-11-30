import type { ReactNode } from "react";

interface SectionHeadProps {
  eyebrow: string;
  heading: ReactNode;
  lead?: string;
  center?: boolean;
}

export function SectionHead({ eyebrow, heading, lead, center = false }: SectionHeadProps) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""} mb-9`}>
      <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-widest text-ink2 before:h-1 before:w-6 before:rounded-full before:bg-spectrum">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-bold leading-tight tracking-tight">
        {heading}
      </h2>
      {lead && <p className="mt-3 text-lg text-muted">{lead}</p>}
    </div>
  );
}
