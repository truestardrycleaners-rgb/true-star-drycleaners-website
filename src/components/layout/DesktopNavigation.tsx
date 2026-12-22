"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigationConfig } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function DesktopNavigation() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setServicesOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-7">
      {navigationConfig.primary.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        if (item.href === "/services") {
          return (
            <div
              key={item.href}
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={cn(
                  "inline-flex min-h-[44px] items-center gap-1 text-[13px] font-medium tracking-[0.02em] transition-colors cursor-pointer",
                  isActive
                    ? "text-brand-red-dark"
                    : "text-brand-black hover:text-brand-red-dark"
                )}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    servicesOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  aria-label="Services menu"
                  className="absolute left-0 top-full z-50 w-[330px] pt-2"
                >
                  <div className="rounded-md border border-line bg-white p-2 shadow-lg shadow-black/5">
                    <Link
                      href="/services"
                      role="menuitem"
                      className="block rounded px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-brand-red-dark transition-colors hover:bg-brand-red-soft"
                    >
                      View All Services →
                    </Link>
                    <div className="my-1 h-px bg-line" aria-hidden="true" />
                    {navigationConfig.servicesDropdown.map((svc) => (
                      <Link
                        key={svc.href}
                        href={svc.href}
                        role="menuitem"
                        className="block rounded px-3 py-2.5 transition-colors hover:bg-surface-soft"
                      >
                        <span className="block text-sm font-semibold text-brand-black">
                          {svc.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-ink-secondary">
                          {svc.description}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.02em] transition-colors",
              isActive
                ? "text-brand-red-dark"
                : "text-brand-black hover:text-brand-red-dark"
            )}
          >
            {item.label}
            {isActive && (
              <span
                className="absolute bottom-2 left-0 right-0 h-[2px] bg-brand-red"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
