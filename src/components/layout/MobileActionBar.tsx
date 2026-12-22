"use client";

import { MessageSquareText, Phone } from "lucide-react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppHref, getPrimaryPhone } from "@/lib/contact-links";

export function MobileActionBar() {
  const primaryPhone = getPrimaryPhone();
  const whatsAppHref = buildWhatsAppHref();

  return (
    <div
      className="safe-pb fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div
        className={`grid gap-2.5 ${whatsAppHref ? "grid-cols-3" : "grid-cols-2"}`}
      >
        <a
          href={primaryPhone.telHref}
          onClick={() => trackEvent("phone_click", { location: "mobile_sticky_bar" })}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-brand-red px-3 text-xs font-display font-bold uppercase tracking-[0.06em] text-white active:bg-brand-red-dark"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <Link
          href="/contact#enquiry-form"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-brand-black bg-white px-3 text-xs font-display font-bold uppercase tracking-[0.06em] text-brand-black active:bg-surface-soft"
        >
          <span>Get Quote</span>
        </Link>

        {whatsAppHref && (
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "mobile_sticky_bar" })}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-brand-black px-3 text-xs font-display font-bold uppercase tracking-[0.06em] text-white"
          >
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        )}
      </div>
    </div>
  );
}
