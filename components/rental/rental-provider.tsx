"use client";

import { createContext, useContext, useState } from "react";

import { RentalDatesProvider } from "@/components/rental/rental-dates-provider";
import { NO_DATES, type RentalDates } from "@/lib/rental-dates";
import { type BagGear, useBag } from "@/stores/bag";

type RentalContextValue = {
  gear: BagGear;
  units: number;
  setUnits: (units: number) => void;
  bagStatus: "new" | "changed" | "saved";
  addToBag: () => void;
};

const RentalContext = createContext<RentalContextValue | null>(null);

export function RentalProvider({
  gear,
  children,
}: {
  gear: BagGear;
  children: React.ReactNode;
}) {
  const items = useBag((bag) => bag.items);
  const putItem = useBag((bag) => bag.putItem);
  const [chosenUnits, setUnits] = useState<number | null>(null);
  const [chosenDates, setDates] = useState<RentalDates | null>(null);

  const bagItem = items.find(({ gearId }) => gearId === gear.gearId);

  // Other renters can take units while this page is open.
  const units = Math.min(
    chosenUnits ?? bagItem?.units ?? 1,
    Math.max(gear.unitsFree, 1),
  );
  // Gear for the same trip usually needs the same dates, so suggest those.
  const dates =
    chosenDates ?? bagItem?.dates ?? items.at(-1)?.dates ?? NO_DATES;

  const isSaved =
    bagItem?.units === units &&
    bagItem.dates.start === dates.start &&
    bagItem.dates.end === dates.end;

  return (
    <RentalContext
      value={{
        gear,
        units,
        setUnits,
        bagStatus: !bagItem ? "new" : isSaved ? "saved" : "changed",
        addToBag: () => putItem({ ...gear, units, dates }),
      }}
    >
      <RentalDatesProvider dates={dates} onChange={setDates}>
        {children}
      </RentalDatesProvider>
    </RentalContext>
  );
}

export function useRental() {
  const rental = useContext(RentalContext);
  if (!rental) throw new Error("useRental needs a RentalProvider around it.");
  return rental;
}
