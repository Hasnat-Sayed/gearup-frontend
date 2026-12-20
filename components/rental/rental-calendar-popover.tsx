"use client";

import { useRef, useState } from "react";

import { useRentalDates } from "@/components/rental/rental-dates-provider";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { toCalendarDate, toRentalDay } from "@/lib/rental-dates";

export function RentalCalendarPopover({
  children,
}: {
  children: React.ReactNode;
}) {
  const { pickingDate, closeCalendar } = useRentalDates();
  const anchorRef = useRef<HTMLDivElement>(null);

  return (
    <Popover
      open={pickingDate !== null}
      onOpenChange={(isOpen) => !isOpen && closeCalendar()}
    >
      <PopoverAnchor ref={anchorRef}>{children}</PopoverAnchor>
      <PopoverContent
        aria-label="Rental dates"
        // The date buttons open and close the calendar themselves.
        onInteractOutside={(event) => {
          if (anchorRef.current?.contains(event.target as Node))
            event.preventDefault();
        }}
      >
        <RentalCalendar />
      </PopoverContent>
    </Popover>
  );
}

function RentalCalendar() {
  const { dates, pickingDate, pickDay } = useRentalDates();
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
