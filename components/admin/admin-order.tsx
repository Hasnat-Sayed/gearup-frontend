import { NextStepButton } from "@/components/orders/next-step-button";
import { OrderView } from "@/components/orders/order-view";
import { NEXT_STEP, type OrderStatus } from "@/lib/order-status";
import { formatRentalDay } from "@/lib/rental-dates";
import type { OrderDetails } from "@/types/order";

type StatusCopy = { title: string; text: (order: OrderDetails) => string };

const STATUS_COPY: Record<OrderStatus, StatusCopy> = {
  PLACED: {
    title: "Waiting for the provider",
    text: () => "The provider hasn't confirmed this order yet.",
  },
  CONFIRMED: {
    title: "Waiting for payment",
    text: () => "The provider said yes, and the renter can pay now.",
  },
  PAID: {
    title: "Ready for pick up",
    text: ({ startDate }) =>
      `It's paid. Pick up is on ${formatRentalDay(startDate)}.`,
  },
  PICKED_UP: {
    title: "Out on the trail",
    text: ({ endDate }) => `Due back on ${formatRentalDay(endDate)}.`,
  },
  RETURNED: {
    title: "Rental finished",
    text: () => "Everything came back, and the gear is free for others again.",
  },
  CANCELLED: {
    title: "Order cancelled",
    text: () => "Nothing was charged, and the gear is free for others again.",
  },
};

export function AdminOrder({ order }: { order: OrderDetails }) {
  const { id, status, payment } = order;
  const { title, text } = STATUS_COPY[status];

  return (
    <OrderView
      order={order}
      back={{ href: "/dashboard/admin/rentals", label: "Rentals" }}
      title={title}
      text={text(order)}
      totalLabel={payment?.status === "COMPLETED" ? "Total paid" : "Total"}
      showRenter
    >
      {NEXT_STEP[status] && (
        <>
          <NextStepButton orderId={id} status={status} />
          <p className="mt-3 text-center text-sm text-pretty text-muted-foreground">
            The provider normally does this. Only step in when they can&apos;t,
            because it can&apos;t be undone.
          </p>
        </>
      )}
    </OrderView>
  );
}
