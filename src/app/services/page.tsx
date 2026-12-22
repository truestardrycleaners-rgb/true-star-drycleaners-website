import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { servicesContent } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Specialist Dry Cleaning & Fabric Care Services",
  description:
    "Explore True Star Dry Cleaners' six services in South Delhi: Professional Dry Cleaning, Shoe Cleaning, Curtain Cleaning, Soft Toy Cleaning, Sofa & Fabric Cleaning, and Blanket Cleaning.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Specialist Catalogue"
            title="Dry Cleaning & Fabric Care Services."
            subtitle="Every service at True Star Dry Cleaners is dedicated to thoughtful fabric care—never per-kg everyday washing or rushed bulk loads."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer className="space-y-16 md:space-y-24">
          {servicesContent.map((svc, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={svc.slug}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-warm lg:col-span-6 ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={svc.image.src}
                    alt={svc.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-red-dark">
                    0{idx + 1} · {svc.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold text-brand-black">
                    {svc.name}
                  </h2>
                  <p className="mt-4 text-base leading-[1.72] text-ink-secondary">
                    {svc.overviewParagraphs[0]}
                  </p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {svc.careHighlights.map((h) => (
                      <li
                        key={h.title}
                        className="flex items-start gap-2 text-xs font-medium text-brand-black"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red"
                          aria-hidden="true"
                        />
                        <span>{h.title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand-red px-6 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-red-dark"
                    >
                      <span>Explore {svc.shortName}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/pricing"
                      className="text-xs font-display font-bold uppercase tracking-[0.08em] text-ink-secondary underline-offset-4 hover:text-brand-black hover:underline"
                    >
                      Estimate Structure
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
