import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "default" | "sm";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-navy text-white hover:bg-gradient-to-r hover:from-brand-blue hover:to-brand-purple",
  ghost: "border border-line bg-surface text-ink hover:-translate-y-0.5",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "min-h-[47px] px-5 text-[15px]",
  sm: "min-h-10 px-4 text-sm",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
  external = false,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-sm border border-transparent font-bold leading-none transition-all duration-200 hover:shadow-md",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
