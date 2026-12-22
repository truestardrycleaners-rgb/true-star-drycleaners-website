"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigationConfig } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppHref, getPrimaryPhone } from "@/lib/contact-links";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const primaryPhone = getPrimaryPhone();
  const whatsAppHref = buildWhatsAppHref();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-brand-black transition-colors hover:border-brand-black cursor-pointer"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px]"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[min(90vw,360px)] flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  aria-label={siteConfig.name}
                  className="inline-flex items-center"
                >
                  <Image
                    src={siteConfig.logo.src}
                    alt={siteConfig.logo.alt}
                    width={96}
                    height={79}
                    className="h-10 w-auto object-contain"
                  />
                </Link>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-brand-black hover:border-brand-black cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Menu
                </p>
                <ul className="divide-y divide-line border-b border-line">
                  {navigationConfig.primary.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex min-h-[48px] items-center justify-between text-base font-semibold text-brand-black hover:text-brand-red-dark"
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <p className="mb-2 mt-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Specialist Services
                </p>
                <ul className="space-y-1">
                  {navigationConfig.servicesDropdown.map((svc) => (
                    <li key={svc.href}>
                      <Link
                        href={svc.href}
                        onClick={() => setOpen(false)}
                        className="flex min-h-[44px] items-center rounded px-2 text-sm text-ink-secondary hover:bg-surface-soft hover:text-brand-red-dark"
                      >
                        {svc.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <p className="mb-2 mt-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Accountability & Info
                </p>
                <ul className="space-y-1">
                  <li>
                    <Link
                      href="/compensation-policy"
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center rounded px-2 text-sm text-ink-secondary hover:bg-surface-soft hover:text-brand-black"
                    >
                      Compensation & Liability Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/complaints"
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center rounded px-2 text-sm text-ink-secondary hover:bg-surface-soft hover:text-brand-black"
                    >
                      Complaints & SLA
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/areas"
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center rounded px-2 text-sm text-ink-secondary hover:bg-surface-soft hover:text-brand-black"
                    >
                      South Delhi Areas
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/faq"
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center rounded px-2 text-sm text-ink-secondary hover:bg-surface-soft hover:text-brand-black"
                    >
                      FAQs
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 border-t border-line bg-surface-soft p-5">
                <ButtonLink
                  href={primaryPhone.telHref}
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => trackEvent("phone_click", { location: "mobile_drawer" })}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {primaryPhone.display}</span>
                </ButtonLink>
                {whatsAppHref && (
                  <ButtonLink
                    href={whatsAppHref}
                    variant="outline"
                    size="md"
                    external
                    className="w-full"
                    onClick={() => trackEvent("whatsapp_click", { location: "mobile_drawer" })}
                  >
                    Enquire on WhatsApp
                  </ButtonLink>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
