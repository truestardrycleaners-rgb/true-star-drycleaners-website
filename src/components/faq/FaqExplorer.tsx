"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { faqCategories, faqEntries, type FaqCategoryId } from "@/content/faq";
import { cn } from "@/lib/utils";
import { Accordion } from "@/components/ui/Accordion";

export function FaqExplorer() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId | "all">("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = faqEntries.filter((entry) => {
    const matchCat = activeCategory === "all" || entry.category === activeCategory;
    const matchQuery =
      !q ||
      entry.question.toLowerCase().includes(q) ||
      entry.answer.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "min-h-[40px] rounded-md px-4 text-xs font-display font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
              activeCategory === "all"
                ? "bg-brand-black text-white"
                : "border border-line bg-white text-ink-secondary hover:border-brand-black hover:text-brand-black"
            )}
          >
            All Questions
          </button>
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "min-h-[40px] rounded-md px-4 text-xs font-display font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                activeCategory === cat.id
                  ? "bg-brand-black text-white"
                  : "border border-line bg-white text-ink-secondary hover:border-brand-black hover:text-brand-black"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="faq-search" className="sr-only">
            Search FAQs
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="min-h-[42px] w-full rounded-sm border border-line-dark bg-white pl-9 pr-3 text-sm"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <Accordion items={filtered} defaultOpenId={filtered[0]?.id} />
      ) : (
        <div className="rounded-md border border-line bg-surface-soft p-8 text-center text-sm text-ink-secondary">
          No matching questions found for &ldquo;{query}&rdquo;. Try another keyword
          or call our team directly for help.
        </div>
      )}
    </div>
  );
}
