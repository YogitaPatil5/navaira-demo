import Link from "next/link";
import type { ReactNode } from "react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  crumbs: Crumb[];
  pill: string;
  heading: ReactNode;
  lead: string;
}

export function PageHero({ crumbs, pill, heading, lead }: PageHeroProps) {
  return (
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
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
              {i < crumbs.length - 1 && <span className="mx-1.5">/</span>}
            </span>
          ))}
        </nav>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white/85">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
          {pill}
        </span>
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-tight">
          {heading}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/75">{lead}</p>
      </div>
    </section>
  );
}
