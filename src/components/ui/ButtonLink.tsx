import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "lightOutline" | "ghost";
type Size = "sm" | "md" | "lg";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-brand-red text-white hover:bg-brand-red-dark border border-brand-red hover:border-brand-red-dark",
  dark:
    "bg-brand-black text-white hover:bg-brand-charcoal border border-brand-black",
  outline:
    "bg-transparent text-brand-black border border-brand-black hover:bg-brand-black hover:text-white",
  lightOutline:
    "bg-transparent text-white border border-white/60 hover:bg-white hover:text-brand-black",
  ghost:
    "bg-transparent text-ink hover:text-brand-red border border-transparent",
};

const sizeStyles: Record<Size, string> = {
  sm: "min-h-[40px] px-4 py-2 text-xs tracking-[0.06em]",
  md: "min-h-[46px] px-6 py-2.5 text-xs tracking-[0.08em]",
  lg: "min-h-[52px] px-7 py-3 text-sm tracking-[0.06em]",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  onClick,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-display font-bold uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </Link>
  );
}
