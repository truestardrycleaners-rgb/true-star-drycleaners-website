import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { servicesContent } from "@/content/services";
import { PageContainer } from "@/components/layout/PageContainer";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceShowcase() {
  const flagship = servicesContent[0]!;
  const rowTwo = servicesContent.slice(1, 3); // Shoe Cleaning + Curtain Cleaning
  const rowThree = servicesContent.slice(3, 6); // Soft Toy + Sofa & Fabric + Blanket

  return (
    <section className="border-t border-line bg-surface-soft py-20 md:py-24 lg:py-28">
      <PageContainer>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our Services"
            title="Specialist Care for Wardrobes, Footwear & Home Textiles."
            subtitle="Dedicated dry cleaning, shoe cleaning, and fabric care across six focused disciplines—assessed individually, never run in bulk."
          />
          <Link
            href="/services"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-red-dark hover:underline"
          >
            <span>All Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Row 1: Flagship Wide Editorial Feature (01 Dry Cleaning) */}
        <RevealOnScroll className="mt-12">
          <article className="group grid overflow-hidden rounded-sm border border-line bg-white lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-warm lg:col-span-7 lg:aspect-auto lg:min-h-[410px]">
              <Image
                src={flagship.image.src}
                alt={flagship.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-5 lg:p-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red-dark">
                01 · {flagship.eyebrow}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-brand-black md:text-3xl">
                {flagship.name}
              </h3>
              <p className="mt-4 text-sm leading-[1.7] text-ink-secondary md:text-[15px]">
                {flagship.summary}
              </p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5 text-xs text-ink-secondary">
                {flagship.careHighlights.slice(0, 3).map((h) => (
                  <li key={h.title} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" aria-hidden="true" />
                    <span>{h.title}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/services/${flagship.slug}`}
                className="mt-7 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-md bg-brand-black px-5 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-red"
              >
                <span>Explore Dry Cleaning</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </RevealOnScroll>

        {/* Row 2: Balanced 2-Column Row (02 Shoe Cleaning, 03 Curtain Cleaning) */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rowTwo.map((svc, idx) => {
            const num = String(idx + 2).padStart(2, "0");
            return (
              <RevealOnScroll key={svc.slug} delay={idx * 0.04}>
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-warm">
                    <Image
                      src={svc.image.src}
                      alt={svc.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      {num} · {svc.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-brand-black">
                      {svc.name}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-[1.68] text-ink-secondary">
                      {svc.summary}
                    </p>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="mt-5 inline-flex w-fit items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-red-dark transition-colors hover:text-brand-black"
                    >
                      <span>Explore {svc.shortName}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Row 3: Balanced 3-Column Row (04 Soft Toy, 05 Sofa & Fabric, 06 Blanket) */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {rowThree.map((svc, idx) => {
            const num = String(idx + 4).padStart(2, "0");
            return (
              <RevealOnScroll key={svc.slug} delay={idx * 0.04}>
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-warm">
                    <Image
                      src={svc.image.src}
                      alt={svc.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      {num} · {svc.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold text-brand-black">
                      {svc.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-[1.66] text-ink-secondary">
                      {svc.summary}
                    </p>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="mt-5 inline-flex w-fit items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-red-dark transition-colors hover:text-brand-black"
                    >
                      <span>Explore {svc.shortName}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
