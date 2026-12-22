import { AlertCircle, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { processContent } from "@/content/process";
import { buildPageMetadata } from "@/lib/metadata";
import { buildHowToSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Process | How True Star Handles Garments & Fabrics",
  description:
    "Understand the six-stage dry-cleaning care framework: enquiry, item count & assessment, pre-treatment disclosure, specialist cleaning, finishing review, and handover.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <JsonLdScript data={buildHowToSchema()} />
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Our Process", href: "/how-it-works" },
            ]}
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                as="h1"
                eyebrow="Our Process"
                title="Accountable Care at Every Step."
                subtitle="How clear item checks and upfront stain disclosures help protect the clothes and home fabrics you value."
              />
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-warm">
                <Image
                  src="/images/finished-garments.webp"
                  alt="Neatly finished garments protected inside breathable covers ready for handover"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <div className="mb-12 flex items-start gap-3 rounded-sm border border-line-dark bg-surface-soft p-5 text-sm leading-relaxed text-ink-secondary">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
            <p>{processContent.disclaimerBanner}</p>
          </div>

          <ol className="divide-y divide-line border-y border-line">
            {processContent.steps.map((step) => (
              <li
                key={step.number}
                className="grid gap-4 py-9 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-2">
                  <span className="font-display text-4xl font-extrabold text-brand-red">
                    {step.number}
                  </span>
                </div>
                <div className="md:col-span-6">
                  <h2 className="font-display text-2xl font-bold text-brand-black">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-base leading-[1.7] text-ink-secondary">
                    {step.summary}
                  </p>
                </div>
                <div className="md:col-span-4 md:flex md:items-center">
                  {step.trustCheckpoint && (
                    <div className="border-l-2 border-brand-gold bg-surface-soft px-4 py-3 text-xs font-medium leading-relaxed text-brand-black">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                        Trust Checkpoint
                      </span>
                      {step.trustCheckpoint}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap gap-6 text-sm font-display font-bold">
            <Link
              href="/compensation-policy"
              className="inline-flex items-center gap-1.5 text-brand-black hover:text-brand-red-dark"
            >
              <span>Read Compensation &amp; Liability Policy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/complaints"
              className="inline-flex items-center gap-1.5 text-brand-black hover:text-brand-red-dark"
            >
              <span>Complaint Handling &amp; SLA</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
