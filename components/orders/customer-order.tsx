import { CancelOrderButton } from "@/components/orders/cancel-order-button";
import { OrderView } from "@/components/orders/order-view";
import { PayButton } from "@/components/orders/pay-button";
import type { OrderStatus } from "@/lib/order-status";
import { formatRentalDay } from "@/lib/rental-dates";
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
  const { id, status, payment, customerId } = order;
  const { title, text } = STATUS_COPY[status];
  const isPaid = payment?.status === "COMPLETED";
  const isDue = status === "CONFIRMED" && !isPaid;

  return (
    <OrderView
      order={order}
      back={{ href: "/dashboard/customer/orders", label: "My rentals" }}
      title={title}
      text={text(order)}
      totalLabel={isPaid ? "Total paid" : isDue ? "Amount due" : "Total"}
      isDue={isDue}
      reviewerId={status === "RETURNED" ? customerId : undefined}
    >
      {isDue && (
        <>
          {payment?.status === "FAILED" && (
            <p className="mb-3 text-sm">
              Your last payment wasn&apos;t finished. You can try again.
            </p>
          )}
          <PayButton orderId={id} />
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            You&apos;ll pay on Stripe&apos;s secure page, then come back here.
            This is a demo, so use the test card 4242 4242 4242 4242 with any
            future date and CVC.
          </p>
        </>
      )}
      {status === "PLACED" && (
        <>
          <CancelOrderButton orderId={id} />
          <p className="mt-3 text-center text-sm text-muted-foreground">
            You can cancel until the provider confirms.
          </p>
        </>
      )}
    </OrderView>
  );
}
