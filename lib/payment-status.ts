import type { PaymentStatus } from "@/types/payment";

export const PAYMENT_STATUS: Record<
  PaymentStatus,
  { label: string; className: string }
> = {
  COMPLETED: {
    label: "Paid",
    className: "bg-status-picked-up text-status-picked-up-foreground",
  },
  PENDING: {
    label: "Not finished",
    className: "bg-status-placed text-status-placed-foreground",
  },
  FAILED: {
    label: "Failed",
    className: "bg-status-cancelled text-status-cancelled-foreground",
  },
};

export function isPaymentStatus(value: string): value is PaymentStatus {
  return Object.hasOwn(PAYMENT_STATUS, value);
}

export function formatPaymentMethod(method: string | null) {
  return !method || method === "card" ? "Card" : method;
}
