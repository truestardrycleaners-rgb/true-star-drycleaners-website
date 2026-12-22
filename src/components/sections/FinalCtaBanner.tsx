import { Phone } from "lucide-react";
import { getPrimaryPhone } from "@/lib/contact-links";
import { PageContainer } from "@/components/layout/PageContainer";
import { BrandSparkle } from "@/components/ui/BrandSparkle";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function FinalCtaBanner() {
  const primaryPhone = getPrimaryPhone();

  return (
    <section className="relative overflow-hidden bg-brand-charcoal py-20 text-white md:py-24">
      <PageContainer className="text-center">
        <div className="mx-auto max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold">
            <BrandSparkle color="gold" />
            <span>True Star Dry Cleaners · South Delhi</span>
            <BrandSparkle color="gold" />
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.12] text-white">
            Give Your Favourite Fabrics the Care They Deserve.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-300">
            Connect with True Star Dry Cleaners on Mandi Road, Sultanpur, for
            specialist dry cleaning and home-fabric enquiries.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <ButtonLink href={primaryPhone.telHref} variant="primary" size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call True Star</span>
            </ButtonLink>
            <ButtonLink href="/contact#enquiry-form" variant="lightOutline" size="lg">
              <span>Get a Quote</span>
            </ButtonLink>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
