"use client";

import { useEffect, useState } from "react";
import { LoaderCircle, Search } from "lucide-react";

import { useGearFilters } from "@/components/gear/gear-filters-provider";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { SORT_OPTIONS, type SortOption } from "@/lib/gear-filters";

const TYPING_PAUSE = 400;

/** Search and sort, with room for the phone's filter button. */
export function GearToolbar({ children }: { children: React.ReactNode }) {
  const { filters, isLoading, updateFilters } = useGearFilters();

  const [text, setText] = useState(filters.search);
  const [shownSearch, setShownSearch] = useState(filters.search);

  // The URL's search changed, by this input or by a link or the back button.
  // Only copy it here if the user isn't already typing something new.
  if (filters.search !== shownSearch) {
    if (text.trim() === shownSearch) setText(filters.search);
    setShownSearch(filters.search);
  }

  const newSearch = text.trim();

  useEffect(() => {
    if (newSearch === filters.search) return;

    const timer = setTimeout(() => {
      updateFilters({ search: newSearch }, "replace");
    }, TYPING_PAUSE);
    return () => clearTimeout(timer);
  }, [newSearch, filters.search, updateFilters]);

  const Icon = isLoading ? LoaderCircle : Search;

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:flex">
      <div
        role="search"
        className="relative col-span-2 sm:flex-1 lg:w-72 lg:flex-none"
      >
        <Icon
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground ${isLoading ? "animate-spin" : ""}`}
        />
        <Input
          type="search"
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={100}
          aria-label="Search gear by name or brand"
          placeholder="Search by name or brand"
          className="pl-9"
        />
      </div>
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
