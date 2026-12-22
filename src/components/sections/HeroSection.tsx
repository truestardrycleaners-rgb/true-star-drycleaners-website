import { ArrowRight, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { buildWhatsAppHref, getPrimaryPhone } from "@/lib/contact-links";
import { PageContainer } from "@/components/layout/PageContainer";
import { BrandSparkle } from "@/components/ui/BrandSparkle";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function HeroSection() {
  const primaryPhone = getPrimaryPhone();
  const whatsAppHref = buildWhatsAppHref();

  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-14 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24">
      <PageContainer>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-red-dark">
                <BrandSparkle color="red" />
                <span>Sultanpur &amp; Chhattarpur · South Delhi</span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.35rem,4.6vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.025em] text-brand-black">
                Garment &amp; Home Textile{" "}
                <span className="text-brand-red">Dry Cleaning.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.72] text-ink-secondary md:text-[17px]">
                True Star Dry Cleaners cares exclusively for structured garments,
                delicate weaves, curtains, soft toys, upholstered fabrics, and
                winter blankets—assessed individually at our Mandi Road store,
                opposite DLF Gate No. 3.
              </p>

              <p className="mt-5 border-l-2 border-brand-red pl-4 font-display text-sm font-semibold tracking-wide text-brand-black">
                {siteConfig.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink href="/contact#enquiry-form" variant="primary" size="lg">
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                <ButtonLink href={primaryPhone.telHref} variant="outline" size="lg">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{primaryPhone.display}</span>
                </ButtonLink>

                {whatsAppHref && (
                  <ButtonLink href={whatsAppHref} variant="dark" size="lg" external>
                    <span>WhatsApp</span>
                  </ButtonLink>
                )}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1.5 font-medium text-brand-black">
                  <MapPin className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                  <span>318, Mandi Road, Sultanpur (Opp. DLF Gate No. 3), New Delhi 110030</span>
                </span>
                <span className="text-ink-muted">10:00 AM – 8:30 PM</span>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Vertical Editorial Photograph */}
          <div className="lg:col-span-5">
            <RevealOnScroll delay={0.08}>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-warm">
                <Image
                  src="/images/hero-garments.webp"
                  alt="Tailored charcoal wool suit jacket and pressed ivory dress shirt hanging cleanly in natural daylight"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
