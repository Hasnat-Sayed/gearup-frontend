import { Check } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { RetryButton } from "@/components/shared/retry-button";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError } from "@/lib/api/api-error";
import { formatDate, formatPrice } from "@/lib/format";
import { formatOrderNumber } from "@/lib/order-status";
import { formatPaymentMethod } from "@/lib/payment-status";
import { formatRentalDay } from "@/lib/rental-dates";
import { confirmPayment } from "@/services/payments";
import type { ConfirmedPayment } from "@/types/payment";

const ORDERS_PATH = "/dashboard/customer/orders";

async function loadPayment(sessionId: string) {
  try {
    return await confirmPayment(sessionId);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    const isUnknown = error.status >= 400 && error.status < 500;
    return isUnknown ? "unknown" : "unreachable";
  }
}

export async function PaymentResult({ sessionId }: { sessionId: string }) {
  const payment = sessionId ? await loadPayment(sessionId) : "unknown";

  if (payment === "unknown") {
    return (
      <EmptyState
        as="h1"
        title="We can't find this payment"
        text="The link may be incomplete, or it belongs to another account. Your rentals show what is paid."
      >
        <MyRentalsButton />
      </EmptyState>
    );
  }

  if (payment === "unreachable") {
    return (
      <EmptyState
        as="h1"
        title="Still checking your payment"
        text="GearUp isn't answering right now. If you paid, your payment is safe with Stripe, so please don't pay again."
      >
        <MyRentalsButton variant="outline" />
        <RetryButton />
      </EmptyState>
    );
  }

  if (payment.status !== "COMPLETED") {
    return (
      <EmptyState
        as="h1"
        title="This payment isn't finished"
        text="Stripe hasn't confirmed it yet. Check again in a moment, or go back to your order."
      >
        <Button asChild variant="outline">
          <Link href={`${ORDERS_PATH}/${payment.rentalOrderId}`}>
            View order
          </Link>
        </Button>
        <RetryButton />
      </EmptyState>
    );
  }

  return <PaymentReceived payment={payment} />;
}

function PaymentReceived({ payment }: { payment: ConfirmedPayment }) {
  const { amount, method, paidAt, transactionId, rentalOrder } = payment;

  const receipt = [
    ["Amount", formatPrice(amount)],
    ["Method", formatPaymentMethod(method)],
    ...(paidAt ? [["Paid on", formatDate(paidAt)]] : []),
    [
      "Stripe reference",
      `${transactionId.slice(0, 12)}…${transactionId.slice(-4)}`,
    ],
  ];

  return (
    <section className="rise text-center">
      <span className="pulse-ring mx-auto flex size-20 animate-in items-center justify-center rounded-full bg-brand text-brand-foreground duration-500 zoom-in-50 motion-reduce:animate-none">
        <Check className="size-10" aria-hidden="true" />
      </span>
      <h1 className="heading mt-7 text-4xl sm:text-5xl">Payment received</h1>
      <p className="mt-4 text-muted-foreground">
        Order {formatOrderNumber(rentalOrder.id)} is now{" "}
        <StatusBadge status={rentalOrder.status} className="align-middle" />
        <br />
        Pick up your gear on {formatRentalDay(rentalOrder.startDate)}.
      </p>

      <dl className="mt-8 grid gap-3 rounded-2xl border bg-card p-5 text-sm shadow-card">
        {receipt.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
        <Button asChild size="lg">
          <Link href={`${ORDERS_PATH}/${rentalOrder.id}`}>View order</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/gear">Keep browsing</Link>
        </Button>
      </div>
    </section>
  );
}

function MyRentalsButton({
  variant,
}: Pick<React.ComponentProps<typeof Button>, "variant">) {
  return (
    <Button asChild variant={variant}>
      <Link href={ORDERS_PATH}>My rentals</Link>
    </Button>
  );
}

export function PaymentResultSkeleton() {
  return (
    <div role="status" className="flex flex-col items-center">
      <Skeleton className="size-20 rounded-full" />
      <p className="heading mt-7 text-center text-3xl sm:text-4xl">
        Checking your payment…
      </p>
      <Skeleton className="mt-4 h-5 w-64" />
      <Skeleton className="mt-8 h-40 w-full rounded-2xl" />
    </div>
  );
}
