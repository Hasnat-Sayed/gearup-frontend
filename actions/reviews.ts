"use server";

import { updateTag } from "next/cache";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { CACHE_TAGS } from "@/lib/api/cache-tags";
import { reviewSchema, type ReviewValues } from "@/lib/validations/review";
import { createReview } from "@/services/reviews";

export async function createReviewAction(input: ReviewValues) {
  return runAction(async () => {
    const { comment, ...review } = parseInput(reviewSchema, input);

    try {
      await createReview({ ...review, comment: comment || undefined });
    } finally {
      // Also shows a review that was already sent from another tab.
      updateTag(CACHE_TAGS.reviews);
      // Gear cards show how many reviews there are.
      updateTag(CACHE_TAGS.gear);
    }
  });
}
