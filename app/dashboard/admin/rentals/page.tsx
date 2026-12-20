import type { Metadata } from "next";

import { OrderList } from "@/components/orders/order-list";
import { OrdersView } from "@/components/orders/orders-view";
import { EmptyState } from "@/components/shared/empty-state";
import { getAllRentals } from "@/services/admin";

export const metadata: Metadata = { title: "Rentals | GearUp" };

const BASE_PATH = "/dashboard/admin/rentals";

export default function RentalsPage({
  searchParams,
}: PageProps<"/dashboard/admin/rentals">) {
  return (
    <OrdersView
      searchParams={searchParams}
      basePath={BASE_PATH}
      title="Rentals"
      text="Every rental across all providers, newest first."
      getOrders={getAllRentals}
      renderList={(orders) => (
        <OrderList orders={orders} basePath={BASE_PATH} />
      )}
      empty={
        <EmptyState
          title="No rentals yet"
          text="The first order on GearUp will show up here."
        />
      }
    />
  );
}
