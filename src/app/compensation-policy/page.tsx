import { AlertCircle, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { compensationPolicyContent } from "@/content/policies";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Compensation & Liability Policy | Plain-Language Draft",
  description:
    "Read True Star Dry Cleaners' dedicated plain-language compensation and liability framework—published openly on its own page, never buried inside Terms & Conditions.",
  path: "/compensation-policy",
});

export default function CompensationPolicyPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Compensation & Liability Policy", href: "/compensation-policy" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Accountability Policy"
            title={compensationPolicyContent.title}
            subtitle={compensationPolicyContent.subtitle}
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer className="max-w-3xl">
          {compensationPolicyContent.isDraft && (
            <div className="mb-10 flex items-start gap-3 rounded-sm border border-warning/40 bg-[#fdf8ed] p-5 text-sm leading-relaxed text-brand-black">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
              <p>{compensationPolicyContent.draftNotice}</p>
            </div>
          )}

          <div className="space-y-12">
            {compensationPolicyContent.sections.map((section) => (
              <section key={section.id} id={section.id} className="border-t border-line pt-7 first:border-t-0 first:pt-0">
                <h2 className="font-display text-2xl font-bold text-brand-black">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.75] text-ink-secondary">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {section.bulletPoints && (
                  <ul className="mt-4 space-y-2.5 pl-1 text-sm leading-relaxed text-ink-secondary">
                    {section.bulletPoints.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-6 border-t border-line pt-8 text-sm font-display font-bold">
            <Link
              href="/complaints"
              className="inline-flex items-center gap-1.5 text-brand-red-dark hover:underline"
            >
              <span>Raise a Concern / View Complaints SLA</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex items-center gap-1.5 text-brand-black hover:text-brand-red-dark"
            >
              <span>General Terms &amp; Conditions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
