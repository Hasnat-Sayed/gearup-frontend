import { ChevronRight, CreditCard } from "lucide-react";

import { PaymentDrawer } from "@/components/payments/payment-drawer";
import { IconTile } from "@/components/shared/icon-tile";
import { PaymentStatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, formatPeriod, formatPrice } from "@/lib/format";
import { formatOrderNumber } from "@/lib/order-status";
import { cn } from "@/lib/utils";
import type { OrderPeople, PaymentListItem } from "@/types/payment";

const CARD = "overflow-hidden rounded-2xl border bg-card shadow-card";

const TINTS = {
  COMPLETED: "bg-tint-sage",
  PENDING: "bg-tint-sand",
  FAILED: "bg-tint-blush",
};

type RowLinks = { ordersPath: string; canPay?: boolean };

export function PaymentList({
  payments,
  people,
  ...links
}: RowLinks & {
  payments: PaymentListItem[];
  people?: Map<string, OrderPeople>;
}) {
  return (
    <div className={CARD}>
      <div
        aria-hidden="true"
        className="hidden items-center gap-4 border-b bg-secondary/60 px-5 py-3 text-sm font-medium text-muted-foreground sm:flex"
      >
        <span className="flex-1">Order</span>
        {people && (
          <span className="hidden w-52 xl:block">Renter and provider</span>
        )}
        <span className="w-40">Date</span>
        <span className="w-28">Status</span>
        <span className="w-20 text-right">Amount</span>
        <span className="w-4.5" />
      </div>
      <ul className="divide-y">
        {payments.map((payment, index) => (
          <li
            key={payment.id}
            style={{ "--rise-delay": `${index * 45}ms` } as React.CSSProperties}
            className="rise [--rise-time:450ms]"
          >
            <PaymentRow
              payment={payment}
              people={people?.get(payment.rentalOrder.id)}
              {...links}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function PaymentRow({
  payment,
  people,
  ...links
}: RowLinks & { payment: PaymentListItem; people?: OrderPeople }) {
  const { amount, status, paidAt, createdAt, rentalOrder } = payment;

  return (
    <PaymentDrawer payment={payment} people={people} {...links}>
      <button
        type="button"
        className="group flex w-full cursor-pointer items-center gap-4 p-4 text-left -outline-offset-2 transition-colors duration-300 hover:bg-accent/50 sm:px-5"
      >
        <IconTile icon={CreditCard} className={TINTS[status]} />

        <span className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-2 sm:flex-row sm:items-center">
          <span className="min-w-0 flex-1 xl:flex xl:items-center xl:gap-4">
            <span className="block min-w-0 flex-1">
              <span className="block font-semibold">
                Order {formatOrderNumber(rentalOrder.id)}
              </span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                Rental from{" "}
                {formatPeriod(rentalOrder.startDate, rentalOrder.endDate)}
              </span>
            </span>
            {people && (
              <span className="mt-2 block text-sm xl:mt-0 xl:w-52">
                <span className="block truncate font-medium">
                  {people.renter}
                </span>
                <span className="mt-0.5 block truncate text-muted-foreground">
                  from {people.provider}
                </span>
              </span>
            )}
          </span>
          <span className="text-sm text-muted-foreground sm:w-40">
            {paidAt
              ? `Paid ${formatDate(paidAt)}`
              : `Started ${formatDate(createdAt)}`}
          </span>
          <span className="flex items-center gap-4">
            <span className="flex sm:w-28">
              <PaymentStatusBadge status={status} />
            </span>
            <span className="font-semibold sm:w-20 sm:text-right">
              {formatPrice(amount)}
            </span>
          </span>
        </span>

        <ChevronRight
          className="size-4.5 shrink-0 text-muted-foreground transition-[translate] duration-400 ease-in-out group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </button>
    </PaymentDrawer>
  );
}

export function PaymentListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading payments"
      className={cn(CARD, "divide-y")}
    >
      {[1, 2, 3, 4].map((row) => (
        <div key={row} className="flex items-center gap-4 p-4 sm:px-5">
          <Skeleton className="size-10 rounded-xl" />
          <div className="flex-1">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="mt-2.5 h-3.5 w-48 max-w-full" />
          </div>
          <Skeleton className="hidden h-6 w-24 rounded-full sm:block" />
        </div>
      ))}
    </div>
  );
}
