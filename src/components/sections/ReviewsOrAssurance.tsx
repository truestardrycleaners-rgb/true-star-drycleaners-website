import { ArrowRight, ArrowUpRight, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";
import { contactConfig } from "@/config/contact";
import { reviewsConfig } from "@/config/reviews";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Displays verified Google Reviews once populated.
 * Until then, presents a confident, understated accountability & live Google Reviews link band.
 */
export function ReviewsOrAssurance() {
  const hasRealReviews = reviewsConfig.verifiedReviews.length > 0;

  if (hasRealReviews) {
    return (
      <section className="border-t border-line bg-white py-20 md:py-24">
        <PageContainer>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Verified Reviews"
              title="What Customers Say on Google."
              subtitle={
                reviewsConfig.averageRating && reviewsConfig.totalReviewCount
                  ? `Rated ${reviewsConfig.averageRating.toFixed(1)}/5 across ${reviewsConfig.totalReviewCount} verified Google reviews.`
                  : "Authentic customer feedback published directly from Google."
              }
            />
            {contactConfig.googleBusinessProfileUrl && (
              <a
                href={contactConfig.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-red-dark hover:underline"
              >
                <span>See All Reviews on Google</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviewsConfig.verifiedReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-sm border border-line bg-surface-soft p-6"
              >
                <div className="flex items-center gap-1 text-brand-gold" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="mt-5 text-xs font-semibold text-brand-black">
                  {review.authorName} ·{" "}
                  <span className="font-normal text-ink-muted">
                    {review.sourceLabel} ({review.dateLabel})
                  </span>
                </p>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>
    );
  }

  return (
    <section className="border-t border-line bg-white py-16 md:py-20">
      <PageContainer>
        <div className="flex flex-col items-start justify-between gap-8 rounded-sm border border-line bg-surface-soft p-7 md:flex-row md:items-center md:p-10">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-red-dark">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Accountability &amp; Feedback</span>
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-brand-black md:text-[26px]">
              Read Live Customer Feedback &amp; Our Care Policies.
            </h2>
            <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
              Check verified customer reviews directly on Google, or review our
              plain-language liability and concern-resolution pages before
              leaving valuable garments with us.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-5">
            {contactConfig.googleBusinessProfileUrl && (
              <a
                href={contactConfig.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand-red-dark underline-offset-4 hover:text-brand-black hover:underline"
              >
                <span>Read Reviews on Google</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <Link
              href="/compensation-policy"
              className="inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-[0.06em] text-brand-black underline-offset-4 hover:text-brand-red-dark hover:underline"
            >
              <span>Liability Policy</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
