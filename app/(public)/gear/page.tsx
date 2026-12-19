import { Suspense } from "react";
import type { Metadata } from "next";

import { ActiveFilters } from "@/components/gear/active-filters";
import {
  GearResults,
  GearResultsSkeleton,
  GearSummary,
} from "@/components/gear/gear-results";
import { GearToolbar } from "@/components/gear/gear-toolbar";
import { TopoBackground } from "@/components/shared/topo-background";
import { parseGearFilters, toGearQuery } from "@/lib/gear-filters";
import { getGearItems } from "@/services/gear";

export const metadata: Metadata = {
  title: "Browse gear | GearUp",
  description:
    "Search tents, kayaks, bikes and more from local providers, and rent them by the day.",
};

export default async function GearPage({ searchParams }: PageProps<"/gear">) {
  const filters = parseGearFilters(await searchParams);

  // Not awaited, so the page opens at once and the gear streams in after.
  const gear = getGearItems(toGearQuery(filters)).catch(() => null);

  return (
    <div className="container-page py-10 sm:py-12">
      <TopoBackground pattern="valley" />

      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <h1 className="heading text-4xl sm:text-5xl">Browse gear</h1>
          <p className="mt-2 wrap-anywhere text-muted-foreground" role="status">
            <Suspense fallback="Loading the gear…">
              <GearSummary filters={filters} gear={gear} />
            </Suspense>
          </p>
        </div>
        <GearToolbar filters={filters} />
      </div>

      <ActiveFilters filters={filters} />

      <Suspense fallback={<GearResultsSkeleton />}>
        <GearResults filters={filters} gear={gear} />
      </Suspense>
    </div>
  );
}
