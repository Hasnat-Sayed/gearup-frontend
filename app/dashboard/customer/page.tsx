import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import {
  CustomerOverview,
  CustomerOverviewSkeleton,
} from "@/components/orders/customer-overview";
import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/auth/get-session";
import { getFirstName } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard | GearUp" };

export default async function CustomerDashboardPage() {
  const user = await getSession();

  return (
    <>
      <DashboardHeader
        title={`Hey ${getFirstName(user?.name ?? "there")}`}
        text="Here is where your rentals stand."
      >
        <Button asChild>
          <Link href="/gear">Rent more gear</Link>
        </Button>
      </DashboardHeader>
      <Suspense fallback={<CustomerOverviewSkeleton />}>
        <CustomerOverview />
      </Suspense>
    </>
  );
}
