import { Suspense } from "react";
import type { Metadata } from "next";

import { ActiveFilters } from "@/components/gear/active-filters";
import {
  GearResults,
  GearResultsSkeleton,
  GearSummary,
  ShowResultsLabel,
} from "@/components/gear/gear-results";
import {
  FilterFields,
  FilterFieldsSkeleton,
} from "@/components/gear/filter-fields";
import { FilterSheet } from "@/components/gear/filter-sheet";
import { GearFiltersProvider } from "@/components/gear/gear-filters-provider";
import { GearToolbar } from "@/components/gear/gear-toolbar";
import { ResultsLoader } from "@/components/gear/results-loader";
import { TopoBackground } from "@/components/shared/topo-background";
import { getGearHref, parseGearFilters, toGearQuery } from "@/lib/gear-filters";
import { getGearFilterOptions, getGearItems } from "@/services/gear";

export const metadata: Metadata = {
  title: "Browse gear | GearUp",
  description:
    "Search tents, kayaks, bikes and more from local providers, and rent them by the day.",
};

export default async function GearPage({ searchParams }: PageProps<"/gear">) {
  const filters = parseGearFilters(await searchParams);

  // Not awaited, so the page opens at once and the gear streams in after.
  const gear = getGearItems(toGearQuery(filters)).catch(() => null);

  const options = getGearFilterOptions();

  const resultsKey = getGearHref(filters);

  return (
    <div className="container-page py-10 sm:py-12">
      <TopoBackground pattern="valley" />

      <GearFiltersProvider filters={filters}>
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <h1 className="heading text-4xl sm:text-5xl">Browse gear</h1>
            <p
              className="mt-2 wrap-anywhere text-muted-foreground"
              role="status"
            >
              <Suspense key={resultsKey} fallback="Loading the gear…">
                <GearSummary filters={filters} gear={gear} />
              </Suspense>
            </p>
          </div>
          <GearToolbar>
            <FilterSheet
              options={options}
              showLabel={
                <Suspense key={resultsKey} fallback="Counting…">
                  <ShowResultsLabel gear={gear} />
                </Suspense>
              }
            />
          </GearToolbar>
        </div>

        <ActiveFilters filters={filters} />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[16.5rem_minmax(0,1fr)]">
          <aside
            aria-label="Filters"
            className="sticky top-22 hidden rounded-2xl border bg-card p-5 shadow-card lg:block"
          >
            <Suspense fallback={<FilterFieldsSkeleton />}>
              <FilterFields options={options} />
            </Suspense>
          </aside>

          <section aria-labelledby="results" className="min-w-0">
            <h2 id="results" className="sr-only">
              Results
            </h2>
            <ResultsLoader skeleton={<GearResultsSkeleton />}>
              <Suspense key={resultsKey} fallback={<GearResultsSkeleton />}>
                <GearResults filters={filters} gear={gear} />
              </Suspense>
            </ResultsLoader>
          </section>
        </div>
      </GearFiltersProvider>
    </div>
  );
}
