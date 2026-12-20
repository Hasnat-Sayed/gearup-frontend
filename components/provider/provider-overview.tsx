import { Banknote, Inbox, PackageOpen, Tent } from "lucide-react";
import Link from "next/link";

import {
  StatStrip,
  StatStripSkeleton,
} from "@/components/dashboard/stat-strip";
import { StatusBars } from "@/components/dashboard/status-bars";
import { OrderListSkeleton } from "@/components/orders/order-list";
import { ProviderOrderList } from "@/components/provider/provider-order-list";
import { EmptyState } from "@/components/shared/empty-state";
import { SignalLost } from "@/components/shared/signal-lost";
import { Skeleton } from "@/components/ui/skeleton";
import { formatUnits } from "@/lib/format";
import { getListHref } from "@/lib/list-filters";
import type { OrderStatus } from "@/lib/order-status";
import { getMyGearItems } from "@/services/gear";
import { getProviderOrders } from "@/services/orders";

const GEAR_PATH = "/dashboard/provider/gear";
const ORDERS_PATH = "/dashboard/provider/orders";
const EVERYTHING = 1000;
const SHOWN = 5;

const COLUMNS =
  "mt-10 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]";

// The provider's turn to act: confirm, hand over, or take back.
const NEEDS_ACTION: OrderStatus[] = ["PLACED", "PAID", "PICKED_UP"];

export async function ProviderOverview({ providerId }: { providerId: string }) {
  const [gear, orders] = await Promise.all([
    getMyGearItems({ limit: EVERYTHING }).catch(() => null),
    getProviderOrders({ limit: EVERYTHING }).catch(() => null),
  ]);

  if (!gear || !orders) {
    return (
      <div className="mt-8">
        <SignalLost />
      </div>
    );
  }

  const units = gear.items.reduce((sum, item) => sum + item.quantityTotal, 0);
  const unitsFree = gear.items.reduce(
    (sum, item) => sum + item.quantityAvailable,
    0,
  );

  // An order can also hold another provider's gear, so only count their own.
  const earned = orders.items
    .filter(({ payment }) => payment?.status === "COMPLETED")
    .flatMap(({ items }) => items)
    .filter(({ gearItem }) => gearItem.providerId === providerId)
    .reduce((sum, { subtotal }) => sum + Number(subtotal), 0);

  const counts: Partial<Record<OrderStatus, number>> = {};
  for (const { status } of orders.items) {
    counts[status] = (counts[status] ?? 0) + 1;
  }

  const waiting = NEEDS_ACTION.flatMap((status) =>
    orders.items.filter((order) => order.status === status),
  );

  return (
    <>
      <StatStrip
        stats={[
          {
            label: "Gear listed",
            value: gear.meta.total,
            text: `${formatUnits(units)} in your fleet`,
            icon: Tent,
            tint: "bg-tint-sage",
            href: GEAR_PATH,
          },
          {
            label: "Units out now",
            value: units - unitsFree,
            text: "Reserved or with renters",
            icon: PackageOpen,
            tint: "bg-tint-sky",
            href: getListHref(ORDERS_PATH, { status: "PICKED_UP" }),
          },
          {
            label: "New requests",
            value: counts.PLACED ?? 0,
            text: "Waiting for you to confirm",
            icon: Inbox,
            tint: "bg-tint-sand",
            href: getListHref(ORDERS_PATH, { status: "PLACED" }),
          },
          {
            label: "Earned",
            value: earned,
            isPrice: true,
            text: "From paid orders",
            icon: Banknote,
            tint: "bg-tint-lilac",
            href: "/dashboard/provider/payments",
          },
        ]}
      />

      <div className={COLUMNS}>
        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Needs your attention</h2>
            {orders.items.length > 0 && (
              <Link
                href={ORDERS_PATH}
                className="animated-underline text-sm font-medium"
              >
                All orders
              </Link>
            )}
          </div>
          {waiting.length > 0 ? (
            <ProviderOrderList orders={waiting.slice(0, SHOWN)} />
          ) : (
            <EmptyState
              title="All caught up"
              text="New requests, pick-ups and returns will show up here."
            />
          )}
        </section>
        <StatusBars counts={counts} />
      </div>
    </>
  );
}

export function ProviderOverviewSkeleton() {
  return (
    <>
      <StatStripSkeleton />
      <div className={COLUMNS}>
        <div>
          <h2 className="mb-4 text-lg font-semibold">Needs your attention</h2>
          <OrderListSkeleton />
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    </>
  );
}
