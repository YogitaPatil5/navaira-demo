import Link from "next/link";
import Image from "next/image";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { formatINR } from "@/constants/course-pricing";

interface CourseCardProps {
  href: string;
  image: string;
  icon: LucideIcon;
  iconColorClass: string;
  title: string;
  description: string;
  regular?: number;
  earlyBird?: number;
  billing?: "one-time" | "monthly";
}

export function CourseCard({
  href,
  image,
  icon: Icon,
  iconColorClass,
  title,
  description,
  regular,
  earlyBird,
  billing,
}: CourseCardProps) {
  const suffix = billing === "monthly" ? "/mo" : "";
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/35 hover:shadow-lg"
    >
      <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-bg-soft to-surface">
        <Image src={image} alt="" fill className="object-cover" sizes="(min-width: 1024px) 360px, 90vw" />
        <span
          className={`absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-md bg-white shadow-md ${iconColorClass}`}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold">{title}</h3>
        {earlyBird !== undefined && (
          <div className="mt-1 flex flex-wrap items-baseline gap-2">
            <span className="text-sm font-bold text-brand-green">
              {formatINR(earlyBird)}
              {suffix}
            </span>
            {regular !== undefined && regular !== earlyBird && (
              <span className="text-xs text-muted line-through">
                {formatINR(regular)}
                {suffix}
              </span>
            )}
          </div>
        )}
        <p className="mt-2 flex-1 text-sm text-muted">{description}</p>
        <div className="mt-4 flex items-center gap-1.5 text-sm font-bold text-brand-blue">
          Details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
