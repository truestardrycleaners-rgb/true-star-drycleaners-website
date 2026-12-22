import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { contactConfig } from "@/config/contact";
import { navigationConfig } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { PageContainer } from "./PageContainer";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/15 bg-brand-black text-white">
      <PageContainer className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Transparent Dark-Surface Official Logo Lockup */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Home`}
              className="inline-flex items-center"
            >
              <Image
                src="/logo/true-star-logo-dark.png"
                alt={siteConfig.logo.alt}
                width={170}
                height={139}
                className="h-[88px] w-auto object-contain"
              />
            </Link>
            <p className="mt-5 font-display text-sm font-semibold tracking-wide text-brand-gold">
              {siteConfig.tagline}
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-neutral-300">
              Specialist dry cleaning and fabric care for garments and selected
              home textiles—based on Mandi Road, Sultanpur, near Chhattarpur,
              New Delhi 110030.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.12em] text-neutral-400">
              {siteConfig.secondaryLine}
            </p>
          </div>

          {/* Column 2: Quick Links (includes Store Locator & Reviews links like DhobiLite/Tumbledry) */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-2.5">
              {navigationConfig.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {contactConfig.googleBusinessProfileUrl && (
                <li>
                  <a
                    href={contactConfig.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-neutral-300 transition-colors hover:text-brand-gold"
                  >
                    Customer Reviews
                  </a>
                </li>
              )}
              <li>
                <a
                  href={contactConfig.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-neutral-300 transition-colors hover:text-brand-gold"
                >
                  Store Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Policies */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Specialist Services
            </h2>
            <ul className="mt-5 space-y-2.5">
              {navigationConfig.footerServices.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Policies &amp; Support
            </h3>
            <ul className="mt-4 space-y-2">
              {navigationConfig.footerTrustLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-neutral-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Contact & Hours */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contact &amp; Location
            </h2>
            <div className="mt-5 space-y-4 text-sm text-neutral-300">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <div className="space-y-1">
                  {contactConfig.phones.map((phone) => (
                    <a
                      key={phone.e164}
                      href={phone.telHref}
                      className="block font-medium text-white transition-colors hover:text-brand-gold"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <a
                  href={contactConfig.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {contactConfig.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {siteConfig.address.formattedLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-white">
                    {contactConfig.hours.displayLabel}
                  </span>
                  <span className="block text-xs text-neutral-400">
                    Call ahead on holidays / weekly off
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-neutral-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved. Specialist dry
            cleaning—New Delhi 110030.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <a href={siteConfig.url} className="hover:text-white">
              www.truestardrycleaners.com
            </a>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
