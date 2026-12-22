import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { BrandSparkle } from "@/components/ui/BrandSparkle";
import { getPrimaryPhone } from "@/lib/contact-links";

export default function NotFound() {
  const primaryPhone = getPrimaryPhone();

  return (
    <section className="py-24 md:py-32">
      <PageContainer className="max-w-xl text-center">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-red-dark">
          <BrandSparkle color="red" />
          <span>Error 404</span>
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-brand-black md:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-secondary">
          The page you are looking for may have moved or is no longer available.
          Use the links below to explore our specialist dry-cleaning services or
          reach our team directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary">
            Back to Home
          </ButtonLink>
          <ButtonLink href={primaryPhone.telHref} variant="outline">
            Call {primaryPhone.display}
          </ButtonLink>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-ink-secondary">
          <Link href="/services" className="underline-offset-4 hover:text-brand-black hover:underline">
            Services
          </Link>
          <Link href="/pricing" className="underline-offset-4 hover:text-brand-black hover:underline">
            Pricing
          </Link>
          <Link href="/contact" className="underline-offset-4 hover:text-brand-black hover:underline">
            Contact
          </Link>
        </div>
      </PageContainer>
    </section>
  );
}
