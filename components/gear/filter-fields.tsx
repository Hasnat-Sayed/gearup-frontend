"use client";

import { use, useId, useState } from "react";

import { useGearFilters } from "@/components/gear/gear-filters-provider";
import { PriceFilter } from "@/components/gear/price-filter";
import { NativeSelect } from "@/components/ui/native-select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import type { GearFilterOptions } from "@/types/gear";

/** The filters themselves, for both the side card and the phone panel. */
export function FilterFields({
  options,
}: {
  options: Promise<GearFilterOptions>;
}) {
  // Every search sends the same choices again. Keeping the first ones means a
  // slow answer can't hold up the new gear.
  const [firstOptions] = useState(options);
  const { categories, brands, highestPrice } = use(firstOptions);
  const { filters, updateFilters } = useGearFilters();
  const id = useId();

  // The backend ignores capitals, so a hand-typed URL may differ in those.
  const category = findOption(categories, filters.category);
  const brand = findOption(brands, filters.brand);

  return (
    <div className="grid gap-6">
      {categories.length > 0 && (
        <fieldset>
          <legend className="mb-1.5 font-semibold">Activity</legend>
          {["", ...categories].map((name) => (
            <label
              key={name}
              className="flex min-h-9 cursor-pointer items-center gap-3 text-sm transition-colors hover:text-muted-foreground"
            >
              <input
                type="radio"
                name={`${id}-category`}
                checked={category === name}
                onChange={() => updateFilters({ category: name })}
                className="size-4.5 cursor-pointer accent-primary"
              />
              {name.trim() || "All activities"}
            </label>
          ))}
        </fieldset>
      )}

      <PriceFilter highestPrice={highestPrice} />

      {(brands.length > 0 || brand) && (
        <div className="grid gap-2">
          <label htmlFor={`${id}-brand`} className="font-semibold">
            Brand
          </label>
          <NativeSelect
            id={`${id}-brand`}
            value={brand}
            onChange={(event) => updateFilters({ brand: event.target.value })}
          >
            <option value="">Any brand</option>
            {(brands.includes(brand) || !brand
              ? brands
              : [brand, ...brands]
            ).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </NativeSelect>
        </div>
      )}

      <label className="flex min-h-9 cursor-pointer items-center justify-between gap-3 font-semibold">
        Available now only
        <Switch
          checked={filters.availableOnly}
          onCheckedChange={(availableOnly) => updateFilters({ availableOnly })}
        />
      </label>
    </div>
  );
}

export function FilterFieldsSkeleton() {
  return (
    <div className="grid gap-6">
      <Skeleton className="h-64" />
      <Skeleton className="h-28" />
      <Skeleton className="h-18" />
      <Skeleton className="h-9" />
    </div>
  );
}

function findOption(options: string[], value: string) {
  const simplify = (text: string) => text.trim().toLowerCase();
  return (
    options.find((option) => simplify(option) === simplify(value)) ?? value
  );
}
