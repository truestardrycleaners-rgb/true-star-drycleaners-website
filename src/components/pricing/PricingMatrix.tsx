"use client";

import { useState } from "react";
import {
  pricingCategories,
  pricingEntries,
  type PricingCategoryId,
} from "@/content/pricing";
import { operationsConfig } from "@/config/operations";
import { cn, formatInrRange } from "@/lib/utils";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function PricingMatrix() {
  const [activeCategory, setActiveCategory] = useState<PricingCategoryId>("garments");
  const [selectedServiceName, setSelectedServiceName] = useState("Professional Dry Cleaning");
  const [selectedItemNote, setSelectedItemNote] = useState("");

  const currentCategory = pricingCategories.find((c) => c.id === activeCategory)!;
  const rows = pricingEntries.filter((entry) => entry.category === activeCategory);

  const serviceMap: Record<PricingCategoryId, string> = {
    garments: "Professional Dry Cleaning",
    shoes: "Shoe Cleaning",
    curtains: "Curtain Cleaning",
    "soft-toys": "Soft Toy Cleaning",
    "sofa-fabric": "Sofa & Fabric Cleaning",
    blankets: "Blanket Cleaning",
  };

  function handleSelectItem(category: PricingCategoryId, itemName: string) {
    setSelectedServiceName(serviceMap[category]);
    setSelectedItemNote(`Requesting estimate for: ${itemName}`);
    const el = document.getElementById("pricing-enquiry-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      {!operationsConfig.pricing.ratesApproved && (
        <div className="mb-10 rounded-sm border border-line-dark bg-surface-soft p-5 md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red-dark">
            Transparent Rate Structure — Rates Pending Approval
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-secondary">
            Every item is different—and we never publish invented or misleading
            starting prices. Our itemized matrix below is built to show real
            per-category ranges once approved by True Star Dry Cleaners. Until
            then, select any item to request an accurate, personalised estimate.
          </p>
        </div>
      )}

      {/* Accessible category tabs */}
      <div
        role="tablist"
        aria-label="Pricing categories"
        className="flex flex-wrap gap-2 border-b border-line pb-4"
      >
        {pricingCategories.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedServiceName(serviceMap[cat.id]);
              }}
              className={cn(
                "min-h-[42px] rounded-md px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer",
                isActive
                  ? "bg-brand-black text-white"
                  : "border border-line bg-white text-ink-secondary hover:border-brand-black hover:text-brand-black"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 mb-6">
        <h2 className="font-display text-2xl font-bold text-brand-black">
          {currentCategory.label}
        </h2>
        <p className="mt-1.5 text-sm text-ink-secondary">
          {currentCategory.description}
        </p>
      </div>

      {/* Responsive itemized matrix */}
      <div className="overflow-hidden rounded-md border border-line bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-surface-soft text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                <th className="px-5 py-3.5">Item</th>
                <th className="px-5 py-3.5">Unit</th>
                <th className="px-5 py-3.5">Fabric / Embellishment Notes</th>
                <th className="px-5 py-3.5 text-right">Estimate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-sm">
              {rows.map((row) => {
                const formattedPrice = formatInrRange(
                  row.minPriceInr,
                  row.maxPriceInr
                );
                return (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-surface-soft/60"
                  >
                    <td className="px-5 py-4 align-top">
                      <span className="block font-display font-semibold text-brand-black">
                        {row.itemName}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-secondary">
                        {row.standardDescription}
                      </span>
                    </td>
                    <td className="px-5 py-4 align-top text-xs font-medium text-ink-secondary whitespace-nowrap">
                      {row.unit}
                    </td>
                    <td className="px-5 py-4 align-top text-xs leading-relaxed text-ink-secondary">
                      {row.embellishmentTierNote}
                    </td>
                    <td className="px-5 py-4 align-top text-right whitespace-nowrap">
                      {formattedPrice ? (
                        <span className="font-display font-bold text-brand-black">
                          {formattedPrice}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSelectItem(row.category, row.itemName)}
                          className="inline-flex min-h-[36px] items-center rounded border border-brand-red px-3 text-xs font-semibold text-brand-red-dark transition-colors hover:bg-brand-red hover:text-white cursor-pointer"
                        >
                          Request Estimate
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-3 text-xs text-ink-muted">
        {operationsConfig.pricing.taxNote} No bulk or per-kg wash-and-fold pricing applies—True Star Dry Cleaners quotes specialist dry cleaning and fabric care individually.
      </p>

      <div className="mt-16">
        <EnquiryForm
          id="pricing-enquiry-form"
          defaultService={selectedServiceName}
          defaultItemDetails={selectedItemNote}
        />
      </div>
    </div>
  );
}
