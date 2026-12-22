import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { faqEntries, homepageFaqIds } from "@/content/faq";
import { PageContainer } from "@/components/layout/PageContainer";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqPreview() {
  const previewItems = homepageFaqIds
    .map((id) => faqEntries.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <section className="border-t border-line bg-surface-soft py-20 md:py-24 lg:py-28">
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Frequently Asked"
              title="Questions About Our Dry Cleaning Services?"
              subtitle="Straightforward answers on how we assess fabrics, handle home textiles, quote estimates, and confirm availability."
            />
            <Link
              href="/faq"
              className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-red-dark hover:underline"
            >
              <span>Browse All FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <Accordion items={previewItems} defaultOpenId={previewItems[0]?.id} />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
