"use client";

import { useState } from "react";

import { useGearFilters } from "@/components/gear/gear-filters-provider";
import { Input } from "@/components/ui/input";
import { RangeSlider } from "@/components/ui/slider";
import { orderPrices, parsePrice } from "@/lib/gear-filters";

/** A slider, plus two boxes for typing an exact price. */
export function PriceFilter({ highestPrice }: { highestPrice: number }) {
  const { filters, updateFilters } = useGearFilters();
  const { minPrice, maxPrice } = filters;
  // Only set while a handle is moving. The gear reloads on release.
  const [dragged, setDragged] = useState<number[] | null>(null);

  const [low, high] = dragged ?? [
    Math.min(minPrice ?? 0, highestPrice),
    Math.min(maxPrice ?? highestPrice, highestPrice),
  ];

  function setPrices(min?: number, max?: number) {
    const [newMin, newMax] = orderPrices(min, max);
    updateFilters({ minPrice: newMin, maxPrice: newMax });
  }

  return (
    <fieldset>
      <legend className="mb-2 font-semibold">Price per day</legend>
      {highestPrice > 0 && (
        <RangeSlider
          value={[low, high]}
          max={highestPrice}
          thumbLabels={["Lowest price", "Highest price"]}
          onValueChange={setDragged}
          onValueCommit={([min, max]) => {
            setDragged(null);
            // A handle at the end of the slider means no limit.
            setPrices(min || undefined, max < highestPrice ? max : undefined);
          }}
          className="mb-3"
        />
      )}
      <div className="grid grid-cols-2 gap-2.5">
        <PriceInput
          label="Min"
          price={dragged ? low : minPrice}
          placeholder="0"
          onChange={(price) => setPrices(price, maxPrice)}
        />
        <PriceInput
          label="Max"
          price={dragged ? high : maxPrice}
          placeholder={highestPrice > 0 ? String(highestPrice) : "Any"}
          onChange={(price) => setPrices(minPrice, price)}
        />
      </div>
    </fieldset>
  );
}

function PriceInput({
  label,
  price,
  placeholder,
  onChange,
}: {
  label: string;
  price: number | undefined;
  placeholder: string;
  onChange: (price: number | undefined) => void;
}) {
  // Only set while typing. Enter or leaving the box applies it.
  const [typed, setTyped] = useState<string | null>(null);

  function applyTyped() {
    if (typed === null) return;
    onChange(parsePrice(typed));
    setTyped(null);
  }

  return (
    <label className="grid gap-1 text-sm text-muted-foreground">
      {label}
      <span className="relative">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-3 flex items-center text-foreground"
        >
          $
        </span>
        <Input
          inputMode="decimal"
          autoComplete="off"
          value={typed ?? price ?? ""}
          placeholder={placeholder}
          onChange={(event) => setTyped(event.target.value)}
          onBlur={applyTyped}
          onKeyDown={(event) => {
            if (event.key === "Enter") applyTyped();
          }}
          className="pl-6.5"
        />
      </span>
    </label>
  );
}
