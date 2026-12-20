import { ReviewCard } from "@/components/reviews/review-card";
import { RetryButton } from "@/components/shared/retry-button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Paginated } from "@/lib/api/types";
import { cn } from "@/lib/utils";
import type { Review } from "@/types/review";

export const REVIEWS_PER_PAGE = 3;

// Three of these and their gaps are as tall as the rating card beside them.
const ROW = "lg:min-h-[5.2rem]";

export async function ReviewList({
  reviews,
}: {
  reviews: Promise<Paginated<Review> | null>;
}) {
  const result = await reviews;

  if (!result) {
    return (
      <div className="flex h-full flex-col items-start justify-center gap-4 rounded-2xl border border-dashed bg-card/70 p-6">
        <p className="text-muted-foreground">
          The reviews couldn&apos;t load right now.
        </p>
        <RetryButton />
      </div>
    );
  }

  const isFull = result.items.length === REVIEWS_PER_PAGE;

  return (
    <ul className="trail-scene flex h-full flex-col gap-3">
      {result.items.map((review, index) => (
        <li
          key={review.id}
          className={cn("flex scroll-rise", ROW, isFull && "lg:grow")}
          style={{ "--stop-at": index * 0.12 } as React.CSSProperties}
        >
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  );
}

export function ReviewListSkeleton({ count }: { count: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      {Array.from({ length: count }, (_, index) => (
        <Skeleton
          key={index}
          className={cn("h-19 rounded-2xl lg:h-auto", ROW)}
        />
      ))}
    </div>
  );
}
