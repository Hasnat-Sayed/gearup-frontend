"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getPaymentAction } from "@/actions/payments";
import { GearImage } from "@/components/gear/gear-image";
import { PaymentStatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import type { ActionResult } from "@/lib/actions/action-result";
import { callAction } from "@/lib/actions/call-action";
import {
  formatDate,
  formatPeriod,
  formatPrice,
  formatUnits,
} from "@/lib/format";
import { formatOrderNumber } from "@/lib/order-status";
import { formatPaymentMethod } from "@/lib/payment-status";
import type { OrderItem } from "@/types/order";
import type {
  OrderPeople,
  PaymentDetails,
  PaymentListItem,
} from "@/types/payment";

export function PaymentDrawer({
  payment,
  people,
  ordersPath,
  canPay,
  children,
}: {
  payment: PaymentListItem;
  people?: OrderPeople;
  ordersPath: string;
  canPay?: boolean;
  children: React.ReactNode;
}) {
  const { rentalOrder, amount, status, paidAt, createdAt } = payment;
  const canFinish =
    canPay && status !== "COMPLETED" && rentalOrder.status === "CONFIRMED";

  const facts = [
    ...(people
      ? [
          ["Renter", people.renter],
          ["Provider", people.provider],
        ]
      : []),
    ["Rental", formatPeriod(rentalOrder.startDate, rentalOrder.endDate)],
    ["Started on", formatDate(createdAt)],
    ...(paidAt
      ? [
          ["Paid on", formatDate(paidAt)],
          ["Method", formatPaymentMethod(payment.method)],
        ]
      : []),
    ["Stripe reference", payment.transactionId],
  ];

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="sm:max-w-md sm:p-6">
        <SheetHeader>
          <SheetTitle>Payment</SheetTitle>
          <SheetDescription>
            For order {formatOrderNumber(rentalOrder.id)}
          </SheetDescription>
        </SheetHeader>

        <div className="flex items-center justify-between gap-4">
          <p className="heading text-4xl">{formatPrice(amount)}</p>
          <PaymentStatusBadge status={status} />
        </div>

        <dl className="grid gap-3 border-t pt-5 text-sm">
          {facts.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6">
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="text-right font-medium wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="border-t pt-5">
          <h3 className="font-semibold">Gear</h3>
          <PaymentItems paymentId={payment.id} />
        </div>

        <Button
          asChild
          size="lg"
          variant={canFinish ? "brand" : "default"}
          className="mt-auto"
        >
          <Link href={`${ordersPath}/${rentalOrder.id}`}>
            {canFinish ? "Finish paying" : "View order"}
          </Link>
        </Button>
      </SheetContent>
    </Sheet>
  );
}

function PaymentItems({ paymentId }: { paymentId: string }) {
  const [attempt, setAttempt] = useState(1);
  const [result, setResult] = useState<ActionResult<PaymentDetails>>();

  useEffect(() => {
    let isCurrent = true;
    callAction(() => getPaymentAction(paymentId)).then((response) => {
      if (isCurrent) setResult(response);
    });
    return () => {
      isCurrent = false;
    };
  }, [paymentId, attempt]);

  if (!result) {
    return (
      <div
        role="status"
        aria-label="Loading the gear"
        className="mt-4 flex items-center gap-3"
      >
        <Skeleton className="size-12 rounded-lg" />
        <Skeleton className="h-4 w-40" />
      </div>
    );
  }

  if (!result.ok) {
    return (
      <div role="alert" className="mt-3 text-sm">
        <p className="text-muted-foreground">The gear couldn&apos;t load.</p>
        <Button
          variant="outline"
          className="mt-3"
          onClick={() => {
            setResult(undefined);
            setAttempt(attempt + 1);
          }}
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <ul className="mt-4 grid gap-3.5">
      {result.data.rentalOrder.items.map((item) => (
        <GearLine key={item.id} item={item} />
      ))}
    </ul>
  );
}

function GearLine({ item }: { item: OrderItem }) {
  const { gearItem, quantity, subtotal } = item;

  return (
    <li className="flex items-center gap-3 text-sm">
      <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-secondary">
        <GearImage src={gearItem.images[0]} alt="" sizes="3rem" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 font-medium wrap-anywhere">
          {gearItem.name}
        </span>
        <span className="text-muted-foreground">{formatUnits(quantity)}</span>
      </span>
      <span className="font-medium">{formatPrice(subtotal)}</span>
    </li>
  );
}
