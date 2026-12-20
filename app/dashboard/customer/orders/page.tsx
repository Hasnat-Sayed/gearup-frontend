import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import { NoRentalsYet } from "@/components/orders/customer-overview";
import { OrderList, OrderListSkeleton } from "@/components/orders/order-list";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { SignalLost } from "@/components/shared/signal-lost";
import { Button } from "@/components/ui/button";
import {
  getListHref,
  getStatusTabs,
  type ListFilters,
  parseListFilters,
} from "@/lib/list-filters";
import {
  isOrderStatus,
  ORDER_STATUS,
  type OrderStatus,
} from "@/lib/order-status";
import { getMyOrders } from "@/services/orders";

export const metadata: Metadata = { title: "My rentals | GearUp" };

const BASE_PATH = "/dashboard/customer/orders";
const PAGE_SIZE = 8;

export default async function MyRentalsPage({
  searchParams,
}: PageProps<"/dashboard/customer/orders">) {
  const filters = parseListFilters(await searchParams, isOrderStatus);

  return (
    <>
      <DashboardHeader
        title="My rentals"
        text="Every order you placed, newest first."
      >
        <Button asChild>
          <Link href="/gear">Rent more gear</Link>
        </Button>
      </DashboardHeader>
      <div className="mt-7 grid gap-5">
        <FilterTabs
          label="Order status"
          tabs={getStatusTabs(BASE_PATH, ORDER_STATUS)}
          current={filters.status ?? ""}
          skeleton={<OrderListSkeleton />}
        >
          <Suspense
            key={getListHref("", filters)}
            fallback={<OrderListSkeleton />}
          >
            <Results filters={filters} />
          </Suspense>
        </FilterTabs>
      </div>
    </>
  );
}

async function Results({ filters }: { filters: ListFilters<OrderStatus> }) {
  const orders = await getMyOrders({ ...filters, limit: PAGE_SIZE }).catch(
    () => null,
  );
  if (!orders) return <SignalLost />;

  const { totalPages } = orders.meta;
  if (totalPages > 0 && filters.page > totalPages) {
    redirect(getListHref(BASE_PATH, { ...filters, page: totalPages }));
  }

  if (orders.items.length === 0) {
    if (!filters.status) return <NoRentalsYet />;

    const { label } = ORDER_STATUS[filters.status];
    return (
      <EmptyState
        title="Nothing here right now"
        text={`None of your rentals are marked "${label}".`}
      >
        <Button asChild variant="outline">
          <Link href={BASE_PATH}>See all rentals</Link>
        </Button>
      </EmptyState>
    );
  }

  return (
    <>
      <OrderList orders={orders.items} basePath={BASE_PATH} />
      <Pagination
        page={filters.page}
        totalPages={totalPages}
        getHref={(page) => getListHref(BASE_PATH, { ...filters, page })}
        className="mt-1"
      />
    </>
  );
}
