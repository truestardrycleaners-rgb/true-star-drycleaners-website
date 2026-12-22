import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { PageContainer } from "@/components/layout/PageContainer";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

const EMBED_MAP_URL =
  "https://maps.google.com/maps?q=318%20Mandi%20Road%20Sultanpur%20Opposite%20DLF%20Gate%20No%203%20Chhattarpur%20Farm%20New%20Delhi%20110030&t=&z=15&ie=UTF8&iwloc=&output=embed";

export function LocalDestination() {
  return (
    <section className="border-t border-line bg-surface-soft py-20 md:py-24 lg:py-28">
      <PageContainer>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <SectionHeading
                eyebrow="Visit Our Store"
                title="Mandi Road, Sultanpur — Opposite DLF Gate No. 3."
                subtitle="Conveniently located beside Chhattarpur Farm for face-to-face garment inspection, delicate item handover, and honest advice."
              />

              <div className="mt-8 space-y-5 border-t border-line pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <address className="not-italic leading-relaxed text-ink-secondary">
                    <strong className="font-display block text-brand-black">
                      {siteConfig.name}
                    </strong>
                    {siteConfig.address.formattedLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <div>
                    <p className="font-display font-bold text-brand-black">
                      {contactConfig.hours.displayLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {contactConfig.hours.weeklyOffNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <div className="flex flex-wrap gap-x-5 gap-y-1">
                    {contactConfig.phones.map((p) => (
                      <a
                        key={p.e164}
                        href={p.telHref}
                        className="font-display font-bold text-brand-black transition-colors hover:text-brand-red-dark"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-xs font-medium text-ink-secondary">
                <Link
                  href="/areas/dry-cleaners-in-sultanpur"
                  className="hover:text-brand-red-dark hover:underline underline-offset-4"
                >
                  Sultanpur 110030
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  href="/areas/dry-cleaners-in-chhattarpur"
                  className="hover:text-brand-red-dark hover:underline underline-offset-4"
                >
                  Chhattarpur Farm
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  href="/areas"
                  className="inline-flex items-center gap-1 font-semibold text-brand-black hover:text-brand-red-dark"
                >
                  <span>All Service Areas</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>

          {/* Embedded Google Map (Tumbledry / Wash4You style interactive locator with built-in Directions) */}
          <div className="lg:col-span-7">
            <RevealOnScroll delay={0.08}>
              <div className="overflow-hidden rounded-sm border border-line bg-white">
                <iframe
                  title="True Star Dry Cleaners location map — 318 Mandi Road, Sultanpur, opposite DLF Gate No. 3, New Delhi 110030"
                  src={EMBED_MAP_URL}
                  className="h-[380px] w-full border-0 md:h-[430px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
