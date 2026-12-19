import { X } from "lucide-react";
import Link from "next/link";

import { type GearFilters, getGearHref } from "@/lib/gear-filters";
import { cn } from "@/lib/utils";

/** One chip per filter in use. Clicking a chip removes that filter. */
export function ActiveFilters({ filters }: { filters: GearFilters }) {
  const chips = [
    filters.search && {
      label: `"${filters.search}"`,
      without: { search: "" },
      tint: "bg-tint-lilac",
    },
    filters.category && {
      label: filters.category.trim(),
      without: { category: "" },
      tint: "bg-tint-sage",
    },
    filters.availableOnly && {
      label: "Available now",
      without: { availableOnly: false },
      tint: "bg-tint-sky",
    },
  ].filter((chip) => !!chip);

  if (chips.length === 0) return null;

  return (
    <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="Filters">
      {chips.map(({ label, without, tint }) => (
        <li key={label} className="max-w-full">
          <Link
            href={getGearHref({ ...filters, ...without, page: 1 })}
            scroll={false}
            aria-label={`Remove filter ${label}`}
            className={cn(
              "flex h-9 items-center gap-1.5 rounded-full pr-2.5 pl-3.5 text-sm font-medium transition-opacity hover:opacity-75",
              tint,
            )}
          >
            <span className="truncate">{label}</span>
            <X className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </li>
      ))}
      {chips.length > 1 && (
        <li>
          <Link
            href={getGearHref({ sort: filters.sort })}
            scroll={false}
            className="flex h-9 items-center px-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Clear all
          </Link>
        </li>
      )}
    </ul>
  );
}
