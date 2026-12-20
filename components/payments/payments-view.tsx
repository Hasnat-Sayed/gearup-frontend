import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import {
  PaymentList,
  PaymentListSkeleton,
} from "@/components/payments/payment-list";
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
import { isPaymentStatus, PAYMENT_STATUS } from "@/lib/payment-status";
import { getPayments } from "@/services/payments";
import type { OrderPeople, PaymentStatus } from "@/types/payment";

const PAGE_SIZE = 8;

type PaymentsViewProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  basePath: string;
  orders: { href: string; label: string };
  text: string;
  emptyText: string;
  canPay?: boolean;
  getPeople?: () => Promise<Map<string, OrderPeople>>;
};

/** The payments page of every role. The backend picks whose payments to send. */
export async function PaymentsView({
  searchParams,
  text,
  ...props
}: PaymentsViewProps) {
  const filters = parseListFilters(await searchParams, isPaymentStatus);

  return (
    <>
      <DashboardHeader title="Payments" text={text} />
      <div className="mt-7 grid gap-5">
        <FilterTabs
          label="Payment status"
          tabs={getStatusTabs(props.basePath, PAYMENT_STATUS)}
          current={filters.status ?? ""}
          skeleton={<PaymentListSkeleton />}
        >
          <Suspense
            key={getListHref("", filters)}
            fallback={<PaymentListSkeleton />}
          >
            <Results filters={filters} {...props} />
          </Suspense>
        </FilterTabs>
      </div>
    </>
  );
}

async function Results({
  filters,
  basePath,
  orders,
  emptyText,
  canPay,
  getPeople,
}: Omit<PaymentsViewProps, "searchParams" | "text"> & {
  filters: ListFilters<PaymentStatus>;
}) {
  const [payments, people] = await Promise.all([
    getPayments({ ...filters, limit: PAGE_SIZE }).catch(() => null),
    getPeople?.().catch(() => undefined),
  ]);
  if (!payments) return <SignalLost />;

  const { totalPages } = payments.meta;
  if (totalPages > 0 && filters.page > totalPages) {
    redirect(getListHref(basePath, { ...filters, page: totalPages }));
  }

  if (payments.items.length === 0) {
    return filters.status ? (
      <EmptyState
        title="Nothing here right now"
        text={`No payments are marked "${PAYMENT_STATUS[filters.status].label}".`}
      >
        <Button asChild variant="outline">
          <Link href={basePath}>See all payments</Link>
        </Button>
      </EmptyState>
    ) : (
      <EmptyState title="No payments yet" text={emptyText}>
        <Button asChild>
          <Link href={orders.href}>{orders.label}</Link>
        </Button>
      </EmptyState>
    );
  }

  return (
    <>
      <PaymentList
        payments={payments.items}
        ordersPath={orders.href}
        canPay={canPay}
        people={people}
      />
      <Pagination
        page={filters.page}
        totalPages={totalPages}
        getHref={(page) => getListHref(basePath, { ...filters, page })}
        className="mt-1"
      />
    </>
  );
}
