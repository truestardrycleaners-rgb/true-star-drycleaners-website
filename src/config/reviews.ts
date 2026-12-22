export interface VerifiedReview {
  id: string;
  authorName: string;
  rating: number;
  dateLabel: string;
  text: string;
  sourceLabel: "Google Review";
  sourceUrl?: string;
}

/**
 * STRICT HONESTY RULE:
 * Never add invented testimonials, stock-photo reviewers, or fake star ratings.
 * Populate `verifiedReviews` ONLY with authentic, approved Google Business Profile reviews.
 */
export const reviewsConfig = {
  googleReviewsUrl: null as string | null,
  averageRating: null as number | null,
  totalReviewCount: null as number | null,
  verifiedReviews: [] as VerifiedReview[],
} as const;
