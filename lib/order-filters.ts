import {
  isOrderStatus,
  ORDER_STATUS,
  type OrderStatus,
} from "@/lib/order-status";

export type OrderFilters = { status?: OrderStatus; page: number };

type SearchParams = Record<string, string | string[] | undefined>;

// The backend fails on an unknown status, so a wrong one shows all orders.
export function parseOrderFilters(params: SearchParams): OrderFilters {
  const status = String(params.status ?? "");
  const page = Number(params.page);

  return {
    status: isOrderStatus(status) ? status : undefined,
    page: Number.isInteger(page) && page > 0 ? Math.min(page, 1000) : 1,
  };
}

export function getOrdersHref(
  basePath: string,
  { status, page = 1 }: Partial<OrderFilters>,
) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function getStatusTabs(basePath: string) {
  const statuses = Object.keys(ORDER_STATUS).filter(isOrderStatus);

  return [
    { value: "", label: "All", href: basePath },
    ...statuses.map((status) => ({
      value: status,
      label: ORDER_STATUS[status].label,
      href: getOrdersHref(basePath, { status }),
    })),
  ];
}
