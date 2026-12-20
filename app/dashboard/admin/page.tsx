import { Suspense } from "react";
import type { Metadata } from "next";

import {
  AdminOverview,
  AdminOverviewSkeleton,
} from "@/components/admin/admin-overview";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";

export const metadata: Metadata = { title: "Platform overview | GearUp" };

export default function AdminDashboardPage() {
  return (
    <>
      <DashboardHeader
        title="Platform overview"
        text="Accounts, listings and rentals across GearUp."
      />
      <Suspense fallback={<AdminOverviewSkeleton />}>
        <AdminOverview />
      </Suspense>
    </>
  );
}
