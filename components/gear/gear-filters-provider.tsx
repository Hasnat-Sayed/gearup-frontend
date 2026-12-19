"use client";

import {
  createContext,
  useCallback,
  use,
  useOptimistic,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";

import { type GearFilters, getGearHref } from "@/lib/gear-filters";

type GearFiltersContextValue = {
  filters: GearFilters;
  /** True until the gear for the newest filters is on the page. */
  isLoading: boolean;
  updateFilters: (
    changes: Partial<GearFilters>,
    history?: "push" | "replace",
  ) => void;
};

const GearFiltersContext = createContext<GearFiltersContextValue | null>(null);

/**
 * The search, sort and filter controls all change the filters through here.
 * The controls show a change at once, while the URL and the gear catch up.
 */
export function GearFiltersProvider({
  filters: urlFilters,
  children,
}: {
  filters: GearFilters;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isLoading, startLoading] = useTransition();
  const [filters, setFilters] = useOptimistic(urlFilters);

  const updateFilters = useCallback<GearFiltersContextValue["updateFilters"]>(
    (changes, history = "push") => {
      const newFilters = { ...filters, ...changes, page: 1 };
      const href = getGearHref(newFilters);
      if (href === getGearHref({ ...filters, page: 1 })) return;

      startLoading(() => {
        setFilters(newFilters);
        router[history](href, { scroll: false });
      });
    },
    [filters, router, setFilters],
  );

  return (
    <GearFiltersContext value={{ filters, isLoading, updateFilters }}>
      {children}
    </GearFiltersContext>
  );
}

export function useGearFilters() {
  const context = use(GearFiltersContext);
  if (!context) {
    throw new Error("useGearFilters needs a GearFiltersProvider above it.");
  }
  return context;
}
