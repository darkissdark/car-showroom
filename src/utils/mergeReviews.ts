import type { ProductReview } from "@/types/vehicle";
import type { StoredReview } from "@/utils/vehicleReviewsStorage";

export type MergedReview = ProductReview & {
  source: "api" | "local";
  localId?: string;
};

export function mergeReviews(apiReviews: ProductReview[], local: StoredReview[]): MergedReview[] {
  const fromApi: MergedReview[] = apiReviews.map((r) => ({
    ...r,
    source: "api" as const,
  }));
  const fromLocal: MergedReview[] = local.map((r) => ({
    rating: r.rating,
    comment: r.comment,
    date: r.date,
    reviewerName: r.reviewerName,
    source: "local" as const,
    localId: r.id,
  }));

  return [...fromLocal, ...fromApi].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
