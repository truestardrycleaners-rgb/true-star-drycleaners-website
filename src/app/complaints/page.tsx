import { AlertCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { complaintsPolicyContent } from "@/content/policies";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { ComplaintWorkflow } from "@/components/trust/ComplaintWorkflow";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Complaint Handling & Resolution SLA",
  description:
    "Clear garment-care concern reporting with structured reference numbers and visible SLA slots pending owner confirmation. Never hide behind ignored messages.",
  path: "/complaints",
});

export default function ComplaintsPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Complaints & Resolution SLA", href: "/complaints" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Service Accountability"
            title="Complaint Handling With Clear Ownership."
            subtitle="Report any missing item, fabric concern, or finishing question with a structured reference code so it can be tracked and reviewed fairly."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          {complaintsPolicyContent.isDraft && (
            <div className="mb-10 flex items-start gap-3 rounded-sm border border-warning/40 bg-[#fdf8ed] p-5 text-sm leading-relaxed text-brand-black">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
              <p>{complaintsPolicyContent.draftNotice}</p>
            </div>
          )}

          {/* SLA Commitments Band */}
          <div className="mb-14 grid gap-6 md:grid-cols-3">
            {complaintsPolicyContent.slaMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-sm border border-line bg-surface-soft p-6"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  {metric.label}
                </p>
                <p className="mt-2 font-display text-xl font-bold text-brand-black">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>

          <ComplaintWorkflow />

          <div className="mt-16 border-t border-line pt-12">
            <h2 className="font-display text-2xl font-bold text-brand-black">
              How Our Review Process Works
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {complaintsPolicyContent.steps.map((s, idx) => (
                <div key={s.title} className="border-t-2 border-brand-black pt-4">
                  <span className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-brand-red">
                    Step 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-brand-black">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-ink-secondary">
              Looking for our plain-language liability framework? Read the{" "}
              <Link href="/compensation-policy" className="font-semibold text-brand-black underline underline-offset-4 hover:text-brand-red-dark">
                Compensation &amp; Liability Policy
              </Link>
              .
            </p>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
