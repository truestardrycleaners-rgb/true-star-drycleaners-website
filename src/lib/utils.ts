export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatInrRange(
  min: number | null,
  max: number | null
): string | null {
  if (min === null && max === null) return null;
  const fmt = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
  if (min !== null && max !== null && min !== max) {
    return `${fmt.format(min)} – ${fmt.format(max)}`;
  }
  const value = min ?? max ?? 0;
  return fmt.format(value);
}

export function generateReferenceCode(prefix = "TSDC"): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${y}${m}${d}-${rand}`;
}
