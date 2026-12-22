import { ArrowRight, BookOpen, Clock } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogArticles, blogUpcomingTopics } from "@/content/blog";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { BrandSparkle } from "@/components/ui/BrandSparkle";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Fabric Care Guides",
  description:
    "In-depth specialist dry-cleaning guides covering suits, silk sarees, Indian stains, shrinkage myths, curtain care, and garment handover checklists from True Star Dry Cleaners.",
  path: "/blog",
  ogImage: "/images/professional-dry-cleaning-studio-south-delhi.webp",
});

export default function BlogPage() {
  const featured = blogArticles[0]!;

  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="True Star Journal"
            title="Expert Dry-Cleaning & Fabric Care Guides."
            subtitle="Practical, myth-free garment knowledge written for real Indian wardrobes—from tailored suiting and Banarasi silk to stubborn stains, curtains, and winter quilts."
          />
        </PageContainer>
      </section>

      {/* Featured Single Flagship Guide */}
      <section className="bg-white py-16 md:py-24">
        <PageContainer>
          <article className="group overflow-hidden rounded-sm border border-line bg-white lg:grid lg:grid-cols-12">
            <Link
              href={`/blog/${featured.slug}`}
              className="relative block aspect-[16/9] overflow-hidden bg-surface-warm lg:col-span-7 lg:aspect-auto lg:min-h-[430px]"
            >
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </Link>

            <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-5 lg:p-12">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red-dark">
                <BrandSparkle color="red" />
                <span>Featured Pillar Guide</span>
              </p>

              <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-brand-black md:text-[30px]">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="transition-colors hover:text-brand-red-dark"
                >
                  {featured.title}
                </Link>
              </h2>

              <p className="mt-4 text-sm leading-[1.72] text-ink-secondary md:text-[15px]">
                {featured.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                  <span>{featured.readTime}</span>
                </span>
                <span>·</span>
                <span>{featured.updatedLabel}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                  <span>{featured.sections.length} Sections + FAQ</span>
                </span>
              </div>

              <Link
                href={`/blog/${featured.slug}`}
                className="mt-7 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-md bg-brand-red px-6 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-red-dark"
              >
                <span>Read Complete Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* What This Guide Covers */}
          <div className="mt-14 rounded-sm border border-line bg-surface-soft p-7 md:p-10">
            <h2 className="font-display text-xl font-bold text-brand-black">
              Inside This Guide
            </h2>
            <ol className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {featured.sections.map((section) => (
                <li key={section.id} className="border-t border-line-dark/50 pt-3">
                  <Link
                    href={`/blog/${featured.slug}#${section.id}`}
                    className="group inline-flex items-start gap-2 text-sm font-medium leading-snug text-brand-black transition-colors hover:text-brand-red-dark"
                  >
                    <span>{section.heading}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          {/* Upcoming Editorial Topics (Zero Dead Links) */}
          <div className="mt-16 border-t border-line pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Upcoming on the Journal
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-brand-black">
              More Deep Guides in Preparation
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {blogUpcomingTopics.map((topic) => (
                <div
                  key={topic.title}
                  className="rounded-sm border border-line bg-white p-6"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-red-dark">
                    {topic.category} · Coming Soon
                  </p>
                  <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-brand-black">
                    {topic.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <FinalCtaBanner />
    </>
  );
}
