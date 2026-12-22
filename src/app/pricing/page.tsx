import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { PricingMatrix } from "@/components/pricing/PricingMatrix";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing & Estimate Structure | Dry Cleaning South Delhi",
  description:
    "Itemized estimate categories for garments, curtains, soft toys, sofa & fabric upholstery, and blankets at True Star Dry Cleaners, New Delhi 110030. Zero fake starting prices.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Pricing & Estimates", href: "/pricing" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Transparent Pricing Structure"
            title="Itemized Estimates Built Around Fabric & Complexity."
            subtitle="Every garment and home textile is quoted individually—never bundled into per-kg laundry rates or misleading teaser prices."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <PricingMatrix />
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
