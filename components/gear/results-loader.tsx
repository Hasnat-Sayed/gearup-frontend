"use client";

import { useGearFilters } from "@/components/gear/gear-filters-provider";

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
