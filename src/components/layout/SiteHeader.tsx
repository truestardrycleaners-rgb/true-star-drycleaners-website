"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { PageContainer } from "./PageContainer";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-[80px] w-full border-b bg-white transition-colors duration-200",
        scrolled ? "border-line shadow-sm shadow-black/[0.03]" : "border-line/70"
      )}
    >
      <PageContainer className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center py-1"
          aria-label={`${siteConfig.name} — Home`}
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={132}
            height={108}
            priority
            className="h-[60px] w-auto object-contain"
          />
        </Link>

        <DesktopNavigation />

        <div className="flex items-center gap-3">
          <ButtonLink
            href="/contact#enquiry-form"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
            ariaLabel="Request a dry-cleaning quote"
          >
            <span>Request a Quote</span>
          </ButtonLink>
          <MobileNavigation />
        </div>
      </PageContainer>
    </header>
  );
}
