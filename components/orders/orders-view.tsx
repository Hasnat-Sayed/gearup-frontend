import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import { OrderListSkeleton } from "@/components/orders/order-list";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { SignalLost } from "@/components/shared/signal-lost";
import { Button } from "@/components/ui/button";
import type { Paginated } from "@/lib/api/types";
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
import type { OrderQuery } from "@/types/order";

const PAGE_SIZE = 8;

type ResultsProps<Order> = {
  basePath: string;
  getOrders: (query: OrderQuery) => Promise<Paginated<Order>>;
  renderList: (orders: Order[]) => React.ReactNode;
  /** Shown when there isn't a single order yet. */
  empty: React.ReactNode;
};

/** The orders page of every role, with status tabs and pages in the URL. */
export async function OrdersView<Order>({
  searchParams,
  title,
  text,
  headerAction,
  ...results
}: ResultsProps<Order> & {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  title: string;
  text: string;
  headerAction?: React.ReactNode;
}) {
  const filters = parseListFilters(await searchParams, isOrderStatus);

  return (
    <>
      <DashboardHeader title={title} text={text}>
        {headerAction}
      </DashboardHeader>
      <div className="mt-7 grid gap-5">
        <FilterTabs
          label="Order status"
          tabs={getStatusTabs(results.basePath, ORDER_STATUS)}
          current={filters.status ?? ""}
          skeleton={<OrderListSkeleton />}
        >
          <Suspense
            key={getListHref("", filters)}
            fallback={<OrderListSkeleton />}
          >
            <Results filters={filters} {...results} />
          </Suspense>
        </FilterTabs>
      </div>
    </>
  );
}

async function Results<Order>({
  filters,
  basePath,
  getOrders,
  renderList,
  empty,
}: ResultsProps<Order> & { filters: ListFilters<OrderStatus> }) {
  const orders = await getOrders({ ...filters, limit: PAGE_SIZE }).catch(
    () => null,
  );
  if (!orders) return <SignalLost />;

  const { totalPages } = orders.meta;
  if (totalPages > 0 && filters.page > totalPages) {
    redirect(getListHref(basePath, { ...filters, page: totalPages }));
  }

  if (orders.items.length === 0) {
    if (!filters.status) return empty;

    return (
      <EmptyState
        title="Nothing here right now"
        text={`No orders are marked "${ORDER_STATUS[filters.status].label}".`}
      >
        <Button asChild variant="outline">
          <Link href={basePath}>See all of them</Link>
        </Button>
      </EmptyState>
    );
  }

  return (
    <>
      {renderList(orders.items)}
      <Pagination
        page={filters.page}
        totalPages={totalPages}
        getHref={(page) => getListHref(basePath, { ...filters, page })}
        className="mt-1"
      />
    </>
  );
}
