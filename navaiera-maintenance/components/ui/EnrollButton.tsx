"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useEnrollModal } from "@/lib/enroll-modal";

type Variant = "primary" | "ghost";
type Size = "default" | "sm";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-navy text-white hover:bg-gradient-to-r hover:from-brand-blue hover:to-brand-purple",
  ghost: "border border-line bg-surface text-ink hover:-translate-y-0.5",
};

const sizeClasses: Record<Size, string> = {
  default: "min-h-[47px] px-5 text-[15px]",
  sm: "min-h-10 px-4 text-sm",
};

interface EnrollButtonProps {
  children: ReactNode;
  course?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
}

export function EnrollButton({
  children,
  course,
  variant = "primary",
  size = "default",
  className,
}: EnrollButtonProps) {
  const { openModal } = useEnrollModal();

  return (
    <button
      type="button"
      onClick={() => openModal(course)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-sm border border-transparent font-bold leading-none transition-all duration-200 hover:shadow-md",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </button>
  );
}
