export const STARS = [5, 4, 3, 2, 1];

export type RatingSummary = {
  average: number;
  total: number;
  counts: Record<number, number>;
};

export function getRatingSummary(reviews: { rating: number }[]): RatingSummary {
  const counts: Record<number, number> = {};
  let sum = 0;

  for (const { rating } of reviews) {
    counts[rating] = (counts[rating] ?? 0) + 1;
    sum += rating;
  }

  const total = reviews.length;
  return { average: total > 0 ? sum / total : 0, total, counts };
}

export function formatReviewCount(total: number) {
  return `${total} ${total === 1 ? "review" : "reviews"}`;
}
