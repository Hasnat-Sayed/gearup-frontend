import Link from "next/link";

import { GearImage } from "@/components/gear/gear-image";
import { formatPrice, formatUnits } from "@/lib/format";
import { formatDays } from "@/lib/rental-dates";
import type { OrderItem } from "@/types/order";

export function OrderItems({
  items,
  days,
}: {
  items: OrderItem[];
  days: number;
}) {
  return (
    <section className="rounded-2xl border bg-card p-5 shadow-card">
      <h2 className="font-semibold">Gear in this order</h2>
      <ul className="mt-2 divide-y">
        {items.map(({ id, gearItem, quantity, pricePerDay, subtotal }) => (
          <li key={id} className="group flex items-center gap-4 py-4 last:pb-0">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
              <GearImage
                src={gearItem.images[0]}
                alt=""
                sizes="4rem"
                className="transition-[scale] duration-500 ease-in-out group-hover:scale-108 motion-reduce:transition-none"
              />
            </span>
            <div className="min-w-0 flex-1">
              <Link
                href={`/gear/${gearItem.id}`}
                className="line-clamp-2 font-semibold wrap-anywhere underline-offset-4 hover:underline"
              >
                {gearItem.name}
              </Link>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {formatPrice(pricePerDay)} × {formatUnits(quantity)} ×{" "}
                {formatDays(days)}
              </p>
            </div>
            <p className="font-semibold">{formatPrice(subtotal)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
