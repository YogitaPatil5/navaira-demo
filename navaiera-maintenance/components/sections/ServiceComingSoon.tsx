import Link from "next/link";
import { ArrowLeft, Clock, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ServiceComingSoonProps {
  icon: LucideIcon;
  colorClass: string;
  tag: string;
  title: string;
  description: string;
}

export function ServiceComingSoon({
  icon: Icon,
  colorClass,
  tag,
  title,
  description,
}: ServiceComingSoonProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="container-wrap mx-auto max-w-2xl text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" /> All Services
        </Link>

        <div
          className={`mx-auto mt-6 grid h-16 w-16 place-items-center rounded-md text-white ${colorClass}`}
        >
          <Icon className="h-8 w-8" />
        </div>

        <span className="mt-5 block text-[13px] font-bold uppercase tracking-widest text-ink2">
          {tag}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-4 text-lg text-muted">{description}</p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-bg-soft px-4 py-2 text-sm font-semibold text-ink2">
          <Clock className="h-4 w-4" />
          Detail page coming soon
        </div>

        <p className="mt-6 text-muted">
          We&rsquo;re putting together the full details for this service. In the
          meantime, tell us what you need and we&rsquo;ll get back to you directly.
        </p>

        <div className="mt-7 flex justify-center gap-3">
          <Button href="/contact">Talk to us</Button>
          <Button href="/services" variant="ghost">
            See all services
          </Button>
        </div>
      </div>
    </section>
  );
}
