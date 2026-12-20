import { countRentalDays, type RentalDates } from "@/lib/rental-dates";
import type { BagItem } from "@/stores/bag";

export type BagGroup = {
  key: string;
  provider: BagItem["provider"];
  dates: RentalDates;
  days: number;
  items: BagItem[];
  total: number;
};

/**
 * Each group becomes one order. The backend takes one date range per order, and
 * lets any provider in an order confirm all of it, so providers are kept apart.
 */
export function groupIntoOrders(items: BagItem[]): BagGroup[] {
  const groups = new Map<string, BagItem[]>();
  for (const item of items) {
    const { dates, provider } = item;
    const key = `${dates.start ?? ""}/${dates.end ?? ""}/${provider?.id}`;
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }

  return [...groups]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, groupItems]) => {
      const { dates, provider } = groupItems[0];
      const days = countRentalDays(dates);
      const pricePerDay = groupItems.reduce(
        (sum, item) => sum + item.pricePerDay * item.units,
        0,
      );
      return {
        key,
        provider,
        dates,
        days,
        items: groupItems,
        total: pricePerDay * days,
      };
    });
}
