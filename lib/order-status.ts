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

export function isOrderStatus(value: string): value is OrderStatus {
  return Object.hasOwn(ORDER_STATUS, value);
}

export function formatOrderNumber(id: string) {
  return `#${id.slice(0, 8).toUpperCase()}`;
}
