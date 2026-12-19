import { toPaginated } from "@/lib/api/paginated";
import { serverFetch } from "@/lib/api/server-fetch";
import type {
  ConfirmedPayment,
  PaymentDetails,
  PaymentListItem,
  PaymentQuery,
  PaymentSession,
} from "@/types/payment";

export async function createPaymentSession(rentalOrderId: string) {
  const { data } = await serverFetch<PaymentSession>("/payments/create", {
    method: "POST",
    body: { rentalOrderId },
    auth: true,
  });
  return data;
}

export async function confirmPayment(sessionId: string) {
  const { data } = await serverFetch<ConfirmedPayment>("/payments/confirm", {
    method: "POST",
    body: { sessionId },
    auth: true,
  });
  return data;
}

// The backend returns only the payments the logged-in user may see.
export async function getPayments(query: PaymentQuery = {}) {
  const result = await serverFetch<PaymentListItem[]>("/payments", {
    query,
    auth: true,
  });
  return toPaginated(result);
}

export async function getPayment(id: string) {
  const { data } = await serverFetch<PaymentDetails>(
    `/payments/${encodeURIComponent(id)}`,
    {
      auth: true,
    },
  );
  return data;
}
