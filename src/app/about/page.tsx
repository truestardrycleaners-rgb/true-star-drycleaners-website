import { MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { BrandSparkle } from "@/components/ui/BrandSparkle";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Specialist Dry Cleaners in South Delhi",
  description:
    "Learn what True Star Dry Cleaners stands for: specialist dry cleaning and fabric care on Mandi Road, Sultanpur, opposite DLF Gate No. 3, New Delhi 110030.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="About True Star Dry Cleaners"
            title={siteConfig.tagline}
            subtitle="A specialist dry-cleaning and fabric-care business serving Sultanpur, Chhattarpur, and nearby South Delhi with honesty and care."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-warm">
                <Image
                  src="/images/consultation-table.webp"
                  alt="Refined fabric care workspace with natural woven swatches and garment brush"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-5 text-base leading-[1.75] text-ink-secondary lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-brand-black md:text-3xl">
                Focused Exclusively on Dry Cleaning &amp; Specialist Fabric Care.
              </h2>
              <p>
                Many neighbourhood outlets try to run bulk per-kg washing
                alongside delicate dry cleaning. At True Star Dry Cleaners, our
                focus stays singular: thoughtful dry cleaning for garments,
                material-specific shoe cleaning, and specialist care for
                curtains, soft toys, upholstered sofas and fabrics, and heavy
                winter blankets.
              </p>
              <p>
                We deliberately publish only verified business facts—no inflated
                customer counts, no invented founding timelines, and no fake
                reviews. Instead, our identity is anchored in the commitments we
                stand behind on our visiting card: cleaner and brighter
                presentation, safe and hygienic handling, fast service, and
                clear, direct communication.
              </p>
              <div className="rounded-sm border border-line bg-surface-soft p-5 text-sm">
                <p className="inline-flex items-center gap-2 font-display font-bold text-brand-black">
                  <MapPin className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  <span>{siteConfig.name}</span>
                </p>
                <address className="mt-2 not-italic text-ink-secondary">
                  {siteConfig.address.oneLine}
                </address>
                <div className="mt-3 flex flex-wrap gap-4">
                  {contactConfig.phones.map((p) => (
                    <a
                      key={p.e164}
                      href={p.telHref}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-brand-red-dark hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{p.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 grid gap-8 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.brandPromises.map((promise) => (
              <div key={promise.title}>
                <p className="inline-flex items-center gap-2 font-display text-lg font-bold text-brand-black">
                  <BrandSparkle color="red" />
                  <span>{promise.title}</span>
                </p>
                <p className="mt-2.5 text-sm leading-[1.68] text-ink-secondary">
                  {promise.summary}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
