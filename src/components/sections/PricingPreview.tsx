import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { pricingCategories } from "@/content/pricing";
import { PageContainer } from "@/components/layout/PageContainer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PricingPreview() {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Pricing & Estimates"
              title="Know What Your Fabric Care Will Cost."
              subtitle="Every garment and home textile is quoted individually—from formal shirts and silk sarees to lined curtains and heavy winter blankets."
            />
            <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
              Contact us with your item count and fabric details for a
              personalised cleaning estimate before you hand anything over.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <ButtonLink href="/contact#enquiry-form" variant="primary">
                <span>Request a Quote</span>
              </ButtonLink>
              <ButtonLink href="/pricing" variant="outline">
                <span>View Estimate Matrix</span>
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-line rounded-sm border border-line bg-surface-soft">
              {pricingCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href="/pricing"
                  className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-white"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-brand-black group-hover:text-brand-red-dark">
                      {cat.label}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                      {cat.description}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-brand-red-dark">
                    <span className="hidden sm:inline">Enquire</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
