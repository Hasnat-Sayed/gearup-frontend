import type { Metadata } from "next";

import { PaymentsView } from "@/components/payments/payments-view";

export const metadata: Metadata = { title: "Payments | GearUp" };

export default function CustomerPaymentsPage({
  searchParams,
}: PageProps<"/dashboard/customer/payments">) {
  return (
    <PaymentsView
      searchParams={searchParams}
      basePath="/dashboard/customer/payments"
      orders={{ href: "/dashboard/customer/orders", label: "My rentals" }}
      text="Everything you paid, or started to pay, with Stripe."
      emptyText="Once a provider confirms your order, you can pay for it. Your receipts will show up here."
      canPay
    />
  );
}
