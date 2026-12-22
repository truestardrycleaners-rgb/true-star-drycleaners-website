import type { Metadata } from "next";
import Link from "next/link";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "General website and enquiry terms for True Star Dry Cleaners, Sultanpur, New Delhi 110030. Links directly to our separate plain-language Compensation & Liability Policy.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Terms & Conditions", href: "/terms-and-conditions" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Legal & Service Terms"
            title="Terms & Conditions"
            subtitle="General website terms—our liability and compensation framework is published openly on its own dedicated page."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer className="max-w-3xl space-y-10 text-base leading-[1.75] text-ink-secondary">
          <div className="rounded-sm border border-line bg-surface-soft p-5 text-sm text-brand-black">
            Looking for garment loss, damage, or claim rules? We never bury
            them here. Read our separate{" "}
            <Link
              href="/compensation-policy"
              className="font-semibold text-brand-red-dark underline underline-offset-4"
            >
              Compensation &amp; Liability Policy
            </Link>
            .
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              1. Estimates &amp; Service Confirmation
            </h2>
            <p className="mt-3">
              Information shown on this website is intended for service guidance
              and enquiry. Final pricing, acceptance of specific delicate items,
              cleaning method, and handover timelines are confirmed directly by{" "}
              {siteConfig.name} after assessing the actual item.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              2. Specialist Dry-Cleaning Focus
            </h2>
            <p className="mt-3">
              {siteConfig.name} operates exclusively as a dry-cleaning and
              specialist fabric-care service. Items requiring care outside our
              confirmed categories may be declined politely at inspection.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              3. Customer Disclosures
            </h2>
            <p className="mt-3">
              Customers should notify us of prior home stain attempts, missing
              care labels, fragile embellishments, loose buttons, or known dye
              instability prior to cleaning so risks can be discussed honestly.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              4. Governing Context &amp; Contact
            </h2>
            <p className="mt-3">
              These draft terms apply pending final owner and legal review. For
              questions, reach us at{" "}
              <a
                href={contactConfig.emailHref}
                className="font-medium text-brand-black underline underline-offset-4"
              >
                {contactConfig.email}
              </a>{" "}
              or visit {siteConfig.address.oneLine}.
            </p>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
