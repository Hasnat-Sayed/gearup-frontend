import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { AddGearButton } from "@/components/provider/add-gear-button";
import {
  ProviderOverview,
  ProviderOverviewSkeleton,
} from "@/components/provider/provider-overview";
import { getSession } from "@/lib/auth/get-session";

export const metadata: Metadata = { title: "Rental desk | GearUp" };

export default async function ProviderDashboardPage() {
  const user = await getSession();

  return (
    <>
      <DashboardHeader
        title="Your rental desk"
        text="Confirm requests, hand gear over and keep your stock up to date."
      >
        <AddGearButton />
      </DashboardHeader>
      <Suspense fallback={<ProviderOverviewSkeleton />}>
        <ProviderOverview providerId={user?.id ?? ""} />
      </Suspense>
    </>
  );
}
