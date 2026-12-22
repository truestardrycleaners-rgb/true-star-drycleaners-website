import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BrandPositioning() {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <PageContainer>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <RevealOnScroll>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface-warm">
                <Image
                  src="/images/consultation-table.webp"
                  alt="Clean linen consultation surface with woven fabric swatches and a brass garment brush in natural daylight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-6">
            <RevealOnScroll delay={0.08}>
              <SectionHeading
                eyebrow="Specialist Positioning"
                title="Your Fabrics Deserve Thoughtful Care."
              />
              <div className="mt-6 space-y-4 text-base leading-[1.72] text-ink-secondary">
                <p>
                  True Star Dry Cleaners focuses exclusively on dry cleaning and
                  specialist fabric care—never per-kg everyday washing or rushed
                  bulk loads.
                </p>
                <p>
                  Whether it is a structured blazer, a bordered silk saree,
                  sun-exposed curtains, plush soft toys, fabric seating, or a
                  heavy winter blanket, each piece calls for individual
                  assessment, realistic expectations, and neat finishing.
                </p>
                <p>
                  We believe trust starts with plain language: clear service
                  scopes, direct phone access to our Mandi Road store, and
                  transparent policy pages you never have to hunt for.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm font-display font-bold">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-brand-black underline-offset-4 transition-colors hover:text-brand-red-dark hover:underline"
                >
                  <span>About True Star</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/compensation-policy"
                  className="inline-flex items-center gap-1.5 text-ink-secondary underline-offset-4 transition-colors hover:text-brand-black hover:underline"
                >
                  <span>Read Our Liability Policy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
