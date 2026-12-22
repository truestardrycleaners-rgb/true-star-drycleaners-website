import { ArrowRight, ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { getAreaBySlug, publishedAreas } from "@/content/areas";
import { servicesContent } from "@/content/services";
import { getPrimaryPhone } from "@/lib/contact-links";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface AreaPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return publishedAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};
  return buildPageMetadata({
    title: area.seo.title,
    description: area.seo.description,
    path: `/areas/${area.slug}`,
  });
}

export default async function AreaDetailPage({ params }: AreaPageProps) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const primaryPhone = getPrimaryPhone();

  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Service Areas", href: "/areas" },
              { label: area.name, href: `/areas/${area.slug}` },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow={area.eyebrow}
            title={area.heroTitle}
            subtitle={area.heroSubtitle}
          />
          <div className="mt-8 flex flex-wrap gap-3.5">
            <ButtonLink href={primaryPhone.telHref} variant="primary" size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {primaryPhone.display}</span>
            </ButtonLink>
            <ButtonLink href={contactConfig.mapsDirectionsUrl} variant="outline" size="lg" external>
              <span>Get Directions</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 text-base leading-[1.75] text-ink-secondary lg:col-span-7">
              {area.localContext.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <h2 className="pt-6 font-display text-2xl font-bold text-brand-black">
                Services Available From Our Mandi Road Store
              </h2>
              <ul className="space-y-2.5 text-sm">
                {area.servicesFocus.map((s) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>

              <div className="grid gap-3 pt-4 sm:grid-cols-2">
                {servicesContent.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="group flex items-center justify-between rounded-sm border border-line px-4 py-3 text-sm font-semibold text-brand-black transition-colors hover:border-brand-black"
                  >
                    <span>{svc.name}</span>
                    <ArrowRight className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-sm border border-line bg-surface-soft p-6 md:p-7">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-brand-black">
                  <MapPin className="h-5 w-5 text-brand-red" aria-hidden="true" />
                  <span>Verified Location Details</span>
                </h2>
                <address className="mt-4 not-italic text-sm leading-relaxed text-ink-secondary">
                  <strong className="block text-brand-black">{siteConfig.name}</strong>
                  {siteConfig.address.formattedLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-xs text-ink-secondary">
                  {area.landmarkHighlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-xs text-ink-secondary">
                  <strong className="text-brand-black">Store Hours:</strong>{" "}
                  {contactConfig.hours.displayLabel}
                  <span className="mt-1 block text-ink-muted">
                    {contactConfig.hours.weeklyOffNote}
                  </span>
                </p>
                {contactConfig.googleBusinessProfileUrl && (
                  <a
                    href={contactConfig.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-red-dark underline-offset-4 hover:underline"
                  >
                    <span>Customer Reviews on Google</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </aside>
          </div>
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
