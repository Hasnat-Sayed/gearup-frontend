import type { Metadata } from "next";

import { PaymentsView } from "@/components/payments/payments-view";

export const metadata: Metadata = { title: "Payments | GearUp" };

export default function ProviderPaymentsPage({
  searchParams,
}: PageProps<"/dashboard/provider/payments">) {
  return (
    <PaymentsView
      searchParams={searchParams}
      basePath="/dashboard/provider/payments"
      orders={{ href: "/dashboard/provider/orders", label: "See your orders" }}
      text="What renters paid for your gear, newest first."
      emptyText="When a renter pays for an order with your gear, it shows up here."
    />
  );
}
