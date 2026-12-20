import { CACHE_TAGS } from "@/lib/api/cache-tags";
import { toPaginated } from "@/lib/api/paginated";
import { serverFetch } from "@/lib/api/server-fetch";
import type { Review, ReviewInput } from "@/types/review";

export async function getGearReviews(
  gearItemId: string,
  query: { page?: number; limit?: number } = {},
) {
  const result = await serverFetch<Review[]>(
    `/reviews/gear-item/${encodeURIComponent(gearItemId)}`,
    { query, revalidate: 60, tags: [CACHE_TAGS.reviews] },
  );
  return toPaginated(result);
}

/** The backend has no "my reviews" route, so this looks in the gear's list. */
export async function getReviewBy(customerId: string, gearItemId: string) {
  const { items } = await getGearReviews(gearItemId, { limit: 1000 });
  return items.find((review) => review.customerId === customerId);
}

export async function createReview(input: ReviewInput) {
  const { data } = await serverFetch<Review>("/reviews", {
    method: "POST",
    body: input,
    auth: true,
  });
  return data;
}
