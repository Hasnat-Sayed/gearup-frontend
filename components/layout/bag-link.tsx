"use client";

import { Backpack } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { formatUnits } from "@/lib/format";
import { useBag } from "@/stores/bag";

export function BagLink() {
  const units = useBag(({ items }) =>
    items.reduce((sum, item) => sum + item.units, 0),
  );

  return (
    <Button asChild variant="ghost" size="icon" className="group relative">
      <Link
        href="/bag"
        aria-label={
          units > 0 ? `Rental bag, ${formatUnits(units)}` : "Rental bag"
        }
      >
        <Backpack className="size-5.5 transition-[scale] duration-400 ease-in-out group-hover:scale-110 motion-reduce:transition-none" />
        {units > 0 && (
          <span
            key={units}
            className="absolute top-0.5 right-0.5 flex h-5 min-w-5 animate-in items-center justify-center rounded-full bg-brand px-1 text-xs font-semibold text-brand-foreground duration-300 zoom-in-50 motion-reduce:animate-none"
          >
            {units > 99 ? "99+" : units}
          </span>
        )}
      </Link>
    </Button>
  );
}
