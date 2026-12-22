import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock, Lightbulb } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles, getArticleBySlug } from "@/content/blog";
import { buildPageMetadata } from "@/lib/metadata";
import { buildArticleSchema, buildFaqSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { Accordion } from "@/components/ui/Accordion";
import { BrandSparkle } from "@/components/ui/BrandSparkle";

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.seo.title,
    description: article.seo.description,
    path: `/blog/${article.slug}`,
    ogImage: article.image.src,
    type: "article",
  });
}

export default async function BlogArticlePage({ params }: BlogPostProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLdScript data={buildArticleSchema(article)} />
      {article.faqs.length > 0 && <JsonLdScript data={buildFaqSchema(article.faqs)} />}

      <article>
        {/* Editorial Article Header */}
        <section className="border-b border-line bg-surface-soft py-12 md:py-16">
          <PageContainer className="max-w-5xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: article.eyebrow, href: `/blog/${article.slug}` },
              ]}
            />
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-red-dark">
              <BrandSparkle color="red" />
              <span>{article.eyebrow}</span>
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(2rem,3.9vw,3.3rem)] font-bold leading-[1.1] text-brand-black">
              {article.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-[1.7] text-ink-secondary md:text-[18px]">
              {article.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-xs font-medium text-ink-secondary">
              <span className="text-brand-black font-semibold">{article.authorLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                <span>{article.readTime}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.updatedLabel}</span>
            </div>
          </PageContainer>
        </section>

        {/* Hero 16:9 Commercial Photograph with SEO Caption */}
        <section className="bg-white pt-10 md:pt-14">
          <PageContainer className="max-w-5xl">
            <figure>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-surface-warm">
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-ink-muted">
                {article.image.caption}
              </figcaption>
            </figure>
          </PageContainer>
        </section>

        {/* Two-Column Reading Layout: Sticky TOC + Deep Article Body */}
        <section className="bg-white py-12 md:py-16">
          <PageContainer className="max-w-5xl">
            <div className="grid gap-12 lg:grid-cols-12">
              {/* Sticky Desktop Table of Contents */}
              <aside className="hidden lg:col-span-4 lg:block">
                <div className="sticky top-28 rounded-sm border border-line bg-surface-soft p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-red-dark">
                    On This Page
                  </p>
                  <nav aria-label="Article table of contents" className="mt-4">
                    <ul className="space-y-2.5 text-xs leading-snug text-ink-secondary">
                      {article.sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="block transition-colors hover:text-brand-red-dark"
                          >
                            {section.heading}
                          </a>
                        </li>
                      ))}
                      {article.faqs.length > 0 && (
                        <li>
                          <a
                            href="#article-faq"
                            className="block font-semibold text-brand-black transition-colors hover:text-brand-red-dark"
                          >
                            Quick FAQ Answers
                          </a>
                        </li>
                      )}
                    </ul>
                  </nav>

                  <div className="mt-6 border-t border-line pt-5">
                    <p className="text-xs font-semibold text-brand-black">
                      Have a specific garment question?
                    </p>
                    <Link
                      href="/contact#enquiry-form"
                      className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md bg-brand-red px-4 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-red-dark"
                    >
                      <span>Request an Estimate</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Main Pillar Content */}
              <div className="lg:col-span-8">
                {/* Key Takeaways / Featured Snippet Box */}
                <div className="mb-12 rounded-sm border-l-4 border-brand-red bg-surface-soft p-6 md:p-7">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-red-dark">
                    Key Takeaways — Quick Summary
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-[1.68] text-brand-black">
                    {article.quickTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sections */}
                <div className="space-y-14">
                  {article.sections.map((section) => (
                    <section key={section.id} id={section.id} className="scroll-mt-28">
                      <h2 className="font-display text-2xl font-bold leading-snug text-brand-black md:text-[27px]">
                        {section.heading}
                      </h2>

                      <div className="mt-4 space-y-4 text-base leading-[1.8] text-ink-secondary">
                        {section.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      {section.bullets && (
                        <ul className="mt-5 space-y-2.5 text-[15px] leading-[1.7] text-ink-secondary">
                          {section.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-3">
                              <span
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red"
                                aria-hidden="true"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.table && (
                        <div className="mt-7 overflow-hidden rounded-sm border border-line bg-white">
                          <div className="overflow-x-auto">
                            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                              <caption className="border-b border-line bg-surface-soft px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-brand-black">
                                {section.table.caption}
                              </caption>
                              <thead>
                                <tr className="border-b border-line bg-surface-warm/60 text-xs font-semibold uppercase tracking-[0.08em] text-ink-secondary">
                                  {section.table.headers.map((h) => (
                                    <th key={h} className="px-4 py-3">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-line">
                                {section.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-4 py-3.5 align-top text-xs leading-relaxed md:text-[13px] ${
                                          cIdx === 0
                                            ? "font-semibold text-brand-black"
                                            : "text-ink-secondary"
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {section.callout && (
                        <div
                          className={`mt-7 flex items-start gap-3 rounded-sm border p-5 text-sm leading-[1.7] ${
                            section.callout.tone === "warning"
                              ? "border-warning/40 bg-[#fdf8ed] text-brand-black"
                              : "border-line-dark bg-surface-soft text-brand-black"
                          }`}
                        >
                          {section.callout.tone === "warning" ? (
                            <AlertCircle
                              className="mt-0.5 h-5 w-5 shrink-0 text-warning"
                              aria-hidden="true"
                            />
                          ) : (
                            <Lightbulb
                              className="mt-0.5 h-5 w-5 shrink-0 text-brand-red"
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <strong className="block font-display text-xs uppercase tracking-[0.12em]">
                              {section.callout.label}
                            </strong>
                            <p className="mt-1.5 text-ink-secondary">
                              {section.callout.text}
                            </p>
                          </div>
                        </div>
                      )}

                      {section.image && (
                        <figure className="mt-8">
                          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-surface-warm">
                            <Image
                              src={section.image.src}
                              alt={section.image.alt}
                              fill
                              loading="lazy"
                              sizes="(max-width: 1024px) 100vw, 680px"
                              className="object-cover"
                            />
                          </div>
                          <figcaption className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                            {section.image.caption}
                          </figcaption>
                        </figure>
                      )}
                    </section>
                  ))}
                </div>

                {/* Article FAQ Accordion (FAQPage Schema) */}
                {article.faqs.length > 0 && (
                  <section id="article-faq" className="mt-16 scroll-mt-28 border-t border-line pt-12">
                    <h2 className="mb-6 font-display text-2xl font-bold text-brand-black">
                      Quick Answers to Related Questions
                    </h2>
                    <Accordion
                      items={article.faqs.map((f, idx) => ({
                        id: `${article.slug}-faq-${idx}`,
                        ...f,
                      }))}
                      defaultOpenId={`${article.slug}-faq-0`}
                    />
                  </section>
                )}

                {/* Contextual Internal Links Box */}
                <div className="mt-14 rounded-sm border border-line bg-surface-soft p-6 md:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red-dark">
                    Related Specialist Services
                  </p>
                  <p className="mt-2 font-display text-xl font-bold text-brand-black">
                    Ready to discuss a delicate garment or home textile?
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={`/services/${article.relatedServiceSlug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brand-red px-5 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-red-dark"
                    >
                      <span>{article.relatedServiceLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/pricing"
                      className="inline-flex min-h-[44px] items-center rounded-md border border-brand-black bg-white px-5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-black transition-colors hover:bg-brand-black hover:text-white"
                    >
                      View Estimate Structure
                    </Link>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-secondary">
                    <Link href="/services/shoe-cleaning" className="hover:text-brand-red-dark hover:underline">
                      Shoe Cleaning
                    </Link>
                    <Link href="/services/curtain-cleaning" className="hover:text-brand-red-dark hover:underline">
                      Curtain Cleaning
                    </Link>
                    <Link href="/services/soft-toy-cleaning" className="hover:text-brand-red-dark hover:underline">
                      Soft Toy Cleaning
                    </Link>
                    <Link href="/services/sofa-fabric-cleaning" className="hover:text-brand-red-dark hover:underline">
                      Sofa &amp; Fabric Cleaning
                    </Link>
                    <Link href="/services/blanket-cleaning" className="hover:text-brand-red-dark hover:underline">
                      Blanket Cleaning
                    </Link>
                    <Link href="/compensation-policy" className="hover:text-brand-red-dark hover:underline">
                      Liability Policy
                    </Link>
                  </div>
                </div>

                <Link
                  href="/blog"
                  className="mt-10 inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-[0.08em] text-ink-secondary hover:text-brand-black"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Blog</span>
                </Link>
              </div>
            </div>
          </PageContainer>
        </section>
      </article>

      <FinalCtaBanner />
    </>
  );
}
