import {
  CalendarArrowDown,
  CalendarArrowUp,
  ChevronLeft,
  type LucideIcon,
  Phone,
  ReceiptText,
  UserRound,
} from "lucide-react";
import Link from "next/link";

import { OrderItems } from "@/components/orders/order-items";
import { StatusTrail } from "@/components/orders/status-trail";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, formatPrice } from "@/lib/format";
import { formatOrderNumber } from "@/lib/order-status";
import {
  countRentalDays,
  formatDays,
  formatRentalDay,
} from "@/lib/rental-dates";
import type { OrderDetails } from "@/types/order";

type OrderViewProps = {
  order: OrderDetails;
  back: { href: string; label: string };
  title: string;
  text: string;
  totalLabel?: string;
  /** Makes the total big. */
  isDue?: boolean;
  reviewerId?: string;
  showRenter?: boolean;
  children?: React.ReactNode;
};

export function OrderView({
  order,
  back,
  title,
  text,
  totalLabel = "Total",
  isDue,
  reviewerId,
  showRenter,
  children,
}: OrderViewProps) {
  const { id, status, startDate, endDate, createdAt, payment } = order;

  const days = Math.max(
    1,
    Math.ceil(countRentalDays({ start: startDate, end: endDate })),
  );
  const paidAt = payment?.status === "COMPLETED" && payment.paidAt;

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
        <Link
          href={back.href}
          className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <ChevronLeft
            className="size-4 transition-[translate] duration-300 group-hover:-translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
          {back.label}
        </Link>
        <span aria-hidden="true">/</span>
        <span>Order {formatOrderNumber(id)}</span>
      </div>

      <div className="rise mt-4">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
          <h1 className="heading text-3xl sm:text-4xl">{title}</h1>
          <StatusBadge status={status} className="font-bold" />
        </div>
        <p className="mt-2 text-muted-foreground wrap-anywhere">{text}</p>
      </div>

      <div className="mt-6 rounded-2xl border bg-card shadow-card">
        {status !== "CANCELLED" && (
          <div className="border-b px-2 py-5 sm:px-5">
            <StatusTrail status={status} />
          </div>
        )}

        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 p-5 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
          {showRenter && <Renter customer={order.customer} />}
          <Fact icon={CalendarArrowUp} label="Pick up">
            {formatRentalDay(startDate)}
          </Fact>
          <Fact icon={CalendarArrowDown} label="Return" note={formatDays(days)}>
            {formatRentalDay(endDate)}
          </Fact>
          <Fact
            icon={ReceiptText}
            label="Ordered"
            note={paidAt ? `Paid ${formatDate(paidAt)}` : undefined}
          >
            {formatDate(createdAt)}
          </Fact>
        </dl>

        <div className="ticket-cut" />

        <div className="grid lg:grid-cols-[minmax(0,1fr)_19rem]">
          <OrderItems items={order.items} days={days} reviewerId={reviewerId} />

          <div className="border-t p-5 lg:border-t-0 lg:border-l">
            <p className="flex items-baseline justify-between gap-4 font-semibold">
              {totalLabel}
              <span className={isDue ? "heading text-3xl" : "text-xl"}>
                {formatPrice(order.totalAmount)}
              </span>
            </p>
            <div className="mt-4 empty:hidden">{children}</div>
          </div>
        </div>
      </div>
    </>
  );
}

function Fact({
  icon: Icon,
  label,
  note,
  children,
}: {
  icon: LucideIcon;
  label: string;
  note?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 text-sm">
      <dt className="flex items-center gap-1.5 text-muted-foreground">
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {label}
      </dt>
      <dd className="mt-1.5 font-semibold wrap-anywhere">{children}</dd>
      {note && <dd className="mt-0.5 text-muted-foreground">{note}</dd>}
    </div>
  );
}

function Renter({
  customer: { name, phone },
}: {
  customer: OrderDetails["customer"];
}) {
  return (
    <Fact
      icon={UserRound}
      label="Renter"
      note={
        phone ? (
          <a
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            <Phone className="size-3.5 shrink-0" aria-hidden="true" />
            {phone}
          </a>
        ) : (
          "No phone number"
        )
      }
    >
      {name}
    </Fact>
  );
}

export function OrderViewSkeleton() {
  return (
    <div role="status" aria-label="Loading the order">
      <Skeleton className="h-5 w-48" />
      <Skeleton className="mt-4 h-9 w-64" />
      <Skeleton className="mt-3 h-5 w-72 max-w-full" />
      <Skeleton className="mt-6 h-96 rounded-2xl" />
    </div>
  );
}
