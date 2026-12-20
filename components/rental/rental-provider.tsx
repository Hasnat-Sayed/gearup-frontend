"use client";

import { createContext, useContext, useState } from "react";

import { countRentalDays, type RentalDates } from "@/lib/rental-dates";

export type DateField = "start" | "end";

type RentalContextValue = {
  pricePerDay: number;
  unitsFree: number;
  dates: RentalDates;
  units: number;
  days: number;
  total: number;
  /** The date the open calendar is asking for. Null means it is closed. */
  pickingDate: DateField | null;
  openCalendar: (field?: DateField) => void;
  closeCalendar: () => void;
  pickDay: (day: string) => void;
  setUnits: (units: number) => void;
};

const RentalContext = createContext<RentalContextValue | null>(null);

export function RentalProvider({
  pricePerDay,
  unitsFree,
  children,
}: {
  pricePerDay: number;
  unitsFree: number;
  children: React.ReactNode;
}) {
  const [dates, setDates] = useState<RentalDates>({ start: null, end: null });
  const [chosenUnits, setUnits] = useState(1);
  const [pickingDate, setPickingDate] = useState<DateField | null>(null);

  const days = countRentalDays(dates);
  // Other renters can take units while this page is open.
  const units = Math.min(chosenUnits, Math.max(unitsFree, 1));

  function openCalendar(field: DateField = "start") {
    setPickingDate(dates.start ? field : "start");
  }

  function pickDay(day: string) {
    const { start, end } = dates;

    if (pickingDate === "end" && start && day > start) {
      setDates({ start, end: day });
      setPickingDate(null);
      return;
    }
    setDates({ start: day, end: end && end > day ? end : null });
    setPickingDate("end");
  }

  return (
    <RentalContext
      value={{
        pricePerDay,
        unitsFree,
        dates,
        units,
        days,
        total: pricePerDay * units * days,
        pickingDate,
        openCalendar,
        closeCalendar: () => setPickingDate(null),
        pickDay,
        setUnits,
      }}
    >
      {children}
    </RentalContext>
  );
}

export function useRental() {
  const rental = useContext(RentalContext);
  if (!rental) throw new Error("useRental needs a RentalProvider around it.");
  return rental;
}
