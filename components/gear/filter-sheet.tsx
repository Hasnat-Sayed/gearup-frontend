"use client";

import { Suspense } from "react";
import { LoaderCircle, SlidersHorizontal } from "lucide-react";

import {
  FilterFields,
  FilterFieldsSkeleton,
} from "@/components/gear/filter-fields";
import { useGearFilters } from "@/components/gear/gear-filters-provider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { countFilters, NO_FILTERS } from "@/lib/gear-filters";
import type { GearFilterOptions } from "@/types/gear";

/** The filters on phones and tablets, in a panel from the bottom. */
export function FilterSheet({
  options,
  showLabel,
}: {
  options: Promise<GearFilterOptions>;
  /** The closing button's text, for example "Show 12 items". */
  showLabel: React.ReactNode;
}) {
  const { filters, isLoading, updateFilters } = useGearFilters();
  const count = countFilters(filters);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="lg:hidden">
          <SlidersHorizontal />
          Filters{count > 0 && ` (${count})`}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="gap-0 p-0 lg:hidden">
        <SheetHeader className="px-5 pt-5">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription className="sr-only">
            The gear changes as you pick.
          </SheetDescription>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          <Suspense fallback={<FilterFieldsSkeleton />}>
            <FilterFields options={options} />
          </Suspense>
        </div>

        <div className="grid grid-cols-[1fr_2fr] gap-2.5 border-t p-5">
          <Button
            size="lg"
            variant="outline"
            disabled={count === 0}
            onClick={() => updateFilters(NO_FILTERS)}
          >
            Reset
          </Button>
          <SheetClose asChild>
            <Button size="lg" aria-busy={isLoading}>
              {isLoading && <LoaderCircle className="animate-spin" />}
              {showLabel}
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
