import { createElement } from "react";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

import { PriceTag } from "@/components/gear/price-tag";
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

      <div className="mt-6 rounded-2xl border bg-card p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PriceTag
            pricePerDay={gear.pricePerDay}
            className="py-2 pr-4 pl-6 text-lg"
          />
          <p className="text-sm text-muted-foreground">Minimum 1 day</p>
        </div>
        <p className="mt-4 flex gap-2.5 border-t pt-4 text-sm leading-relaxed text-muted-foreground">
          <ShieldCheck
            className="mt-0.5 size-4.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          You only pay once the provider confirms, and the payment is handled by
          Stripe.
        </p>
      </div>
    </>
  );
}
