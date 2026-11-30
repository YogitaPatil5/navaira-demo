import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

interface IconCardProps {
  icon: LucideIcon;
  colorClass: string;
  tag?: string;
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
}

export function IconCard({
  icon: Icon,
  colorClass,
  tag,
  title,
  description,
  href,
  ctaLabel,
}: IconCardProps) {
  const content = (
    <div className="flex h-full flex-col rounded-md border border-line bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/35 hover:shadow-lg">
      <span
        className={`mb-4 grid h-12 w-12 place-items-center rounded-sm text-white ${colorClass}`}
      >
        <Icon className="h-6 w-6" />
      </span>
      {tag && (
        <span className="text-[11px] font-extrabold tracking-wider text-brand-purple">
          {tag}
        </span>
      )}
      <h3 className="mt-2 font-display text-lg font-bold">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{description}</p>
      {ctaLabel && (
        <div className="mt-4 flex items-center gap-1.5 text-sm font-bold text-brand-blue">
          {ctaLabel}
          <ArrowRight className="h-4 w-4" />
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {content}
      </Link>
    );
  }
  return content;
}
