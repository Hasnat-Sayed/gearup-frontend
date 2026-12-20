import type { Metadata } from "next";

import { OrdersView } from "@/components/orders/orders-view";
import { ProviderOrderList } from "@/components/provider/provider-order-list";
import { EmptyState } from "@/components/shared/empty-state";
import { getProviderOrders } from "@/services/orders";

export const metadata: Metadata = { title: "Orders | GearUp" };

export default function ProviderOrdersPage({
  searchParams,
}: PageProps<"/dashboard/provider/orders">) {
  return (
    <OrdersView
      searchParams={searchParams}
      basePath="/dashboard/provider/orders"
      title="Orders"
      text="Confirm requests, hand gear over and take it back."
      getOrders={getProviderOrders}
      renderList={(orders) => <ProviderOrderList orders={orders} />}
      empty={
        <EmptyState
          title="No orders yet"
          text="When someone rents your gear, their order shows up here."
        />
      }
    />
  );
}
