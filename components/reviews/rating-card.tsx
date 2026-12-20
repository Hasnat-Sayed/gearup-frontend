import { Star } from "lucide-react";

import { StarRating } from "@/components/reviews/star-rating";
import { formatReviewCount, type RatingSummary, STARS } from "@/lib/rating";

export function RatingCard({ summary }: { summary: RatingSummary }) {
  const { average, total, counts } = summary;

  return (
    <div className="trail-scene rounded-2xl border bg-card p-5 shadow-card lg:self-start">
      <div className="flex items-center gap-4">
        <p className="heading text-5xl">{average.toFixed(1)}</p>
        <div>
          <StarRating rating={average} className="[&_svg]:size-5" />
          <p className="mt-1 text-sm text-muted-foreground">
            from {formatReviewCount(total)}
          </p>
        </div>
      </div>

      <ul className="mt-5 grid gap-2.5 border-t pt-5 text-sm">
        {STARS.map((star, index) => {
          const count = counts[star] ?? 0;

          return (
            <li key={star} className="flex items-center gap-3">
              <span className="flex w-7 items-center gap-1">
                {star}
                <Star
                  className="size-3.5 fill-brand"
                  strokeWidth={0}
                  aria-label={star === 1 ? "star" : "stars"}
                />
              </span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${(count / total) * 100}%` }}
                >
                  <span
                    className="grow-bar block h-full rounded-full bg-brand"
                    style={{ "--stop-at": index * 0.1 } as React.CSSProperties}
                  />
                </span>
              </span>
              <span className="w-6 text-right text-muted-foreground">
                {count}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
