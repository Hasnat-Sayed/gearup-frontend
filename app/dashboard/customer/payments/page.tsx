import { Suspense } from "react";
import type { Metadata } from "next";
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
import type { PaymentStatus } from "@/types/payment";

export const metadata: Metadata = { title: "Payments | GearUp" };

const BASE_PATH = "/dashboard/customer/payments";
const PAGE_SIZE = 8;

export default async function PaymentsPage({
  searchParams,
}: PageProps<"/dashboard/customer/payments">) {
  const filters = parseListFilters(await searchParams, isPaymentStatus);

  return (
    <>
      <DashboardHeader
        title="Payments"
        text="Everything you paid, or started to pay, with Stripe."
      />
      <div className="mt-7 grid gap-5">
        <FilterTabs
          label="Payment status"
          tabs={getStatusTabs(BASE_PATH, PAYMENT_STATUS)}
          current={filters.status ?? ""}
          skeleton={<PaymentListSkeleton />}
        >
          <Suspense
            key={getListHref("", filters)}
            fallback={<PaymentListSkeleton />}
          >
            <Results filters={filters} />
          </Suspense>
        </FilterTabs>
      </div>
    </>
  );
}

async function Results({ filters }: { filters: ListFilters<PaymentStatus> }) {
  const payments = await getPayments({ ...filters, limit: PAGE_SIZE }).catch(
    () => null,
  );
  if (!payments) return <SignalLost />;

  const { totalPages } = payments.meta;
  if (totalPages > 0 && filters.page > totalPages) {
    redirect(getListHref(BASE_PATH, { ...filters, page: totalPages }));
  }

  if (payments.items.length === 0) {
    return filters.status ? (
      <EmptyState
        title="Nothing here right now"
        text={`None of your payments are marked "${PAYMENT_STATUS[filters.status].label}".`}
      >
        <Button asChild variant="outline">
          <Link href={BASE_PATH}>See all payments</Link>
        </Button>
      </EmptyState>
    ) : (
      <EmptyState
        title="No payments yet"
        text="Once a provider confirms your order, you can pay for it. Your receipts will show up here."
      >
        <Button asChild>
          <Link href="/dashboard/customer/orders">My rentals</Link>
        </Button>
      </EmptyState>
    );
  }

  return (
    <>
      <PaymentList payments={payments.items} />
      <Pagination
        page={filters.page}
        totalPages={totalPages}
        getHref={(page) => getListHref(BASE_PATH, { ...filters, page })}
        className="mt-1"
      />
    </>
  );
}
