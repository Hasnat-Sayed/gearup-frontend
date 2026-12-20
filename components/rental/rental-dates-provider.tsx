"use client";

import { createContext, useContext, useState } from "react";

import { countRentalDays, type RentalDates } from "@/lib/rental-dates";

export type DateField = "start" | "end";

type RentalDatesContextValue = {
  dates: RentalDates;
  days: number;
  /** The date the open calendar is asking for. Null means it is closed. */
  pickingDate: DateField | null;
  openCalendar: (field?: DateField) => void;
  closeCalendar: () => void;
  pickDay: (day: string) => void;
};

const RentalDatesContext = createContext<RentalDatesContextValue | null>(null);

/** Calls onChange only with both dates set, once the calendar closes. */
export function RentalDatesProvider({
  dates: savedDates,
  onChange,
  children,
}: {
  dates: RentalDates;
  onChange: (dates: RentalDates) => void;
  children: React.ReactNode;
}) {
  const [draft, setDraft] = useState<RentalDates | null>(null);
  const [pickingDate, setPickingDate] = useState<DateField | null>(null);

  const dates = draft ?? savedDates;

  function openCalendar(field?: DateField) {
    const missing = dates.start ? "end" : "start";
    setPickingDate(dates.start && field ? field : missing);
  }

  function finish(picked: RentalDates | null) {
    setPickingDate(null);
    if (picked?.start && picked.end) {
      onChange(picked);
      setDraft(null);
    } else if (savedDates.end) {
      setDraft(null);
    }
  }

  function pickDay(day: string) {
    const { start, end } = dates;

    if (pickingDate === "end" && start && day > start) {
      finish({ start, end: day });
      return;
    }
    setDraft({ start: day, end: end && end > day ? end : null });
    setPickingDate("end");
  }

  return (
    <RentalDatesContext
      value={{
        dates,
        days: countRentalDays(dates),
        pickingDate,
        openCalendar,
        closeCalendar: () => finish(draft),
        pickDay,
      }}
    >
      {children}
    </RentalDatesContext>
  );
}

export function useRentalDates() {
  const rentalDates = useContext(RentalDatesContext);
  if (!rentalDates) {
    throw new Error("useRentalDates needs a RentalDatesProvider around it.");
  }
  return rentalDates;
}
