import { NextStepButton } from "@/components/orders/next-step-button";
import { OrderView } from "@/components/orders/order-view";
import { getFirstName } from "@/lib/format";
import { NEXT_STEP, type OrderStatus } from "@/lib/order-status";
import { formatRentalDay } from "@/lib/rental-dates";
import type { OrderDetails } from "@/types/order";

type StatusCopy = { title: string; text: (order: OrderDetails) => string };

const STATUS_COPY: Record<OrderStatus, StatusCopy> = {
  PLACED: {
    title: "New request",
    text: ({ customer }) =>
      `${getFirstName(customer.name)} is waiting for your yes. The gear is held for these dates.`,
  },
  CONFIRMED: {
    title: "Waiting for payment",
    text: ({ customer }) =>
      `${getFirstName(customer.name)} can pay now. You can hand the gear over once it's paid.`,
  },
  PAID: {
    title: "Ready to hand over",
    text: ({ startDate }) =>
      `It's paid. Pick up is on ${formatRentalDay(startDate)}.`,
  },
  PICKED_UP: {
    title: "Out on the trail",
    text: ({ endDate }) => `Due back on ${formatRentalDay(endDate)}.`,
  },
  RETURNED: {
    title: "Back on the shelf",
    text: () => "Everything came back, and the gear is free for others again.",
  },
  CANCELLED: {
    title: "Order cancelled",
    text: () => "Nothing was charged, and the gear is free for others again.",
  },
};

const STEP_HINT: Partial<Record<OrderStatus, string>> = {
  PLACED: "The customer can't cancel after you confirm.",
  PAID: "Do this when you hand the gear over. It can't be undone.",
  PICKED_UP:
    "Do this when the gear is back with you. It frees the units and can't be undone.",
};

export function ProviderOrder({ order }: { order: OrderDetails }) {
  const { id, status, payment } = order;
  const { title, text } = STATUS_COPY[status];
  const needsAction = Boolean(NEXT_STEP[status]);

  return (
    <OrderView
      order={order}
      back={{ href: "/dashboard/provider/orders", label: "Orders" }}
      title={title}
      text={text(order)}
      totalLabel={payment?.status === "COMPLETED" ? "Total paid" : "Total"}
      showRenter
    >
      {needsAction && (
        <>
          <NextStepButton orderId={id} status={status} />
          <p className="mt-3 text-center text-sm text-pretty text-muted-foreground">
            {STEP_HINT[status]}
          </p>
        </>
      )}
    </OrderView>
  );
}
