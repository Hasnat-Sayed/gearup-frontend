"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";

import { type DateField, useRental } from "@/components/rental/rental-provider";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import {
  formatRentalDay,
  toCalendarDate,
  toRentalDay,
} from "@/lib/rental-dates";
import { cn } from "@/lib/utils";

const FIELDS: { field: DateField; label: string }[] = [
  { field: "start", label: "Pick up" },
  { field: "end", label: "Return" },
];

export function DateRangeField() {
  const { dates, pickingDate, openCalendar, closeCalendar } = useRental();

  return (
    <Popover
      open={pickingDate !== null}
      onOpenChange={(isOpen) => !isOpen && closeCalendar()}
    >
      <PopoverAnchor asChild>
        <div className="grid grid-cols-2 divide-x overflow-hidden rounded-xl border bg-secondary/50">
          {FIELDS.map(({ field, label }) => {
            const day = dates[field];

            return (
              <button
                key={field}
                type="button"
                data-date-field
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
      </PopoverAnchor>
      <PopoverContent
        aria-label="Rental dates"
        // The date buttons open and close the calendar themselves.
        onInteractOutside={(event) => {
          const { target } = event;
          if (target instanceof Element && target.closest("[data-date-field]"))
            event.preventDefault();
        }}
      >
        <RentalCalendar />
      </PopoverContent>
    </Popover>
  );
}

function RentalCalendar() {
  const { dates, pickingDate, pickDay } = useRental();
  const [today] = useState(() => new Date());
  const [hovered, setHovered] = useState<string | null>(null);

  const from = dates.start ? toCalendarDate(dates.start) : undefined;
  const isPreview =
    pickingDate === "end" &&
    !dates.end &&
    dates.start &&
    hovered &&
    hovered > dates.start;
  const lastDay = dates.end ?? (isPreview ? hovered : null);

  return (
    <>
      <Calendar
        mode="range"
        autoFocus
        weekStartsOn={1}
        defaultMonth={from ?? today}
        startMonth={today}
        endMonth={new Date(today.getFullYear() + 1, today.getMonth())}
        disabled={{ before: today }}
        selected={{ from, to: lastDay ? toCalendarDate(lastDay) : undefined }}
        onSelect={(_, day) => pickDay(toRentalDay(day))}
        onDayMouseEnter={(day) => setHovered(toRentalDay(day))}
        onDayMouseLeave={() => setHovered(null)}
      />
      <p
        role="status"
        className="mt-2 border-t pt-3 text-center text-sm text-muted-foreground"
      >
        {pickingDate === "end"
          ? "Now pick the day you bring it back."
          : "Pick the day you collect it."}
      </p>
    </>
  );
}
