import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ActiveFilters } from "@/components/gear/active-filters";
import { GearCard } from "@/components/gear/gear-card";
import { GearToolbar } from "@/components/gear/gear-toolbar";
import { Pagination } from "@/components/shared/pagination";
import { TopoBackground } from "@/components/shared/topo-background";
import { Button } from "@/components/ui/button";
import {
  type GearFilters,
  getGearHref,
  parseGearFilters,
  toGearQuery,
} from "@/lib/gear-filters";
import { getGearItems } from "@/services/gear";

export const metadata: Metadata = {
  title: "Browse gear | GearUp",
  description:
    "Search tents, kayaks, bikes and more from local providers, and rent them by the day.",
};

export default async function GearPage({ searchParams }: PageProps<"/gear">) {
  const filters = parseGearFilters(await searchParams);
  const result = await getGearItems(toGearQuery(filters)).catch(() => null);

  // An old link can point past the last page, so go to the last one instead.
  const lastPage = result?.meta.totalPages ?? 0;
  if (lastPage > 0 && filters.page > lastPage) {
    redirect(getGearHref({ ...filters, page: lastPage }));
  }

  return (
    <div className="container-page py-10 sm:py-12">
      <TopoBackground pattern="valley" />

      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <h1 className="heading text-4xl sm:text-5xl">Browse gear</h1>
          <p className="mt-2 wrap-anywhere text-muted-foreground" role="status">
            {result
              ? getSummary(result.meta.total, filters)
              : "The gear couldn't load."}
          </p>
        </div>
        <GearToolbar filters={filters} />
      </div>

      <ActiveFilters filters={filters} />

      {result && result.items.length > 0 && (
        <>
          <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {result.items.map((gear) => (
              <GearCard key={gear.id} gear={gear} />
            ))}
          </div>
          <Pagination
            page={filters.page}
            totalPages={lastPage}
            getHref={(page) => getGearHref({ ...filters, page })}
            className="mt-10"
          />
        </>
      )}

      {!result && (
        <div className="mt-12">
          <p className="max-w-md text-muted-foreground">
            GearUp isn&apos;t answering right now. It may just be waking up, so
            give it a few seconds.
          </p>
          <Button asChild className="mt-5">
            <Link href={getGearHref(filters)}>Try again</Link>
          </Button>
        </div>
      )}

      {result?.items.length === 0 && (
        <div className="mt-12">
          <p className="max-w-md text-muted-foreground">
            {filters.search
              ? "Try a shorter word, or look through everything we have."
              : "Nothing is listed here yet. Have a look at everything else."}
          </p>
          <Button asChild className="mt-5">
            <Link href="/gear">See all gear</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

/** For example: 2 results for "tent" in Camping, available now. */
function getSummary(total: number, filters: GearFilters) {
  const { search, category, availableOnly } = filters;

  return [
    total === 0
      ? "No gear found"
      : `${total} ${total === 1 ? "item" : "items"}`,
    search && ` for "${search}"`,
    category && ` in ${category.trim()}`,
    availableOnly && ", available now",
    ".",
  ]
    .filter(Boolean)
    .join("");
}
