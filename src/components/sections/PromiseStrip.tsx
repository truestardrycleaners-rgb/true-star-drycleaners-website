import { siteConfig } from "@/config/site";
import { PageContainer } from "@/components/layout/PageContainer";
import { BrandSparkle } from "@/components/ui/BrandSparkle";

export function PromiseStrip() {
  return (
    <section
      aria-label="Brand commitments"
      className="border-y border-line bg-surface-soft"
    >
      <PageContainer className="py-6 md:py-7">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4 md:divide-x md:divide-line">
          {siteConfig.brandPromises.map((promise, idx) => (
            <li
              key={promise.title}
              className={idx > 0 ? "md:pl-6" : ""}
            >
              <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-brand-black">
                <BrandSparkle color="red" />
                <span>{promise.title}</span>
              </span>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
