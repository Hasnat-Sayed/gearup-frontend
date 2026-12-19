import Link from "next/link";
import { redirect } from "next/navigation";

import { GearCard } from "@/components/gear/gear-card";
import { GearCardSkeleton } from "@/components/gear/gear-card-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { RetryButton } from "@/components/shared/retry-button";
import { Button } from "@/components/ui/button";
import type { Paginated } from "@/lib/api/types";
import {
  countFilters,
  type GearFilters,
  getGearHref,
  getPriceLabel,
  NO_FILTERS,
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
      <EmptyState
        title="We lost the signal"
        text="GearUp isn't answering right now. It may just be waking up, so give it a few seconds."
      >
        <RetryButton />
      </EmptyState>
    );
  }

  // An old link can point past the last page, so go to the last one instead.
  const lastPage = result.meta.totalPages;
  if (lastPage > 0 && filters.page > lastPage) {
    redirect(getGearHref({ ...filters, page: lastPage }));
  }

  if (result.items.length === 0) return <NoGearFound filters={filters} />;

  return (
    <>
      <div className={GRID}>
        {result.items.map((item, index) => (
          // The cards come in one after another.
          <div
            key={item.id}
            className="rise [--rise-time:500ms]"
            style={{ "--rise-delay": `${index * 45}ms` } as React.CSSProperties}
          >
            <GearCard gear={item} />
          </div>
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

function NoGearFound({ filters }: { filters: GearFilters }) {
  const filterCount = countFilters(filters);
  const hasBoth = filters.search !== "" && filterCount > 0;

  return (
    <EmptyState title="Nothing on this trail" text={getAdvice(filters)}>
      {hasBoth && (
        <Button asChild variant="outline">
          <Link
            href={getGearHref({ ...filters, ...NO_FILTERS, page: 1 })}
            scroll={false}
          >
            Keep only the search
          </Link>
        </Button>
      )}
      <Button asChild>
        <Link href="/gear">See all gear</Link>
      </Button>
    </EmptyState>
  );
}

function getAdvice(filters: GearFilters) {
  const filterCount = countFilters(filters);

  if (filters.search && filterCount > 0) {
    return "No gear matches both your search and your filters. Try without one of them.";
  }
  if (filters.search) return "Check the spelling, or try a shorter word.";
  if (filterCount > 1) return "No gear matches all of these filters at once.";
  if (filters.category) {
    return `Nobody has listed gear in ${filters.category.trim()} yet.`;
  }
  return "Nothing here yet. Have a look at everything else.";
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
