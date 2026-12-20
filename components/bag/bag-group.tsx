import { BagItemRow } from "@/components/bag/bag-item-row";
import type { BagGroup as Group } from "@/lib/bag-groups";
import { formatDateRange, formatDays } from "@/lib/rental-dates";

export function BagGroup({ group }: { group: Group }) {
  const { provider, dates, days, items } = group;

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3">
        <h2 className="font-semibold">{formatDateRange(dates)}</h2>
        <p className="text-sm text-muted-foreground">
          {days > 0 ? formatDays(days) : "Choose dates to rent this gear"}
          {provider && `, from ${provider.name}`}
        </p>
      </div>
      <ul className="grid gap-3">
        {items.map((item, index) => (
          <BagItemRow key={item.gearId} item={item} days={days} index={index} />
        ))}
      </ul>
    </section>
  );
}
