import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PageContainer } from "@/components/layout/PageContainer";
import { BrandSparkle } from "@/components/ui/BrandSparkle";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseBand() {
  return (
    <section className="bg-brand-black py-20 text-white md:py-24 lg:py-28">
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why True Star"
              title="A Cleaner Finish. A More Confident You."
              subtitle="Built around the promises printed on our visiting card—and reinforced by open accountability pages rather than buried fine print."
              tone="dark"
            />
            <div className="mt-8 space-y-3 border-t border-white/15 pt-6 text-sm">
              <Link
                href="/compensation-policy"
                className="flex items-center justify-between border-b border-white/10 pb-3 text-neutral-200 transition-colors hover:text-brand-gold"
              >
                <span>Dedicated Compensation & Liability Policy</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/complaints"
                className="flex items-center justify-between border-b border-white/10 pb-3 text-neutral-200 transition-colors hover:text-brand-gold"
              >
                <span>Complaint Handling & Reference SLA Page</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {siteConfig.brandPromises.map((item, idx) => (
              <RevealOnScroll
                key={item.title}
                delay={idx * 0.05}
                className="border-t border-white/20 pt-5"
              >
                <div className="flex items-center gap-2">
                  <BrandSparkle color="gold" />
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-[1.7] text-neutral-300">
                  {item.summary}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
