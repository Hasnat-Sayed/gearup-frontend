import { create } from "zustand";
import { persist } from "zustand/middleware";

import { NO_DATES, type RentalDates, toRentalDay } from "@/lib/rental-dates";

export type BagGear = {
  gearId: string;
  name: string;
  image: string | undefined;
  pricePerDay: number;
  unitsFree: number;
  provider: { id: string; name: string };
};

/** Only the units free are known once a provider has deleted the gear. */
export type BagGearUpdate = Pick<BagGear, "gearId" | "unitsFree"> &
  Partial<BagGear>;

export type BagItem = BagGear & { units: number; dates: RentalDates };

type BagState = {
  items: BagItem[];
  /** Adds the gear, or replaces it if it is already in the bag. */
  putItem: (item: BagItem) => void;
  removeItems: (gearIds: string[]) => void;
  updateGear: (gear: BagGearUpdate[]) => void;
};

const BAG_KEY = "gearup-bag";

export const useBag = create<BagState>()(
  persist(
    (set) => ({
      items: [],
      putItem: (item) =>
        set(({ items }) => ({
          items: items.some(({ gearId }) => gearId === item.gearId)
            ? items.map((old) => (old.gearId === item.gearId ? item : old))
            : [...items, item],
        })),
      removeItems: (gearIds) =>
        set(({ items }) => ({
          items: items.filter(({ gearId }) => !gearIds.includes(gearId)),
        })),
      updateGear: (gear) =>
        set(({ items }) => ({
          items: items.map((item) => ({
            ...item,
            ...gear.find(({ gearId }) => gearId === item.gearId),
          })),
        })),
    }),
    {
      name: BAG_KEY,
      version: 1,
      partialize: ({ items }) => ({ items }),
      merge: (saved, current) => {
        const { items = [] } = (saved ?? {}) as Partial<BagState>;
        return { ...current, items: items.map(dropPastDates) };
      },
    },
  ),
);

function dropPastDates(item: BagItem): BagItem {
  const start = item.dates?.start;
  const isUsable = start && start >= toRentalDay(new Date());
  return isUsable ? item : { ...item, dates: NO_DATES };
}

// Without this, adding gear in two open tabs would lose one of the items.
if (typeof window !== "undefined") {
  window.addEventListener("storage", ({ key }) => {
    if (key === BAG_KEY) useBag.persist.rehydrate();
  });
}
