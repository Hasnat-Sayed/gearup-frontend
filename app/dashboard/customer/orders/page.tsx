import type { Metadata } from "next";
import Link from "next/link";

import { NoRentalsYet } from "@/components/orders/customer-overview";
import { OrderList } from "@/components/orders/order-list";
import { OrdersView } from "@/components/orders/orders-view";
import { Button } from "@/components/ui/button";
import { getMyOrders } from "@/services/orders";

export const metadata: Metadata = { title: "My rentals | GearUp" };

const BASE_PATH = "/dashboard/customer/orders";

export default function MyRentalsPage({
  searchParams,
}: PageProps<"/dashboard/customer/orders">) {
  return (
    <OrdersView
      searchParams={searchParams}
      basePath={BASE_PATH}
      title="My rentals"
      text="Every order you placed, newest first."
      headerAction={
        <Button asChild>
          <Link href="/gear">Rent more gear</Link>
        </Button>
      }
      getOrders={getMyOrders}
      renderList={(orders) => (
        <OrderList orders={orders} basePath={BASE_PATH} />
      )}
      empty={<NoRentalsYet />}
    />
  );
}
