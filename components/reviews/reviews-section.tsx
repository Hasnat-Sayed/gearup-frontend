import { Suspense } from "react";
import { MessageSquareHeart } from "lucide-react";

import { RatingCard } from "@/components/reviews/rating-card";
import {
  ReviewList,
  REVIEWS_PER_PAGE,
  ReviewListSkeleton,
} from "@/components/reviews/review-list";
import { IconTile } from "@/components/shared/icon-tile";
import { Pagination } from "@/components/shared/pagination";
import { getRatingSummary } from "@/lib/rating";
import { getGearReviews } from "@/services/reviews";
import type { GearDetails } from "@/types/gear";

export function ReviewsSection({
  gear,
  requestedPage,
}: {
  gear: GearDetails;
  requestedPage: number;
}) {
  const summary = getRatingSummary(gear.reviews);

  if (summary.total === 0) {
    return (
      <Section>
        <div className="group flex items-center gap-4 rounded-2xl border border-dashed bg-card/70 p-5">
          <IconTile
            icon={MessageSquareHeart}
            size="lg"
            className="bg-tint-lilac"
          />
          <div>
            <h3 className="font-semibold">No reviews yet</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Rent it, bring it back, and you can write the first one.
            </p>
          </div>
        </div>
      </Section>
    );
  }

  const lastPage = Math.ceil(summary.total / REVIEWS_PER_PAGE);
  const page = Math.min(requestedPage, lastPage);
  const reviews = getGearReviews(gear.id, {
    page,
    limit: REVIEWS_PER_PAGE,
  }).catch(() => null);
  const countOnPage = Math.min(
    REVIEWS_PER_PAGE,
    summary.total - (page - 1) * REVIEWS_PER_PAGE,
  );

  return (
    <Section>
      <div className="grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-x-8">
        <RatingCard summary={summary} />
        <div className="min-w-0">
          <Suspense
            key={page}
            fallback={<ReviewListSkeleton count={countOnPage} />}
          >
            <ReviewList reviews={reviews} />
          </Suspense>
        </div>
        <Pagination
          page={page}
          totalPages={lastPage}
          getHref={(number) => `/gear/${gear.id}?reviews=${number}#reviews`}
          className="lg:col-start-2"
        />
      </div>
    </Section>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return (
    <section id="reviews" className="mt-14 scroll-mt-6 sm:mt-16">
      <h2 className="mb-6 heading text-2xl sm:text-3xl">Reviews</h2>
      {children}
    </section>
  );
}
