"use client";

import { useCallback } from "react";

import { useGearFilters } from "@/components/gear/gear-filters-provider";
import { SearchInput } from "@/components/shared/search-input";
import { NativeSelect } from "@/components/ui/native-select";
import { SORT_OPTIONS, type SortOption } from "@/lib/gear-filters";
import { useSearchText } from "@/lib/use-search-text";

export function GearToolbar({ children }: { children: React.ReactNode }) {
  const { filters, isLoading, updateFilters } = useGearFilters();
  const { text, setText, newSearch } = useSearchText(
    filters.search,
    useCallback(
      (search) => updateFilters({ search }, "replace"),
      [updateFilters],
    ),
  );

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:flex">
      <SearchInput
        label="Search by name or brand"
        text={text}
        onTextChange={setText}
        isLoading={isLoading}
        className="col-span-2 sm:flex-1 lg:w-72 lg:flex-none"
      />
      {children}
      <NativeSelect
        aria-label="Sort by"
        value={filters.sort}
        onChange={(event) =>
          updateFilters({
            search: newSearch,
            sort: event.target.value as SortOption,
          })
        }
        wrapperClassName="sm:w-48"
      >
        {Object.entries(SORT_OPTIONS).map(([value, { label }]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </NativeSelect>
    </div>
  );
}
