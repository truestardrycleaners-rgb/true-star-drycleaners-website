import type { Metadata } from "next";
import { faqEntries } from "@/content/faq";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema } from "@/lib/schema";
import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Honest answers about professional dry cleaning, garment care labels, curtains, soft toys, sofas, blankets, estimates, location, and policies in South Delhi.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLdScript data={buildFaqSchema(faqEntries)} />

      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "FAQs", href: "/faq" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Help & Guidance"
            title="Frequently Asked Questions."
            subtitle="Filter by category or search below for honest guidance on our services, care expectations, and Mandi Road location."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <FaqExplorer />
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
