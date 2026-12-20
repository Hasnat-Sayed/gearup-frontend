import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import { OrderListSkeleton } from "@/components/orders/order-list";
import { ProviderOrderList } from "@/components/provider/provider-order-list";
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
import { getProviderOrders } from "@/services/orders";

export const metadata: Metadata = { title: "Orders | GearUp" };

const BASE_PATH = "/dashboard/provider/orders";
const PAGE_SIZE = 8;

export default async function ProviderOrdersPage({
  searchParams,
}: PageProps<"/dashboard/provider/orders">) {
  const filters = parseListFilters(await searchParams, isOrderStatus);

  return (
    <>
      <DashboardHeader
        title="Orders"
        text="Confirm requests, hand gear over and take it back."
      />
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
  const orders = await getProviderOrders({
    ...filters,
    limit: PAGE_SIZE,
  }).catch(() => null);
  if (!orders) return <SignalLost />;

  const { totalPages } = orders.meta;
  if (totalPages > 0 && filters.page > totalPages) {
    redirect(getListHref(BASE_PATH, { ...filters, page: totalPages }));
  }

  if (orders.items.length === 0) {
    if (!filters.status) {
      return (
        <EmptyState
          title="No orders yet"
          text="When someone rents your gear, their order shows up here."
        />
      );
    }

    const { label } = ORDER_STATUS[filters.status];
    return (
      <EmptyState
        title="Nothing here right now"
        text={`None of your orders are marked "${label}".`}
      >
        <Button asChild variant="outline">
          <Link href={BASE_PATH}>See all orders</Link>
        </Button>
      </EmptyState>
    );
  }

  return (
    <>
      <ProviderOrderList orders={orders.items} />
      <Pagination
        page={filters.page}
        totalPages={totalPages}
        getHref={(page) => getListHref(BASE_PATH, { ...filters, page })}
        className="mt-1"
      />
    </>
  );
}
