import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { processContent } from "@/content/process";
import { PageContainer } from "@/components/layout/PageContainer";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessTimeline() {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <PageContainer>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="How It Works"
            title="Clear Care From Enquiry to Handover."
            subtitle="A transparent six-step garment-care approach designed to remove uncertainty before cleaning begins."
          />
          <Link
            href="/how-it-works"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-red-dark hover:underline"
          >
            <span>Detailed Process</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {processContent.steps.map((step, idx) => (
            <RevealOnScroll key={step.number} delay={idx * 0.04}>
              <li className="flex h-full flex-col border-t-2 border-brand-black pt-5">
                <span className="font-display text-2xl font-extrabold text-brand-red">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-brand-black">
                  {step.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-[1.68] text-ink-secondary">
                  {step.summary}
                </p>
                {step.trustCheckpoint && (
                  <p className="mt-4 border-l-2 border-brand-gold pl-3 text-xs font-medium text-ink-secondary">
                    {step.trustCheckpoint}
                  </p>
                )}
              </li>
            </RevealOnScroll>
          ))}
        </ol>

        <p className="mt-10 text-xs text-ink-muted">
          Exact handling steps, condition notes, and ready timelines are confirmed directly when we inspect your items.
        </p>
      </PageContainer>
    </section>
  );
}
