import { toPaginated } from "@/lib/api/paginated";
import { serverFetch } from "@/lib/api/server-fetch";
import type {
  CustomerOrder,
  NextOrderStatus,
  Order,
  OrderDetails,
  OrderInput,
  OrderQuery,
  OrderWithItems,
} from "@/types/order";

export async function createOrder(input: OrderInput) {
  const { data } = await serverFetch<OrderWithItems>("/rental-orders", {
    method: "POST",
    body: input,
    auth: true,
  });
  return data;
}

export async function getMyOrders(query: OrderQuery = {}) {
  const result = await serverFetch<CustomerOrder[]>(
    "/rental-orders/my-orders",
    { query, auth: true },
  );
  return toPaginated(result);
}

export async function getProviderOrders(query: OrderQuery = {}) {
  const result = await serverFetch<OrderDetails[]>(
    "/rental-orders/provider-orders",
    { query, auth: true },
  );
  return toPaginated(result);
}

export async function getOrder(id: string) {
  const { data } = await serverFetch<OrderDetails>(
    `/rental-orders/${encodeURIComponent(id)}`,
    {
      auth: true,
    },
  );
  return data;
}

export async function cancelOrder(id: string) {
  const { data } = await serverFetch<Order>(
    `/rental-orders/${encodeURIComponent(id)}/cancel`,
    {
      method: "PATCH",
      auth: true,
    },
  );
  return data;
}

export async function updateOrderStatus(id: string, status: NextOrderStatus) {
  const { data } = await serverFetch<Order>(
    `/rental-orders/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      body: { status },
      auth: true,
    },
  );
  return data;
}
