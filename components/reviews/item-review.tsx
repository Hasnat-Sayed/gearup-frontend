import { ReviewDialog } from "@/components/reviews/review-dialog";
import { StarRating } from "@/components/reviews/star-rating";
import { getReviewBy } from "@/services/reviews";
import type { GearItem } from "@/types/gear";

export async function ItemReview({
  gearItem,
  customerId,
}: {
  gearItem: GearItem;
  customerId: string;
}) {
  const review = await getReviewBy(customerId, gearItem.id).catch(() => null);

  if (!review) {
    return <ReviewDialog gearItemId={gearItem.id} gearName={gearItem.name} />;
  }

  return (
    <div className="rise text-sm">
      <p className="flex items-center gap-2 font-medium">
        Your review
        <StarRating rating={review.rating} />
      </p>
      {review.comment && (
        <p className="mt-1 line-clamp-3 wrap-anywhere text-muted-foreground">
          {review.comment}
        </p>
      )}
    </div>
  );
}
