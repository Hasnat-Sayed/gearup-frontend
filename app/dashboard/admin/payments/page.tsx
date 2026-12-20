import type { Metadata } from "next";

import { PaymentsView } from "@/components/payments/payments-view";
import { getOrderPeople } from "@/services/admin";

export const metadata: Metadata = { title: "Payments | GearUp" };

export default function AdminPaymentsPage({
  searchParams,
}: PageProps<"/dashboard/admin/payments">) {
  return (
    <PaymentsView
      searchParams={searchParams}
      basePath="/dashboard/admin/payments"
      orders={{ href: "/dashboard/admin/rentals", label: "See all rentals" }}
      text="Every payment across the platform, newest first."
      getPeople={getOrderPeople}
      emptyText="When a renter pays for an order, it shows up here."
    />
  );
}
