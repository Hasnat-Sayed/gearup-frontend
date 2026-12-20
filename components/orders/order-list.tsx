import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { GearImage } from "@/components/gear/gear-image";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPeriod, formatPrice } from "@/lib/format";
import { formatOrderNumber } from "@/lib/order-status";
import type { OrderWithItems } from "@/types/order";

const CARD = "overflow-hidden rounded-2xl border bg-card shadow-card";

type ListedOrder = OrderWithItems & { customer?: { name: string } };

export function OrderList({
  orders,
  basePath,
}: {
  orders: ListedOrder[];
  basePath: string;
}) {
  return (
    <div className={CARD}>
      <div
        aria-hidden="true"
        className="hidden gap-4 border-b bg-secondary/60 px-5 py-3 text-sm font-medium text-muted-foreground sm:flex"
      >
        <span className="flex-1">Order</span>
        <span className="w-26">Status</span>
        <span className="w-20 text-right">Total</span>
        <span className="w-4.5" />
      </div>
      <ul className="divide-y">
        {orders.map((order, index) => (
          <li
            key={order.id}
            style={{ "--rise-delay": `${index * 45}ms` } as React.CSSProperties}
            className="rise [--rise-time:450ms]"
          >
            <OrderRow order={order} href={`${basePath}/${order.id}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function OrderRow({ order, href }: { order: ListedOrder; href: string }) {
  const { id, items, customer, startDate, endDate, totalAmount, status } =
    order;
  const names = items
    .map(({ quantity, gearItem }) => `${quantity} × ${gearItem.name}`)
    .join(", ");

  return (
    <Link
      href={href}
      className="group flex items-center gap-4 p-4 -outline-offset-2 transition-colors duration-300 hover:bg-accent/50 sm:px-5"
    >
      <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-secondary">
        <GearImage
          src={items[0]?.gearItem.images[0]}
          alt=""
          sizes="3.5rem"
          className="transition-[scale] duration-500 ease-in-out group-hover:scale-108 motion-reduce:transition-none"
        />
        {items.length > 1 && (
          <span
            aria-hidden="true"
            className="absolute right-1 bottom-1 rounded-full bg-black/70 px-1.5 text-xs font-semibold text-white"
          >
            +{items.length - 1}
          </span>
        )}
      </span>

      <span className="flex min-w-0 flex-1 flex-col items-start gap-x-4 gap-y-2 sm:flex-row sm:items-center">
        <span className="w-full min-w-0 flex-1">
          <span className="line-clamp-2 font-semibold wrap-anywhere sm:line-clamp-1">
            {names}
          </span>
          <span className="mt-0.5 block text-sm text-muted-foreground wrap-anywhere">
            {formatOrderNumber(id)}, {customer && `${customer.name}, `}
            {formatPeriod(startDate, endDate)}
          </span>
        </span>
        <span className="flex items-center gap-4">
          <span className="sm:w-26">
            <StatusBadge status={status} />
          </span>
          <span className="font-semibold sm:w-20 sm:text-right">
            {formatPrice(totalAmount)}
          </span>
        </span>
      </span>

      <ChevronRight
        className="size-4.5 shrink-0 text-muted-foreground transition-[translate] duration-400 ease-in-out group-hover:translate-x-1 motion-reduce:transition-none"
        aria-hidden="true"
      />
    </Link>
  );
}

export function OrderListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading orders"
      className={`${CARD} divide-y`}
    >
      {[1, 2, 3, 4].map((row) => (
        <div key={row} className="flex items-center gap-4 p-4 sm:px-5">
          <Skeleton className="size-14 rounded-xl" />
          <div className="flex-1">
            <Skeleton className="h-4 w-3/5" />
            <Skeleton className="mt-2.5 h-3.5 w-2/5" />
          </div>
          <Skeleton className="hidden h-6 w-24 rounded-full sm:block" />
        </div>
      ))}
    </div>
  );
}
