export const ORDER_STATUS = {
  PLACED: {
    label: "Placed",
    className: "bg-status-placed text-status-placed-foreground",
  },
  CONFIRMED: {
    label: "Confirmed",
    className: "bg-status-confirmed text-status-confirmed-foreground",
  },
  PAID: {
    label: "Paid",
    className: "bg-status-paid text-status-paid-foreground",
  },
  PICKED_UP: {
    label: "Picked up",
    className: "bg-status-picked-up text-status-picked-up-foreground",
  },
  RETURNED: {
    label: "Returned",
    className: "bg-status-returned text-status-returned-foreground",
  },
  CANCELLED: {
    label: "Cancelled",
    className: "bg-status-cancelled text-status-cancelled-foreground",
  },
} as const;

export type OrderStatus = keyof typeof ORDER_STATUS;

type NextStep = {
  status: "CONFIRMED" | "PICKED_UP" | "RETURNED";
  action: string;
  done: string;
  // Each step has its own button colour, so they are easy to tell apart.
  variant: "default" | "brand" | "lake";
};

// What a provider can do next. Only a real payment moves an order to PAID.
export const NEXT_STEP: Partial<Record<OrderStatus, NextStep>> = {
  PLACED: {
    status: "CONFIRMED",
    action: "Confirm",
    done: "Order confirmed",
    variant: "default",
  },
  PAID: {
    status: "PICKED_UP",
    action: "Mark picked up",
    done: "Marked as picked up",
    variant: "brand",
  },
  PICKED_UP: {
    status: "RETURNED",
    action: "Mark returned",
    done: "Marked as returned",
    variant: "lake",
  },
};

export function isOrderStatus(value: string): value is OrderStatus {
  return Object.hasOwn(ORDER_STATUS, value);
}

export function formatOrderNumber(id: string) {
  return `#${id.slice(0, 8).toUpperCase()}`;
}
