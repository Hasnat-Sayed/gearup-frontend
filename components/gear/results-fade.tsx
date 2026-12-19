"use client";

import { useGearFilters } from "@/components/gear/gear-filters-provider";
import { cn } from "@/lib/utils";

/** Fades the old gear as soon as a filter changes, until the page reacts. */
export function ResultsFade({ children }: { children: React.ReactNode }) {
  const { isLoading } = useGearFilters();

  return (
    <div
      aria-busy={isLoading}
      className={cn(
        "transition-opacity duration-200",
        isLoading && "pointer-events-none opacity-40",
      )}
    >
      {children}
    </div>
  );
}
