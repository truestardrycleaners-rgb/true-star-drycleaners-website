import { AlertCircle, ArrowRight, Check, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getServiceBySlug, servicesContent } from "@/content/services";
import { getPrimaryPhone } from "@/lib/contact-links";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { Accordion } from "@/components/ui/Accordion";
import { BrandSparkle } from "@/components/ui/BrandSparkle";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesContent.filter((s) => s.published).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    ogImage: service.image.src,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const primaryPhone = getPrimaryPhone();
  const related = servicesContent.filter((s) => s.slug !== service.slug && s.published);

  return (
    <>
      <JsonLdScript data={buildServiceSchema(service)} />
      {service.faqs.length > 0 && <JsonLdScript data={buildFaqSchema(service.faqs)} />}

      {/* Hero Split */}
      <section className="border-b border-line bg-surface-soft py-12 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.name, href: `/services/${service.slug}` },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-red-dark">
                <BrandSparkle color="red" />
                <span>{service.eyebrow}</span>
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.1rem,3.9vw,3.35rem)] font-bold leading-[1.09] text-brand-black">
                {service.heroTitle}
              </h1>
              <p className="mt-5 text-base leading-[1.7] text-ink-secondary md:text-[17px]">
                {service.heroSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <ButtonLink href={primaryPhone.telHref} variant="primary" size="lg">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call for an Estimate</span>
                </ButtonLink>
                <ButtonLink href="/contact#enquiry-form" variant="outline" size="lg">
                  <span>Request a Quote</span>
                </ButtonLink>
              </div>
              <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                <span>Mandi Road, Sultanpur (Opp. DLF Gate No. 3), New Delhi 110030</span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-warm">
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Deep Service Explanation */}
      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Understanding This Service"
                title={`How We Approach ${service.name}`}
              />
              <div className="mt-6 space-y-5 text-base leading-[1.75] text-ink-secondary">
                {/* Direct AEO Quick Answer block for Featured Snippets & AI Overviews */}
                <div className="rounded-sm border-l-4 border-brand-red bg-surface-soft p-5 text-sm leading-[1.7] text-brand-black">
                  <strong className="mb-1 block font-display text-[11px] uppercase tracking-[0.12em] text-brand-red-dark">
                    Quick Answer
                  </strong>
                  <p>{service.quickAnswer}</p>
                </div>
                {service.overviewParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {service.careHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="border-t-2 border-brand-black pt-4"
                  >
                    <h3 className="font-display text-base font-bold text-brand-black">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              {service.secondaryImage && (
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-surface-warm">
                  <Image
                    src={service.secondaryImage.src}
                    alt={service.secondaryImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="rounded-sm border border-line bg-surface-soft p-6">
                <h2 className="font-display text-base font-bold text-brand-black">
                  Examples to Confirm When Enquiring
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                  {service.examplesPendingConfirmation.map((ex) => (
                    <li key={ex} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                        aria-hidden="true"
                      />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                  {service.examplesNote}
                </p>
              </div>
            </aside>
          </div>
        </PageContainer>
      </section>

      {/* Process & Honest Limits */}
      <section className="border-y border-line bg-surface-warm py-16 md:py-20">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Care Workflow"
                title="What to Expect Before Cleaning Begins"
              />
              <ol className="mt-8 space-y-4">
                {service.processNotes.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 border-b border-line-dark/50 pb-4 text-sm leading-relaxed text-ink-secondary last:border-b-0"
                  >
                    <span className="font-display text-sm font-extrabold text-brand-red">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm border border-line-dark bg-white p-6 md:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-warning">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Honest Care Limits</span>
                </div>
                <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                  {service.limitationsNote}
                </p>
                <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4 text-xs font-semibold">
                  <Link
                    href="/compensation-policy"
                    className="text-brand-black underline underline-offset-4 hover:text-brand-red-dark"
                  >
                    Compensation Policy
                  </Link>
                  <Link
                    href="/pricing"
                    className="text-brand-black underline underline-offset-4 hover:text-brand-red-dark"
                  >
                    Estimate Structure
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Service FAQs */}
      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Service FAQs"
                title={`Questions About ${service.shortName}`}
                subtitle={`Need tailored guidance? Call ${siteConfig.name} on ${primaryPhone.display}.`}
              />
            </div>
            <div className="lg:col-span-8">
              <Accordion
                items={service.faqs.map((f, idx) => ({
                  id: `${service.slug}-faq-${idx}`,
                  ...f,
                }))}
                defaultOpenId={`${service.slug}-faq-0`}
              />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Related Services */}
      <section className="border-t border-line bg-surface-soft py-16 md:py-20">
        <PageContainer>
          <h2 className="font-display text-2xl font-bold text-brand-black">
            Explore Other Specialist Services
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group rounded-sm border border-line bg-white p-5 transition-colors hover:border-brand-black"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  {rel.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-brand-black group-hover:text-brand-red-dark">
                  {rel.name}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-red-dark">
                  <span>View Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
