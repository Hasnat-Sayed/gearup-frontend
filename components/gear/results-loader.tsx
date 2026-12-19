"use client";

import { useGearFilters } from "@/components/gear/gear-filters-provider";

/** Swaps the old gear for the skeleton as soon as a filter changes. */
export function ResultsLoader({
  skeleton,
  children,
}: {
  skeleton: React.ReactNode;
  children: React.ReactNode;
}) {
  const { isLoading } = useGearFilters();
  return isLoading ? skeleton : children;
}
