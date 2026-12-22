import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

const principles = [
  {
    num: "01",
    title: "Every Fabric Responds Differently",
    body: "Silk, fine wool, structured suiting, linen drapes, and plush fills react differently to moisture, heat, and handling—requiring tailored assessment.",
  },
  {
    num: "02",
    title: "Care Labels Are Worth Reading",
    body: "Manufacturer labels capture fibre limits and finishing warnings that guide safer care decisions.",
  },
  {
    num: "03",
    title: "Stains Require Individual Assessment",
    body: "No ethical specialist promises 100% stain removal. Aged, oil, or dye marks are evaluated honestly before treatment begins.",
  },
  {
    num: "04",
    title: "Finishing Shapes Presentation",
    body: "Careful pressing, pleat alignment, and gentle drying contribute noticeably to how a garment or textile looks and hangs.",
  },
];

export function FabricEducation() {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <PageContainer>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Fabric Literacy"
              title="Because Every Fabric Is Different."
              subtitle="Specialist dry cleaning is about disciplined judgement—not sweeping guarantees."
            />

            <div className="mt-10 divide-y divide-line border-y border-line">
              {principles.map((item, idx) => (
                <RevealOnScroll
                  key={item.num}
                  delay={idx * 0.04}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-brand-red-dark sm:col-span-2 sm:pt-1">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-bold text-brand-black">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.68] text-ink-secondary">
                      {item.body}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            <Link
              href="/blog"
              className="mt-8 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-black transition-colors hover:text-brand-red-dark"
            >
              <span>Read Our Fabric Care Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <RevealOnScroll delay={0.1}>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-surface-warm">
                <Image
                  src="/images/delicate-silk-macro.webp"
                  alt="Crimson silk saree with antique-gold border beside fine charcoal wool suiting texture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                Rich weaves, natural fibres, and structured suiting respond best
                when evaluated individually before cleaning.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
