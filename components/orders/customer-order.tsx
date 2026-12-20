import { ChevronLeft } from "lucide-react";
import Link from "next/link";

import { CancelOrderButton } from "@/components/orders/cancel-order-button";
import { OrderItems } from "@/components/orders/order-items";
import { PayButton } from "@/components/orders/pay-button";
import { StatusTrail } from "@/components/orders/status-trail";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDate, formatPrice } from "@/lib/format";
import { formatOrderNumber, type OrderStatus } from "@/lib/order-status";
import {
  countRentalDays,
  formatDays,
  formatRentalDay,
} from "@/lib/rental-dates";
import { cn } from "@/lib/utils";
import type { OrderDetails } from "@/types/order";

type StatusCopy = { title: string; text: (order: OrderDetails) => string };

const STATUS_COPY: Record<OrderStatus, StatusCopy> = {
  PLACED: {
    title: "Waiting for a yes",
    text: () => "The provider is checking your dates. Your gear is held.",
  },
  CONFIRMED: {
    title: "Ready to pay",
    text: () => "The provider said yes, and your gear is held for you.",
  },
  PAID: {
    title: "You're all set",
    text: ({ startDate }) =>
      `Pick up your gear on ${formatRentalDay(startDate)}.`,
  },
  PICKED_UP: {
    title: "Out on the trail",
    text: ({ endDate }) => `Bring it back by ${formatRentalDay(endDate)}.`,
  },
  RETURNED: {
    title: "Back safe and sound",
    text: () => "Thanks for bringing everything back. How was the gear?",
  },
  CANCELLED: {
    title: "Order cancelled",
    text: () => "Nothing was charged, and the gear is free for others again.",
  },
};

export function CustomerOrder({ order }: { order: OrderDetails }) {
  const { id, status, startDate, endDate, createdAt, totalAmount } = order;
  const { payment, items } = order;
  const { title, text } = STATUS_COPY[status];

  const days = Math.max(
    1,
    Math.ceil(countRentalDays({ start: startDate, end: endDate })),
  );
  const isPaid = payment?.status === "COMPLETED";
  const isDue = status === "CONFIRMED" && !isPaid;

  const facts = [
    ["Pick up", formatRentalDay(startDate)],
    ["Return", formatRentalDay(endDate)],
    ["Length", formatDays(days)],
    ["Ordered on", formatDate(createdAt)],
    ...(isPaid && payment.paidAt
      ? [["Paid on", formatDate(payment.paidAt)]]
      : []),
  ];

  return (
    <>
      <Link
        href="/dashboard/customer/orders"
        className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft
          className="size-4 transition-[translate] duration-300 group-hover:-translate-x-0.5 motion-reduce:transition-none"
          aria-hidden="true"
        />
        My rentals
      </Link>

      <div className="rise mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <p className="text-sm text-muted-foreground">
            Order {formatOrderNumber(id)}
          </p>
          <h1 className="heading mt-2 text-3xl sm:text-4xl">{title}</h1>
          <p className="mt-2.5 text-muted-foreground">{text(order)}</p>
        </div>
        <StatusBadge status={status} />
      </div>

      {status !== "CANCELLED" && (
        <div className="mt-7">
          <StatusTrail status={status} />
        </div>
      )}

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <OrderItems
          items={items}
          days={days}
          reviewerId={status === "RETURNED" ? order.customerId : undefined}
        />

        <aside
          className={cn(
            "rounded-2xl border bg-card p-5 shadow-card",
            isDue && "max-xl:order-first",
          )}
        >
          <h2 className="font-semibold">Rental</h2>
          <dl className="mt-3 grid gap-2.5 text-sm">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="ticket-cut -mx-5 my-5" />
          <p className="flex items-baseline justify-between gap-4 font-semibold">
            {isPaid ? "Total paid" : isDue ? "Amount due" : "Total"}
            <span className={isDue ? "heading text-4xl" : "text-xl"}>
              {formatPrice(totalAmount)}
            </span>
          </p>
          {isDue && (
            <div className="mt-5">
              {payment?.status === "FAILED" && (
                <p className="mb-3 text-sm">
                  Your last payment wasn&apos;t finished. You can try again.
                </p>
              )}
              <PayButton orderId={id} />
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                You&apos;ll pay on Stripe&apos;s secure page, then come back
                here. This is a demo, so use the test card 4242 4242 4242 4242
                with any future date and CVC.
              </p>
            </div>
          )}
          {status === "PLACED" && (
            <div className="mt-5">
              <CancelOrderButton orderId={id} />
              <p className="mt-3 text-center text-sm text-muted-foreground">
                You can cancel until the provider confirms.
              </p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
