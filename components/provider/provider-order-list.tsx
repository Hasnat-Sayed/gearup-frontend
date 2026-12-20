"use client";

import Link from "next/link";

import { GearImage } from "@/components/gear/gear-image";
import { useNextStep } from "@/components/orders/use-next-step";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { formatPeriod, formatPrice } from "@/lib/format";
import { formatOrderNumber } from "@/lib/order-status";
import type { OrderDetails } from "@/types/order";

export function ProviderOrderList({ orders }: { orders: OrderDetails[] }) {
  return (
    <div className="@container overflow-hidden rounded-2xl border bg-card shadow-card">
      <div
        aria-hidden="true"
        className="hidden items-center gap-x-4 border-b bg-secondary/60 px-5 py-3 text-sm font-medium text-muted-foreground @2xl:flex"
      >
        <span className="flex-1">Order</span>
        <span className="w-26">Status</span>
        <span className="w-20 text-right">Total</span>
        <span className="w-36 text-center">Next step</span>
      </div>
      <ul className="divide-y">
        {orders.map((order, index) => (
          <li
            key={order.id}
            style={{ "--rise-delay": `${index * 45}ms` } as React.CSSProperties}
            className="group rise relative flex items-center gap-4 p-4 transition-colors duration-300 [--rise-time:450ms] hover:bg-accent/50 sm:px-5"
          >
            <ProviderOrderRow order={order} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProviderOrderRow({ order }: { order: OrderDetails }) {
  const { id, items, customer, startDate, endDate, totalAmount } = order;
  const { status, step, isSaving, takeStep } = useNextStep(order);
  const names = items
    .map(({ quantity, gearItem }) => `${quantity} × ${gearItem.name}`)
    .join(", ");

  return (
    <>
      <span className="relative size-14 shrink-0 self-start overflow-hidden rounded-xl bg-secondary @2xl:self-center">
        <GearImage
          src={items[0]?.gearItem.images[0]}
          alt=""
          sizes="3.5rem"
          className="transition-[scale] duration-500 ease-in-out group-hover:scale-108 motion-reduce:transition-none"
        />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-x-5 gap-y-3 @2xl:flex-row @2xl:items-center">
        <div className="min-w-0 flex-1">
          <Link
            href={`/dashboard/provider/orders/${id}`}
            className="line-clamp-2 font-semibold wrap-anywhere after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring @2xl:line-clamp-1"
          >
            {names}
          </Link>
          <p className="mt-0.5 text-sm text-muted-foreground wrap-anywhere">
            {customer.name}, {formatPeriod(startDate, endDate)}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {formatOrderNumber(id)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="@2xl:w-26">
            <StatusBadge status={status} />
          </span>
          <span className="font-semibold @2xl:w-20 @2xl:text-right">
            {formatPrice(totalAmount)}
          </span>
          <div className="text-sm @2xl:w-36 @2xl:text-center">
            {step && !isSaving ? (
              <Button
                size="sm"
                variant={step.variant}
                onClick={takeStep}
                aria-label={`${step.action}, order ${formatOrderNumber(id)}`}
                className="relative z-10 @2xl:w-full"
              >
                {step.action}
              </Button>
            ) : (
              <span className="text-muted-foreground" aria-live="polite">
                {isSaving
                  ? "Saving…"
                  : status === "CONFIRMED" && "Waiting for payment"}
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
