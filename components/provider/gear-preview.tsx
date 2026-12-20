"use client";

import { type Control, useWatch } from "react-hook-form";

import { AvailabilityBadge } from "@/components/gear/availability-badge";
import { GearImage } from "@/components/gear/gear-image";
import { PriceTag } from "@/components/gear/price-tag";
import type { GearValues } from "@/lib/validations/gear";
import type { Category } from "@/types/gear";

export function GearPreview({
  control,
  categories,
  photoPreviews,
  unitsOut,
}: {
  control: Control<GearValues>;
  categories: Category[];
  photoPreviews: Record<string, string>;
  unitsOut: number;
}) {
  const { name, brand, categoryId, images, pricePerDay, quantityTotal } =
    useWatch({ control }) as Partial<GearValues>;

  const cover = images?.[0];
  const category = categories.find(({ id }) => id === categoryId);
  const units = quantityTotal || 0;

  return (
    <aside aria-label="Preview" className="xl:sticky xl:top-24">
      <h2 className="text-sm font-medium">Live preview</h2>
      <div className="mt-2.5 max-w-sm rounded-2xl border bg-card p-3 shadow-card">
        <div className="relative aspect-16/10 overflow-hidden rounded-xl">
          <GearImage
            src={cover && (photoPreviews[cover] ?? cover)}
            alt=""
            sizes="24rem"
          />
          {units > 0 && (
            <AvailabilityBadge
              available={Math.max(units - unitsOut, 0)}
              total={units}
              className="absolute top-3 left-3"
            />
          )}
          <PriceTag
            pricePerDay={String(pricePerDay || 0)}
            className="absolute right-0 bottom-3.5"
          />
        </div>
        <p className="mx-1 mt-3 line-clamp-2 leading-snug font-semibold wrap-anywhere">
          {name?.trim() || "Your gear's name"}
        </p>
        <p className="mx-1 mt-1 mb-1 truncate text-sm text-muted-foreground">
          {[brand?.trim(), category?.name.trim()].filter(Boolean).join(", ") ||
            "Brand, category"}
        </p>
      </div>
      <p className="mt-3.5 max-w-sm rounded-xl bg-tint-sage px-4 py-3.5 text-sm leading-relaxed">
        {unitsOut > 0
          ? "Orders already placed keep their old price. Only new ones use what you save here."
          : "This is how renters see it. You can change the price and units later."}
      </p>
    </aside>
  );
}
