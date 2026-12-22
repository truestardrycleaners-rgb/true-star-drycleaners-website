import { cn } from "@/lib/utils";

interface BrandSparkleProps {
  className?: string;
  color?: "gold" | "red" | "white";
  size?: "sm" | "md";
}

/**
 * Subtle 4-point decorative sparkle inspired by the official True Star logo accents.
 * Never replaces the official logo.
 */
export function BrandSparkle({
  className,
  color = "red",
  size = "sm",
}: BrandSparkleProps) {
  const fillClass =
    color === "gold"
      ? "text-brand-gold"
      : color === "white"
        ? "text-white"
        : "text-brand-red";
  const dim = size === "md" ? "h-4 w-4" : "h-3 w-3";

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", dim, fillClass, className)}
    >
      <path d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z" />
    </svg>
  );
}
