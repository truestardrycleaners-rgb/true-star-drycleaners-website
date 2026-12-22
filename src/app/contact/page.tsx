import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { buildWhatsAppHref } from "@/lib/contact-links";
import { buildPageMetadata } from "@/lib/metadata";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Quote Requests & Directions",
  description:
    "Call +91 98112 89989 or +91 98213 18577, email truestardrycleaners@gmail.com, or request a dry-cleaning estimate. Located at 318, Mandi Road, Sultanpur, New Delhi 110030.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsAppHref = buildWhatsAppHref();

  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact", href: "/contact" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Direct Contact & Quotes"
            title="Speak With True Star Dry Cleaners."
            subtitle="Call us directly, visit our Mandi Road location opposite DLF Gate No. 3, or prepare a structured cleaning enquiry below."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact Details Column */}
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-6 border-t-2 border-brand-black pt-6">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                      Telephone
                    </h2>
                    <div className="mt-2 space-y-1.5">
                      {contactConfig.phones.map((phone) => (
                        <a
                          key={phone.e164}
                          href={phone.telHref}
                          className="block font-display text-lg font-bold text-brand-black hover:text-brand-red-dark"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                      Email
                    </h2>
                    <a
                      href={contactConfig.emailHref}
                      className="mt-2 block break-all text-sm font-medium text-brand-black hover:text-brand-red-dark"
                    >
                      {contactConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                      Store Address
                    </h2>
                    <address className="mt-2 not-italic text-sm leading-relaxed text-brand-black">
                      {siteConfig.address.formattedLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                      Store Hours
                    </h2>
                    <p className="mt-2 font-display text-base font-bold text-brand-black">
                      {contactConfig.hours.displayLabel}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {contactConfig.hours.weeklyOffNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-sm border border-line bg-surface-soft">
                <iframe
                  title="True Star Dry Cleaners map — 318 Mandi Road, Sultanpur, opposite DLF Gate No. 3, New Delhi 110030"
                  src="https://maps.google.com/maps?q=318%20Mandi%20Road%20Sultanpur%20Opposite%20DLF%20Gate%20No%203%20Chhattarpur%20Farm%20New%20Delhi%20110030&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-[260px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
                {contactConfig.googleBusinessProfileUrl && (
                  <a
                    href={contactConfig.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-brand-black underline-offset-4 hover:text-brand-red-dark hover:underline"
                  >
                    <span>Customer Reviews on Google</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {whatsAppHref && (
                  <ButtonLink href={whatsAppHref} variant="dark" size="sm" external>
                    <span>Message on WhatsApp</span>
                  </ButtonLink>
                )}
              </div>

              <div className="rounded-sm border border-line bg-surface-soft p-5">
                <h3 className="font-display text-sm font-bold text-brand-black">
                  Confirmed Service Categories
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs text-ink-secondary sm:grid-cols-2">
                  <li>• Professional Dry Cleaning</li>
                  <li>• Shoe Cleaning</li>
                  <li>• Curtain Cleaning</li>
                  <li>• Soft Toy Cleaning</li>
                  <li>• Sofa &amp; Fabric Cleaning</li>
                  <li>• Blanket Cleaning</li>
                </ul>
              </div>
            </div>

            {/* Lead Form Column */}
            <div className="lg:col-span-7">
              <EnquiryForm id="enquiry-form" />
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
