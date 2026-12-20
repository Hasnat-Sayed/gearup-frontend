import { createElement } from "react";
import Link from "next/link";

import { RentPanel } from "@/components/rental/rent-panel";
import { StarRating } from "@/components/reviews/star-rating";
import { getCategoryIcon } from "@/lib/category-icon";
import { getGearHref } from "@/lib/gear-filters";
import { formatReviewCount, getRatingSummary } from "@/lib/rating";
import { cn } from "@/lib/utils";
import type { GearDetails } from "@/types/gear";

export function GearSummaryPanel({ gear }: { gear: GearDetails }) {
  const { category, provider, quantityAvailable, quantityTotal } = gear;
  const rating = getRatingSummary(gear.reviews);
  const isFree = quantityAvailable > 0;

  return (
    <>
      <div className="flex flex-wrap gap-2 text-sm font-medium">
        <Link
          href={getGearHref({ category: category.name })}
          className="flex h-8 items-center gap-1.5 rounded-full bg-tint-sand px-3 transition-opacity hover:opacity-75"
        >
          {createElement(getCategoryIcon(category.name), {
            className: "size-4",
            "aria-hidden": true,
          })}
          {category.name.trim()}
        </Link>
        <span
          className={cn(
            "flex h-8 items-center gap-2 rounded-full px-3",
            isFree ? "bg-tint-sage" : "bg-tint-blush",
          )}
        >
          <span
            className={cn(
              "size-2 rounded-full",
              isFree ? "pulse-ring bg-available" : "bg-unavailable",
            )}
          />
          {isFree
            ? `${quantityAvailable} of ${quantityTotal} free`
            : "All rented out"}
        </span>
      </div>

      <h1 className="mt-4 heading text-3xl text-balance wrap-anywhere sm:text-4xl xl:text-[2.75rem]">
        {gear.name}
      </h1>
      <p className="mt-3 text-sm wrap-anywhere text-muted-foreground">
        Provided by{" "}
        <strong className="font-semibold text-foreground">
          {provider.name}
        </strong>
      </p>
      {rating.total > 0 && (
        <a
          href="#reviews"
          className="mt-3 inline-flex items-center gap-2 text-sm"
        >
          <StarRating rating={rating.average} />
          <span className="font-semibold">{rating.average.toFixed(1)}</span>
          <span className="animated-underline text-muted-foreground">
            {formatReviewCount(rating.total)}
          </span>
        </a>
      )}

      <RentPanel similarHref={getGearHref({ category: category.name })} />
    </>
  );
}
