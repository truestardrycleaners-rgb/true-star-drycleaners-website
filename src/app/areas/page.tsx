import { ArrowRight, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { expansionLocalitiesPending, publishedAreas } from "@/content/areas";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Service Areas in South Delhi | Sultanpur & Chhattarpur",
  description:
    "Honest South Delhi service coverage anchored at 318, Mandi Road, Sultanpur, opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi 110030.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Service Areas", href: "/areas" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="South Delhi Coverage"
            title="Honestly Anchored in Sultanpur & Chhattarpur."
            subtitle="We publish dedicated local pages only for areas genuinely anchored by our Mandi Road store—zero fake branch claims or duplicate city spam."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <div className="grid gap-6 md:grid-cols-3">
            {publishedAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="group flex flex-col rounded-sm border border-line bg-white p-7 transition-colors hover:border-brand-black"
              >
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-red-dark">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{area.statePinLabel}</span>
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold text-brand-black group-hover:text-brand-red-dark">
                  {area.name}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {area.heroSubtitle}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-black group-hover:text-brand-red-dark">
                  <span>View Local Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-sm border border-line bg-surface-soft p-7 md:p-9">
            <h2 className="font-display text-xl font-bold text-brand-black">
              Enquiring From Another South Delhi Neighbourhood?
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-secondary">
              Coverage and collection availability outside Sultanpur and
              Chhattarpur are not automatically assumed. Customers from nearby
              areas may call us directly to check whether drop-off or special
              handling works for their order:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {expansionLocalitiesPending.map((loc) => (
                <li
                  key={loc}
                  className="rounded-sm border border-line-dark bg-white px-3 py-1.5 text-xs text-ink-secondary"
                >
                  {loc} (Call to confirm)
                </li>
              ))}
            </ul>
          </div>
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
