"use client";

import { CalendarDays } from "lucide-react";

import { RentalCalendarPopover } from "@/components/rental/rental-calendar-popover";
import { useRentalDates } from "@/components/rental/rental-dates-provider";
import { Button } from "@/components/ui/button";

export function ChangeDatesButton({
  gearName,
  hasDates,
}: {
  gearName: string;
  hasDates: boolean;
}) {
  const { pickingDate, openCalendar, closeCalendar } = useRentalDates();
  const label = hasDates ? "Change dates" : "Choose dates";

  return (
    <RentalCalendarPopover>
      <Button
        variant={hasDates ? "outline" : "brand"}
        size="sm"
        aria-label={`${label} for ${gearName}`}
        aria-haspopup="dialog"
        aria-expanded={pickingDate !== null}
        onClick={() =>
          pickingDate
            ? closeCalendar()
            : openCalendar(hasDates ? "start" : undefined)
        }
        className="group/dates w-fit"
      >
        <CalendarDays className="transition-[scale] duration-400 ease-in-out group-hover/dates:scale-115 motion-reduce:transition-none" />
        {label}
      </Button>
    </RentalCalendarPopover>
  );
}
