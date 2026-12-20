"use client";

import { CalendarDays } from "lucide-react";

import { RentalCalendarPopover } from "@/components/rental/rental-calendar-popover";
import {
  type DateField,
  useRentalDates,
} from "@/components/rental/rental-dates-provider";
import { formatRentalDay } from "@/lib/rental-dates";
import { cn } from "@/lib/utils";

const FIELDS: { field: DateField; label: string }[] = [
  { field: "start", label: "Pick up" },
  { field: "end", label: "Return" },
];

export function DateRangeField() {
  const { dates, pickingDate, openCalendar, closeCalendar } = useRentalDates();

  return (
    <RentalCalendarPopover>
      <div className="grid grid-cols-2 divide-x overflow-hidden rounded-xl border bg-secondary/50">
        {FIELDS.map(({ field, label }) => {
          const day = dates[field];

          return (
            <button
              key={field}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={pickingDate === field}
              onClick={() =>
                pickingDate === field ? closeCalendar() : openCalendar(field)
              }
              className={cn(
                "group flex cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors duration-300 -outline-offset-2 hover:bg-accent",
                pickingDate === field && "bg-accent",
              )}
            >
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">
                  {label}
                </span>
                <span
                  className={cn(
                    "block text-sm font-medium whitespace-nowrap",
                    !day && "text-muted-foreground",
                  )}
                >
                  {day ? formatRentalDay(day) : "Add date"}
                </span>
              </span>
              <CalendarDays
                className="size-4.5 shrink-0 text-muted-foreground transition-[scale] duration-400 ease-in-out group-hover:scale-115 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </RentalCalendarPopover>
  );
}
