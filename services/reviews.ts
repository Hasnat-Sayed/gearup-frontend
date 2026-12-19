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

export async function createReview(input: ReviewInput) {
  const { data } = await serverFetch<Review>("/reviews", {
    method: "POST",
    body: input,
    auth: true,
  });
  return data;
}
