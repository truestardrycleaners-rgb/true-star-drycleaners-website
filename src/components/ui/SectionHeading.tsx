import { BrandSparkle } from "./BrandSparkle";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
  className,
  as = "h2",
}: SectionHeadingProps) {
  const Tag = as;
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]",
            isDark ? "text-brand-gold" : "text-brand-red-dark"
          )}
        >
          <BrandSparkle color={isDark ? "gold" : "red"} />
          <span>{eyebrow}</span>
        </p>
      )}
      <Tag
        className={cn(
          "font-display font-bold tracking-[-0.02em]",
          as === "h1"
            ? "text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08]"
            : "text-[clamp(1.8rem,3vw,2.65rem)] leading-[1.15]",
          isDark ? "text-white" : "text-brand-black"
        )}
      >
        {title}
      </Tag>
      <div
        className={cn(
          "mt-4 h-[2px] w-10 bg-brand-red",
          isCenter && "mx-auto"
        )}
        aria-hidden="true"
      />
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-[1.68] md:text-[17px]",
            isDark ? "text-neutral-300" : "text-ink-secondary"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
