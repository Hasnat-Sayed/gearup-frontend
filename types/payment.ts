import type { Order, OrderWithItems } from "@/types/order";

export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED";

export type Payment = {
  id: string;
  provider: "STRIPE" | "SSLCOMMERZ";
  transactionId: string;
  amount: string;
  method: string | null;
  status: PaymentStatus;
  paidAt: string | null;
  rentalOrderId: string;
  createdAt: string;
  updatedAt: string;
};

export type PaymentListItem = Payment & {
  rentalOrder: Pick<Order, "id" | "status" | "startDate" | "endDate">;
};

export type OrderPeople = { renter: string; provider: string };

export type PaymentDetails = Payment & { rentalOrder: OrderWithItems };

export type ConfirmedPayment = Payment & { rentalOrder: Order };

export type PaymentSession = {
  paymentUrl: string;
  sessionId: string;
};

export type PaymentQuery = {
  status?: PaymentStatus;
  page?: number;
  limit?: number;
};
