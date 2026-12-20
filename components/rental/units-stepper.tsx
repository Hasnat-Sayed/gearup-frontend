"use client";

import { Minus, Plus } from "lucide-react";

import { useRental } from "@/components/rental/rental-provider";
import { Button } from "@/components/ui/button";

export function UnitsStepper() {
  const { units, unitsFree, setUnits } = useRental();

  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm font-medium">Units</p>
        <p className="text-xs text-muted-foreground">
          {unitsFree} free to book
        </p>
      </div>
      <div className="flex items-center rounded-xl border">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Fewer units"
          aria-disabled={units <= 1}
          onClick={() => units > 1 && setUnits(units - 1)}
          className="aria-disabled:opacity-35"
        >
          <Minus />
        </Button>
        <span
          className="min-w-7 text-center text-sm font-semibold"
          aria-live="polite"
        >
          {units}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="More units"
          aria-disabled={units >= unitsFree}
          onClick={() => units < unitsFree && setUnits(units + 1)}
          className="aria-disabled:opacity-35"
        >
          <Plus />
        </Button>
      </div>
    </div>
  );
}
