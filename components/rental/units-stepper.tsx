import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function UnitsStepper({
  units,
  unitsFree,
  onChange,
}: {
  units: number;
  unitsFree: number;
  onChange: (units: number) => void;
}) {
  return (
    <div className="flex w-fit items-center rounded-xl border">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Fewer units"
        aria-disabled={units <= 1}
        onClick={() => units > 1 && onChange(units - 1)}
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
        onClick={() => units < unitsFree && onChange(units + 1)}
        className="aria-disabled:opacity-35"
      >
        <Plus />
      </Button>
    </div>
  );
}
