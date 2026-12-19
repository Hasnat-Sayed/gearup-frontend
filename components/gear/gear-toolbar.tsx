"use client";

import { useEffect, useOptimistic, useState, useTransition } from "react";
import { LoaderCircle, Search } from "lucide-react";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import {
  type GearFilters,
  getGearHref,
  SORT_OPTIONS,
  type SortOption,
} from "@/lib/gear-filters";

const TYPING_PAUSE = 400;

/** Search and sort. Both only change the URL, and the page follows it. */
export function GearToolbar({ filters }: { filters: GearFilters }) {
  const router = useRouter();
  const [isLoading, startLoading] = useTransition();
  const [sort, setSort] = useOptimistic(filters.sort);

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
      startLoading(() => {
        router.replace(
          getGearHref({ ...filters, sort, search: newSearch, page: 1 }),
          {
            scroll: false,
          },
        );
      });
    }, TYPING_PAUSE);
    return () => clearTimeout(timer);
  }, [newSearch, sort, filters, router]);

  function handleSort(nextSort: SortOption) {
    startLoading(() => {
      setSort(nextSort);
      router.push(
        getGearHref({ ...filters, search: newSearch, sort: nextSort, page: 1 }),
        { scroll: false },
      );
    });
  }

  const Icon = isLoading ? LoaderCircle : Search;

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row">
      <div role="search" className="relative sm:w-72">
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
      <NativeSelect
        aria-label="Sort by"
        value={sort}
        onChange={(event) => handleSort(event.target.value as SortOption)}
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
