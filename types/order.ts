import type { OrderStatus } from "@/lib/order-status";
import type { GearItem } from "@/types/gear";
import type { Payment } from "@/types/payment";

export type Order = {
  id: string;
  startDate: string;
  endDate: string;
  totalAmount: string;
  status: OrderStatus;
  customerId: string;
  createdAt: string;
  updatedAt: string;
};

export type OrderItem = {
  id: string;
  quantity: number;
  pricePerDay: string;
  subtotal: string;
  rentalOrderId: string;
  gearItemId: string;
  gearItem: GearItem;
};

export type OrderWithItems = Order & { items: OrderItem[] };

export type CustomerOrder = OrderWithItems & { payment: Payment | null };

// Used for a provider's orders and for a single order.
export type OrderDetails = CustomerOrder & {
  customer: { id: string; name: string; phone: string | null };
};

export type AdminOrder = CustomerOrder & {
  customer: { id: string; name: string; email: string };
};

export type OrderQuery = {
  status?: OrderStatus;
  page?: number;
  limit?: number;
};

export type OrderInput = {
  startDate: string;
  endDate: string;
  items: { gearItemId: string; quantity: number }[];
};

// Providers can only set these. PAID comes from Stripe.
export type NextOrderStatus = Extract<
  OrderStatus,
  "CONFIRMED" | "PICKED_UP" | "RETURNED"
>;
