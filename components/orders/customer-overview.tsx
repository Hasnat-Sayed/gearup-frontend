import { Banknote, Clock, CreditCard, PackageCheck } from "lucide-react";
import Link from "next/link";

import {
  StatStrip,
  StatStripSkeleton,
} from "@/components/dashboard/stat-strip";
import { OrderList, OrderListSkeleton } from "@/components/orders/order-list";
import { EmptyState } from "@/components/shared/empty-state";
import { SignalLost } from "@/components/shared/signal-lost";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { getOrdersHref } from "@/lib/order-filters";
import type { OrderStatus } from "@/lib/order-status";
import { getMyOrders } from "@/services/orders";
import { getPayments } from "@/services/payments";

const ORDERS_PATH = "/dashboard/customer/orders";
const EVERYTHING = 1000;
const LATEST = 5;

export async function CustomerOverview() {
  const [orders, payments] = await Promise.all([
    getMyOrders({ limit: EVERYTHING }).catch(() => null),
    getPayments({ status: "COMPLETED", limit: EVERYTHING }).catch(() => null),
  ]);

  if (!orders || !payments) {
    return (
      <div className="mt-8">
        <SignalLost />
      </div>
    );
  }

  const count = (...statuses: OrderStatus[]) =>
    orders.items.filter(({ status }) => statuses.includes(status)).length;
  const spent = payments.items.reduce(
    (sum, { amount }) => sum + Number(amount),
    0,
  );

  return (
    <>
      <StatStrip
        stats={[
          {
            label: "Waiting for a yes",
            value: count("PLACED"),
            text: "The provider hasn't confirmed yet",
            icon: Clock,
            tint: "bg-tint-sand",
            href: getOrdersHref(ORDERS_PATH, { status: "PLACED" }),
          },
          {
            label: "Ready to pay",
            value: count("CONFIRMED"),
            text: "Confirmed by the provider",
            icon: CreditCard,
            tint: "bg-tint-sky",
            href: getOrdersHref(ORDERS_PATH, { status: "CONFIRMED" }),
          },
          {
            label: "Active rentals",
            value: count("PAID", "PICKED_UP"),
            text: "Paid or picked up",
            icon: PackageCheck,
            tint: "bg-tint-sage",
            href: ORDERS_PATH,
          },
          {
            label: "Total spent",
            value: formatPrice(spent),
            text: "Completed payments",
            icon: Banknote,
            tint: "bg-tint-lilac",
            href: "/dashboard/customer/payments",
          },
        ]}
      />

      <div className="mt-10 mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">Latest rentals</h2>
        {orders.items.length > 0 && (
          <Link
            href={ORDERS_PATH}
            className="animated-underline text-sm font-medium"
          >
            See all
          </Link>
        )}
      </div>

      {orders.items.length > 0 ? (
        <OrderList
          orders={orders.items.slice(0, LATEST)}
          basePath={ORDERS_PATH}
        />
      ) : (
        <NoRentalsYet />
      )}
    </>
  );
}

export function NoRentalsYet() {
  return (
    <EmptyState
      title="No rentals yet"
      text="Pick some gear and your dates. Your orders will show up here."
    >
      <Button asChild>
        <Link href="/gear">Browse gear</Link>
      </Button>
    </EmptyState>
  );
}

export function CustomerOverviewSkeleton() {
  return (
    <>
      <StatStripSkeleton />
      <h2 className="mt-10 mb-4 text-lg font-semibold">Latest rentals</h2>
      <OrderListSkeleton />
    </>
  );
}
