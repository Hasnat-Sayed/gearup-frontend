import Link from "next/link";
import { redirect } from "next/navigation";

import { GearCard } from "@/components/gear/gear-card";
import { GearCardSkeleton } from "@/components/gear/gear-card-skeleton";
import { Pagination } from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import type { Paginated } from "@/lib/api/types";
import {
  countFilters,
  type GearFilters,
  getGearHref,
  getPriceLabel,
} from "@/lib/gear-filters";
import type { GearListItem } from "@/types/gear";

const GRID = "grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3";

type GearResultsProps = {
  filters: GearFilters;
  /** Still loading when it gets here. It becomes null if the gear can't load. */
  gear: Promise<Paginated<GearListItem> | null>;
};

/** The gear cards and page numbers. */
export async function GearResults({ filters, gear }: GearResultsProps) {
  const result = await gear;

  if (!result) {
    return (
      <div className="py-4">
        <p className="max-w-md text-muted-foreground">
          GearUp isn&apos;t answering right now. It may just be waking up, so
          give it a few seconds.
        </p>
        <Button asChild className="mt-5">
          <Link href={getGearHref(filters)}>Try again</Link>
        </Button>
      </div>
    );
  }

  // An old link can point past the last page, so go to the last one instead.
  const lastPage = result.meta.totalPages;
  if (lastPage > 0 && filters.page > lastPage) {
    redirect(getGearHref({ ...filters, page: lastPage }));
  }

  if (result.items.length === 0) {
    return (
      <div className="py-4">
        <p className="max-w-md text-muted-foreground">
          {filters.search
            ? "Try a shorter word, or look through everything we have."
            : countFilters(filters) > 1
              ? "Try removing one of the filters above."
              : "Nothing is listed here yet. Have a look at everything else."}
        </p>
        <Button asChild className="mt-5">
          <Link href="/gear">See all gear</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className={GRID}>
        {result.items.map((item) => (
          <GearCard key={item.id} gear={item} />
        ))}
      </div>
      <Pagination
        page={filters.page}
        totalPages={lastPage}
        getHref={(page) => getGearHref({ ...filters, page })}
        className="mt-10"
      />
    </>
  );
}

export function GearResultsSkeleton() {
  return (
    <div className={GRID}>
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <GearCardSkeleton key={item} />
      ))}
    </div>
  );
}

/** For example: 2 items for "tent" in Camping, available now. */
export async function GearSummary({ filters, gear }: GearResultsProps) {
  const result = await gear;
  if (!result) return "The gear couldn't load.";

  const { search, category, brand, availableOnly } = filters;
  const priceLabel = getPriceLabel(filters);
  const { total } = result.meta;

  return [
    total === 0
      ? "No gear found"
      : `${total} ${total === 1 ? "item" : "items"}`,
    search && ` for "${search}"`,
    category && ` in ${category.trim()}`,
    brand && ` by ${brand}`,
    priceLabel && `, ${priceLabel.toLowerCase()} a day`,
    availableOnly && ", available now",
    ".",
  ]
    .filter(Boolean)
    .join("");
}

/** The text of the button that closes the filters on phones. */
export async function ShowResultsLabel({
  gear,
}: Pick<GearResultsProps, "gear">) {
  const result = await gear;
  if (!result) return "Show results";

  const { total } = result.meta;
  return total === 0
    ? "No gear found"
    : `Show ${total} ${total === 1 ? "item" : "items"}`;
}
